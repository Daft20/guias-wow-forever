#!/usr/bin/env python3
"""
Generador SEO estático para Guías WoW Forever (GitHub Pages).
Carga los módulos ESM reales mediante Node para garantizar fidelidad 100%,
limpia HTML crudo de data/guides-full/*.json, evita títulos duplicados y
descripciones cortadas, añade Clarity + GoatCounter (con guard isLocal)
y genera páginas ricas en contenido + sitemap.xml válido.

Uso:
  python scripts/build_seo.py
"""

from __future__ import annotations

import datetime as dt
import html
import json
import re
import subprocess
import unicodedata
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
BASE_URL = "https://daft20.github.io/guias-wow-forever"
TODAY = dt.date.today().isoformat()

STAT_LABELS = {
    "str": "Fuerza",
    "agi": "Agilidad",
    "sta": "Aguante",
    "int": "Intelecto",
    "spi": "Espíritu",
    "ap": "Poder de ataque",
    "map": "Poder de ataque",
    "sp": "Poder con hechizos",
    "heal": "Poder de sanación",
    "crit": "% Crítico",
    "scrit": "% Crítico con hechizos",
    "mp5": "MP5",
    "hp5": "HP5",
    "armor": "Armadura",
    "health": "Salud",
    "mana": "Maná",
    "wdmg": "Daño de arma",
    "pdmg": "Daño físico",
}


def slugify(text: str) -> str:
    norm = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode("ascii")
    norm = re.sub(r"[^a-zA-Z0-9]+", "-", norm).strip("-").lower()
    return norm or "item"


def clean_plain_text(raw: Any) -> str:
    if raw is None:
        return ""
    txt = str(raw)
    txt = re.sub(r"<br\s*/?>", " ", txt, flags=re.IGNORECASE)
    txt = re.sub(r"<[^>]+>", "", txt)
    txt = html.unescape(txt)
    txt = re.sub(r"\s+", " ", txt).strip()
    return txt


def esc(val: Any) -> str:
    return html.escape(clean_plain_text(val), quote=True)


def esc_raw(val: Any) -> str:
    """Escapa texto literal preservando saltos de línea (ideal para bloques <pre>)."""
    return html.escape(str(val or ""), quote=True)


def build_guide_title(g_title: str) -> str:
    t = clean_plain_text(g_title)
    if re.search(r"1\s*[–-]\s*60", t):
        return f"Guía {t} · WoW Forever | DaftPlay"
    return f"Guía {t} (1–60) · WoW Forever | DaftPlay"


def truncate_meta(text: str, limit: int = 156) -> str:
    cleaned = clean_plain_text(text)
    if len(cleaned) <= limit:
        return cleaned
    cut = cleaned[: limit - 1]
    if " " in cut:
        cut = cut.rsplit(" ", 1)[0]
    cut = cut.rstrip(" ,;:-–—.")
    return cut + "…"


def format_item_stats(item: dict[str, Any]) -> str:
    fx = clean_plain_text(item.get("fx") or "")
    if fx:
        return fx
    stats = item.get("s") or {}
    if not isinstance(stats, dict):
        return ""
    parts: list[str] = []
    for k, v in stats.items():
        if k == "school" and isinstance(v, list) and len(v) == 2:
            parts.append(f"+{v[1]} daño de {v[0]}")
        elif isinstance(v, (int, float)):
            label = STAT_LABELS.get(k, k)
            parts.append(f"+{v} {label}")
    return " · ".join(parts)


def load_all_data() -> dict[str, Any]:
    js = (
        "import { GUIDES } from './data/guides.js';"
        "import { DUNGEONS } from './data/dungeons.js';"
        "import { CONSUMABLE_ITEMS, CAMPFIRE_TENT, CAMPFIRE_OBJECTS, CAMPFIRE_BLUEPRINTS } from './data/consumables.js';"
        "import { ENCHANTS_CATALOG, FOREVER_RACES, CLASS_WEAPON_ENCHANT_PLANS } from './data/enchants.js';"
        "import { FOREVER_HOTFIXES } from './data/hotfixes.js';"
        "import { UNIVERSAL_MACROS } from './data/macros-bilingual.js';"
        "import { GOLD_FARM_ORDER, GOLD_FARM_CLASSES, CLASSIC_MYTHS, LOCKOUT_FILLERS } from './data/gold-farms.js';"
        "import { LEGACY_TREES, LEGACY_PRESETS, LEGACY_FAST_STEPS, LEGACY_REWARD_TRACK } from './data/legacy.js';"
        "process.stdout.write(JSON.stringify({"
        "GUIDES, DUNGEONS, CONSUMABLE_ITEMS, CAMPFIRE_TENT, CAMPFIRE_OBJECTS, CAMPFIRE_BLUEPRINTS, ENCHANTS_CATALOG, FOREVER_RACES, CLASS_WEAPON_ENCHANT_PLANS, FOREVER_HOTFIXES, UNIVERSAL_MACROS, GOLD_FARM_ORDER, GOLD_FARM_CLASSES, CLASSIC_MYTHS, LOCKOUT_FILLERS, LEGACY_TREES, LEGACY_PRESETS, LEGACY_FAST_STEPS, LEGACY_REWARD_TRACK"
        "}));"
    )
    proc = subprocess.run(
        ["node", "--input-type=module", "-e", js],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(proc.stdout)


def render_shell(
    *,
    title: str,
    description: str,
    canonical: str,
    rel_root: str,
    body_html: str,
    json_ld: list[dict[str, Any]],
    keywords: str = "",
) -> str:
    clean_title = clean_plain_text(title)
    clean_desc = truncate_meta(description, 158)
    ld_scripts = "\n".join(
        f'  <script type="application/ld+json">{json.dumps(obj, ensure_ascii=False)}</script>'
        for obj in json_ld
    )
    kw_tag = f'\n  <meta name="keywords" content="{esc(keywords)}" />' if keywords else ""
    return f"""<!doctype html>
<html lang="es" data-theme="dark">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{html.escape(clean_title, quote=True)}</title>
  <meta name="description" content="{html.escape(clean_desc, quote=True)}" />{kw_tag}
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <meta name="author" content="DaftPlay" />
  <link rel="canonical" href="{html.escape(canonical, quote=True)}" />
  <meta property="og:type" content="article" />
  <meta property="og:locale" content="es_ES" />
  <meta property="og:site_name" content="DaftPlay · Guías WoW Forever" />
  <meta property="og:title" content="{html.escape(clean_title, quote=True)}" />
  <meta property="og:description" content="{html.escape(clean_desc, quote=True)}" />
  <meta property="og:url" content="{html.escape(canonical, quote=True)}" />
  <meta property="og:image" content="{BASE_URL}/assets/arte/masthead.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{html.escape(clean_title, quote=True)}" />
  <meta name="twitter:description" content="{html.escape(clean_desc, quote=True)}" />
  <link rel="icon" type="image/png" href="{rel_root}assets/arte/forever-emblema.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
{ld_scripts}
  <style>
    :root {{
      --bg: #070b12;
      --surface: #0f1623;
      --border: rgba(255,255,255,0.10);
      --text: #e8eef7;
      --muted: #9aa7bc;
      --gold: #f5b942;
      --accent: #3fc7eb;
    }}
    * {{ box-sizing: border-box; }}
    body {{
      margin: 0;
      font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      background: radial-gradient(circle at 20% 0%, #101b2e 0%, var(--bg) 52%);
      color: var(--text);
      line-height: 1.6;
    }}
    a {{ color: var(--accent); text-decoration: none; }}
    a:hover {{ text-decoration: underline; }}
    .nav {{
      position: sticky; top: 0; z-index: 10;
      background: rgba(7,11,18,0.88);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
    }}
    .nav-inner {{
      max-width: 1040px; margin: 0 auto; padding: 12px 18px;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
    }}
    .brand {{
      display: inline-flex; align-items: center; gap: 10px;
      font-family: "Cinzel", serif; font-weight: 800; color: #fff; font-size: 16px;
    }}
    .brand img {{ width: 28px; height: 28px; border-radius: 6px; }}
    .nav-links {{ display: flex; flex-wrap: wrap; gap: 12px; font-size: 13px; font-weight: 600; }}
    .nav-links a {{ color: var(--muted); }}
    .nav-links a:hover {{ color: #fff; text-decoration: none; }}
    .wrap {{ max-width: 1040px; margin: 0 auto; padding: 28px 18px 60px; }}
    .crumbs {{ font-size: 13px; color: var(--muted); margin-bottom: 14px; }}
    .hero {{
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 18px; padding: 26px; margin-bottom: 24px;
    }}
    .pills {{ display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }}
    .pill {{
      font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 999px;
      background: rgba(255,255,255,0.06); border: 1px solid var(--border); color: #dbe7f5;
    }}
    .pill-gold {{ background: rgba(245,185,66,0.14); border-color: rgba(245,185,66,0.35); color: var(--gold); }}
    h1 {{ font-family: "Cinzel", serif; font-size: clamp(24px, 3.6vw, 38px); line-height: 1.18; margin: 6px 0 12px; }}
    h2 {{ font-family: "Cinzel", serif; font-size: 21px; margin: 26px 0 10px; color: #fff; }}
    h3 {{ font-size: 16px; margin: 16px 0 6px; color: #e2ecf8; }}
    .lead {{ font-size: 16px; color: #c7d4e6; margin: 0 0 18px; }}
    .cta-row {{ display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }}
    .cta {{
      display: inline-flex; align-items: center; gap: 8px;
      background: linear-gradient(135deg, #f5b942, #d8901d);
      color: #141008; font-weight: 800; font-size: 14px;
      padding: 12px 18px; border-radius: 12px;
      box-shadow: 0 8px 24px rgba(245,185,66,0.22);
    }}
    .cta:hover {{ text-decoration: none; filter: brightness(1.06); }}
    .cta-sec {{
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(255,255,255,0.06); border: 1px solid var(--border);
      color: #fff; font-weight: 700; font-size: 14px;
      padding: 12px 16px; border-radius: 12px;
    }}
    .cta-sec:hover {{ border-color: var(--accent); text-decoration: none; }}
    .card {{
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 14px; padding: 18px 20px; margin-bottom: 14px;
    }}
    .card h2 {{ margin-top: 0; font-size: 19px; }}
    .card ul {{ margin: 8px 0 0; padding-left: 18px; }}
    .card li {{ margin-bottom: 8px; }}
    .grid {{
      display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 12px;
    }}
    .grid a.item, .grid div.item {{
      display: block; background: var(--surface); border: 1px solid var(--border);
      border-radius: 12px; padding: 14px; color: var(--text);
    }}
    .grid a.item:hover {{ border-color: var(--gold); text-decoration: none; }}
    .item-title {{ font-weight: 800; font-size: 15px; margin-bottom: 4px; color: #fff; }}
    .item-meta {{ font-size: 12px; color: var(--muted); }}
    .item-desc {{ font-size: 13px; color: #c9d5e6; margin: 6px 0 0; }}
    .macro-pair {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; }}
    .macro-label {{ font-size: 12px; font-weight: 700; color: var(--gold); margin: 4px 0; }}
    pre {{
      background: #0a101a; border: 1px solid var(--border); border-radius: 10px;
      padding: 12px; overflow-x: auto; font-size: 13px; color: #d6e4f7; margin: 0 0 10px;
    }}
    .note-box {{
      border-left: 3px solid var(--gold); padding: 10px 14px; margin: 10px 0 0;
      background: rgba(245,185,66,0.08); border-radius: 8px; font-size: 14px; color: #f6e7c4;
    }}
    footer {{
      border-top: 1px solid var(--border); margin-top: 40px; padding-top: 18px;
      font-size: 13px; color: var(--muted); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px;
    }}
  </style>
  <script type="text/javascript">
    (function () {{
      var isLocal = /^(localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(location.hostname) || location.protocol === 'file:';
      if (isLocal) return;
      (function(c,l,a,r,i,t,y){{
        c[a]=c[a]||function(){{(c[a].q=c[a].q||[]).push(arguments)}};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      }})(window, document, "clarity", "script", "zozv9k2oqk");
      var gc = document.createElement('script');
      gc.setAttribute('data-goatcounter', 'https://daft.goatcounter.com/count');
      gc.async = true;
      gc.src = '//gc.zgo.at/count.js';
      document.head.appendChild(gc);
    }})();
  </script>
</head>
<body>
  <nav class="nav">
    <div class="nav-inner">
      <a class="brand" href="{rel_root}">
        <img src="{rel_root}assets/arte/forever-emblema.png" alt="DaftPlay" />
        <span>DAFTPLAY · WoW Forever</span>
      </a>
      <div class="nav-links">
        <a href="{rel_root}">Inicio</a>
        <a href="{rel_root}oro-60/">Oro Nv. 60</a>
        <a href="{rel_root}legado/">Legado (16)</a>
        <a href="{rel_root}consumibles/">Consumibles</a>
        <a href="{rel_root}encantamientos/">Encantamientos</a>
        <a href="{rel_root}mazmorras/">Mazmorras</a>
        <a href="{rel_root}talentos/">Talentos</a>
        <a href="{rel_root}macros/">Macros</a>
        <a href="{rel_root}hotfixes/">Hotfixes</a>
      </div>
    </div>
  </nav>
  <main class="wrap">
{body_html}
    <footer>
      <span>Guías WoW Forever en Español · DaftPlay · Parche 1.60.1</span>
      <span><a href="{rel_root}">Ver app interactiva completa</a> · <a href="https://www.youtube.com/@daftplay-1" rel="noopener">YouTube</a></span>
    </footer>
  </main>
</body>
</html>
"""


def extract_guide_sections(guide_id: str, max_sections: int = 12) -> list[tuple[str, list[str]]]:
    p = ROOT / "data" / "guides-full" / f"{guide_id}.json"
    if not p.exists():
        return []
    try:
        data = json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return []
    if not isinstance(data, list):
        return []
    out: list[tuple[str, list[str]]] = []
    for sec in data[:max_sections]:
        if not isinstance(sec, dict):
            continue
        title = clean_plain_text(sec.get("title") or "")
        lines: list[str] = []
        for blk in sec.get("blocks") or []:
            if not isinstance(blk, dict):
                continue
            btype = blk.get("type")
            if btype == "line":
                txt = clean_plain_text(blk.get("plain") or blk.get("rich") or "")
                if txt and len(txt) > 12:
                    lines.append(txt)
            elif btype == "table":
                rows = blk.get("rows") or []
                for r in rows[:8]:
                    if isinstance(r, list):
                        cells = [clean_plain_text(c) for c in r]
                        row_txt = " — ".join(c for c in cells if c)
                        if row_txt:
                            lines.append(row_txt)
            if len(lines) >= 8:
                break
        if title or lines:
            out.append((title, lines))
    return out


def build() -> None:
    data = load_all_data()
    guides: list[dict[str, Any]] = data["GUIDES"]
    dungeons: list[dict[str, Any]] = data["DUNGEONS"]
    consumables: list[dict[str, Any]] = data["CONSUMABLE_ITEMS"]
    campfire_tent: dict[str, Any] = data["CAMPFIRE_TENT"]
    campfire_objects: list[dict[str, Any]] = data["CAMPFIRE_OBJECTS"]
    campfire_blueprints: list[dict[str, Any]] = data["CAMPFIRE_BLUEPRINTS"]
    enchants_catalog: dict[str, dict[str, Any]] = data["ENCHANTS_CATALOG"]
    forever_races: dict[str, dict[str, Any]] = data["FOREVER_RACES"]
    weapon_plans: dict[str, Any] = data["CLASS_WEAPON_ENCHANT_PLANS"]
    hotfixes: list[dict[str, Any]] = data["FOREVER_HOTFIXES"]
    universal_macros: list[dict[str, Any]] = data["UNIVERSAL_MACROS"]
    gold_farm_order: list[str] = data["GOLD_FARM_ORDER"]
    gold_farm_classes: dict[str, dict[str, Any]] = data["GOLD_FARM_CLASSES"]
    classic_myths: list[dict[str, Any]] = data["CLASSIC_MYTHS"]
    lockout_fillers: list[dict[str, Any]] = data["LOCKOUT_FILLERS"]

    sitemap_urls: list[tuple[str, str, str]] = [
        (f"{BASE_URL}/", "daily", "1.0"),
    ]

    by_class: dict[str, list[dict[str, Any]]] = {}
    for g in guides:
        cls = str(g.get("clase") or "Otros")
        by_class.setdefault(cls, []).append(g)

    # 1. Páginas hub por clase (/guias/<clase>/index.html)
    for cls in sorted(by_class.keys()):
        c_slug = slugify(cls)
        c_guides = by_class[cls]
        c_url = f"{BASE_URL}/guias/{c_slug}/"
        sitemap_urls.append((c_url, "weekly", "0.9"))

        specs = sorted({clean_plain_text(g.get("spec") or "") for g in c_guides if g.get("spec")})
        cards = []
        for g in c_guides:
            gid = g["id"]
            cards.append(
                f'<a class="item" href="../{esc(gid)}/">'
                f'<div class="item-title">{esc(g.get("title"))}</div>'
                f'<div class="item-meta">{esc(g.get("raza"))} · {esc(g.get("spec"))} · {esc(g.get("faction"))}</div>'
                f'</a>'
            )

        body = f"""    <div class="crumbs"><a href="../../">Inicio</a> › Guías de {esc(cls)}</div>
    <section class="hero">
      <div class="pills">
        <span class="pill pill-gold">{len(c_guides)} guías disponibles</span>
        <span class="pill">WoW Forever · Parche 1.60.1</span>
        <span class="pill">100 % gratis en español</span>
      </div>
      <h1>Guía {esc(cls)} WoW Forever (1–60)</h1>
      <p class="lead">Todas las guías de <strong>{esc(cls)}</strong> en WoW Forever separadas por raza y especialización ({esc(", ".join(specs))}). Incluye talentos Ventana N, rotaciones, macros ES/EN, consumibles y videos.</p>
      <div class="cta-row">
        <a class="cta" href="../../#calculadora?c={esc(cls)}">Abrir talentos de {esc(cls)} →</a>
        <a class="cta-sec" href="../../#consumibles?c={esc(cls)}">Ver consumibles</a>
        <a class="cta-sec" href="../../#encantamientos?c={esc(cls)}">Armas y encantamientos</a>
      </div>
    </section>
    <h2>Todas las guías de {esc(cls)}</h2>
    <div class="grid">
      {"".join(cards)}
    </div>"""

        ld = [
            {
                "@context": "https://schema.org",
                "@type": "CollectionPage",
                "name": f"Guía {cls} WoW Forever (1–60)",
                "url": c_url,
                "inLanguage": "es",
            },
            {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Inicio", "item": f"{BASE_URL}/"},
                    {"@type": "ListItem", "position": 2, "name": f"Guía {cls}", "item": c_url},
                ],
            },
        ]
        out_path = ROOT / "guias" / c_slug / "index.html"
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(
            render_shell(
                title=f"Guía {cls} WoW Forever (1–60) · Todas las ramas y razas | DaftPlay",
                description=f"Todas las {len(c_guides)} guías de {cls} en WoW Forever (1–60): {', '.join(specs[:4])}. Talentos, rotación, macros, consumibles y videos gratis en español.",
                canonical=c_url,
                rel_root="../../",
                body_html=body,
                json_ld=ld,
                keywords=f"guia {cls.lower()} wow forever, {cls.lower()} wow forever español, talentos {cls.lower()} wow forever, leveo {cls.lower()} wow forever",
            ),
            encoding="utf-8",
        )

    # 2. Páginas individuales para las 127 guías (/guias/<id>/index.html)
    for g in guides:
        gid = g["id"]
        cls = clean_plain_text(g.get("clase") or "")
        c_slug = slugify(cls)
        raza = clean_plain_text(g.get("raza") or "")
        spec = clean_plain_text(g.get("spec") or "")
        faction = clean_plain_text(g.get("faction") or "")
        g_title = clean_plain_text(g.get("title") or gid)
        summary = clean_plain_text(g.get("summary") or f"Guía completa de {g_title} en WoW Forever (1–60).")
        yt = clean_plain_text(g.get("youtubeId") or "")
        g_url = f"{BASE_URL}/guias/{gid}/"
        sitemap_urls.append((g_url, "weekly", "0.85"))

        reasons: list[str] = []
        if g.get("bestPveReason"):
            reasons.append(f"<strong>Mejor elección PvE:</strong> {esc(g['bestPveReason'])}")
        if g.get("bestPvpReason"):
            reasons.append(f"<strong>Mejor elección PvP:</strong> {esc(g['bestPvpReason'])}")
        if not reasons and g.get("bestReason"):
            reasons.append(f"<strong>Por qué destaca esta raza:</strong> {esc(g['bestReason'])}")
        reasons_html = (
            '<div class="note-box">' + "<br />".join(reasons) + "</div>"
            if reasons
            else ""
        )

        sections = extract_guide_sections(gid, max_sections=12)
        sec_html_parts = []
        for s_title, s_lines in sections:
            p_html = "".join(f"<p>{esc(line)}</p>" for line in s_lines)
            sec_html_parts.append(f'<article class="card"><h2>{esc(s_title)}</h2>{p_html}</article>')

        macros = g.get("macros") or []
        if macros:
            m_items = []
            for m in macros[:6]:
                m_items.append(f'<h3>{esc(m.get("name"))}</h3><pre>{esc_raw(m.get("code"))}</pre>')
            sec_html_parts.append(f'<article class="card"><h2>Macros recomendadas</h2>{"".join(m_items)}</article>')

        siblings = [x for x in by_class.get(cls, []) if x["id"] != gid][:6]
        sib_html = "".join(
            f'<a class="item" href="../{esc(x["id"])}/">'
            f'<div class="item-title">{esc(x.get("title"))}</div>'
            f'<div class="item-meta">{esc(x.get("raza"))} · {esc(x.get("spec"))}</div></a>'
            for x in siblings
        )

        yt_btn = (
            f'<a class="cta-sec" href="https://www.youtube.com/watch?v={esc(yt)}" target="_blank" rel="noopener">▶ Video en YouTube</a>'
            if yt
            else ""
        )

        body = f"""    <div class="crumbs"><a href="../../">Inicio</a> › <a href="../{c_slug}/">Guía {esc(cls)}</a> › {esc(g_title)}</div>
    <section class="hero">
      <div class="pills">
        <span class="pill pill-gold">{esc(cls)} · {esc(spec)}</span>
        <span class="pill">{esc(raza)} · {esc(faction)}</span>
        <span class="pill">Actualizada: {esc(g.get("updated") or TODAY)}</span>
      </div>
      <h1>{esc(g_title)} — Guía WoW Forever</h1>
      <p class="lead">{esc(summary)}</p>
      <div class="cta-row">
        <a class="cta" href="../../#guia={esc(gid)}">Abrir guía interactiva completa (talentos, mapas y video) →</a>
        <a class="cta-sec" href="../../#consumibles?c={esc(cls)}">Consumibles</a>
        <a class="cta-sec" href="../../#encantamientos?c={esc(cls)}">Armas y encantamientos</a>
        {yt_btn}
      </div>
      {reasons_html}
    </section>
    {"".join(sec_html_parts)}
    <h2>Otras guías de {esc(cls)} en WoW Forever</h2>
    <div class="grid">{sib_html}</div>"""

        ld: list[dict[str, Any]] = [
            {
                "@context": "https://schema.org",
                "@type": "Article",
                "headline": f"{g_title} — Guía WoW Forever",
                "description": summary,
                "url": g_url,
                "inLanguage": "es",
                "author": {"@type": "Organization", "name": "DaftPlay"},
                "publisher": {"@type": "Organization", "name": "DaftPlay"},
                "dateModified": TODAY,
            },
            {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Inicio", "item": f"{BASE_URL}/"},
                    {"@type": "ListItem", "position": 2, "name": f"Guía {cls}", "item": f"{BASE_URL}/guias/{c_slug}/"},
                    {"@type": "ListItem", "position": 3, "name": g_title, "item": g_url},
                ],
            },
        ]
        if yt:
            ld.append(
                {
                    "@context": "https://schema.org",
                    "@type": "VideoObject",
                    "name": f"{g_title} · WoW Forever | DaftPlay",
                    "description": summary,
                    "thumbnailUrl": f"https://i.ytimg.com/vi/{yt}/hqdefault.jpg",
                    "embedUrl": f"https://www.youtube.com/embed/{yt}",
                    "uploadDate": "2026-12-01",
                }
            )

        out_path = ROOT / "guias" / gid / "index.html"
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(
            render_shell(
                title=build_guide_title(g_title),
                description=summary,
                canonical=g_url,
                rel_root="../../",
                body_html=body,
                json_ld=ld,
                keywords=f"guia {cls.lower()} wow forever, {raza.lower()} {cls.lower()} wow forever, {spec.lower()} wow forever, {gid.replace('-', ' ')}",
            ),
            encoding="utf-8",
        )

    # 3. Construir contenido rico para las 5 páginas de sección
    # 3a. Consumibles y Encantamientos
    ench_list = [e for e in enchants_catalog.values() if isinstance(e, dict) and not e.get("isAdviceOnly")]
    ench_list.sort(key=lambda e: (0 if e.get("isForeverNew") else 1, e.get("skill") or 999))
    ench_cards = []
    for e in ench_list:
        tag = " · ★ Exclusivo Forever" if e.get("isForeverNew") else ""
        ench_cards.append(
            f'<div class="item">'
            f'<div class="item-title">{esc(e.get("n"))}</div>'
            f'<div class="item-meta">{esc(e.get("en"))}{esc(tag)} · {esc(e.get("sourceEs"))}</div>'
            f'<p class="item-desc">{esc(e.get("effectEs"))}</p>'
            f'</div>'
        )

    camp_items_html = []
    if isinstance(campfire_tent, dict) and campfire_tent.get("n"):
        camp_items_html.append(
            f'<li><strong>{esc(campfire_tent.get("n"))} ({esc(campfire_tent.get("en"))}):</strong> '
            f'{esc(campfire_tent.get("prof"))} — {esc(campfire_tent.get("ex"))}</li>'
        )
    for obj in campfire_objects[:8]:
        if isinstance(obj, dict) and obj.get("n"):
            camp_items_html.append(
                f'<li><strong>{esc(obj.get("n"))} ({esc(obj.get("en"))}):</strong> '
                f'{esc(obj.get("prof"))} — {esc(obj.get("ex"))}</li>'
            )
    bp_items_html = "".join(
        f'<li><strong>{esc(bp.get("name"))}:</strong> {esc(bp.get("req"))} · {esc(bp.get("drop"))}</li>'
        for bp in campfire_blueprints
        if isinstance(bp, dict) and bp.get("name")
    )

    elixirs_flasks = [
        i for i in consumables
        if isinstance(i, dict) and i.get("slot") in ("elixir", "flask", "weapon", "food") and (i.get("lvl") or 0) >= 10
    ]
    elixirs_flasks.sort(key=lambda i: ({"flask": 0, "elixir": 1, "weapon": 2, "food": 3}.get(i.get("slot"), 9), i.get("lvl") or 0))
    selected_cons: list[dict[str, Any]] = []
    for slot_name, cap in (("flask", 8), ("elixir", 14), ("weapon", 10), ("food", 10)):
        subset = [x for x in elixirs_flasks if x.get("slot") == slot_name]
        # Tomar muestra repartida hasta el máximo del tramo 1–60
        selected_cons.extend(subset[-cap:] if len(subset) > cap else subset)
    cons_cards = "".join(
        f'<div class="item">'
        f'<div class="item-title">{esc(i.get("n"))} (Nv. {esc(i.get("lvl"))})</div>'
        f'<div class="item-meta">{esc(i.get("en"))} · {esc(i.get("slot"))}</div>'
        f'<p class="item-desc">{esc(format_item_stats(i))}</p>'
        f'</div>'
        for i in selected_cons
    )

    consumibles_extra = f"""
    <article class="card">
      <h2>Encantamientos clave y exclusivos de WoW Forever ({len(ench_list)})</h2>
      <p>Mejores encantamientos de arma, botas y collar (incluidos <em>Revelación</em>, <em>Recuperación</em>, <em>Perspicacia</em>, <em>Desvío</em> y opciones económicas 1–60), con materiales reales sincronizados con Auctionator y flujo de <code>/2 Trade</code>.</p>
      <div class="cta-row" style="margin-top:12px">
        <a class="cta-sec" href="../encantamientos/">Ver guía completa de Encantamientos y Armas Azules/Épicas 1–60 y Pre-BiS →</a>
      </div>
    </article>
    <div class="grid">{"".join(ench_cards)}</div>
    <h2>Acampada y buffs de campamento</h2>
    <article class="card">
      <ul>{"".join(camp_items_html)}</ul>
      <h3>Hogueras y planos principales</h3>
      <ul>{bp_items_html}</ul>
    </article>
    <h2>Frascos, elixires de 1 hora, aceites y comidas destacadas</h2>
    <div class="grid">{cons_cards}</div>
    <h2>Consumibles y guías por clase</h2>
    <div class="grid">{"".join(f'<a class="item" href="../guias/{slugify(c)}/"><div class="item-title">Consumibles y guía de {esc(c)}</div><div class="item-meta">Ver guías de {esc(c)} (1–60)</div></a>' for c in sorted(by_class.keys()))}</div>"""

    # 3a-bis. Encantamientos y Mejores Armas 1–60 / Pre-BiS (0 armas verdes)
    unique_weapons: dict[int, dict[str, Any]] = {}
    for cls_name, specs_map in weapon_plans.items():
        if not isinstance(specs_map, dict):
            continue
        for spec_obj in specs_map.values():
            if not isinstance(spec_obj, dict):
                continue
            for mode_obj in (spec_obj.get("modes") or {}).values():
                if not isinstance(mode_obj, dict):
                    continue
                for br in mode_obj.get("brackets") or []:
                    if not isinstance(br, dict):
                        continue
                    for w in br.get("weapons") or []:
                        if not isinstance(w, dict) or not w.get("id"):
                            continue
                        wid = int(w["id"])
                        entry = unique_weapons.get(wid)
                        if entry is None:
                            entry = {**w, "_classes": set()}
                            unique_weapons[wid] = entry
                        entry["_classes"].add(cls_name)

    def _weapon_card(w: dict[str, Any]) -> str:
        quality_lbl = "Épica" if w.get("epic") else "Azul"
        if w.get("isRaid"):
            src_lbl = "Banda Nv. 60"
        elif w.get("boe"):
            src_lbl = "Subasta (BoE)"
        elif (w.get("vendorCopper") or 0) > 0:
            src_lbl = "Valle de Alterac"
        else:
            src_lbl = "Mazmorra / Misión (Gratis)"
        fac = clean_plain_text(w.get("fac") or "Ambas")
        cls_list = ", ".join(sorted(w.get("_classes") or []))
        min_lv = w.get("minLvl") or w.get("lvl") or ""
        return (
            f'<div class="item">'
            f'<div class="item-title">{esc(w.get("n"))} ({esc(quality_lbl)})</div>'
            f'<div class="item-meta">{esc(w.get("en"))} · Nv. {esc(min_lv)} · {esc(src_lbl)} · {esc(fac)}</div>'
            f'<p class="item-desc">{esc(w.get("howEs"))}</p>'
            f'<p class="item-meta" style="margin-top:6px"><strong>Clases:</strong> {esc(cls_list)}</p>'
            f'</div>'
        )

    all_weapons_list = list(unique_weapons.values())
    prebis_weapons = sorted(
        [w for w in all_weapons_list if not w.get("isRaid") and (w.get("minLvl") or 0) >= 50],
        key=lambda w: (-int(bool(w.get("epic"))), -(w.get("minLvl") or 0), clean_plain_text(w.get("n") or "")),
    )
    leveling_weapons = sorted(
        [w for w in all_weapons_list if not w.get("isRaid") and (w.get("minLvl") or 0) < 50],
        key=lambda w: (w.get("minLvl") or 0, clean_plain_text(w.get("n") or "")),
    )
    raid_weapons = sorted(
        [w for w in all_weapons_list if w.get("isRaid")],
        key=lambda w: clean_plain_text(w.get("n") or ""),
    )

    races_cards = "".join(
        f'<div class="item">'
        f'<div class="item-title">{esc(r.get("n"))} ({esc(r.get("en"))})</div>'
        f'<div class="item-meta">{esc(r.get("faction"))} · Clases: {esc(", ".join(r.get("classes") or []))}</div>'
        f'<p class="item-desc">{esc(r.get("bonusEs"))}</p>'
        f'</div>'
        for r in forever_races.values()
        if isinstance(r, dict)
    )

    enc_class_cards = "".join(
        f'<a class="item" href="../guias/{slugify(c)}/">'
        f'<div class="item-title">Guías y armas de {esc(c)}</div>'
        f'<div class="item-meta">Ver ramas, talentos y mejores armas de {esc(c)} (1–60)</div>'
        f'</a>'
        for c in sorted(by_class.keys())
    )

    raid_block = (
        f'<h2>Armas destacadas de Banda (Nv. 60 · Referencia Endgame)</h2>'
        f'<div class="grid">{"".join(_weapon_card(w) for w in raid_weapons)}</div>'
        if raid_weapons
        else ""
    )

    encantamientos_extra = f"""
    <article class="card">
      <h2>Cómo encantarte sin profesión usando <code>/2 Trade</code> (4 pasos seguros)</h2>
      <p>En WoW Forever no hace falta subir Encantamiento ni entregar tu arma a un desconocido. Los mensajes de copia rápida de la app siempre salen en <strong>inglés</strong> para pegarlos directo en el chat real del servidor:</p>
      <ul>
        <li><strong>1. Compra los materiales exactos en Subasta:</strong> revisa los precios actualizados por facción y reino (US/EU PvP y Normal).</li>
        <li><strong>2. Copia y pega en <code>/2 Trade</code> (en inglés):</strong> usa <code>/2 LF Enchanter for [...], have mats + tip!</code> o <code>/2 WTB [...] — paying AH price or crafting tip!</code>.</li>
        <li><strong>3. Usa la casilla «No se comerciará» / <code>Will Not Be Traded</code>:</strong> pon materiales y propina arriba, y tu arma/equipo abajo para que funcione con objetos ligados al alma.</li>
        <li><strong>4. Verifica el nombre verde y deja propina:</strong> revisa el encantamiento antes de aceptar el intercambio.</li>
      </ul>
      <div class="note-box"><strong>Solo armas Azules y Épicas (0 verdes):</strong> esta lista reúne {len(prebis_weapons)} armas Pre-BiS (Nv. 50–60), {len(leveling_weapons)} armas de leveo (Nv. 16–49) y {len(raid_weapons)} armas de Banda Nv. 60 filtradas para las 10 razas y 29 ramas.</div>
    </article>
    <h2>Las 10 Razas de WoW Forever y afinidad de armas</h2>
    <div class="grid">{races_cards}</div>
    <h2>Mejores Armas Pre-BiS (Nv. 50–60 · Mazmorra, Misión, Alterac y Subasta)</h2>
    <div class="grid">{"".join(_weapon_card(w) for w in prebis_weapons)}</div>
    <h2>Mejores Armas Azules y Épicas para Subir (Nv. 16–49 · Cero verdes)</h2>
    <div class="grid">{"".join(_weapon_card(w) for w in leveling_weapons)}</div>
    {raid_block}
    <h2>Catálogo completo de Encantamientos, Miras y Exclusivos de Forever ({len(ench_list)})</h2>
    <div class="grid">{"".join(ench_cards)}</div>
    <h2>Acceso directo por Clase (9 hubs SEO)</h2>
    <div class="grid">{enc_class_cards}</div>"""

    enc_ld_items = []
    for idx, e in enumerate([x for x in ench_list if x.get("isForeverNew")][:12] + prebis_weapons[:12], start=1):
        enc_ld_items.append(
            {
                "@type": "ListItem",
                "position": idx,
                "name": clean_plain_text(e.get("n") or ""),
                "url": f"{BASE_URL}/encantamientos/",
            }
        )

    # 3b. Mazmorras (34 completas con prereq + summary + enlace directo)
    dungeon_cards = []
    dungeon_ld_items = []
    for idx, d in enumerate(dungeons, start=1):
        did = d.get("id") or d.get("num")
        d_title = clean_plain_text(d.get("title") or "")
        d_eng = clean_plain_text(d.get("english") or "")
        d_lvl = clean_plain_text(d.get("level") or "")
        d_min = d.get("minLevel")
        min_txt = f" · mín. {d_min}" if d_min else ""
        dungeon_cards.append(
            f'<a class="item" href="../#mazmorra={esc(did)}">'
            f'<div class="item-title">{esc(d.get("num"))} · {esc(d_title)} ({esc(d_lvl)})</div>'
            f'<div class="item-meta">{esc(d_eng)} · {esc(d.get("faction"))}{esc(min_txt)} · {esc(d.get("zone"))}</div>'
            f'<p class="item-desc"><strong>Requisito:</strong> {esc(d.get("prereq"))}</p>'
            f'<p class="item-desc">{esc(d.get("summary"))}</p>'
            f'</a>'
        )
        dungeon_ld_items.append(
            {
                "@type": "ListItem",
                "position": idx,
                "name": f"{d_title} ({d_lvl})",
                "url": f"{BASE_URL}/#mazmorra={did}",
            }
        )
    mazmorras_extra = f'<div class="grid">{"".join(dungeon_cards)}</div>'

    # 3c. Talentos
    talentos_extra = f"""
    <article class="card">
      <h2>Builds listas para las 9 clases</h2>
      <p>Arma y comparte tu árbol de talentos del parche 1.60.1 igual que la ventana N dentro del juego, con tooltips reales de cada talento y presets recomendados.</p>
    </article>
    <div class="grid">{"".join(f'<a class="item" href="../#calculadora?c={esc(c)}"><div class="item-title">Talentos de {esc(c)}</div><div class="item-meta">Abrir árbol interactivo Ventana N</div></a>' for c in sorted(by_class.keys()))}</div>
    <h2>Guías de leveo por clase</h2>
    <div class="grid">{"".join(f'<a class="item" href="../guias/{slugify(c)}/"><div class="item-title">Guía {esc(c)} WoW Forever</div><div class="item-meta">Todas las ramas y razas</div></a>' for c in sorted(by_class.keys()))}</div>"""

    # 3d. Macros ES / EN completas
    macros_blocks = []
    for m in universal_macros:
        variants_html = []
        for v in m.get("variants") or []:
            variants_html.append(
                f'<h3>{esc(v.get("label"))}</h3>'
                f'<div class="macro-pair">'
                f'<div><div class="macro-label">Español (ES)</div><pre>{esc_raw(v.get("es"))}</pre></div>'
                f'<div><div class="macro-label">English (EN)</div><pre>{esc_raw(v.get("en"))}</pre></div>'
                f'</div>'
            )
        macros_blocks.append(
            f'<article class="card">'
            f'<div class="pills"><span class="pill pill-gold">{esc(m.get("badge"))}</span></div>'
            f'<h2>{esc(m.get("title"))}</h2>'
            f'<p>{esc(m.get("why"))}</p>'
            f'{"".join(variants_html)}'
            f'</article>'
        )
    macros_extra = "".join(macros_blocks)

    # 3e. Hotfixes completos
    hotfix_blocks = []
    for hf in hotfixes:
        items_html = "".join(
            f'<li><strong>{esc(it.get("badge"))}:</strong> {esc(it.get("text"))}</li>'
            for it in (hf.get("items") or [])
            if isinstance(it, dict)
        )
        hotfix_blocks.append(
            f'<article class="card">'
            f'<div class="pills"><span class="pill pill-gold">{esc(hf.get("date"))}</span>'
            f'<span class="pill">{esc(hf.get("tag"))}</span></div>'
            f'<h2>{esc(hf.get("title"))}</h2>'
            f'<ul>{items_html}</ul>'
            f'</article>'
        )
    hotfixes_extra = "".join(hotfix_blocks)

    # 3f. Oro Nv. 60 — Hub en 1 clic (9 clases, 14 rutas, mitos Classic y rellenos de bloqueo 5/h)
    def _fmt_gold_c(copper: Any) -> str:
        c = int(copper or 0)
        g = c // 10000
        s = (c % 10000) // 100
        if g > 0 and s > 0:
            return f"{g}o {s}p"
        if g > 0:
            return f"{g}o"
        return f"{s}p"

    gold_route_cards = []
    gold_ld_items = []
    ld_pos = 1
    for cls_name in gold_farm_order:
        c_obj = gold_farm_classes.get(cls_name) or {}
        for r in c_obj.get("routes") or []:
            cons_fb = sum(int(x.get("fallbackCopper") or 0) * int(x.get("qty") or 1) for x in (r.get("consumables") or []))
            rep_c = int(r.get("repairPerHourCopper") or 0)
            net_min = int(r.get("grossBaseCopper") or 0) - cons_fb - rep_c
            net_max = int(r.get("grossMaxCopper") or 0) - cons_fb - rep_c
            gear_li = "".join(f'<li><strong>{esc(gr.get("tagEs"))}:</strong> {esc(gr.get("nameEs"))}</li>' for gr in (r.get("gearReq") or []))
            ench_li = "".join(
                f'<li><strong>{esc(en_item.get("slotEs"))}:</strong> {esc((enchants_catalog.get(en_item.get("key") or "") or {}).get("n") or en_item.get("key"))} — {esc(en_item.get("whyEs"))}</li>'
                for en_item in (r.get("enchants") or [])
            )
            effort_lbl = clean_plain_text(r.get("effortEs") or f"{r.get('effort')}/3")
            trap_obj = r.get("trap") or {}
            gold_route_cards.append(
                f'<article class="card">'
                f'<div class="pills">'
                f'<span class="pill pill-gold">{esc(cls_name)} · {esc(r.get("badgeEs"))}</span>'
                f'<span class="pill">Esfuerzo {esc(r.get("effort"))}/3 · {esc(effort_lbl)}</span>'
                f'<span class="pill">Neto base: {esc(_fmt_gold_c(net_min))}–{esc(_fmt_gold_c(net_max))}/h</span>'
                f'</div>'
                f'<h2>{esc(cls_name)}: {esc(r.get("titleEs"))} ({esc(r.get("titleEn"))})</h2>'
                f'<p><strong>Zona:</strong> {esc(r.get("zoneEs"))} · <strong>Bruto base:</strong> {esc(_fmt_gold_c(r.get("grossBaseCopper")))}–{esc(_fmt_gold_c(r.get("grossMaxCopper")))}/h · <strong>Reparación aprox.:</strong> {esc(_fmt_gold_c(rep_c))}/h · <strong>Máx. {esc(r.get("runsPerHour"))}/h</strong></p>'
                f'<p>{esc(r.get("whyThisRouteEs"))}</p>'
                f'<h3>01. Ropa, Arma y Llaves</h3><ul>{gear_li}</ul>'
                f'<h3>02. Encantamientos Clave (<code>/2 Trade</code> en inglés)</h3><ul>{ench_li}</ul>'
                f'<h3>03. Build fija 51/51 (Ventana N)</h3><p><strong>{esc(r.get("buildLabelEs"))}:</strong> {esc(r.get("buildNoteEs"))}</p>'
                f'<div class="note-box"><strong>{esc(trap_obj.get("nameEs"))}:</strong> {esc(trap_obj.get("noteEs"))}</div>'
                f'</article>'
            )
            gold_ld_items.append(
                {
                    "@type": "ListItem",
                    "position": ld_pos,
                    "name": f"{cls_name}: {clean_plain_text(r.get('titleEs'))} ({_fmt_gold_c(net_min)}-{_fmt_gold_c(net_max)}/h neto)",
                    "url": f"{BASE_URL}/#oro60",
                }
            )
            ld_pos += 1

    myths_cards = "".join(
        f'<div class="item">'
        f'<div class="item-title">{esc(m.get("titleEs"))}</div>'
        f'<div class="item-meta">Ref. base: {esc(_fmt_gold_c(m.get("fallbackCopper")))} vs {esc(m.get("compareLabelEs"))}: {esc(_fmt_gold_c(m.get("compareFallbackCopper")))}</div>'
        f'<p class="item-desc">{esc(m.get("textEs"))}</p>'
        f'</div>'
        for m in classic_myths
    )
    fillers_cards = "".join(
        f'<div class="item">'
        f'<div class="item-title">{esc(f.get("titleEs"))}</div>'
        f'<div class="item-meta">Ref. subasta: {esc(_fmt_gold_c(f.get("priceId") and f.get("fallbackCopper")))}</div>'
        f'<p class="item-desc">{esc(f.get("textEs"))}</p>'
        f'</div>'
        for f in lockout_fillers
    )
    oro60_extra = f"""
    <article class="card">
      <h2>Cómo se calcula el Oro Neto Real por hora</h2>
      <p>Cada ruta descuenta la factura real de consumibles y el desgaste medio de reparación sobre un máximo de <strong>5 instancias por hora</strong>. Los drops raros RNG (BoEs épicos, recetas de lotería o libros) van aparte y jamás inflan el promedio base.</p>
    </article>
    {"".join(gold_route_cards)}
    <h2>3 Mitos de Classic que hoy te hacen perder oro en WoW Forever</h2>
    <div class="grid">{myths_cards}</div>
    <h2>Qué hacer durante el bloqueo de 5 instancias por hora</h2>
    <div class="grid">{fillers_cards}</div>"""

    legacy_presets = data.get("LEGACY_PRESETS") or []
    legacy_fast = data.get("LEGACY_FAST_STEPS") or []
    legacy_rewards = data.get("LEGACY_REWARD_TRACK") or []
    leg_presets_html = "".join(
        f'<div class="item"><div class="item-title">{esc(p.get("nameEs"))} (16/16)</div>'
        f'<div class="item-meta">{esc(p.get("badgeEs"))}</div>'
        f'<p class="item-desc">{esc(p.get("summaryEs"))}</p></div>'
        for p in legacy_presets
    )
    leg_fast_html = "".join(
        f'<div class="item"><div class="item-title">{esc(st.get("titleEs"))} (+{esc(st.get("pts"))} pts)</div>'
        f'<div class="item-meta">{esc(st.get("tagEs"))}</div>'
        f'<p class="item-desc">{esc(st.get("descEs"))}</p></div>'
        for st in legacy_fast
    )
    leg_rew_html = "".join(
        f'<div class="item"><div class="item-title">{esc(rw.get("pts"))} pts · {esc(rw.get("nameEs"))}</div>'
        f'<p class="item-desc">{esc(rw.get("typeEs"))} (Tabernero Wiley, Trinquete)</p></div>'
        for rw in legacy_rewards
    )
    legado_extra = f"""
    <h2>5 Builds Oficiales de 16 Puntos de Legado (en 1 clic)</h2>
    <div class="grid">{leg_presets_html}</div>
    <h2>Ruta Rápida: Cómo sacar tus primeros 16 Puntos de Legado sin raidear</h2>
    <div class="grid">{leg_fast_html}</div>
    <h2>Senda del Oso Espectral (15, 25, 40 y 55 Puntos)</h2>
    <div class="grid">{leg_rew_html}</div>"""

    section_pages = [
        (
            "ruta-60",
            "Qué Hacer al Llegar a 60 en WoW Forever (Ruta 60, Reales y Set 0.5) | DaftPlay",
            "Tablero interactivo gratuito para nivel 60 en WoW Forever 1.60.1: Set 0 completo (8/8 piezas y Subasta BoE), mazmorras prioritarias por clase con mapas HD, rastreador 0/165 Reales y calculadora en vivo del Set 0.5.",
            "Qué Hacer al Llegar a 60 en WoW Forever (Ruta 60, Reales y Set 0.5)",
            "../#ruta60",
            "Abrir tablero interactivo Ruta 60 (9 clases + Subasta en vivo) →",
            '<a class="cta-sec" href="../legado/">Ver Puntos de Legado (Y) →</a>',
            "que hacer al 60 wow forever, wow forever nivel 60, pre bis wow forever, set 0 wow forever, reales de minahonda, pix xizzix, set 0.5 wow forever, barrow deeps, cima hyjal, daftplay",
            '<div class="card"><h2>Escalera Real en 3 Etapas (Parche 1.60.1)</h2><ul><li><b>Etapa 1 · Azules, Set 0 (8/8) y Reales diarios (Nv. 52+):</b> mazmorras prioritarias marcadas en dorado por cada una de las 9 clases, pestaña de Subasta para las 3 piezas BoE del Set 0 (brazales, guantes y cinturón), mapas mejorados en alta definición (1952×1388), puente de acceso a Onyxia (Amuleto Pirodraco) y rastreador 0/165 Reales de Minahonda para Pix Xizzix en Bahía del Botín.</li><li><b>Etapa 2 · Set 0.5 (500–600o reales en Subasta):</b> desglose completo de las 223o en cuotas fijas NPC más materiales reales de Subasta en vivo, desencantar BoP viejos con 0 de Encantamiento y misiones 48+ con oro base aumentado.</li><li><b>Etapa 3 · Bandas Fase 1:</b> Profundidades del Túmulo (10J) y Cima Hyjal (20J) sin cadena de acceso, más Guarida de Onyxia (40J). Sin World Buffs; Frasco Natural + Elixires acumulables.</li></ul></div>',
            [],
        ),
        (
            "profesiones",
            "Qué Profesión Da Más Oro en WoW Forever (Ganancias vs Trampas AH) | DaftPlay",
            "Calculadora en vivo de profesiones en WoW Forever: enfriamientos de 1 clic (Tela lunar, Tierra a Vida, Arcanita, Sal refinada), qué recetas ganan oro y cuáles dan pérdidas con precios reales de subasta y Auctionator.",
            "Profesiones y Oro Real en WoW Forever (Ganancias vs Trampas AH)",
            "../#profesiones",
            "Abrir calculadora de Profesiones en vivo (8 reinos + Auctionator) →",
            '<a class="cta-sec" href="../oro-60/">Ver Oro Neto por Clase Nv. 60 →</a>',
            "profesiones wow forever, mejor profesion oro wow forever, tela lunar arcanita wow forever, sal refinada peleteria wow forever, subasta wow forever, calculadora profesiones wow forever",
            '<div class="card"><h2>Enfriamientos de 1 Clic y Trampas Actuales</h2><p>Compara el coste real de materiales frente a la venta neta menos el 5 % de comisión de la Casa de Subastas en los 8 reinos en vivo o subiendo tu propio Auctionator.lua.</p><ul><li><b>Sastrería:</b> Tela lunar (CD 96 h) + Bolsa de tela lunar 16 casillas.</li><li><b>Alquimia:</b> Tierra a Vida (CD 24 h) y Arcanita (CD 48 h); cuidado con Frascos y Poción de Maná Mayor.</li><li><b>Peletería:</b> Vende tu Sal refinada CRUDA (CD 72 h); convertirla en Pellejo curado o Demosaurio hoy da pérdidas.</li><li><b>Minería y Herboristería:</b> Cosecha abundante 5/5 duplica Cristales arcanos y procs de Loto negro.</li></ul></div>',
            [],
        ),
        (
            "legado",
            "Puntos de Legado en WoW Forever: Calculadora 16 Puntos y Ruta Rápida | DaftPlay",
            "Calculadora interactiva de Puntos de Legado (Ventana Y) en WoW Forever: 5 builds oficiales 16/16 en 1 clic (Leveo, Oro, Raids, PvP, Hardcore), ruta rápida sin trampas y Oso Espectral.",
            "Puntos de Legado en WoW Forever (Calculadora 16 Puntos y Ruta Rápida)",
            "../#legado",
            "Abrir calculadora interactiva de Legado (16/16) →",
            '<a class="cta-sec" href="../oro-60/">Ver Oro Neto por Clase Nv. 60 →</a>',
            "puntos de legado wow forever, wow forever legacy points, calculadora legado wow forever, mejores ventajas legado wow forever, oso espectral wow forever",
            legado_extra,
            [],
        ),
        (
            "oro-60",
            "Oro Neto Real por Clase al Nv. 60 en WoW Forever (14 Rutas) | DaftPlay",
            "Cuánto oro neto real por hora saca cada una de las 9 clases al nivel 60 en WoW Forever: ropa, arma, encantamientos con /2 Trade, build fija 51/51 y trampas.",
            "Oro Neto Real por Clase al Nivel 60 (WoW Forever)",
            "../#oro60",
            "Abrir hub interactivo de Oro Nv. 60 (precios en vivo) →",
            '<a class="cta-sec" href="../encantamientos/">Ver Encantamientos y Armas Pre-BiS →</a>',
            "oro wow forever, como farmear oro wow forever, mejor clase para hacer oro wow forever, oro por hora nivel 60 wow forever, bancal del creador mago, tributo dire maul cazador",
            oro60_extra,
            [
                {
                    "@context": "https://schema.org",
                    "@type": "ItemList",
                    "name": "14 Rutas de Oro Neto Real por Clase al Nv. 60 en WoW Forever",
                    "itemListElement": gold_ld_items,
                }
            ],
        ),
        (
            "consumibles",
            "Consumibles y Encantamientos WoW Forever (1–60) | DaftPlay",
            "Calculadora de consumibles 1–60, acampada y mejores encantamientos exclusivos de WoW Forever (Revelación, Recuperación, Perspicacia) con precios de Auctionator.",
            "Consumibles y Encantamientos WoW Forever",
            "../#consumibles",
            "Abrir calculadora de consumibles →",
            ('<a class="cta-sec" href="../encantamientos/">Ver guía de Encantamientos y Armas 1–60 →</a>'),
            "consumibles wow forever, encantamientos wow forever, elixires pociones wow forever, revelacion recuperacion perspicacia wow forever, guia subasta wow forever",
            consumibles_extra,
            [],
        ),
        (
            "encantamientos",
            "Encantamientos y Mejores Armas 1–60 y Pre-BiS WoW Forever | DaftPlay",
            "Mejores armas azules y moradas 1–60 hasta Pre-BiS y encantamientos exclusivos de WoW Forever para las 10 razas y 29 ramas, con precios de subasta en vivo y /2 Trade.",
            "Encantamientos y Mejores Armas (1–60 y Pre-BiS) · WoW Forever",
            "../#encantamientos",
            "Abrir recomendador interactivo 1–60 y Pre-BiS →",
            '<a class="cta-sec" href="../consumibles/">Ver Consumibles y Acampada →</a>',
            "encantamientos wow forever, mejores armas wow forever, pre bis wow forever, armas azules leveo wow forever, revelacion recuperacion perspicacia wow forever",
            encantamientos_extra,
            [
                {
                    "@context": "https://schema.org",
                    "@type": "ItemList",
                    "name": "Encantamientos exclusivos y mejores armas Pre-BiS de WoW Forever",
                    "itemListElement": enc_ld_items,
                }
            ],
        ),
        (
            "mazmorras",
            f"{len(dungeons)} Mazmorras de WoW Forever (Rutas, Niveles y Prequests) | DaftPlay",
            f"Lista completa de las {len(dungeons)} mazmorras de WoW Forever: nivel recomendado, facción, zona, requisitos, llaves, mapas y resumen en español.",
            f"Las {len(dungeons)} Mazmorras de WoW Forever",
            "../#mazmorras",
            "Abrir buscador interactivo de mazmorras →",
            "",
            "mazmorras wow forever, guia mazmorras wow forever, prequests mazmorras wow forever, dungeons wow forever",
            mazmorras_extra,
            [
                {
                    "@context": "https://schema.org",
                    "@type": "ItemList",
                    "name": f"Las {len(dungeons)} Mazmorras de WoW Forever",
                    "itemListElement": dungeon_ld_items,
                }
            ],
        ),
        (
            "talentos",
            "Calculadora de Talentos WoW Forever (Ventana N) | DaftPlay",
            "Calculadora interactiva de talentos de WoW Forever (parche 1.60.1) con las 9 clases y builds recomendadas listas para copiar y compartir.",
            "Calculadora de Talentos WoW Forever (Ventana N)",
            "../#calculadora",
            "Abrir calculadora de talentos →",
            "",
            "calculadora talentos wow forever, builds wow forever, talentos mago wow forever, talentos picaro wow forever",
            talentos_extra,
            [],
        ),
        (
            "macros",
            "5 Macros Obligatorias WoW Forever (ES / EN) | DaftPlay",
            "Las 5 macros esenciales de WoW Forever listas para copiar en español e inglés (/startattack, @mouseover, !Disparar, burst 0 GCD y mascota).",
            "Macros Obligatorias WoW Forever (ES / EN)",
            "../#macros",
            "Abrir modal interactivo y copiar en 1 clic →",
            "",
            "macros wow forever, macros obligatorias wow forever, macros español ingles wow forever, startattack mouseover wow forever",
            macros_extra,
            [],
        ),
        (
            "hotfixes",
            "Hotfixes y Cambios WoW Forever (Parche 1.60.1) | DaftPlay",
            "Registro actualizado en español de los últimos hotfixes, nerfs, buffs y cambios oficiales de Blizzard en WoW Forever (parche 1.60.1).",
            "Hotfixes y Cambios de WoW Forever",
            "../#hotfixes",
            "Abrir radar interactivo de Hotfixes →",
            "",
            "hotfixes wow forever, cambios wow forever, notas parche wow forever, nerfs buffs wow forever",
            hotfixes_extra,
            [],
        ),
    ]

    for slug, s_title, s_desc, s_h1, cta_href, cta_text, extra_cta, kw, extra_html, extra_ld in section_pages:
        s_url = f"{BASE_URL}/{slug}/"
        sitemap_urls.append((s_url, "weekly", "0.9"))
        body = f"""    <div class="crumbs"><a href="../">Inicio</a> › {esc(slug.capitalize())}</div>
    <section class="hero">
      <div class="pills">
        <span class="pill pill-gold">WoW Forever · Parche 1.60.1</span>
        <span class="pill">100 % gratis en español</span>
      </div>
      <h1>{esc(s_h1)}</h1>
      <p class="lead">{esc(s_desc)}</p>
      <div class="cta-row">
        <a class="cta" href="{esc(cta_href)}">{esc(cta_text)}</a>
        {extra_cta}
      </div>
    </section>
    {extra_html}"""
        ld = [
            {
                "@context": "https://schema.org",
                "@type": "WebPage",
                "name": s_title,
                "description": s_desc,
                "url": s_url,
                "inLanguage": "es",
            },
            *extra_ld,
        ]
        out_path = ROOT / slug / "index.html"
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(
            render_shell(
                title=s_title,
                description=s_desc,
                canonical=s_url,
                rel_root="../",
                body_html=body,
                json_ld=ld,
                keywords=kw,
            ),
            encoding="utf-8",
        )

    # 4. Generar sitemap.xml completo y válido
    xml_lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for loc, freq, prio in sitemap_urls:
        xml_lines.append("  <url>")
        xml_lines.append(f"    <loc>{html.escape(loc)}</loc>")
        xml_lines.append(f"    <lastmod>{TODAY}</lastmod>")
        xml_lines.append(f"    <changefreq>{freq}</changefreq>")
        xml_lines.append(f"    <priority>{prio}</priority>")
        xml_lines.append("  </url>")
    xml_lines.append("</urlset>")
    (ROOT / "sitemap.xml").write_text("\n".join(xml_lines) + "\n", encoding="utf-8")

    print(f"OK: {len(guides)} guías + {len(by_class)} hubs de clase + {len(section_pages)} secciones.")
    print(f"OK: sitemap.xml actualizado con {len(sitemap_urls)} URLs.")


if __name__ == "__main__":
    build()
