# Tanken & Parken v5.39

## Parkmodul 2.0 – sauberer Schnitt

- Alle alten Parkplatz-Cache-/Report-Schluessel werden beim Start entfernt.
- Es gibt nur noch einen Parkplatz-Zustand: `parkingItems` aus der regionalen GitHub-Parkdatenabfrage.
- Ergebnisliste, Diagnose und MapLibre-GeoJSON werden aus genau diesem Zustand erzeugt.
- Keine Migration oder Wiederverwendung alter Parkplatzdaten.
- `amenity=parking` und `amenity=parking_entrance` werden geladen.
- Nur explizites Straßenparken (`street_side`, `lane`, `on_kerb` usw.) wird ausgeschlossen.
- Tankstellenmodul bleibt getrennt und unverändert.
- Service Worker und Assets sind konsistent auf v5.35 versioniert.

- Kleine UI-Aenderung: Nach Auswahl eines Adressvorschlags wird die Vorschlagsliste sofort geleert und geschlossen.

- Parkmodul 2.0: lokale Meldefunktion pro OSM-Objekt hinzugefügt.
- Meldungen bleiben ausschließlich auf dem Gerät und färben den betreffenden Parkplatzmarker orange.

## v5.32
- Regionaler Schwaben-Test: Manifest und Kacheln von GitHub Pages, kein Overpass.
- Radiusfilter vor bestehender OSM-Filterung; Cache pro Manifest-Version.
- Kachelverfügbarkeit ist kein Nachweis vollständiger regionaler Abdeckung.

## v5.33
- Deutschlandweiter Datenbestand; regionaler Testhinweis entfernt.
- Erfolgreiche GPS-Ortung leert Suchfeld und Vorschlaege.

## v5.34
- Gebührenpflichtige Kundenparkhäuser und Kundentiefgaragen anzeigen, mit Zugangshinweis.
- Übrige Kundenparkplätze und private Parkplätze weiterhin ausschließen.

## v5.35 automatische Adresssuche
TomTom automatisch bei bestaetigter Suche mit fehlender Hausnummer. Kein Token im Client. Worker v1.2 mit CORS und Monatskontingent erforderlich. Lizenzklaerung vor oeffentlicher Freigabe.

## v5.36
- Explizite Suchbestätigung per Enter oder Suchsymbol; Hausnummernsuche ohne parallele Vorschlagsabfrage.
- Updateprüfung bei Rückkehr und jede Minute im Vordergrund; Versionsanzeige antippen, um ein verfügbares Update zu laden.

## v5.38
- Nominatim-Vorschlaege auch bei Eingabe einer Hausnummer wieder aktiv.
- Enter und Lupe brechen alte Vorschlagsabfragen ab; TomTom nur bei bestaetigter Suche.

## v5.39
- Parkplatz-POIs der Vektor-Grundkarte ausblenden; eigene Marker unveraendert.
