"""Build produkcyjny E-Numerika pod Hostinger: eksport z indeksacją dla https://e-numerika.pl + GA4 (po zgodzie w banerze).
Uruchom: python tools/build_prod.py  -> out/ gotowe do public_html, dist/e-numerika-RRRRMMDD.zip
"""
import datetime, os, pathlib, shutil, subprocess, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
env = dict(os.environ, NEXT_PUBLIC_SITE_URL="https://e-numerika.pl", NEXT_PUBLIC_GA_ID="G-S68P1K9QJ9",
           NEXT_PUBLIC_RECAPTCHA_SITE_KEY="6Ld6Nj4uAAAAALAnUsaKa4pBKKltWwER829Oe7jq")  # klucz publiczny; tajny tylko w contact-config.php na serwerze
for k in ("NEXT_PUBLIC_BASE_PATH", "NEXT_PUBLIC_NOINDEX"):
    env.pop(k, None)
shutil.rmtree(ROOT / "out", ignore_errors=True)
subprocess.run("npx next build", shell=True, cwd=ROOT, env=env, check=True)

out = ROOT / "out"
for must in (".htaccess", "google96e0791bcf3ff8f5.html", "sitemap.xml", "robots.txt", "api/contact.php"):
    assert (out / must).exists(), f"brak {must} w out/"
assert "noindex" not in (out / "index.html").read_text(encoding="utf-8"), "strona główna ma noindex!"
assert "Disallow: /\n" not in (out / "robots.txt").read_text(encoding="utf-8") or "Disallow: /api/" in (out / "robots.txt").read_text(encoding="utf-8")
dist = ROOT / "dist"
dist.mkdir(exist_ok=True)
zpath = dist / f"e-numerika-{datetime.date.today():%Y%m%d}.zip"
with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
    for f in sorted(out.rglob("*")):
        if f.is_file():
            z.write(f, f.relative_to(out).as_posix())
with zipfile.ZipFile(zpath) as z:
    assert z.testzip() is None
    print(f"OK {zpath} ({len(z.namelist())} plików, {zpath.stat().st_size / 1e6:.1f} MB)")
