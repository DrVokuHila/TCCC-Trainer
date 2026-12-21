# Test-Version: nur NDC, Lernkarten und 9-Liner. Wird von build.py mit exec() ausgeführt (Variable m = Main.dc.html).

# Startseite: Demo-Zahlen nach MARCH und "Weiterlernen" raus, dafür Hinweis zur Testversion
a = m.index('<div style="display: flex; flex-direction: column; gap: 8px">\n<div style="display: flex; justify-content: space-between; align-items: baseline; font-size: 13px; color: #5E6257"><span>Stand nach MARCH')
b = m.index('<div style="display: flex; flex-direction: column; gap: 8px">\n<p style="margin: 0; font-size: 14px; font-weight: 500; color: #5E6257">Bereiche</p>')
m = m[:a] + '''<section class="card" style="display: flex; flex-direction: column; gap: 4px; padding: 16px; border-color: #D2CFC5">
<span style="font-size: 14px; font-weight: 500">Testversion</span>
<span style="font-size: 13px; line-height: 1.45; color: #5E6257">Enthält Nadeldekompression, Lernkarten und 9-Liner. Inhalte sind noch nicht fachlich abgenommen. Dein Fortschritt bleibt nur auf diesem Gerät.</span>
</section>

''' + m[b:]
m = sub(m, '<p style="margin: 0; font-size: 14px; font-weight: 500; color: #5E6257">Bereiche</p>', '<p style="margin: 0; font-size: 14px; font-weight: 500; color: #5E6257">Üben</p>')

# Kacheln der Startseite: direkt zu den drei Testinhalten + Quellen
m = sub(m, "[['area', 'Lernbereich', 'Anwendungen, Lernkarten, Szenarien'], ['sources', 'Quellen', 'Leitlinien & Material'], ['index', 'Lehrverzeichnis', 'Alle Themen im Überblick'], ['news', 'Aktuelles', '1 neue Meldung']].map(([id, title, sub], i) => ({\n      title, sub, icon: I[id], pick: go(id),",
  "[['ndc', 'Nadeldekompression (NDC)', 'Steckbrief und Übung am 3D-Brustkorb', 'M12 3v18M7 8h10M8 13h8'], ['cards', 'Lernkarten', 'Wie Anki, mit Prüfungsdatum', 'M4 6h12v12H4zM8 3h12v12'], ['nine', '9-Liner MEDEVAC', 'Verwundetentransport anfordern, 4 Lagen', 'M3 9h13M16 9l3-3M5 9v4h9l2-4M8 13l-2 4M12 13l2 4M10 5v4M1 5h18'], ['sources', 'Quellen', 'Leitlinien und Material']].map(([id, title, sub, ic], i) => ({\n      title, sub, icon: ic || I[id], pick: id === 'ndc' ? openSkill('ndc') : id === 'nine' ? go('nine', { nl: { view: 'menu' } }) : go(id),")

# Untere Leiste (Start/Lernen/Fortschritt) ausblenden: alles geht von der Startseite aus
m = sub(m, '<sc-if value="{{showChrome}}" hint-placeholder-val="{{ true }}">\n<nav', '<sc-if value="{{showChrome && tabs.length}}" hint-placeholder-val="{{ true }}">\n<nav')
m = sub(m, "const tabs = [['home', 'Start'], ['area', 'Lernen'], ['progress', 'Fortschritt']].concat(isPr ? [['exam', 'Prüfen']] : [])", "const tabs = [].concat([])")

# Zurück führt immer zur Startseite
m = sub(m, "skills: ['area', 'Lernbereich'], skill: ['skills', 'Anwendungen'], cards: ['area', 'Lernbereich']", "skills: ['home', 'Start'], skill: ['home', 'Start'], cards: ['home', 'Start']")
m = sub(m, "nine: ['area', 'Lernbereich'] };", "nine: ['home', 'Start'] };")

# Feedback: eigene Kachel und eigener Bildschirm (Baustein Feedback.dc.html)
m = sub(m, "['sources', 'Quellen', 'Leitlinien und Material']]", "['sources', 'Quellen', 'Leitlinien und Material'], ['feedback', 'Feedback geben', 'Lob, Fehler, fachliche Hinweise an Hauke', 'M4 5h16v11H9l-5 4z']]")
m = sub(m, '<sc-if value="{{isNine}}" hint-placeholder-val="{{ false }}">', '<sc-if value="{{isFeedback}}" hint-placeholder-val="{{ false }}">\n<dc-import name="Feedback" hint-size="100%,900px"></dc-import>\n</sc-if>\n\n<sc-if value="{{isNine}}" hint-placeholder-val="{{ false }}">')
m = sub(m, "isNine: screen === 'nine',", "isNine: screen === 'nine', isFeedback: screen === 'feedback',")
m = sub(m, "nine: ['home', 'Start'] };", "nine: ['home', 'Start'], feedback: ['home', 'Start'] };")
