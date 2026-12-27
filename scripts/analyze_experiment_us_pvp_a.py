"""Escáner táctico de Subasta para WoW Forever — US PvP Alliance (house_key = 2).

Diseñado con doble propósito:
  1. Preparar y recalibrar los objetivos exactos antes de grabar (presupuesto: 20g 00s 00c).
  2. Grabarse en pantalla durante el experimento como el escáner real conectado al
     historial rodante de Forever AH (data/ah-live.json + data/ah-history-8d.json).

Uso:
    python scripts/analyze_experiment_us_pvp_a.py
    python scripts/analyze_experiment_us_pvp_a.py --budget 20 --target us_pvp_a
"""
from __future__ import annotations

import argparse
import json
import math
import re
from pathlib import Path

WEB_ROOT = Path(__file__).resolve().parent.parent
AH_LIVE = WEB_ROOT / "data" / "ah-live.json"
AH_HISTORY = WEB_ROOT / "data" / "ah-history-8d.json"
CONSUMABLES_JS = WEB_ROOT / "data" / "consumables.js"
ENCHANTS_JS = WEB_ROOT / "data" / "enchants.js"

AH_CUT = 0.05  # Comisión estándar Casa de Subastas de facción (Ventormenta)

# Reactivos clave de depósito 0c en Subasta (materiales de comercio / encantamiento)
TIER1_REAGENT_IDS = [
    10940, 11083, 11137, 11176, 16204,  # Polvos
    10939, 11082, 11135, 11175, 16203,  # Esencias superiores
    10978, 11084, 11138, 11139, 11177, 11178, 14343, 14344,  # Fragmentos
    7078, 7080, 7082, 7076, 12803, 12808,  # Esencias elementales
    12811, 13926, 7909,  # Orbe de rectitud, Perla dorada, Aguamarina
]

# Consumibles PvP / Mazmorra / Raid de alta rotación (presupuesto <= 20g)
TIER1_CONSUMABLE_IDS = [
    5634,   # Free Action Potion
    2459,   # Swiftness Potion
    3387,   # Limited Invulnerability Potion
    13454,  # Greater Arcane Elixir
    13452,  # Elixir of the Mongoose
    13444,  # Major Mana Potion
    13446,  # Major Healing Potion
    9264,   # Elixir of Shadow Power
    17708,  # Elixir of Frost Power
]

# Kits de encantamiento estrella para "Packs de Pereza" (Subasta /2 Trade)
KEY_ENCHANT_KEYS = [
    "fiery_weapon",
    "boots_minor_speed",
    "striking",
    "greater_striking",
    "crusader",
    "lifestealing",
    "revelation",
    "insight",
    "recovery",
]


def fmt_g(copper: float | int | None) -> str:
    if copper is None or copper <= 0:
        return "—"
    c = int(round(copper))
    g = c // 10000
    s = (c % 10000) // 100
    cp = c % 100
    if g > 0:
        return f"{g}g {s:02d}s {cp:02d}c"
    if s > 0:
        return f"{s}s {cp:02d}c"
    return f"{cp}c"


def load_catalog() -> tuple[dict[int, dict], dict[str, dict]]:
    items: dict[int, dict] = {}
    enchants: dict[str, dict] = {}

    if CONSUMABLES_JS.exists():
        cp = CONSUMABLES_JS.read_text(encoding="utf-8")
        for var_name in ("CONSUMABLE_ITEMS", "SITUATIONAL_ITEMS", "CAMPFIRE_OBJECTS"):
            m = re.search(rf"export const {var_name} = (\[.*?\]);", cp, re.S)
            if not m:
                continue
            try:
                arr = json.loads(m.group(1))
            except Exception:
                continue
            for it in arr:
                if isinstance(it, dict) and it.get("id"):
                    iid = int(it["id"])
                    items[iid] = {
                        "name": str(it.get("en") or it.get("n") or f"Item {iid}"),
                        "es": str(it.get("n") or it.get("en") or f"Item {iid}"),
                        "kind": "consumable",
                    }

    if ENCHANTS_JS.exists():
        ep = ENCHANTS_JS.read_text(encoding="utf-8")
        rm = re.search(r"export const ENCHANT_REAGENTS = \{(.*?)\n\};", ep, re.S)
        if rm:
            for iid_s, n_es, n_en in re.findall(
                r"(\d+):\s*\{[^}]*?n:\s*'([^']+)'[^}]*?en:\s*'([^']+)'", rm.group(1)
            ):
                iid = int(iid_s)
                items[iid] = {"name": n_en, "es": n_es, "kind": "reagent"}

        cm = re.search(r"export const ENCHANTS_CATALOG = \{(.*?)\n\};", ep, re.S)
        if cm:
            body = cm.group(1)
            for k in KEY_ENCHANT_KEYS:
                bm = re.search(rf"^  {k}:\s*\{{(.*?)\n  \}},?", body, re.S | re.M)
                if not bm:
                    continue
                blk = bm.group(1)
                n_en = re.search(r"en:\s*'([^']+)'", blk)
                n_es = re.search(r"n:\s*'([^']+)'", blk)
                rg = re.search(r"reagents:\s*(\[[^\]]*\])", blk)
                reagents: list[tuple[int, int]] = []
                if rg:
                    for rid, rqty in re.findall(r"id:\s*(\d+)\s*,\s*qty:\s*(\d+)", rg.group(1)):
                        reagents.append((int(rid), int(rqty)))
                if reagents:
                    enchants[k] = {
                        "en": n_en.group(1) if n_en else k,
                        "es": n_es.group(1) if n_es else k,
                        "reagents": reagents,
                    }

        # Armas BoE
        for line in ep.splitlines():
            if "W(" in line and "boe: true" in line:
                wm = re.search(r"\bW\(\s*(\d{2,7})\s*,\s*'([^']+)'\s*,\s*'([^']+)'", line)
                am = re.search(r"\bahId:\s*(\d{2,7})\b", line)
                if wm:
                    iid = int(am.group(1)) if am else int(wm.group(1))
                    if iid not in items:
                        items[iid] = {"name": wm.group(3), "es": wm.group(2), "kind": "weapon_boe"}

    return items, enchants


def print_header(title: str) -> None:
    bar = "=" * 92
    print(f"\n{bar}\n{title}\n{bar}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Escáner táctico AH WoW Forever (US PvP Alliance).")
    parser.add_argument("--budget", type=float, default=20.0, help="Presupuesto inicial en oro (default: 20)")
    parser.add_argument("--target", default="us_pvp_a", help="Clave del mercado objetivo (default: us_pvp_a)")
    args = parser.parse_args()

    budget_c = int(round(args.budget * 10000))
    target = args.target

    if not AH_LIVE.exists():
        raise SystemExit(f"No existe {AH_LIVE}. Ejecuta primero: python scripts/sync_forever_ah.py")

    live_data = json.loads(AH_LIVE.read_text(encoding="utf-8"))
    markets = live_data.get("markets") or {}
    if target not in markets:
        raise SystemExit(f"Mercado '{target}' no encontrado en {AH_LIVE.name}")

    target_m = markets[target]
    prices: dict[str, list[int]] = target_m.get("prices") or {}
    pve_a_prices: dict[str, list[int]] = (markets.get("us_norm_a") or {}).get("prices") or {}
    pvp_h_prices: dict[str, list[int]] = (markets.get("us_pvp_h") or {}).get("prices") or {}

    snapshots: list[dict] = []
    if AH_HISTORY.exists():
        try:
            hist_data = json.loads(AH_HISTORY.read_text(encoding="utf-8"))
            snapshots = hist_data.get("snapshots") or []
        except Exception:
            snapshots = []

    items, enchants = load_catalog()

    # ── BLOQUE 1: Estado del Mercado + Volatilidad / Brechas ─────────────────────
    print_header(f"ESCANER TACTICO FOREVER AH · {target_m.get('label', target)} (Presupuesto: {fmt_g(budget_c)})")
    print(f"Snapshot en vivo : {target_m.get('updated', '?')}  |  Generado: {live_data.get('generatedAt', '?')}")
    print(f"Items con precio : {len(prices)} en {target}  |  Snapshots en ah-history-8d.json: {len(snapshots)}")
    if len(snapshots) >= 2:
        print(f"Ventana historica: {snapshots[0].get('t', '?')}  ->  {snapshots[-1].get('t', '?')}")
        # Top volatilidad (min vs max histórico dentro de us_pvp_a)
        vol_rows = []
        for iid_s, cur in prices.items():
            series = []
            for sn in snapshots:
                mp = (sn.get("m") or {}).get(target) or {}
                if iid_s in mp and isinstance(mp[iid_s], list) and mp[iid_s][0] > 0:
                    series.append(mp[iid_s][0])
            if len(series) >= 2:
                mn, mx = min(series), max(series)
                if mn > 0 and mx > mn:
                    spread_pct = ((mx - mn) / mn) * 100.0
                    if cur[0] <= budget_c // 2:
                        vol_rows.append((spread_pct, int(iid_s), mn, mx, cur[0], cur[1]))
        vol_rows.sort(reverse=True)
        print("\nTop 8 mayor volatilidad historica en US PvP Alliance (min vs max acumulado):")
        if vol_rows:
            for pct, iid, mn, mx, cur_p, qty in vol_rows[:8]:
                nm = items.get(iid, {}).get("name", f"Item {iid}")
                print(
                    f"  {nm:<32} min {fmt_g(mn):>11} | max {fmt_g(mx):>11} | hoy {fmt_g(cur_p):>11} "
                    f"| rango +{pct:5.1f}% | stock {qty}"
                )
        else:
            print("  (Sin variaciones aún entre snapshots; se llenará automáticamente cada 3h.)")
    else:
        print("Ventana historica: Snapshot #1 capturado hoy (GitHub Actions guardara uno nuevo cada 3h).")
        # Brechas frente a US PvE Alliance y US PvP Horde para orientar día 1
        gaps = []
        for iid_s, cur in prices.items():
            iid = int(iid_s)
            if items.get(iid, {}).get("kind") not in ("reagent", "consumable"):
                continue
            p_cur, q_cur = cur[0], cur[1]
            if p_cur > budget_c // 2 or p_cur < 1500:
                continue
            p_pve = pve_a_prices.get(iid_s, [0])[0]
            p_h = pvp_h_prices.get(iid_s, [0])[0]
            ref = p_pve or p_h
            if ref > 0:
                diff_pct = ((ref - p_cur) / p_cur) * 100.0
                if abs(diff_pct) >= 15.0:
                    gaps.append((diff_pct, iid, p_cur, p_pve, p_h, q_cur))
        gaps.sort(reverse=True)
        print("\nTop 10 brechas vs US PvE Alliance / US PvP Horde (pista de items subvalorados hoy):")
        print(f"  {'ITEM':<32} {'US PvP A':>11} {'US PvE A':>11} {'US PvP H':>11} {'DIF':>8} {'STOCK':>6}")
        for diff, iid, pc, ppve, ph, qty in gaps[:10]:
            nm = items.get(iid, {}).get("name", f"Item {iid}")
            print(f"  {nm:<32} {fmt_g(pc):>11} {fmt_g(ppve):>11} {fmt_g(ph):>11} {diff:+7.1f}% {qty:>6}")

    # ── BLOQUE 2: NIVEL 1 — Reactivos 0c depósito & Consumibles rápidos ──────────
    print_header("NIVEL 1 — REACTIVOS DE ENCANTAMIENTO (DEPOSITO 0c) Y CONSUMIBLES RAPIDOS")
    print(f"  {'TIPO':<9} {'ITEM':<32} {'PRECIO/U':>11} {'STOCK':>6} {'UNID/20g':>9} {'VS PvE-A':>9}")
    print("  " + "-" * 84)
    for label, id_list in (("REACTIVO", TIER1_REAGENT_IDS), ("CONSUM.", TIER1_CONSUMABLE_IDS)):
        for iid in id_list:
            row = prices.get(str(iid))
            if not row:
                continue
            pu, qty = row[0], row[1]
            if pu > budget_c:
                continue
            nm = items.get(iid, {}).get("name", f"Item {iid}")
            can_buy = budget_c // pu
            pve_row = pve_a_prices.get(str(iid))
            vs_pve = f"{((pu - pve_row[0]) / pve_row[0]) * 100:+.0f}%" if pve_row and pve_row[0] > 0 else "—"
            print(f"  {label:<9} {nm:<32} {fmt_g(pu):>11} {qty:>6} {can_buy:>9} {vs_pve:>9}")

    # ── BLOQUE 3: NIVEL 2 — Costo Real de Kits Exactos ("Packs de Pereza") ───────
    print_header("NIVEL 2 — KITS EXACTOS DE ENCANTAMIENTO (COSTO REAL vs VENTA +25% / +40% NETO)")
    print(f"  {'ENCANTAMIENTO':<28} {'COSTO MATS':>12} {'P. VENTA +25%':>14} {'P. VENTA +40%':>14} {'ENTRA EN 20g'}")
    print("  " + "-" * 84)
    for k in KEY_ENCHANT_KEYS:
        enc = enchants.get(k)
        if not enc:
            continue
        total_c = 0
        missing = []
        mat_desc = []
        for rid, rqty in enc["reagents"]:
            rrow = prices.get(str(rid))
            rname = items.get(rid, {}).get("name", str(rid))
            if not rrow or rrow[0] <= 0:
                missing.append(rname)
                continue
            total_c += rrow[0] * rqty
            mat_desc.append(f"{rqty}x {rname} ({fmt_g(rrow[0])})")
        if missing:
            print(f"  {enc['en'][:28]:<28} {'(sin stock)':>12} — falta: {', '.join(missing)}")
            continue
        # Precio necesario en AH para ganar +25% o +40% NETO después del 5% de comisión
        sell_25 = int(math.ceil((total_c * 1.25) / (1.0 - AH_CUT)))
        sell_40 = int(math.ceil((total_c * 1.40) / (1.0 - AH_CUT)))
        fits = "SI" if total_c <= budget_c else "NO (>20g)"
        print(f"  {enc['en'][:28]:<28} {fmt_g(total_c):>12} {fmt_g(sell_25):>14} {fmt_g(sell_40):>14} {fits}")
        print(f"      Mats: {' + '.join(mat_desc)}")

    # ── BLOQUE 4: NIVEL 3 — Candidatos "Operación Pinza / Cebo Anti-Undercut" ────
    print_header("NIVEL 3 — CANDIDATOS 'OPERACION PINZA / CEBO -35%' (CON TU AMIGO EN DISCORD)")
    print("  Filtro: stock 5..60 | precio 25s..4g 00s | reactivos o consumibles de alta rotacion")
    print(f"  {'ITEM':<32} {'PRECIO/U':>11} {'CEBO -35%':>11} {'STOCK':>6} {'VALOR POOL':>12} {'COMPRAS c/20g'}")
    print("  " + "-" * 86)
    pinza_rows = []
    priority_set = set(TIER1_REAGENT_IDS) | set(TIER1_CONSUMABLE_IDS)
    for iid in sorted(priority_set):
        row = prices.get(str(iid))
        if not row:
            continue
        pu, qty = row[0], row[1]
        if 5 <= qty <= 60 and 2500 <= pu <= 40000:
            nm = items.get(iid, {}).get("name", f"Item {iid}")
            bait = int(round(pu * 0.65))
            buyable_at_bait = budget_c // bait if bait > 0 else 0
            pool_val = pu * qty
            pinza_rows.append((qty, pool_val, nm, pu, bait, buyable_at_bait))
    # Respaldo: ampliar al catálogo completo de reactivos/consumibles/miras si TIER1 está muy líquido
    if not pinza_rows:
        for iid_s, row in prices.items():
            iid = int(iid_s)
            meta = items.get(iid) or {}
            if meta.get("kind") not in ("reagent", "consumable"):
                continue
            pu, qty = row[0], row[1]
            if 5 <= qty <= 60 and 2500 <= pu <= 40000:
                nm = meta.get("name", f"Item {iid}")
                bait = int(round(pu * 0.65))
                buyable_at_bait = budget_c // bait if bait > 0 else 0
                pool_val = pu * qty
                pinza_rows.append((qty, pool_val, nm, pu, bait, buyable_at_bait))
        if pinza_rows:
            print("  (TIER1 muy líquido hoy -> mostrando respaldo en todo el catálogo activo)")
    # Ordenar por menor stock primero (más fácil de controlar con 20g + amigo)
    pinza_rows.sort(key=lambda r: (r[0], r[1]))
    if pinza_rows:
        for qty, pool_val, nm, pu, bait, buy_cnt in pinza_rows[:12]:
            print(
                f"  {nm:<32} {fmt_g(pu):>11} {fmt_g(bait):>11} {qty:>6} {fmt_g(pool_val):>12} "
                f"{buy_cnt:>4} uds max"
            )
    else:
        print("  (Ningún ítem prioritario cumple stock 5..60 hoy; revisar el 3 de enero.)")

    print("\n  Regla de Oro Nivel 3: Publicar x1 unidad de CEBO a -35% SOLO cuando un rival")
    print("  haga undercut instantaneo; tu amigo vigila la busqueda lista y compra el stack")
    print("  entero si el rival iguala sin leer. Si nadie cae en 4 min, cancelar (0c en reactivos).\n")


if __name__ == "__main__":
    main()
