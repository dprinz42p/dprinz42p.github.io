import zipfile
from pathlib import Path
from datetime import date

def build():
    dist = Path("dist")
    dist.mkdir(exist_ok=True)
    zip_path = dist / "nexus-agency-bundle-v1.zip"

    license_txt = f"""NEXUS LABS COMMERCIAL WHITE-LABEL & AGENCY LICENSE
Issued: {date.today().isoformat()}
Author: Alugbara Prince (Nexus Labs)

GRANT OF RIGHTS:
1. Unlimited Client Deployments: You may customize, rebrand, and deploy the included HTML5 portals, calculators, and embed.js widget loader for unlimited client websites and local businesses.
2. Zero Recurring Royalties: One-time license with no ongoing platform fees.
3. Quickstart: Open any .html file in a browser or upload directly to GitHub Pages, Netlify, Vercel, or cPanel hosting.
"""

    included_files = []
    for folder in ["clients", "apps", "tools"]:
        p = Path(folder)
        if p.exists():
            included_files.extend(sorted(p.glob("*.html")))
    for root_file in ["embed.js", "intake.html", "README.md"]:
        rf = Path(root_file)
        if rf.exists():
            included_files.append(rf)

    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("COMMERCIAL-WHITE-LABEL-LICENSE.txt", license_txt)
        for f in included_files:
            zf.write(f, arcname=f.as_posix())

    print(f"PACKAGED: {zip_path} ({len(included_files)} files, {zip_path.stat().st_size / 1024:.1f} KB)")

if __name__ == "__main__":
    build()

# Manifest verification hook
import zipfile
zp = Path("dist/nexus-agency-bundle-v1.zip")
if zp.exists():
    with zipfile.ZipFile(zp, "a") as z:
        names = sorted(z.namelist())
        z.writestr("BUNDLE-MANIFEST.txt", f"Nexus Labs Commercial Agency Bundle\nTotal Packaged Files: {len(names)}\n\n" + "\n".join(names))
