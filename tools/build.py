# Baut screens/ aus den Entwurfs-Dateien in tools/src/ (Kopie der Canvas-Dateien). Aufruf: python3 tools/build.py
import re, pathlib
R = pathlib.Path(__file__).parent
S, O = R / 'src', R.parent / 'screens'

def sub(txt, old, new, count=1):
    assert txt.count(old) >= 1, 'nicht gefunden: ' + old[:80]
    return txt.replace(old, new) if count == 0 else txt.replace(old, new, count)

m = (S / 'Main.dc.html').read_text()
m = sub(m, '/_blob/179d3578ce00a0eda8f155b006c03b40', 'lib/three.min.js', 0)
m = sub(m, "'/_blob/48bb014698f672531c75d80f869be44a'", "(window.TCCC_GLB || 'assets/thorax.glb')", 0)
patch = R / 'patch_main.py'
if patch.exists():
    exec(patch.read_text())
(O / 'Main.dc.html').write_text(m)
k = (S / 'Karteikarten.dc.html').read_text()
# Vorspul-Knopf war nur für den Entwurf; Zurücksetzen bleibt
k = sub(k, '<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">\n<button onClick="{{plusDay}}"', '<div style="display: grid; grid-template-columns: repeat(1, minmax(0, 1fr)); gap: 8px">\n<button hidden onClick="{{plusDay}}"')
k = sub(k, "'Zum Ausprobieren im Entwurf'", "'Lernstand auf diesem Gerät löschen'")
(O / 'Karteikarten.dc.html').write_text(k)
for f in ('Feedback.dc.html', 'Ndc.dc.html', 'NdcFilm.dc.html'):
    (O / f).write_text((S / f).read_text())
print('ok', len(m), len(k))
