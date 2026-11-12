import re, html, sys, os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "crawl", "pages")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "text")
os.makedirs(OUT, exist_ok=True)

def strip(h):
    m = re.search(r"<body.*", h, re.S)
    h = m.group(0) if m else h
    h = re.sub(r"<!--.*?-->", " ", h, flags=re.S)
    h = re.sub(r"<(script|style|noscript)[^>]*>.*?</\1>", " ", h, flags=re.S | re.I)
    h = re.sub(r"<(h[1-6])[^>]*>", lambda m: "\n[" + m.group(1) + "] ", h, flags=re.I)
    h = re.sub(r"<iframe[^>]*src=\"([^\"]*)\"[^>]*>", r"\n[IFRAME \1]\n", h, flags=re.I)
    h = re.sub(r"<img[^>]*src=\"([^\"]*)\"[^>]*>", r" [IMG \1] ", h, flags=re.I)
    h = re.sub(r"<a [^>]*href=\"([^\"]*)\"[^>]*>", r" [A \1] ", h, flags=re.I)
    h = re.sub(r"</(p|div|li|h[1-6]|tr|section)>", "\n", h, flags=re.I)
    h = re.sub(r"<br\s*/?>", "\n", h, flags=re.I)
    h = re.sub(r"<[^>]+>", " ", h)
    h = html.unescape(h)
    h = re.sub(r"[ \t]+", " ", h)
    h = re.sub(r"\n\s*\n+", "\n", h)
    return h.strip()

for f in sorted(os.listdir(D)):
    if not f.endswith(".html"):
        continue
    t = strip(open(os.path.join(D, f), errors="replace").read())
    open(os.path.join(OUT, f[:-5] + ".txt"), "w").write(t)
print("ok")
