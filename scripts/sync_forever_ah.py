"""Sincroniza precios de Casa de Subastas (US/EU · PvP y PvE · Horda y Alianza)
desde la API pública de Forever AH (Blizzard Battle.net API) hacia:
  - data/ah-prices.js (preservando daft_pve_h, daft_pvp_a y el lector CBOR)
  - data/ah-live.json (lectura ligera desde el navegador sin caché de módulos ES)

Uso:
    python scripts/sync_forever_ah.py
"""
from __future__ import annotations

import json
import re
import time
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

WEB_ROOT = Path(__file__).resolve().parent.parent
AH_JS = WEB_ROOT / "data" / "ah-prices.js"
AH_JSON = WEB_ROOT / "data" / "ah-live.json"
API_BASE = "https://forever-ah.com/v1"
BATCH_SIZE = 90
REQ_DELAY_S = 1.35

# Mapeo oficial verificado contra Blizzard Game Data API / Forever AH:
# house_id 110 = Alliance PvP, 111 = Alliance Normal (PvE), 113 = Horde PvP, 114 = Horde Normal (PvE)
FOREVER_HOUSES = {
    "us_pvp_a": (2, "Forever AH · US PvP Alliance"),
    "us_norm_a": (3, "Forever AH · US PvE Alliance"),
    "us_pvp_h": (5, "Forever AH · US PvP Horde"),
    "us_norm_h": (6, "Forever AH · US PvE Horde"),
    "eu_pvp_a": (18, "Forever AH · EU PvP Alliance"),
    "eu_norm_a": (19, "Forever AH · EU PvE Alliance"),
    "eu_pvp_h": (21, "Forever AH · EU PvP Horde"),
    "eu_norm_h": (22, "Forever AH · EU PvE Horde"),
}


def extract_target_ids() -> list[int]:
    ids: set[int] = set()
    cpath = WEB_ROOT / "data" / "consumables.js"
    if cpath.exists():
        txt = cpath.read_text(encoding="utf-8")
        ids.update(int(x) for x in re.findall(r'\bid["\']?\s*:\s*(\d{2,7})\b', txt))
    epath = WEB_ROOT / "data" / "enchants.js"
    if epath.exists():
        txt = epath.read_text(encoding="utf-8")
        # Solo reactivos/miras/contrapesos dentro de ENCHANT_REAGENTS y armas con boe: true
        rm = re.search(r"export const ENCHANT_REAGENTS = \{(.*?)\n\};", txt, re.S)
        if rm:
            ids.update(int(x) for x in re.findall(r'\bid["\']?\s*:\s*(\d{2,7})\b', rm.group(1)))
        for line in txt.splitlines():
            if "W(" in line and "boe: true" in line:
                wm = re.search(r"\bW\(\s*(\d{2,7})\s*,", line)
                am = re.search(r"\bahId:\s*(\d{2,7})\b", line)
                if am:
                    ids.add(int(am.group(1)))
                elif wm:
                    ids.add(int(wm.group(1)))
    return sorted(ids)


def fetch_json(url: str) -> dict:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "DaftPlay-GuiasWoWForever/1.0 (+https://daft20.github.io/guias-wow-forever/)",
            "Accept": "application/json",
        },
    )
    delays = (4, 8, 15)
    for attempt in range(len(delays) + 1):
        try:
            with urllib.request.urlopen(req, timeout=25) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            if exc.code in (429, 500, 502, 503, 504) and attempt < len(delays):
                wait_s = delays[attempt]
                retry_after = exc.headers.get("Retry-After") if exc.headers else None
                if retry_after and retry_after.isdigit():
                    wait_s = max(wait_s, min(30, int(retry_after)))
                print(f"  WARN HTTP {exc.code} en {url}; reintentando en {wait_s}s...")
                time.sleep(wait_s)
                continue
            raise
        except Exception as exc:
            if attempt < len(delays):
                wait_s = delays[attempt]
                print(f"  WARN {exc} en {url}; reintentando en {wait_s}s...")
                time.sleep(wait_s)
                continue
            raise
    raise RuntimeError(f"No se pudo consultar {url}")


def fetch_market(house_key: int, item_ids: list[int]) -> tuple[str, dict[str, list[int]]]:
    prices: dict[str, list[int]] = {}
    updated = ""
    for i in range(0, len(item_ids), BATCH_SIZE):
        chunk = item_ids[i : i + BATCH_SIZE]
        csv = ",".join(str(x) for x in chunk)
        url = f"{API_BASE}/houses/{house_key}/market?ids={csv}&limit=200"
        data = fetch_json(url)
        if not updated:
            house_info = data.get("house") or {}
            updated = str(house_info.get("last_snapshot") or data.get("as_of") or "")
        for row in data.get("rows") or []:
            item = row.get("item") or {}
            cur = row.get("current") or {}
            iid = item.get("item_id")
            min_unit = cur.get("min_unit")
            qty = cur.get("quantity")
            if iid and isinstance(min_unit, (int, float)) and min_unit > 0:
                prices[str(int(iid))] = [int(round(min_unit)), max(1, int(qty or 1))]
        time.sleep(REQ_DELAY_S)
    if not updated:
        updated = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    return updated, prices


def main() -> None:
    if not AH_JS.exists():
        raise SystemExit(f"No existe {AH_JS}")
    ah_txt = AH_JS.read_text(encoding="utf-8")
    m = re.search(r"export const AH_MARKETS = (\{.*?\});\r?\n", ah_txt, re.S)
    if not m:
        raise SystemExit("No se pudo localizar AH_MARKETS en data/ah-prices.js")
    markets = json.loads(m.group(1))
    item_ids = extract_target_ids()
    print(f"Consultando {len(item_ids)} IDs (consumibles + materiales + armas) en 8 reinos Forever AH...")

    live_markets: dict[str, dict] = {}
    updated_count = 0
    for mkey, (house_key, label) in FOREVER_HOUSES.items():
        try:
            updated_iso, prices = fetch_market(house_key, item_ids)
            if len(prices) < 50:
                print(f"  OMITIDO {mkey} (hk={house_key}): muy pocos precios ({len(prices)}), conservando previo.")
                continue
            entry = {
                "label": label,
                "updated": updated_iso,
                "prices": prices,
            }
            markets[mkey] = entry
            live_markets[mkey] = entry
            updated_count += 1
            print(f"  OK {mkey:10} (hk={house_key:2}): {len(prices)} precios · {updated_iso}")
        except Exception as exc:
            print(f"  ERR {mkey:10} (hk={house_key:2}): {exc} — conservando snapshot previo.")

    if not updated_count:
        raise SystemExit("ERROR: ningún mercado pudo actualizarse desde forever-ah.com")

    new_js = (
        ah_txt[: m.start(1)]
        + json.dumps(markets, ensure_ascii=False, separators=(",", ":"))
        + ah_txt[m.end(1) :]
    )
    AH_JS.write_text(new_js, encoding="utf-8")

    # Escribir JSON ligero con los 8 mercados en vivo (preservando cualquier mercado que fallara temporalmente)
    merged_live: dict[str, dict] = {}
    for mkey in FOREVER_HOUSES:
        if mkey in live_markets:
            merged_live[mkey] = live_markets[mkey]
        elif mkey in markets:
            merged_live[mkey] = markets[mkey]

    payload = {
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source": "Forever AH · Blizzard Battle.net API",
        "markets": merged_live,
    }
    AH_JSON.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"LISTO: {updated_count}/8 mercados actualizados -> {AH_JS.name} y {AH_JSON.name}")


if __name__ == "__main__":
    main()
