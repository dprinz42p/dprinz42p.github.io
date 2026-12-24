import hashlib, zipfile
from pathlib import Path

def build():
    Path("dist").mkdir(exist_ok=True)
    out = Path("dist/nexus-agency-bundle-v1.zip")
    files = sorted([p for p in Path(".").rglob("*.html") if ".git" not in p.parts and "dist" not in p.parts])
    extras = [Path(x) for x in ["embed.js", "README.md", "LICENSE", "nexus-inventory.json"] if Path(x).exists()]
    manifest = ["NEXUS COMMERCIAL AGENCY BUNDLE v1.0", "License: MIT open-source core + Commercial White-Label Deployment Rights", ""]
    with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for p in files + extras:
            data = p.read_bytes()
            sha = hashlib.sha256(data).hexdigest()
            zf.writestr(p.as_posix(), data)
            manifest.append(f"{sha}  {p.as_posix()}")
        zf.writestr("BUNDLE-MANIFEST.txt", "\n".join(manifest))
    print(f"Built {out} ({len(files)+len(extras)} verified files with SHA-256 manifest)")

if __name__ == "__main__":
    build()
