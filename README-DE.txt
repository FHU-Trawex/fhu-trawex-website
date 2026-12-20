FHU TRAWEX - WEBSITE VERSION 0.2 (DEUTSCHE ARBEITSANLEITUNG)

UMGESETZT
- Responsives Design, dunkelgruen / dunkelrot / creme
- PL als Standardsprache, Sprachumschalter PL / EN / DE / UK fuer feste Texte
- Produktkarten mit Bildern, Preis, Status (Dostepny/Sprzedany), Sichtbarkeit und Reihenfolge
- Netlify-Formular vorbereitet (Kontakt)
- Decap CMS: polnische Eingabefelder und Bilder-Upload-Konfiguration
- NEU: automatischer Build von YAML-Produktdateien zu products.json bei jeder Veroeffentlichung

SO WIRD DIE PRODUKTVERWALTUNG SPAETER FUNKTIONIEREN
1. Eigentumer meldet sich unter /admin/ an.
2. In 'Traktorki ogrodowe' Produkt anlegen oder bearbeiten.
3. Marke, Modell, Preis, Fotos und Beschreibung eingeben.
4. Status 'Sprzedany' setzen oder 'Widoczny na stronie' deaktivieren.
5. Speichern. Decap schreibt die YAML-Datei in das GitHub-Repository.
6. Netlify startet automatisch den Build (npm run build) und veroeffentlicht den neuen Katalog.

WICHTIG: FOLGENDE EINRICHTUNG IST NOCH OFFEN
A. GitHub-Repository erstellen, Code hochladen und Netlify mit GitHub verbinden.
B. admin/config.yml: OWNER/REPOSITORY durch den tatsaechlichen GitHub-Pfad ersetzen.
C. Eine OAuth-Anmeldung fuer Decap CMS mit GitHub einrichten. GitHub-Backend allein reicht NICHT: ein sicherer OAuth-Authentifizierungsdienst ist notwendig. Ohne ihn funktioniert /admin nicht. Ein solcher Dienst muss erst ausgewaehlt, eingerichtet und getestet werden. Nicht einfach ungeprueft oeffentlich schalten.
D. Kontaktformular nach dem Netlify-Deployment testen und E-Mail-Benachrichtigung einrichten. Es fehlen noch Empfaengeradresse und korrekte Datenschutzinformationen.
E. Logo, echte Produktfotos und Unternehmensangaben ergaenzen.
F. Alle neuen Produktbeschreibungen auch in DE/EN/UK bereitstellen. Ohne vorhandene Uebersetzung wird PL angezeigt; kostenlose automatische Uebersetzung ist noch NICHT eingebaut.
G. Polnische rechtliche Pflichtangaben und Datenschutz vor Veroeffentlichung pruefen.

KOSTEN: Kein kostenpflichtiges Paket eingebaut. Netlify-Free-Kontingente sind begrenzt; ein dauerhaft kostenloser Betrieb bei beliebigem Traffic ist nicht garantiert. Eine eigene .pl-Domain kostet in der Regel extra.

TECHNISCHER TEST
- npm install
- npm run build
- Danach products.json kontrollieren.
- Zur lokalen Vorschau z.B. einen lokalen Webserver im Projektverzeichnis verwenden.

Visual in this file was generated with Microsoft Copilot.
