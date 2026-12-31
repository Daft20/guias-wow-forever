"""Sincroniza precios locales de Auctionator.lua (WoW Forever) dentro de data/ah-prices.js.

Uso:
    python scripts/sync_auctionator.py
"""
import json
import re
import struct
from datetime import datetime, timezone
from pathlib import Path

WEB_ROOT = Path(__file__).resolve().parent.parent
AH_JS = WEB_ROOT / "data" / "ah-prices.js"
WOW_WTF = Path(r"C:\Program Files (x86)\World of Warcraft\_forever_\WTF\Account")
REALM_KEYS = {
    "PvE Horde": "daft_pve_h",
    "PvP Alliance": "daft_pvp_a",
    "PvP Horde": "daft_pvp_h",
    "PvE Alliance": "daft_pve_a",
}


def decode_lua_str(s: str) -> bytes:
    out = bytearray()
    i, n = 0, len(s)
    esc = {'n': 10, 'r': 13, 't': 9, 'a': 7, 'b': 8, 'f': 12, 'v': 11, '\\': 92, '"': 34, "'": 39}
    while i < n:
        ch = s[i]
        if ch == '\\' and i + 1 < n:
            nxt = s[i + 1]
            if nxt in esc:
                out.append(esc[nxt]); i += 2
            elif nxt == '\n':
                out.append(10); i += 2
            elif nxt.isdigit():
                j = i + 1
                while j < min(i + 4, n) and s[j].isdigit():
                    j += 1
                out.append(int(s[i + 1:j])); i = j
            else:
                out.append(ord(nxt)); i += 2
        else:
            out.append(ord(ch)); i += 1
    return bytes(out)


def cbor_read(buf: bytes, pos: int = 0):
    b = buf[pos]; pos += 1
    mt, ai = b >> 5, b & 0x1f
    if ai < 24: val = ai
    elif ai == 24: val = buf[pos]; pos += 1
    elif ai == 25: val = struct.unpack('>H', buf[pos:pos + 2])[0]; pos += 2
    elif ai == 26: val = struct.unpack('>I', buf[pos:pos + 4])[0]; pos += 4
    elif ai == 27: val = struct.unpack('>Q', buf[pos:pos + 8])[0]; pos += 8
    elif ai == 31: val = None
    else: raise ValueError(f"bad ai {ai}")

    if mt == 0: return val, pos
    if mt == 1: return -1 - val, pos
    if mt == 2: return buf[pos:pos + val], pos + val
    if mt == 3: return buf[pos:pos + val].decode('utf-8', 'replace'), pos + val
    if mt == 4:
        arr = []
        if val is None:
            while buf[pos] != 0xff:
                v, pos = cbor_read(buf, pos); arr.append(v)
            return arr, pos + 1
        for _ in range(val):
            v, pos = cbor_read(buf, pos); arr.append(v)
        return arr, pos
    if mt == 5:
        d = {}
        if val is None:
            while buf[pos] != 0xff:
                k, pos = cbor_read(buf, pos); v, pos = cbor_read(buf, pos); d[k] = v
            return d, pos + 1
        for _ in range(val):
            k, pos = cbor_read(buf, pos); v, pos = cbor_read(buf, pos); d[k] = v
        return d, pos
    if mt == 6: return cbor_read(buf, pos)
    if ai == 20: return False, pos
    if ai == 21: return True, pos
    if ai == 22: return None, pos
    return val, pos


def extract_target_ids():
    ids = set()
    for fname in ("consumables.js", "enchants.js", "professions.js", "gold-farms.js", "ruta60.js"):
        fpath = WEB_ROOT / "data" / fname
        if fpath.exists():
            txt = fpath.read_text(encoding="utf-8")
            ids.update(int(x) for x in re.findall(r'\bid["\']?\s*:\s*(\d{2,7})\b', txt))
            ids.update(int(x) for x in re.findall(r'\bfallbackId["\']?\s*:\s*(\d{2,7})\b', txt))
            ids.update(int(x) for x in re.findall(r'\bahId["\']?\s*:\s*(\d{2,7})\b', txt))
            ids.update(int(x) for x in re.findall(r'\boutputId["\']?\s*:\s*(\d{2,7})\b', txt))
            ids.update(int(x) for x in re.findall(r'\btrapCompareId["\']?\s*:\s*(\d{2,7})\b', txt))
            if fname == "enchants.js":
                ids.update(int(x) for x in re.findall(r'\bW\(\s*(\d{2,7})\s*,', txt))
            if fname == "professions.js":
                pm = re.search(r"export const PROFESSION_EXTRA_AH_IDS = \[(.*?)\];", txt, re.S)
                if pm:
                    ids.update(int(x) for x in re.findall(r"\b(\d{2,7})\b", pm.group(1)))
    return ids


def main():
    if not AH_JS.exists():
        raise SystemExit(f"No existe {AH_JS}")
    ah_txt = AH_JS.read_text(encoding="utf-8")
    m = re.search(r"export const AH_MARKETS = (\{.*?\});\r?\n", ah_txt, re.S)
    if not m:
        raise SystemExit("No se pudo localizar AH_MARKETS en data/ah-prices.js")
    markets = json.loads(m.group(1))
    target_ids = extract_target_ids()
    if not WOW_WTF.exists():
        print("No se encontro carpeta WTF de WoW Forever.")
        return

    updated_any = 0
    for lua_file in sorted(WOW_WTF.rglob("Auctionator.lua")):
        if lua_file.stat().st_size < 1000:
            continue
        raw_txt = lua_file.read_text(encoding="latin1", errors="ignore")
        db_pos = raw_txt.find("AUCTIONATOR_PRICE_DATABASE")
        if db_pos == -1:
            continue
        sub = raw_txt[db_pos:]
        mtime_iso = datetime.fromtimestamp(lua_file.stat().st_mtime, tz=timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        for rm in re.finditer(r'\["([^"]+)"\]\s*=\s*\{', sub):
            realm = rm.group(1)
            key = REALM_KEYS.get(realm)
            if not key:
                continue
            chunk = sub[rm.end():rm.end() + 2600000]
            nxt = re.search(r'\n\["[^"]+"\]\s*=\s*\{', chunk)
            if nxt:
                chunk = chunk[:nxt.start()]
            decoded = {}
            for sm in re.finditer(r'"((?:[^"\\]|\\.)*)"', chunk, re.S):
                sval = sm.group(1)
                if len(sval) < 20:
                    continue
                try:
                    obj, _ = cbor_read(decode_lua_str(sval), 0)
                    if isinstance(obj, dict):
                        decoded.update(obj)
                except Exception:
                    pass
            prices = {}
            for k, v in decoded.items():
                ks = k.decode("ascii", "ignore") if isinstance(k, (bytes, bytearray)) else str(k)
                if not ks.isdigit():
                    continue
                iid = int(ks)
                if iid not in target_ids or not isinstance(v, dict):
                    continue
                mp = v.get(b"m") if b"m" in v else v.get("m")
                if not isinstance(mp, (int, float)) or mp <= 0:
                    continue
                avail = v.get(b"a") if b"a" in v else v.get("a")
                stock = 1
                if isinstance(avail, dict) and avail:
                    try:
                        latest = max(avail.keys(), key=lambda dk: int(dk.decode("ascii", "ignore") if isinstance(dk, (bytes, bytearray)) else str(dk)))
                        stock = max(1, int(avail[latest]))
                    except Exception:
                        stock = 1
                prices[str(iid)] = [int(round(mp)), stock]
            if prices:
                prev = markets.get(key)
                if not prev or mtime_iso >= prev.get("updated", "") or len(prices) >= len(prev.get("prices", {})):
                    markets[key] = {"label": f"Auctionator Local · {realm}", "updated": mtime_iso, "prices": prices}
                    print(f"ACTUALIZADO {key} ({realm}): {len(prices)} precios ({mtime_iso})")
                    updated_any += 1

    if updated_any:
        new_js = ah_txt[:m.start(1)] + json.dumps(markets, ensure_ascii=False, separators=(",", ":")) + ah_txt[m.end(1):]
        AH_JS.write_text(new_js, encoding="utf-8")
        print(f"OK: {updated_any} mercados locales guardados en {AH_JS}")
    else:
        print("Sin cambios en Auctionator.lua local.")


if __name__ == "__main__":
    main()
