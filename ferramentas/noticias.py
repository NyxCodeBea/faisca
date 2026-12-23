"""Junta manchetes recentes de IA em noticias.json. Só usa a biblioteca padrão."""
import html, json, re, sys, urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime

FONTES = [
    ("MIT News", "https://news.mit.edu/rss/topic/artificial-intelligence2"),
    ("Google", "https://blog.google/technology/ai/rss/"),
    ("OpenAI", "https://openai.com/news/rss.xml"),
    ("Google DeepMind", "https://deepmind.google/blog/rss.xml"),
    ("TechCrunch", "https://techcrunch.com/category/artificial-intelligence/feed/"),
    ("The Verge", "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml"),
    ("Ars Technica", "https://arstechnica.com/ai/feed/"),
]
AGORA = datetime.now(timezone.utc)

def limpo(s, n):
    s = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", html.unescape(html.unescape(s or "")))).strip()
    return s if len(s) <= n else s[:n].rsplit(" ", 1)[0] + "..."

def data(s):
    s = (s or "").strip()
    try: d = parsedate_to_datetime(s)
    except Exception:
        try: d = datetime.fromisoformat(s.replace("Z", "+00:00"))
        except ValueError: return None
    return d if d.tzinfo else d.replace(tzinfo=timezone.utc)

def ler(nome, url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; faisca-noticias)"})
    raiz = ET.fromstring(urllib.request.urlopen(req, timeout=25).read())
    saida = []
    for it in raiz.iter():
        if it.tag.split("}")[-1] not in ("item", "entry"): continue
        c = {}
        for f in it:
            k = f.tag.split("}")[-1]
            v = f.get("href") if k == "link" and f.get("href") else (f.text or "")
            c.setdefault(k, v)
        d = data(c.get("pubDate") or c.get("published") or c.get("updated"))
        link = (c.get("link") or "").strip()
        if not d or not link.startswith("https://") or d > AGORA + timedelta(hours=6) or AGORA - d > timedelta(days=5): continue
        t = limpo(c.get("title"), 160)
        if t: saida.append({"t": t, "l": link, "f": nome, "d": d.astimezone(timezone.utc).date().isoformat(), "r": limpo(c.get("description") or c.get("summary"), 220), "_": d.timestamp()})
    return sorted(saida, key=lambda x: -x["_"])[:5]

itens = []
for nome, url in FONTES:
    try:
        x = ler(nome, url); itens += x; print(nome, len(x))
    except Exception as e:
        print("falhou:", nome, type(e).__name__, str(e)[:90])
if not itens: sys.exit("Nenhuma fonte respondeu; o arquivo antigo fica como está.")
itens.sort(key=lambda x: -x["_"])
for x in itens: del x["_"]
json.dump({"em": AGORA.isoformat(timespec="seconds"), "itens": itens[:24]}, open("noticias.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
