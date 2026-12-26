export default [
{
  id: 'atmung', titel: 'Atemnot', kurz: 'Atemweg sichern, Sauerstoff geben, Ursachen unterscheiden',
  lektionen: [
  {
    id: 'atmung-weg', titel: 'Atemweg und Beatmung', min: 8,
    text: `
## Wer bewusstlos ist, kann ersticken
Mit dem Bewusstsein verschwinden Muskelspannung und Schutzreflexe. Die Zunge fällt zurück, Erbrochenes läuft in die Lunge. Deshalb gilt:
- bewusstlos **mit normaler Atmung**: Seitenlage, Atmung laufend kontrollieren
- bewusstlos **ohne normale Atmung**: Reanimation

## Hilfsmittel, von einfach bis komplex
| Hilfsmittel | Wofür | Achtung |
| Guedel-Tubus (Mund) | hält die Zunge vom Rachen weg | nur bei tief Bewusstlosen, sonst Würgereiz |
| Wendl-Tubus (Nase) | wird auch bei erhaltenem Würgereiz oft toleriert | nicht bei Verdacht auf Schädelbasisbruch |
| Absaugung | entfernt Blut, Schleim, Erbrochenes | nur unter Sicht, höchstens 10 bis 15 Sekunden |
| Larynxmaske, Larynxtubus | dichtet über dem Kehlkopf | nur nach Schulung |
| Endotrachealtubus | sicherster Schutz | Aufgabe erfahrener Fachkräfte |

Größe Guedel: vom Mundwinkel bis zum Ohrläppchen. Größe Wendl: von der Nasenspitze bis zum Ohrläppchen.

## Beatmen mit Beutel und Maske
Die Technik ist schwieriger, als sie aussieht. Am besten zu zweit: Eine Person hält die Maske mit beiden Händen dicht, die andere drückt den Beutel.
1. Kopf überstrecken, Maske von der Nasenwurzel her aufsetzen
2. **C-Griff**: Daumen und Zeigefinger drücken die Maske an, die übrigen drei Finger ziehen den Unterkiefer **in die Maske**
3. Beutel in einer Sekunde sanft drücken, bis sich der Brustkorb hebt
4. Erwachsene: etwa alle 6 Sekunden ein Atemzug, wenn ein Puls vorhanden ist
5. Reservoirbeutel und 15 Liter Sauerstoff anschließen

?? Warum ist zu viel Beatmung schädlich? :: Zu viel Druck öffnet die Speiseröhre, der Magen füllt sich, die Person erbricht. Zu häufiges Beatmen erhöht außerdem den Druck im Brustkorb. Dann fließt weniger Blut zum Herzen zurück, und der Kreislauf bricht weiter ein.

## Stabile Seitenlage
1. Nahen Arm nach oben anwinkeln
2. Fernen Arm über die Brust, Handrücken an die Wange
3. Fernes Knie hochziehen und die Person zu dir herüberrollen
4. Kopf überstrecken, Mund leicht öffnen und zum Boden richten
5. Atmung mindestens jede Minute prüfen, Wärme erhalten

!! Seitenlage ist keine Endstation. Die Atmung kann jederzeit aussetzen, also bleibst du dabei.

**Zwei Ausnahmen** nennen die Leitlinien 2025: Bei Schnappatmung wird reanimiert. Und nach einem Unfall drehst du die Person nicht in die Seitenlage, sondern hältst den Atemweg in Rückenlage mit dem Esmarch-Handgriff frei.

?? Und wenn die verletzte Person erbricht? :: Dann geht der Atemweg vor der Wirbelsäule. Dreht sie mit mehreren Helfenden als Ganzes zur Seite, Kopf, Hals und Körper in einer Linie, und saugt ab. Bist du allein, dreh sie trotzdem: Ein verlegter Atemweg ist sicher tödlich, eine Wirbelsäulenverletzung nur möglich.`,
    fragen: [
      ['Wie misst du die Größe eines Guedel-Tubus ab?', ['Mundwinkel bis Ohrläppchen'], ['Nasenspitze bis Ohrläppchen', 'Kinn bis Kehlkopf', 'Nach Körpergewicht'], 'Nasenspitze bis Ohrläppchen gilt für den Wendl-Tubus.'],
      ['Was ist beim Verdacht auf einen Schädelbasisbruch ungünstig?', ['Wendl-Tubus'], ['Absaugen des Mundes', 'Sauerstoffmaske', 'Oberkörper leicht erhöht'], 'Ein Nasentubus kann bei Brüchen der Schädelbasis Schaden anrichten.'],
      ['Wie oft beatmest du einen Erwachsenen mit Puls, der nicht mehr ausreichend atmet?', ['Etwa alle 6 Sekunden'], ['Jede Sekunde', 'Alle 2 Sekunden', 'Einmal pro Minute'], 'Rund 10 Atemzüge pro Minute reichen. Mehr schadet dem Kreislauf.'],
    ],
    karten: [
      ['Größe Wendl-Tubus', 'Nasenspitze bis Ohrläppchen.'],
      ['Größe Guedel-Tubus', 'Mundwinkel bis Ohrläppchen.'],
      ['C-Griff', 'Daumen und Zeigefinger halten die Maske, drei Finger ziehen den Unterkiefer in die Maske.'],
      ['Beatmungsfrequenz bei Erwachsenen mit Puls', 'Rund 10 pro Minute, also alle 6 Sekunden, je etwa 1 Sekunde.'],
    ],
  },
  {
    id: 'atmung-sauerstoff', titel: 'Sauerstoff richtig einsetzen', min: 6,
    text: `
Sauerstoff ist ein Medikament: mit Indikation, Dosis und Nebenwirkungen.

## Womit?
| Gerät | Fluss | Etwa erreichbarer O2-Anteil |
| Nasenbrille | 1 bis 6 l/min | 24 bis 44 % |
| Einfache Maske | 5 bis 10 l/min | 40 bis 60 % |
| Maske mit Reservoir | 10 bis 15 l/min | bis etwa 90 % |
| Beutel mit Reservoir | 15 l/min | fast 100 % |

Eine einfache Maske braucht mindestens 5 Liter, sonst atmet die Person ihr eigenes CO2 wieder ein. Beim Reservoir muss der Beutel beim Einatmen gefüllt bleiben.

## Wie viel?
- **Lebensbedrohlich** (Schock, Reanimation, schweres Trauma, CO-Vergiftung): sofort maximal, 15 l/min mit Reservoir
- **Sonst nach Messung**: Die Leitlinien 2025 für Erste Hilfe nennen 94 bis 98 % als Ziel, die deutsche S3-Leitlinie von 2021 nennt 92 bis 96 % und wird gerade überarbeitet. Lerne die Vorgabe deiner Ausbildungsstätte
- **Bekannte schwere COPD** mit Risiko für CO2-Anstieg: Ziel 88 bis 92 %. Liegt der Wert darunter und besteht Atemnot, bekommt auch diese Person zuerst viel Sauerstoff

Wer genug Sauerstoff im Blut hat, braucht keinen zusätzlichen. Auch nicht beim Herzinfarkt.

?? Gibt es zu viel Sauerstoff? :: Ja. Zu hohe Werte verengen Gefäße, auch die Herzkranzgefäße, und fördern Zellschäden. Studien zeigen bei unkritischer Gabe eher schlechtere Ergebnisse. Trotzdem gilt: Einer Person in akuter Atemnot wird Sauerstoff nie aus Angst vor Nebenwirkungen vorenthalten, auch nicht bei COPD. Du dosierst nach Wert und beobachtest Atmung und Wachheit.

## Wie lange reicht die Flasche?
**Vorrat = Flaschenvolumen × Druck.** Eine 2-Liter-Flasche mit 200 bar enthält 400 Liter. Zieh einen Rest ab, zum Beispiel 10 bar pro Liter Volumen, also 20 Liter. Bei 15 l/min bleiben rund 25 Minuten.

## Sicherheit
- Kein Fett, kein Öl, keine Handcreme an Armaturen: Brandgefahr
- Kein offenes Feuer, keine Zigaretten in der Nähe
- Flasche gegen Umfallen sichern
- Ventil langsam öffnen
- Vor einer Defibrillation frei strömenden Sauerstoff mindestens einen Meter entfernen

!! Vor jedem Dienst: Druck prüfen, Rechnung im Kopf machen.`,
    fragen: [
      ['Eine 2-Liter-Flasche zeigt 150 bar. Wie viel Sauerstoff ist etwa enthalten?', ['300 Liter'], ['75 Liter', '150 Liter', '3000 Liter'], '2 Liter × 150 bar = 300 Liter. Bei 15 l/min sind das ohne Reserve 20 Minuten.'],
      ['Welcher Zielbereich gilt bei bekannter schwerer COPD mit Risiko für CO2-Anstieg?', ['88 bis 92 %'], ['98 bis 100 %', '70 bis 80 %', '94 bis 98 %'], 'Bei diesen Personen reicht ein niedrigerer Wert, um CO2-Anreicherung zu vermeiden.'],
      ['Mit welchem Fluss betreibst du eine einfache Sauerstoffmaske mindestens?', ['5 l/min'], ['1 l/min', '2 l/min', '15 l/min'], 'Darunter sammelt sich ausgeatmetes CO2 in der Maske.'],
    ],
    karten: [
      ['Rechnung Sauerstoffvorrat', 'Flaschenvolumen × Druck. 2 l × 200 bar = 400 Liter.'],
      ['Zielsättigung bei COPD mit CO2-Risiko', '88 bis 92 %.'],
      ['Maske mit Reservoir: Fluss', '10 bis 15 Liter pro Minute, Reservoir muss gefüllt bleiben.'],
      ['Warum kein Fett an Sauerstoffarmaturen?', 'Fett kann sich bei hohem Sauerstoffdruck selbst entzünden.'],
    ],
  },
  {
    id: 'atmung-ursachen', titel: 'Ursachen der Atemnot', min: 9,
    text: `
## Hinhören hilft
| Geräusch | Wo sitzt das Problem? | Typisch bei |
| Stridor beim **Ein**atmen | obere Atemwege | Fremdkörper, Schwellung, Pseudokrupp |
| Pfeifen (Giemen) beim **Aus**atmen | untere Atemwege | Asthma, COPD |
| Feuchtes Rasseln, Brodeln | Flüssigkeit in den Alveolen | Lungenödem, Pneumonie |
| Einseitig abgeschwächt | Lunge entfaltet sich nicht | Pneumothorax |

## Asthma bronchiale
Bronchien sind überempfindlich: Muskeln verkrampfen, Schleimhaut schwillt, zäher Schleim. Luft kommt hinein, aber schlecht heraus.
- **Zeichen**: verlängertes Ausatmen, Giemen, sitzt nach vorn gebeugt (Kutschersitz)
- **Maßnahmen**: beruhigen, Oberkörper hoch, Lippenbremse, eigenes Notfallspray unterstützen, Sauerstoff nach Wert, Notruf
- **Lebensgefahr**: spricht nur einzelne Wörter, wird schläfrig, Atemgeräusch verschwindet („stille Lunge“)

## COPD
Dauerhaft verengte, zerstörte Atemwege, meist durch Rauchen. Eine Verschlechterung (Exazerbation) wird häufig durch Infekte ausgelöst. Behandlung ähnlich, Sauerstoff mit Zielwert 88 bis 92 %.

## Lungenödem
Meist schafft das linke Herz es nicht, das Blut abzutransportieren. Es staut in die Lunge zurück, Flüssigkeit tritt in die Alveolen.
- **Zeichen**: Atemnot, Brodeln, schaumiger, teils rosa Auswurf, Angst, kaltschweißig
- **Maßnahmen**: **sitzen, Beine herabhängen lassen**, Sauerstoff, Notarzt

## Lungenembolie
Ein Gerinnsel, meist aus den Beinvenen, verstopft eine Lungenarterie.
- **Hinweise**: plötzliche Atemnot, atemabhängiger Schmerz, schneller Puls, einseitig geschwollenes Bein, lange Reise, Operation, Pille
- **Maßnahmen**: strikt nicht mehr laufen lassen, Oberkörper hoch, Sauerstoff, Notarzt

## Hyperventilation
Zu viel CO2 wird abgeatmet. Kribbeln um den Mund und in den Fingern, Pfötchenstellung, Schwindel. Ruhig begleiten, langsam ausatmen lassen. Die Tüte über dem Gesicht wird **nicht** mehr empfohlen.

!! Hyperventilation ist eine Ausschlussdiagnose. Auch bei Lungenembolie, Herzinfarkt und Übersäuerung atmen Menschen schnell. Erst messen und beurteilen, dann beruhigen.

?? Warum hilft die Lippenbremse? :: Wer gegen die locker geschlossenen Lippen ausatmet, erzeugt einen leichten Gegendruck. Der hält die kleinen Bronchien offen, die sonst beim Ausatmen zusammenfallen. So entweicht mehr verbrauchte Luft.`,
    fragen: [
      ['Pfeifendes Geräusch beim Einatmen spricht für ein Problem ...', ['in den oberen Atemwegen'], ['in den Alveolen', 'im Rippenfell', 'in den kleinen Bronchien'], 'Inspiratorischer Stridor: obere Atemwege. Exspiratorisches Giemen: untere Atemwege.'],
      ['Wie lagerst du jemanden mit Lungenödem?', ['Sitzend, Beine herabhängend'], ['Flach mit erhöhten Beinen', 'Stabile Seitenlage', 'Bauchlage'], 'So versackt ein Teil des Blutes in den Beinen und das Herz wird entlastet. Beine hoch würde es überlasten.'],
      ['Asthmaanfall: Das Pfeifen verschwindet, die Person wird schläfrig. Was bedeutet das?', ['Lebensgefahr, es wird kaum noch Luft bewegt'], ['Das Spray wirkt', 'Die Person beruhigt sich', 'Es war Hyperventilation'], 'Die stille Lunge ist ein Zeichen der Erschöpfung. Beatmung vorbereiten, Notarzt.'],
      ['Junge Frau, plötzliche Atemnot, linke Wade geschwollen, vorgestern Langstreckenflug. Verdacht?', ['Lungenembolie'], ['Asthma', 'Hyperventilation', 'Pseudokrupp'], 'Thrombose im Bein plus plötzliche Atemnot ist die klassische Kombination.'],
    ],
    karten: [
      ['Giemen beim Ausatmen', 'Verengte untere Atemwege: Asthma oder COPD.'],
      ['Stridor beim Einatmen', 'Verengte obere Atemwege: Fremdkörper, Schwellung, Pseudokrupp.'],
      ['Lagerung beim kardialen Lungenödem', 'Oberkörper hoch, Beine herabhängen lassen.'],
      ['Alarmzeichen im Asthmaanfall', 'Nur einzelne Wörter, Schläfrigkeit, stille Lunge, sinkende Sättigung.'],
      ['Risikofaktoren Lungenembolie', 'Beinvenenthrombose, lange Immobilität, Operation, Schwangerschaft, Pille, Tumor.'],
    ],
  },
  ],
},
{
  id: 'kreislauf', titel: 'Herz und Schock', kurz: 'Brustschmerz, Rhythmusstörungen, Schockformen, Anaphylaxie',
  lektionen: [
  {
    id: 'kreislauf-acs', titel: 'Brustschmerz und Herzinfarkt', min: 8,
    text: `
## Akutes Koronarsyndrom (ACS)
Ein Plaque in einem Herzkranzgefäß reißt auf, ein Gerinnsel verengt oder verschließt das Gefäß. Der Muskel dahinter stirbt ab, wenn es nicht schnell wieder geöffnet wird. **Zeit ist Muskel.**

ACS ist ein Sammelbegriff:
- **STEMI**: Infarkt mit ST-Hebungen im EKG, Gefäß meist ganz verschlossen, sofort ins Katheterlabor
- **NSTEMI**: Infarkt ohne ST-Hebungen, nachweisbar über Troponin im Blut
- **Instabile Angina pectoris**: Beschwerden ohne nachweisbaren Zelluntergang

Vor Ort behandelst du alle gleich ernst.

## Zeichen
- Druck oder Enge hinter dem Brustbein, länger als 5 Minuten
- Ausstrahlung in Arm, Schulter, Kiefer, Rücken oder Oberbauch
- Kaltschweiß, Blässe, Übelkeit, Todesangst, Atemnot

!! Frauen, Ältere und Menschen mit Diabetes haben oft untypische Zeichen: Erschöpfung, Übelkeit, Oberbauchschmerz, Atemnot. Ein fehlender Brustschmerz schließt einen Infarkt nicht aus.

## Maßnahmen
1. Jede Anstrengung beenden, auch der Weg zum Zelt zählt
2. Oberkörper erhöht lagern, beengende Kleidung öffnen, beruhigen
3. **Rettungsdienst mit Notarzt** anfordern
4. AED bereitlegen: Kammerflimmern droht vor allem in der ersten Stunde
5. Vitalwerte engmaschig, Sauerstoff nur bei niedriger Sättigung
6. 12-Kanal-EKG, sobald verfügbar, möglichst innerhalb von 10 Minuten
7. Medikamente vorbereiten: ASS, Gerinnungshemmer, Schmerzmittel gibt die dafür befugte Person

Für die Erste Hilfe nennen die Leitlinien 2025 auch: der Person helfen, 150 bis 500 mg ASS zu kauen, außer bei Allergie, und ihr eigenes Nitrospray zu nehmen. Ob du das im Dienst anbieten darfst, regelt dein Standort.

?? Warum ist Nitrospray nicht harmlos? :: Es erweitert Gefäße und senkt den Blutdruck. Gefährlich wird es bei systolischen Werten unter etwa 100 mmHg, bei einem Infarkt der rechten Herzkammer und nach Potenzmitteln in den letzten 24 bis 48 Stunden. Außerdem ist Besserung nach Nitro kein Beweis, dass es das Herz war.

## Was noch hinter Brustschmerz steckt
| Ursache | Typischer Hinweis |
| Aortendissektion | schlagartig, reißend, Blutdruck rechts und links verschieden |
| Lungenembolie | Atemnot, atemabhängig, Beinschwellung |
| Spannungspneumothorax | einseitig kein Atemgeräusch, rascher Verfall |
| Rippen, Muskeln | durch Druck oder Bewegung auslösbar |
| Speiseröhre | brennend, lageabhängig |

Die ersten drei und der Infarkt sind lebensbedrohlich. Von ihnen gehst du aus, bis sie ausgeschlossen sind.`,
    fragen: [
      ['Welche Lagerung ist beim Verdacht auf einen Herzinfarkt mit stabilem Kreislauf richtig?', ['Oberkörper erhöht'], ['Flach mit erhöhten Beinen', 'Bauchlage', 'Auf und ab gehen'], 'Das entlastet das Herz. Bei erhöhten Beinen strömt mehr Blut zurück und das Herz muss mehr leisten.'],
      ['Warum liegt beim ACS der AED bereit?', ['Weil jederzeit Kammerflimmern auftreten kann'], ['Weil er den Blutdruck misst', 'Weil er das Gerinnsel auflöst', 'Weil er vorbeugend schockt'], 'Der plötzliche Rhythmustod ist in der Frühphase die Haupttodesursache.'],
      ['Diabetikerin, 71 Jahre, plötzlich erschöpft, übel und kaltschweißig, kein Brustschmerz. Was denkst du?', ['Ein Herzinfarkt ist möglich'], ['Ohne Brustschmerz kein Infarkt', 'Sicher nur Magen-Darm', 'Sie soll sich ausschlafen'], 'Nervenschäden bei Diabetes können den Schmerz verdecken. Auch der Blutzucker gehört gemessen.'],
    ],
    karten: [
      ['Drei Formen des ACS', 'STEMI, NSTEMI, instabile Angina pectoris.'],
      ['Untypische Infarktzeichen', 'Erschöpfung, Übelkeit, Oberbauchschmerz, Atemnot. Häufiger bei Frauen, Älteren, Diabetes.'],
      ['Wann ist Nitro gefährlich?', 'Niedriger Blutdruck, Rechtsherzinfarkt, Potenzmittel in den letzten 24 bis 48 Stunden.'],
      ['Lebensbedrohliche Ursachen von Brustschmerz', 'Infarkt, Lungenembolie, Aortendissektion, Spannungspneumothorax.'],
    ],
  },
  {
    id: 'kreislauf-schock', titel: 'Schock verstehen', min: 9,
    text: `
Schock im medizinischen Sinn ist kein Schreck, sondern ein **Missverhältnis zwischen Sauerstoffangebot und Sauerstoffbedarf** der Zellen, meist durch zu wenig Durchblutung.

## Vier Formen
| Form | Was fehlt | Beispiele | Haut |
| Hypovolämisch | Volumen | Blutung, Durchfall, Verbrennung | blass, kalt |
| Kardiogen | Pumpkraft | Infarkt, Rhythmusstörung | blass, kalt, gestaute Halsvenen |
| Obstruktiv | freie Bahn | Lungenembolie, Spannungspneumothorax, Herzbeuteltamponade | blass, gestaute Halsvenen |
| Distributiv | Gefäßspannung | Anaphylaxie, Sepsis, Rückenmarksverletzung | anfangs oft warm, gerötet |

## Die Phasen
1. **Kompensiert**: Puls und Atmung steigen, Haut wird blass, Blutdruck bleibt normal
2. **Dekompensiert**: Blutdruck fällt, Bewusstsein trübt ein
3. **Irreversibel**: Organe versagen

Gesunde junge Menschen halten den Druck lange stabil und brechen dann plötzlich ein.

## Schock-Index
**Puls geteilt durch systolischen Blutdruck.** Normal etwa 0,5 bis 0,7. Ab etwa **1,0** besteht der Verdacht auf einen relevanten Schock. Beispiel: Puls 120, Blutdruck 95 ergibt 1,26.

Der Index täuscht bei Betablockern, Schwangeren und gut Trainierten. Er ergänzt deinen Eindruck, ersetzt ihn nicht.

@@ lagerung

## Was du tust
- Ursache behandeln: Blutung stoppen, Allergen entfernen
- Flach lagern. Beine anheben nur bei Volumenmangel oder Kollaps ohne Verletzung
- **Nicht** die Beine hoch bei Herzproblem, Atemnot, Verletzung von Kopf, Brust, Bauch, Becken oder Wirbelsäule
- Sauerstoff hoch dosiert, Wärme erhalten, nichts essen oder trinken
- Notarzt, Infusion vorbereiten

?? Warum nicht einfach viel Infusion bei starker Blutung? :: Kristalloide Infusionen tragen keinen Sauerstoff, verdünnen die Gerinnungsfaktoren und kühlen aus. Ein steigender Druck kann außerdem frische Gerinnsel wieder wegdrücken. Bei unkontrollierter Blutung lässt man deshalb oft bewusst einen niedrigeren Druck zu (permissive Hypotension). Ausnahme: Schädel-Hirn-Trauma, da braucht das Gehirn Druck.

## Sepsis: der unterschätzte Schock
Eine Infektion gerät außer Kontrolle. Verdächtig sind bei bestehendem Infekt: **Atemfrequenz ab 22, veränderte Bewusstseinslage, systolischer Blutdruck bis 100 mmHg** (qSOFA). Zwei von drei Zeichen sind ein Alarm. Umgekehrt gilt das nicht: Ein unauffälliger qSOFA schließt eine Sepsis **nicht** aus, er übersieht viele. Die deutsche Leitlinie nennt seit 2025 deshalb den ausführlicheren Punktwert NEWS2 als Alternative. Sepsis gehört zu den häufigen Todesursachen in Deutschland und ist zeitkritisch wie ein Infarkt.

!! Kalt, blass, nass, schnell: Diese vier Worte sind dein Schockalarm, lange bevor der Blutdruck fällt.`,
    fragen: [
      ['Puls 130, Blutdruck 100/60. Wie hoch ist der Schock-Index?', ['1,3'], ['0,77', '2,1', '0,6'], '130 geteilt durch 100 ergibt 1,3. Das ist deutlich erhöht.'],
      ['Bei welcher Schockform sind die Beine **nicht** anzuheben?', ['Kardiogener Schock'], ['Austrocknung ohne Verletzung', 'Einfacher Kreislaufkollaps', 'Flüssigkeitsmangel nach Durchfall'], 'Das schwache Herz könnte das zusätzliche Blut nicht bewältigen.'],
      ['Welcher Schock beginnt oft mit warmer, geröteter Haut?', ['Distributiver Schock'], ['Hypovolämischer Schock', 'Kardiogener Schock', 'Obstruktiver Schock'], 'Bei Anaphylaxie und Sepsis sind die Gefäße weit gestellt.'],
      ['Welche Zeichen gehören zum qSOFA?', ['Atemfrequenz ab 22 pro Minute', 'Verändertes Bewusstsein'], ['Fieber über 39 °C', 'Blutzucker über 200 mg/dl'], 'Das dritte Kriterium ist ein systolischer Blutdruck bis 100 mmHg. Fieber gehört nicht dazu und kann fehlen.'],
    ],
    karten: [
      ['Definition Schock', 'Missverhältnis zwischen Sauerstoffangebot und Sauerstoffbedarf der Zellen.'],
      ['Vier Schockformen', 'Hypovolämisch, kardiogen, obstruktiv, distributiv.'],
      ['Schock-Index', 'Puls ÷ systolischer Blutdruck. Ab etwa 1,0 verdächtig.'],
      ['qSOFA', 'Atemfrequenz ab 22, verändertes Bewusstsein, systolisch bis 100 mmHg. Unauffällig schließt er eine Sepsis nicht aus.'],
      ['Wann Beine nicht hochlagern?', 'Bei Herzproblem, Atemnot, Verletzung von Kopf, Brust, Bauch, Becken, Wirbelsäule.'],
    ],
  },
  {
    id: 'kreislauf-anaphylaxie', titel: 'Anaphylaxie', min: 6,
    text: `
Das Immunsystem schüttet nach Kontakt mit einem Allergen massenhaft Histamin und andere Botenstoffe aus. Gefäße werden weit und undicht, Bronchien eng, Schleimhäute schwellen. Das kann in Minuten tödlich sein.

## Häufige Auslöser
- Kinder: Nahrungsmittel, besonders Erdnuss
- Erwachsene: Insektengift, Medikamente (Antibiotika, Schmerzmittel, Kontrastmittel)

## Schweregrade
| Grad | Zeichen |
| I | nur Haut: Quaddeln, Rötung, Juckreiz |
| II | zusätzlich Übelkeit, leichte Atemnot, schneller Puls, Blutdruckabfall |
| III | schwere Atemnot, Schock, Bewusstseinsstörung |
| IV | Kreislaufstillstand |

Der Verlauf kann Grade überspringen. Die Haut kann bei schweren Verläufen unauffällig sein.

## Wann ist es Anaphylaxie?
Plötzlicher Beginn **und** Problem bei A, B oder C, meist mit Hautzeichen. Dann zählt jede Minute.

## Maßnahmen
1. Allergen entfernen: Infusion stoppen, Stachel seitlich wegkratzen
2. **Adrenalin in den Muskel**, seitlicher Oberschenkel, durch die Kleidung möglich
3. Notruf mit Notarzt
4. Grundsätzlich flach, bei Kreislaufschwäche Beine hoch. Bei schwerer Atemnot sitzend. **Nicht aufstehen oder herumlaufen lassen**
5. Sauerstoff hoch dosiert
6. Wirkt es nach 5 Minuten nicht: zweite Dosis

Dosis in der ärztlichen Therapie: 0,01 mg pro kg, bei Erwachsenen höchstens **0,5 mg** intramuskulär. Autoinjektoren enthalten feste Dosen, meist 0,15, 0,3 oder 0,5 mg. Seit 2025 gibt es in Deutschland auch ein Nasenspray (2 mg für Erwachsene und Kinder ab 30 kg), die Leitlinien nennen es als Ausweg, wenn kein Injektor da ist. Du unterstützt die Person bei ihrem eigenen Mittel. Darüber hinaus gilt, was deine Ärztliche Leitung freigibt.

?? Warum Adrenalin und nicht zuerst Antihistaminikum? :: Adrenalin wirkt gegen alle drei Probleme gleichzeitig: Es verengt Gefäße, öffnet Bronchien und stärkt das Herz, und zwar in Minuten. Antihistaminika und Kortison lindern Hautzeichen und wirken erst nach etwa 30 Minuten oder Stunden. Sie dürfen Adrenalin nicht verzögern.

## Danach
Beschwerden können nach Stunden zurückkehren (biphasischer Verlauf). Deshalb gehört jede Anaphylaxie zur Überwachung in die Klinik.

!! Verzögertes Adrenalin ist der häufigste Fehler. Im Zweifel früh geben.`,
    fragen: [
      ['Wohin wird ein Adrenalin-Autoinjektor gesetzt?', ['Außenseite des Oberschenkels'], ['Oberarm unter die Haut', 'Bauch', 'Direkt in die Vene'], 'Der große Oberschenkelmuskel ist gut durchblutet. Das Mittel wirkt dort schnell und sicher.'],
      ['Nach der ersten Adrenalingabe bessert sich nach 5 Minuten nichts. Was ist richtig?', ['Eine zweite Dosis kann gegeben werden'], ['Mindestens eine Stunde warten', 'Nur noch Antihistaminikum geben', 'Die Person herumgehen lassen'], 'Die Leitlinien 2025 sehen eine zweite Dosis nach 5 Minuten vor, wenn die Beschwerden anhalten.'],
      ['Warum darf eine Person mit Anaphylaxie nicht plötzlich aufstehen?', ['Der Kreislauf kann zusammenbrechen'], ['Der Injektor könnte abbrechen', 'Das Allergen verteilt sich schneller', 'Die Quaddeln werden größer'], 'Weit gestellte Gefäße lassen das Blut in die Beine sacken. Plötzliches Aufrichten kann zum Kreislaufstillstand führen.'],
    ],
    karten: [
      ['Wichtigstes Medikament bei Anaphylaxie', 'Adrenalin intramuskulär in den seitlichen Oberschenkel.'],
      ['Adrenalin bei Anaphylaxie: Dosis Erwachsene', '0,01 mg/kg, höchstens 0,5 mg i.m. Zweite Dosis nach 5 Minuten möglich.'],
      ['Biphasischer Verlauf', 'Beschwerden kehren Stunden später zurück. Deshalb Überwachung in der Klinik.'],
      ['Lagerung bei Anaphylaxie', 'Atemnot: sitzend. Kreislaufproblem: flach, Beine hoch. Nicht aufstehen lassen.'],
    ],
  },
  ],
},
{
  id: 'neuro', titel: 'Bewusstsein und Stoffwechsel', kurz: 'Schlaganfall, Krampfanfall, Zucker, Vergiftungen',
  lektionen: [
  {
    id: 'neuro-schlaganfall', titel: 'Schlaganfall', min: 6,
    text: `
Rund 80 bis 85 % der Schlaganfälle entstehen durch ein verschlossenes Gefäß (**ischämisch**), der Rest durch eine Blutung. Vor Ort kannst du das nicht unterscheiden. Erst die Bildgebung in der Klinik klärt es.

## BE-FAST
| | Prüfen | Auffällig |
| B | Balance | plötzlicher Schwindel, Gangunsicherheit |
| E | Eyes | Sehverlust, Doppelbilder |
| F | Face: lächeln lassen | ein Mundwinkel hängt |
| A | Arms: beide Arme heben, Augen zu | ein Arm sinkt oder dreht sich |
| S | Speech: Satz nachsprechen | verwaschen, falsche Wörter |
| T | Time | Uhrzeit notieren, 112 |

Ein auffälliger Punkt reicht für den Verdacht.

## Die entscheidende Frage
**Wann war die Person zuletzt sicher ohne Beschwerden?** Das ist nicht dasselbe wie „Wann wurde sie gefunden?“. Eine Lyse (Auflösung des Gerinnsels) ist in der Regel innerhalb von 4,5 Stunden möglich, eine Katheterbehandlung in ausgewählten Fällen bis 24 Stunden. Auch wer später kommt, kann also noch profitieren. Notiere auch die Telefonnummer von Zeugen.

## Maßnahmen
1. ABCDE, **Blutzucker messen**: Unterzuckerung kann einen Schlaganfall nachahmen
2. Oberkörper leicht erhöht, etwa 30 Grad, bei niedrigem Druck flach
3. Nichts essen, nichts trinken: Schluckstörung
4. Gelähmte Seite schützen, nicht daran ziehen
5. Sauerstoff nur bei niedriger Sättigung
6. Rascher Transport in eine Klinik mit **Stroke Unit**, mit Voranmeldung

?? Warum senkt man den hohen Blutdruck nicht sofort? :: Rund um das abgestorbene Gewebe liegt ein Bereich, der gerade noch überlebt (Penumbra). Er hängt vom hohen Druck ab. Senkt man ihn unkontrolliert, stirbt mehr Gewebe. Werte um 180 mmHg werden deshalb vor Ort meist toleriert.

## TIA
Verschwinden die Ausfälle nach Minuten wieder, war es vielleicht eine transitorische ischämische Attacke. Das ist keine Entwarnung: Das Risiko für einen richtigen Schlaganfall ist in den nächsten Tagen besonders hoch. Auch sie gehören sofort in die Klinik.

!! Sprachverlust heißt nicht Verständnisverlust. Sprich mit der Person, erkläre, was du tust, und biete Ja-Nein-Fragen an.`,
    fragen: [
      ['Welche Zeitangabe braucht die Stroke Unit?', ['Wann die Person zuletzt sicher beschwerdefrei war'], ['Wann der Notruf einging', 'Wann du eingetroffen bist', 'Wann sie zuletzt beim Arzt war'], 'Daran hängt, ob eine Lyse möglich ist.'],
      ['Warum misst du bei Verdacht auf Schlaganfall den Blutzucker?', ['Unterzuckerung kann die gleichen Zeichen machen'], ['Diabetes schließt Schlaganfall aus', 'Hoher Zucker löst das Gerinnsel', 'Nur fürs Protokoll'], 'Eine Unterzuckerung ist in Minuten behandelbar. Sie zu übersehen wäre fatal.'],
      ['Die Lähmung ist nach 15 Minuten verschwunden. Was nun?', ['Trotzdem sofort in die Klinik'], ['Nach Hause schicken', 'In einer Woche zum Hausarzt', 'Eine Stunde beobachten und entlassen'], 'Eine TIA ist ein Warnzeichen. Das Schlaganfallrisiko ist unmittelbar danach am höchsten.'],
    ],
    karten: [
      ['BE-FAST', 'Balance, Eyes, Face, Arms, Speech, Time.'],
      ['Zeitfenster Lyse beim Schlaganfall', 'In der Regel bis 4,5 Stunden nach Beginn.'],
      ['TIA', 'Vorübergehende Durchblutungsstörung mit rückläufigen Ausfällen. Trotzdem Notfall.'],
    ],
  },
  {
    id: 'neuro-krampf', titel: 'Krampfanfall und Kollaps', min: 6,
    text: `
## Generalisierter Krampfanfall
Nervenzellen entladen sich gleichzeitig. Typischer Ablauf:
1. Plötzlicher Bewusstseinsverlust, manchmal Schrei, Sturz
2. **Tonische Phase**: Versteifung, kurz keine Atmung, bläuliche Haut
3. **Klonische Phase**: rhythmisches Zucken, oft Speichel, Zungenbiss, Einnässen
4. **Nachschlaf** (postiktal): verwirrt, müde, Minuten bis eine Stunde

Die meisten Anfälle enden nach ein bis zwei Minuten von selbst.

## Was du tust
- Vor Verletzung schützen: Gegenstände weg, etwas Weiches unter den Kopf
- **Nicht festhalten, nichts zwischen die Zähne**
- Zeit stoppen
- Danach: Atemweg, Seitenlage, Blutzucker, Verletzungen, ruhig orientieren
- Umstehende wegschicken

## Notruf mit Notarzt bei
- Dauer über **5 Minuten** (Status epilepticus)
- mehreren Anfällen ohne Aufwachen dazwischen
- erstem Anfall, Schwangerschaft, Kopfverletzung, Fieber, Diabetes

?? Epilepsie oder etwas anderes? :: Ein Krampf ist ein Symptom. Dahinter können Unterzuckerung, Sauerstoffmangel, Alkoholentzug, Vergiftung, Meningitis, Hirnblutung oder Schwangerschaftseklampsie stecken. Auch ein **Kreislaufstillstand** beginnt manchmal mit kurzem Zucken. Prüfe deshalb nach dem Zucken immer sofort die Atmung.

## Fieberkrampf
Bei Kindern zwischen etwa 6 Monaten und 5 Jahren, meist harmlos und kurz. Beim ersten Mal immer ärztlich abklären. Überwärmung vermeiden, nicht eiskalt baden.

## Synkope
Kurzer Bewusstseinsverlust durch Minderdurchblutung des Gehirns, rasch und vollständig vorbei.

| Eher harmlos | Alarmzeichen |
| langes Stehen, Hitze, Schmerz, Blut gesehen | beim Sport oder im Liegen |
| vorher Schwindel, Schwarzwerden | ohne jede Vorwarnung |
| jung und gesund | Brustschmerz, Herzerkrankung, Herztod in der Familie |

Maßnahmen: flach hinlegen, Beine hoch, ABCDE, Blutzucker, EKG. Auf Sturzverletzungen achten.

!! Hinweise zur Unterscheidung: Seitlicher Zungenbiss und lange Verwirrtheit sprechen für einen Krampfanfall. Rasches klares Aufwachen spricht für eine Synkope.`,
    fragen: [
      ['Was tust du während eines Krampfanfalls?', ['Kopf polstern', 'Zeit stoppen'], ['Beißkeil einlegen', 'Arme und Beine festhalten'], 'Festhalten und Gegenstände im Mund verursachen Verletzungen.'],
      ['Ab welcher Dauer spricht man von einem Status epilepticus?', ['Ab 5 Minuten'], ['Ab 30 Sekunden', 'Ab 20 Minuten', 'Ab 1 Stunde'], 'Nach 5 Minuten endet ein Anfall oft nicht mehr von selbst. Dann braucht es Medikamente.'],
      ['Ein Läufer bricht mitten im Lauf ohne Vorwarnung kurz zusammen. Wie wertest du das?', ['Als Alarmzeichen für eine Herzursache'], ['Als harmlos, er war erschöpft', 'Als Hyperventilation', 'Als typischen Fieberkrampf'], 'Synkopen unter Belastung können von gefährlichen Rhythmusstörungen kommen.'],
    ],
    karten: [
      ['Status epilepticus', 'Anfall über 5 Minuten oder mehrere Anfälle ohne Erholung dazwischen.'],
      ['Verboten beim Krampfanfall', 'Festhalten und etwas zwischen die Zähne schieben.'],
      ['Alarmzeichen bei Synkope', 'Unter Belastung, im Liegen, ohne Vorwarnung, mit Brustschmerz oder Herzvorgeschichte.'],
    ],
  },
  {
    id: 'neuro-zucker', titel: 'Diabetes-Notfälle', min: 6,
    text: `
## Unterzuckerung und Überzuckerung im Vergleich
| | Unterzuckerung | Ketoazidose (DKA) |
| Beginn | Minuten bis Stunden | Stunden bis Tage |
| Ursache | zu viel Insulin, zu wenig Essen, Sport, Alkohol | zu wenig Insulin, Infekt |
| Haut | kaltschweißig, blass | trocken, warm |
| Atmung | normal | tief und schnell (Kußmaul), Azetongeruch |
| Verhalten | zittrig, aggressiv, verwirrt | durstig, müde, Bauchschmerz |
| Blutzucker | unter 70 mg/dl | meist über 250 mg/dl |

## Unterzuckerung behandeln
**Wach und schluckfähig:**
1. 15 bis 20 g schnell verfügbarer Zucker: Traubenzucker, Saft, normale Cola (kein Light)
2. Nach 15 Minuten erneut messen, bei Bedarf wiederholen
3. Geht es der Person besser, eine leichte Mahlzeit essen lassen, zum Beispiel Brot
4. Ursache klären, nicht allein lassen

**Bewusstseinsgetrübt:** Nichts in den Mund. Seitenlage, Notarzt. Glukose wird in die Vene gegeben, alternativ Glukagon (auch als Nasenspray).

?? Warum ist Alkohol plus Diabetes so gefährlich? :: Die Leber gibt normalerweise Zucker ab, wenn der Spiegel sinkt. Ist sie mit dem Alkoholabbau beschäftigt, fällt diese Reserve aus, oft erst Stunden später in der Nacht. Außerdem halten alle das Zittern und Lallen für Trunkenheit.

## Ketoazidose
Ohne Insulin verbrennt der Körper Fett. Dabei entstehen Ketonkörper, die das Blut übersäuern. Die Lunge versucht gegenzusteuern: Die **Kußmaul-Atmung** ist tief, schnell, regelmäßig. Dazu kommt starker Flüssigkeitsverlust über den Urin. Behandlung in der Klinik: Flüssigkeit, Insulin, Kalium. Vor Ort: ABCDE, Notarzt, Infusion vorbereiten.

Bei Typ-2-Diabetes ist das **hyperosmolare Koma** typischer: extrem hohe Werte, schwere Austrocknung, kaum Azetongeruch.

!! Jede Person mit verändertem Verhalten oder Bewusstsein bekommt eine Blutzuckermessung. Immer. Auch wenn sie nach Alkohol riecht.

Im Zweifel ohne Messgerät und bei wacher Person: Zucker geben. Bei Unterzuckerung hilft er schnell, bei Überzuckerung schadet die kleine Menge kaum.`,
    fragen: [
      ['Ein bekannter Diabetiker ist kaltschweißig und zittrig, aber wach. Messwert 48 mg/dl. Was gibst du?', ['Traubenzucker oder Saft'], ['Insulin', 'Cola light', 'Zuerst nur Wasser'], 'Schneller Zucker wirkt in Minuten. Insulin würde ihn umbringen können.'],
      ['Welche Atmung passt zur diabetischen Ketoazidose?', ['Tief, schnell und regelmäßig'], ['Flach und langsam', 'Einzelne Schnappatemzüge', 'Pfeifend beim Ausatmen'], 'Die Kußmaul-Atmung atmet Säure in Form von CO2 ab.'],
      ['Unterzuckerte Person ist schläfrig und reagiert nur auf Schmerz. Was ist falsch?', ['Saft einflößen'], ['Seitenlage', 'Notarzt rufen', 'Atmung überwachen'], 'Ohne Schutzreflexe landet der Saft in der Lunge.'],
    ],
    karten: [
      ['Unterzuckerung, wach: Menge', '15 bis 20 g schneller Zucker, nach 15 Minuten kontrollieren.'],
      ['Kußmaul-Atmung', 'Tief, schnell, regelmäßig. Hinweis auf Übersäuerung, zum Beispiel bei Ketoazidose.'],
      ['Haut bei Unterzuckerung und bei Ketoazidose', 'Unterzuckerung: kaltschweißig. Ketoazidose: trocken und warm.'],
    ],
  },
  {
    id: 'neuro-gift', titel: 'Vergiftungen, Alkohol, Drogen', min: 7,
    text: `
## Grundregeln
1. **Eigenschutz**: Gase, Spritzen, Aggression, Kontaktgifte
2. Kontakt beenden, Atemweg sichern
3. Giftreste, Verpackungen, Erbrochenes sicherstellen
4. **Giftnotruf** anrufen (für NRW die Informationszentrale in Bonn: 0228 19240)
5. Kein Erbrechen auslösen, keine Milch

Die W-Fragen für den Giftnotruf: Wer (Alter, Gewicht), was, wie viel, wann, wie, wie geht es der Person jetzt?

## Alkohol
Auf großen Festivals nur etwa jeder zwanzigste Fall, bei Karneval oder Schützenfest oft mehr. Die Gefahr sind nicht Übelkeit und Lallen, sondern:
- Erbrechen bei fehlenden Schutzreflexen
- Auskühlung, auch im Sommer
- Unterzuckerung, besonders bei Jugendlichen
- **übersehene Zweitdiagnosen**, vor allem Kopfverletzungen

Immer: GCS, Blutzucker, Temperatur, Kopf abtasten, Seitenlage bei Bewusstseinstrübung, laufende Kontrolle. Niemand schläft im Zelt unbeobachtet seinen Rausch aus.

## Toxidrome: Muster erkennen
| Gruppe | Pupillen | Typisch |
| Opioide (Heroin, Fentanyl) | sehr eng | bewusstlos, langsame Atmung |
| Stimulanzien (Kokain, Amphetamin, MDMA) | weit | unruhig, schneller Puls, heiß |
| Dämpfende Mittel (Benzodiazepine, GHB) | normal | schläfrig, flache Atmung |
| Anticholinergika (Tollkirsche, manche Medikamente) | weit | trocken, rot, heiß, verwirrt |
| Organophosphate (Pflanzenschutz) | eng | Speichel, Tränen, Schweiß, Durchfall |

## Opioidvergiftung
Enge Pupillen, Bewusstlosigkeit, kaum Atmung. **Beatmung rettet das Leben**, nicht zuerst das Gegenmittel. Naloxon (auch als Nasenspray) hebt die Wirkung auf, hält aber oft kürzer als das Opioid. Die Person kann nach 30 bis 90 Minuten wieder aufhören zu atmen.

?? Warum ist MDMA auf Festivals so heikel? :: Es stört die Wärmeregulation, dazu kommen Tanzen und Hitze. Die Körpertemperatur kann über 40 °C steigen, mit Muskelzerfall und Organversagen. Gleichzeitig trinken manche viel zu viel Wasser und verdünnen ihr Blutsalz (Hyponatriämie), was zu Krämpfen führt. Heiß, verwirrt, verkrampft heißt also: sofort kühlen, Notarzt.

## Vertrauen schaffen
„Mir ist egal, ob das legal ist. Ich muss wissen, was du genommen hast, damit ich dir helfen kann.“ Du unterliegst der Schweigepflicht, auch bei illegalen Drogen.

!! „Der ist nur betrunken“ ist die gefährlichste Diagnose im Sanitätsdienst.`,
    fragen: [
      ['Bewusstlos, stecknadelkopfgroße Pupillen, 5 Atemzüge pro Minute. Was hat Vorrang?', ['Beatmen'], ['Naloxon suchen, solange nicht beatmen', 'Kaffee geben', 'Erbrechen auslösen'], 'Der Tod kommt durch Sauerstoffmangel. Beatmung überbrückt, bis Naloxon da ist und wirkt.'],
      ['Was gehört bei jeder stark alkoholisierten Person dazu?', ['Blutzucker messen', 'Kopf auf Verletzungen prüfen'], ['Erbrechen auslösen', 'Zum Ausnüchtern kalt duschen'], 'Unterzuckerung und Kopfverletzungen werden durch Alkohol verdeckt.'],
      ['Ein Kind hat Reinigungsmittel getrunken. Was ist richtig?', ['Giftnotruf anrufen und Verpackung bereithalten'], ['Erbrechen auslösen', 'Viel Milch geben', 'Abwarten, ob Symptome kommen'], 'Beim Erbrechen verätzt die Speiseröhre ein zweites Mal, Schaum kann in die Lunge geraten.'],
    ],
    karten: [
      ['Opioid-Trias', 'Bewusstseinsstörung, langsame Atmung, enge Pupillen.'],
      ['Giftnotruf Bonn (NRW)', '0228 19240.'],
      ['Warum nach Naloxon weiter überwachen?', 'Es wirkt oft kürzer als das Opioid. Die Atmung kann wieder aussetzen.'],
      ['Weite Pupillen, heiß, unruhig, schneller Puls', 'Verdacht auf Stimulanzien wie Kokain, Amphetamin, MDMA.'],
    ],
  },
  ],
},
{
  id: 'trauma', titel: 'Verletzungen', kurz: 'Blutungen, Schädel, Brustkorb, Knochen, Verbrennungen',
  lektionen: [
  {
    id: 'trauma-blutung', titel: 'Unfallmechanik und Blutstillung', min: 8,
    text: `
## Den Unfall lesen
Energie steckt vor allem in der Geschwindigkeit: **E = ½ · m · v²**. Doppelte Geschwindigkeit bedeutet vierfache Energie. Schwere Verletzungen musst du auch ohne sichtbare Wunden vermuten bei:
- Sturz aus mehr als 3 Metern
- Herausschleudern aus dem Fahrzeug
- Verkehrsunfall mit gebrochenem Oberschenkel, Unterschenkel oder Oberarm
- Fußgänger oder Radfahrer von Auto erfasst, eingeklemmten Personen, starker Verformung

Die ersten drei stehen auch in der deutschen Leitlinie als Gründe, den **Schockraum** zu alarmieren. Noch wichtiger ist der Zustand: Probleme bei A, B oder C, GCS bis 12, instabiler Brustkorb oder instabiles Becken, Stich in Hals oder Rumpf, Tourniquet angelegt.

Zwei Uhren laufen: höchstens etwa 10 Minuten am Einsatzort bei kritischen Verletzten, möglichst innerhalb einer Stunde in der Zielklinik.

## Wie viel Blut verschwindet wohin?
| Ort | Möglicher Verlust |
| Oberarm | bis 0,8 Liter |
| Unterschenkel | bis 1 Liter |
| Oberschenkel | bis 2 Liter |
| Brustkorb | bis 3 Liter je Seite |
| Becken und Bauch | bis 5 Liter |

Merksatz: „Blut auf dem Boden und vier Räume mehr“, nämlich Brustkorb, Bauch, Becken, lange Röhrenknochen.

## Blutstillung in Stufen
1. **Direkter Druck** auf die Wunde, kräftig, ohne Unterbrechung
2. **Druckverband**
3. **Wundtamponade**: tiefe Wunden, zum Beispiel an Leiste oder Achsel, mit Mull oder Hämostyptikum fest ausstopfen und mindestens 3 Minuten drücken
4. **Tourniquet** an Arm oder Bein, wenn Druck nicht reicht

## Tourniquet richtig anlegen
- 5 bis 7 cm **oberhalb** der Verletzung, nie über einem Gelenk
- Festdrehen, bis die Blutung steht. Das tut sehr weh und muss so sein
- **Uhrzeit notieren**
- Blutet es weiter: zweites Tourniquet direkt darüber
- Nicht wieder öffnen

Bei Amputation, Massenanfall, Gefahr oder spritzender Blutung direkt mit dem Tourniquet beginnen.

?? Stirbt der Arm nicht ab? :: Bis etwa zwei Stunden ist das Risiko gering, das ist aus Operationen bekannt, bei denen ebenfalls abgebunden wird. Verbluten kann man dagegen in wenigen Minuten. Gefährlich ist ein zu lockeres Tourniquet: Es staut nur die Venen und verstärkt die Blutung.

## Beckenverletzung
Bei passendem Mechanismus und Schmerzen: **Beckenschlinge** auf Höhe der großen Rollhügel (Trochanteren), nicht auf dem Beckenkamm. Nicht am Becken rütteln.

!! Tödliches Trio: Unterkühlung, Übersäuerung, Gerinnungsstörung. Rettungsdecke und warme Umgebung gehören zur Blutstillung.`,
    fragen: [
      ['Wo sitzt das Tourniquet?', ['5 bis 7 cm oberhalb der Wunde'], ['Direkt auf der Wunde', 'Über dem Kniegelenk', 'Unterhalb der Wunde'], 'Über Gelenken lassen sich die Gefäße nicht zuverlässig abdrücken.'],
      ['Eine Wunde in der Leiste blutet stark. Was hilft?', ['Wunde fest austamponieren und drücken'], ['Tourniquet um den Bauch', 'Beine hochlagern und warten', 'Wundauflage locker aufkleben'], 'An Leiste, Achsel und Hals funktioniert kein Tourniquet. Hier wird tamponiert und gedrückt.'],
      ['Wie verändert sich die Aufprallenergie, wenn die Geschwindigkeit sich verdoppelt?', ['Sie vervierfacht sich'], ['Sie verdoppelt sich', 'Sie bleibt gleich', 'Sie verachtfacht sich'], 'Die Geschwindigkeit geht im Quadrat ein.'],
      ['Auf welcher Höhe liegt die Beckenschlinge?', ['Auf Höhe der großen Rollhügel'], ['Auf dem Beckenkamm', 'Um die Taille', 'In der Mitte der Oberschenkel'], 'Nur dort drückt sie den Beckenring zusammen und verkleinert den Raum für die Blutung.'],
    ],
    karten: [
      ['Vier große innere Blutungsräume', 'Brustkorb, Bauch, Becken, Oberschenkel.'],
      ['Tourniquet: Position und Pflichtangabe', '5 bis 7 cm oberhalb der Wunde, nicht über Gelenken. Uhrzeit notieren.'],
      ['Tödliches Trio beim Trauma', 'Unterkühlung, Übersäuerung, Gerinnungsstörung.'],
      ['Blutverlust bei Oberschenkelbruch', 'Bis zu 2 Liter.'],
      ['Beckenschlinge: Höhe', 'Große Rollhügel (Trochanteren).'],
    ],
  },
  {
    id: 'trauma-kopf', titel: 'Kopf, Wirbelsäule, Brustkorb', min: 8,
    text: `
## Schädel-Hirn-Trauma
Der **Primärschaden** entsteht beim Aufprall. Den **Sekundärschaden** kannst du verhindern: Er entsteht durch Sauerstoffmangel, niedrigen Blutdruck und Hirnschwellung. Der Schädel ist starr. Schwillt das Gehirn oder blutet es, steigt der Druck.

**Warnzeichen**: Bewusstlosigkeit, Erinnerungslücke, wiederholtes Erbrechen, zunehmende Schläfrigkeit, ungleiche Pupillen, Krampf, Blutverdünner.

**Schädelbasisbruch**: Brillenhämatom, Bluterguss hinter dem Ohr (Battle-Zeichen), klare Flüssigkeit aus Nase oder Ohr. Nicht zustopfen, nur steril abdecken.

**Maßnahmen**: Sauerstoffmangel und Blutdruckabfall konsequent vermeiden, Oberkörper 30 Grad erhöht bei stabilem Kreislauf, Kopf gerade, GCS alle paar Minuten.

?? Was ist der Cushing-Reflex? :: Hoher Blutdruck, langsamer Puls und unregelmäßige Atmung bei steigendem Hirndruck. Der Körper presst Blut gegen den Widerstand ins Gehirn. Es ist ein spätes Zeichen: Das Gehirn droht eingeklemmt zu werden.

## Freies Intervall
Nach einer Kopfverletzung geht es der Person zunächst gut, Stunden später trübt sie ein. Klassisch bei einer Blutung zwischen Schädel und harter Hirnhaut (epidural). Deshalb: niemanden mit Warnzeichen allein nach Hause schicken.

## Wirbelsäule
Verdacht bei passendem Mechanismus plus Schmerz über der Wirbelsäule, Taubheit, Lähmung, Bewusstseinsstörung oder ablenkender Verletzung.
- Wer wach ist, hält den Kopf selbst in der Lage, die bequem und stabil ist. **Niemanden in eine Position zwingen**
- Bei Bewusstlosen Kopf und Hals mit den Händen stabilisieren
- So wenig bewegen wie möglich: Schaufeltrage, Vakuummatratze, achsengerechtes Drehen (Log-Roll)
- Halskrause nur nach örtlichem Konzept, sie wird heute zurückhaltender eingesetzt
- Lebensrettende Maßnahmen gehen vor

Bei hoher Rückenmarksverletzung droht ein **neurogener Schock**: niedriger Druck, aber langsamer Puls und warme Haut.

## Brustkorb
| Verletzung | Erkennen | Maßnahme |
| Rippenserienbruch | Schmerz, paradoxe Atembewegung | Sauerstoff, atemerleichternde Lagerung |
| Offener Pneumothorax | saugende Wunde | **offen lassen**, nicht abkleben. Spezialverband mit Ventil nur nach Schulung |
| Spannungspneumothorax | rascher Verfall, einseitig kein Atemgeräusch, gestaute Halsvenen, Schock | sofortige Entlastung durch Befugte |
| Herzbeuteltamponade | Schock, gestaute Halsvenen, Atemgeräusch beidseits normal | rascher Transport |

!! Beim Spannungspneumothorax dringt mit jedem Atemzug Luft ein und nicht mehr hinaus. Der Druck verschiebt Herz und Gefäße. Genau das kann ein dichter Verband auf einer Brustwunde auslösen, deshalb bleibt sie offen. Verschlechtert sich jemand mit Verband, öffne ihn sofort.`,
    fragen: [
      ['Was kannst du beim Schädel-Hirn-Trauma am ehesten verhindern?', ['Den Sekundärschaden durch Sauerstoffmangel und niedrigen Druck'], ['Den Primärschaden', 'Den Schädelbruch', 'Die Erinnerungslücke'], 'Der Aufprallschaden ist geschehen. Alles danach ist deine Aufgabe.'],
      ['Klare Flüssigkeit läuft nach einem Sturz aus dem Ohr. Was tust du?', ['Locker steril abdecken'], ['Gehörgang fest zustopfen', 'Ohr ausspülen', 'Ignorieren, das ist Schweiß'], 'Es kann Hirnwasser bei Schädelbasisbruch sein. Zustopfen fördert Infektion und Druckanstieg.'],
      ['Nach dem Abkleben einer Brustwunde wird die Atemnot massiv schlimmer. Was tust du?', ['Verband sofort öffnen'], ['Zweiten Verband darüberkleben', 'Flach lagern und abwarten', 'Druckverband anlegen'], 'Wahrscheinlich ist ein Spannungspneumothorax entstanden. Die Luft muss entweichen können.'],
    ],
    karten: [
      ['Cushing-Reflex', 'Hoher Blutdruck, langsamer Puls, unregelmäßige Atmung: Zeichen für hohen Hirndruck.'],
      ['Zeichen eines Schädelbasisbruchs', 'Brillenhämatom, Battle-Zeichen, klare Flüssigkeit aus Nase oder Ohr.'],
      ['Zeichen eines Spannungspneumothorax', 'Rascher Verfall, einseitig fehlendes Atemgeräusch, gestaute Halsvenen, Schock.'],
      ['Neurogener Schock', 'Niedriger Blutdruck mit langsamem Puls und warmer Haut nach Rückenmarksverletzung.'],
    ],
  },
  {
    id: 'trauma-knochen', titel: 'Knochen, Gelenke, Wunden', min: 6,
    text: `
## Bruch erkennen
Sichere Zeichen: Fehlstellung, abnorme Beweglichkeit, Knochenreiben (nie absichtlich prüfen), sichtbarer Knochen. Unsichere Zeichen: Schmerz, Schwellung, eingeschränkte Bewegung.

## DMS: vor und nach jeder Maßnahme
- **D**urchblutung: Puls und Rekapillarisierung unterhalb der Verletzung
- **M**otorik: Finger oder Zehen bewegen
- **S**ensibilität: Berührung spüren

Dokumentiere beide Ergebnisse mit Uhrzeit. Verschlechtert sich DMS nach dem Schienen, war die Schiene zu fest oder die Lage ungünstig.

## Schienen
- In der vorgefundenen Lage ruhigstellen, wenn die Durchblutung stimmt
- **Beide angrenzenden Gelenke** mit einbeziehen
- Ringe und Uhren früh abnehmen
- Offener Bruch: steril abdecken, herausstehende Knochen nicht zurückschieben

Material: Vakuumschiene, formbare Aluminiumschiene (SAM Splint), Dreiecktuch, Vakuummatratze.

## Verstauchung und Co.: PECH
**P**ause, **E**is (Tuch dazwischen, höchstens 15 bis 20 Minuten), **C**ompression, **H**ochlagern.

?? Wann ist Schwellung ein Notfall? :: Beim Kompartmentsyndrom steigt der Druck in einer Muskelloge so stark, dass nichts mehr durchblutet wird. Typisch: Schmerz viel stärker als erwartet, besonders beim passiven Dehnen, harte Muskulatur, Taubheit. Der Puls kann noch tastbar sein. Das muss innerhalb weniger Stunden operiert werden.

## Wunden
- Steril abdecken, Fremdkörper **stecken lassen** und umpolstern
- Verschmutzte Schürfwunden mit Trinkwasser oder steriler Lösung spülen
- Bisse, besonders von Katzen und Menschen, immer ärztlich ansehen lassen
- Nach dem Tetanusschutz fragen
- Bauchwunde mit austretendem Darm: feucht und steril abdecken, nicht zurückschieben, Knie anwinkeln

## Amputat
In sterile Kompressen oder ein sauberes Tuch wickeln, wasserdichter Beutel, dieser in einen zweiten Beutel mit Wasser und Eis. Kein direkter Kontakt mit Eis, nicht abwaschen. Mit Name und Uhrzeit beschriften, es fährt mit derselben Person mit. In deutschen Kursen lernst du die Kompresse meist trocken, die Leitlinien 2025 erlauben auch ein angefeuchtetes Tuch. Nie in Flüssigkeit einlegen.

!! Eine dramatische Wunde zieht den Blick an. Erst xABCDE, dann Verbände.`,
    fragen: [
      ['Wofür steht DMS?', ['Durchblutung, Motorik, Sensibilität'], ['Druck, Messung, Schiene', 'Dokumentation, Medikation, Schmerz', 'Dislokation, Muskel, Schwellung'], 'Geprüft wird vor und nach jeder Schienung.'],
      ['Wie transportierst du ein Amputat?', ['Steril eingewickelt im dichten Beutel, dieser in Eiswasser'], ['Direkt auf Eis', 'In Kochsalzlösung eingelegt', 'Abgewaschen in Alufolie'], 'Direkter Eiskontakt erfriert das Gewebe, Einlegen in Flüssigkeit weicht es auf.'],
      ['Ein Messer steckt im Oberschenkel. Was tust du?', ['Stecken lassen und polstern'], ['Vorsichtig herausziehen', 'Drehen und dann ziehen', 'Abbrechen'], 'Der Gegenstand dichtet möglicherweise ein Gefäß ab.'],
    ],
    karten: [
      ['PECH', 'Pause, Eis, Compression, Hochlagern.'],
      ['Was wird beim Schienen mit ruhiggestellt?', 'Beide angrenzenden Gelenke.'],
      ['Leitsymptom Kompartmentsyndrom', 'Unverhältnismäßig starker Schmerz, vor allem bei passiver Dehnung, harte Muskulatur.'],
    ],
  },
  {
    id: 'trauma-ruhe', titel: 'Ruhigstellen Schritt für Schritt', min: 10,
    text: `
Diese Handgriffe lernst du nur mit echten Geräten. Hier siehst du die Reihenfolge und den Grund dafür, damit du im Kurs auf das Wesentliche achten kannst. Alles gilt für ein Team, in dem **eine Person am Kopf das Kommando hat**.

## Wer muss ruhiggestellt werden?
Früher bekam fast jeder nach einem Unfall Halskrause und Brett. Heute wird abgewogen, denn auch Ruhigstellung schadet: Druckstellen, Schmerzen, erschwerte Atmung, höherer Hirndruck, verlorene Zeit.

| Dafür spricht | Eher dagegen spricht |
| Schmerz oder Druckschmerz über der Wirbelsäule | wach, klar, nüchtern, keine Schmerzen |
| Taubheit, Kribbeln, Lähmung | bewegt sich frei und beschwerdefrei |
| Bewusstlos nach Unfall | isolierte Stichverletzung |
| Starke ablenkende Verletzung und passender Mechanismus | Zeitnot bei lebensbedrohlicher Blutung |

!! Kritische Menschen werden schnell und schonend bewegt, nicht perfekt. Eine Blutung in den Bauch wartet nicht auf die Halskrause.

## Zuerst: Kopf mit den Händen halten
Das geht sofort und kostet nichts. Ausrichten in Mittelstellung nur, solange es ohne Schmerz und Widerstand möglich ist.

## Helm abnehmen
Bei Bewusstlosen muss der Helm runter: Ohne freien Atemweg geht nichts. Bei Wachen besprecht ihr es, meist gelingt es gemeinsam am besten.

@@ folge-helm

?? Und wenn ich allein bin? :: Bei einer bewusstlosen Person nimmst du den Helm auch allein ab: hinter dem Kopf knien, Visier öffnen, Kinnriemen lösen, Helm mit beiden Händen seitlich fassen, über die Nase kippen und langsam abziehen, den Kopf dabei mit den Fingern abstützen und nicht fallen lassen. Dann Atmung prüfen.

## Schaufeltrage
Sie lässt sich längs teilen und nimmt Menschen mit wenig Bewegung auf.

@@ folge-schaufeltrage

## Vakuummatratze
Eine Matte voller Kügelchen. Saugt man die Luft ab, wird sie hart und behält ihre Form.

@@ folge-vakuum

## Halskrause
Ob sie verwendet wird, regelt dein örtliches Konzept. Sie ergänzt das Halten mit den Händen, ersetzt es nicht.

@@ folge-halskrause

## Beckenschlinge
Bei Verdacht auf instabilen Beckenbruch gehört sie früh angelegt. Taschen leeren, Schlinge unter den Kniekehlen durchschieben und bis auf Höhe der großen Rollhügel hochziehen, dann schließen. Knie leicht zusammenbinden, Uhrzeit notieren.

## Nach jedem Schritt
DMS an allen vier Gliedmaßen, Atmung, Schmerz. Danach zudecken.`,
    fragen: [
      ['Motorradfahrer, bewusstlos, Helm auf. Was tust du?', ['Helm achsengerecht abnehmen und Atmung prüfen'], ['Helm auflassen, bis der Notarzt kommt', 'Nur das Visier schließen', 'Helm ruckartig abziehen'], 'Unter dem Helm kannst du weder die Atmung sicher prüfen noch den Atemweg freihalten.'],
      ['Wozu dient die Schaufeltrage vor allem?', ['Umlagern mit wenig Bewegung'], ['Langer Transport im Fahrzeug', 'Anheben des Oberkörpers', 'Kühlen von Verbrennungen'], 'Auf ihr liegt man hart. Für den Transport folgt meist die Vakuummatratze.'],
      ['Warum bleibt beim Anmodellieren der Vakuummatratze der Scheitel frei?', ['Die Matte wird beim Absaugen kürzer und könnte den Kopf stauchen'], ['Damit die Person sprechen kann', 'Weil dort das Ventil sitzt', 'Damit Regen ablaufen kann'], 'Druck von oben auf die Halswirbelsäule soll unbedingt vermieden werden.'],
      ['Wer gibt beim Umlagern die Kommandos?', ['Die Person am Kopf'], ['Die ranghöchste Person', 'Die Person an den Füßen', 'Alle gleichzeitig'], 'Sie spürt jede Bewegung zuerst und kann sofort stoppen.'],
    ],
    karten: [
      ['Wer hat beim Umlagern das Kommando?', 'Die Person am Kopf.'],
      ['Nachteile der Halskrause', 'Druckstellen, Schmerzen, erschwerter Atemweg, möglicher Anstieg des Hirndrucks, trügerische Sicherheit.'],
      ['Vakuummatratze: Reihenfolge der Gurte', 'Brustkorb, Becken und Beine, zuletzt der Kopf.'],
      ['Helmabnahme: Grundregel', 'Bei Bewusstlosen immer. Am besten zu zweit, eine Person hält durchgehend den Kopf.'],
    ],
  },
  {
    id: 'trauma-brand', titel: 'Verbrennungen und Strom', min: 7,
    text: `
## Tiefe
| Grad | Aussehen | Schmerz |
| 1 | rot, trocken, wie Sonnenbrand | ja |
| 2a | Blasen, Grund rosig, Rötung wegdrückbar | stark |
| 2b | Blasen, Grund blass, nicht wegdrückbar | vermindert |
| 3 | weiß, braun, lederartig | keiner im Zentrum |

Fehlender Schmerz ist also ein schlechtes Zeichen: Die Nervenenden sind zerstört.

## Fläche: Neunerregel nach Wallace
@@ neunerregel

Tippe die Körperteile an. Schnelle Alternative: Die **Handfläche der betroffenen Person einschließlich Finger** entspricht etwa 1 % ihrer Körperoberfläche. Gezählt wird ab Grad 2. Bei Säuglingen ist der Kopf anteilig viel größer, deshalb gilt die Regel dort nicht.

## Maßnahmen
1. **Eigenschutz**, Flammen löschen, aus der Gefahr bringen
2. Kleidung und Schmuck entfernen, Festgeklebtes belassen
3. Kleine Verbrennungen sofort etwa **10 Minuten** mit handwarmem Leitungswasser kühlen, vor allem gegen den Schmerz. International findest du auch 20 Minuten
4. **Nicht** kühlen bei mehr als 10 % der Körperoberfläche, bei Säuglingen, bei Kindern an Kopf und Rumpf und bei Bewusstlosen: Unterkühlung droht
5. Locker, steril und trocken abdecken
6. Wärme erhalten
7. Kein Eis, keine Salben, kein Mehl, kein Öl

## In die Spezialklinik
Unter anderem bei Verbrennungen ab 10 % (2. Grades), drittgradigen Verbrennungen, Gesicht, Hände, Füße, Genital, Atemwegen, Strom, und bei kleinen Kindern oder älteren Menschen großzügig.

## Inhalationstrauma
Verdacht bei Feuer im geschlossenen Raum, verrußtem Mund, verbrannten Nasenhaaren, Heiserkeit. Der Atemweg kann **in Minuten zuschwellen**. Sauerstoff 15 l/min, Notarzt, früh sprechen lassen und auf Heiserkeit achten.

?? Woran stirbt man früh nach einer großen Verbrennung? :: Selten an der Haut selbst. Früh gefährlich sind Rauchgas (Kohlenmonoxid, Blausäure), ein zuschwellender Atemweg und Begleitverletzungen, etwa durch Sprung aus dem Fenster. Der Volumenmangelschock entwickelt sich über Stunden. Ist jemand kurz nach dem Brand schon im Schock, such nach einer anderen Ursache.

## Stromunfall
Die Haut zeigt oft nur kleine Marken, der Schaden liegt innen. Herzrhythmusstörungen, Verbrennungen in der Tiefe, Muskelzerfall. Nach einem relevanten Stromunfall gehört ein EKG gemacht. **Zuerst Strom abschalten.**

!! Bei Verätzungen gilt anderes: lange mit viel Wasser spülen, Augen mindestens 15 bis 20 Minuten, und zwar vom gesunden Auge weg.`,
    fragen: [
      ['Verbrannt sind ein kompletter Arm und die Vorderseite des Rumpfes, alles Grad 2. Wie viel Prozent?', ['27 %'], ['18 %', '36 %', '9 %'], 'Arm 9 % plus Rumpfvorderseite 18 % ergibt 27 %.'],
      ['Warum tut eine drittgradige Verbrennung im Zentrum kaum weh?', ['Die Nervenenden sind zerstört'], ['Sie ist nur oberflächlich', 'Der Schock betäubt', 'Die Haut ist gut durchblutet'], 'Schmerzfreiheit spricht für große Tiefe.'],
      ['Eine Person hat 40 % verbrannte Körperoberfläche. Kühlst du 10 Minuten mit Wasser?', ['Nein, wegen der Gefahr der Unterkühlung'], ['Ja, so lange wie möglich', 'Ja, aber mit Eiswasser', 'Nur nachts'], 'Bei großen Flächen geht so viel Wärme verloren, dass Kühlen mehr schadet als nutzt.'],
    ],
    karten: [
      ['Neunerregel: Kopf, Arm, Bein, Rumpf', 'Kopf 9, je Arm 9, je Bein 18, Rumpf vorn 18, hinten 18, Genital 1 %.'],
      ['Handflächenregel', 'Handfläche der Person mit Fingern entspricht etwa 1 % der Körperoberfläche.'],
      ['Zeichen eines Inhalationstraumas', 'Feuer im geschlossenen Raum, Ruß in Mund oder Nase, versengte Nasenhaare, Heiserkeit.'],
      ['Welche Verbrennungen nicht kühlen?', 'Mehr als 10 % der Körperoberfläche, Säuglinge, Kinder an Kopf und Rumpf, Bewusstlose. Hier droht Unterkühlung.'],
    ],
  },
  ],
},
{
  id: 'spezial', titel: 'Besondere Situationen', kurz: 'Hitze und Kälte, Bauch, Geburt, Kinder, psychische Krisen',
  lektionen: [
  {
    id: 'spezial-umwelt', titel: 'Hitze, Kälte, Wasser', min: 7,
    text: `
## Hitze
| | Hitzeerschöpfung | Hitzschlag |
| Temperatur | meist unter 40 °C | über 40 °C |
| Bewusstsein | klar, schlapp | verwirrt, Krampf, bewusstlos |
| Haut | blass, schweißnass | heiß, trocken oder schweißnass |
| Maßnahme | Schatten, liegen, trinken | **sofort aktiv kühlen**, Notarzt |

Der Unterschied ist das **Gehirn**. Wer bei Hitze verwirrt ist, hat einen Hitzschlag, bis das Gegenteil bewiesen ist. Bei Läufern ist die Haut dabei oft noch schweißnass.

Beim Hitzschlag durch Anstrengung ist Eintauchen in kaltes Wasser (1 bis 26 °C) bis zum Hals am wirksamsten, bis die Kerntemperatur unter 39 °C liegt. Alternativen: nasse Tücher und Ventilator, Eisbeutel an Hals, Achseln und Leisten. **Erst kühlen, dann transportieren.** Ohne Kerntemperatur kühlst du 15 Minuten oder bis die Person wieder klar ist, je nachdem, was zuerst eintritt.

**Sonnenstich**: Kopfschmerz, Nackensteife, heißer roter Kopf bei normaler Körpertemperatur. Kopf kühlen, Oberkörper hoch.

## Unterkühlung
| Stufe | Kerntemperatur | Zeichen |
| leicht | 35 bis 32 °C | wach, Muskelzittern |
| mittel | 32 bis 28 °C | schläfrig, Zittern hört auf |
| schwer | unter 28 °C | bewusstlos, kaum Lebenszeichen |

Nasse Kleidung entfernen, isolieren (auch zum Boden), Rumpf wärmen. Wer wach ist, bekommt warme, süße Getränke. **Ab mittlerer Stufe nur waagerecht und vorsichtig bewegen.**

?? Was ist der Bergungstod? :: In Armen und Beinen steht kaltes, saures Blut. Bei heftiger Bewegung oder Reiben strömt es zum Herzen. Das unterkühlte Herz ist extrem reizbar und kann ins Kammerflimmern fallen. Deshalb nicht reiben, nicht aufstellen, nicht laufen lassen.

Bei stark Unterkühlten sind Atmung und Puls kaum zu spüren: Prüfe bis zu **eine Minute** lang. „Niemand ist tot, solange er nicht warm und tot ist“: Kälte schützt das Gehirn. Menschen haben nach langer Reanimation in Unterkühlung gesund überlebt.

## Ertrinken
Das Problem ist Sauerstoffmangel, nicht Wasser in der Lunge.
- Eigenschutz: Reichen und werfen. Ins Wasser gehen nur Menschen, die Wasserrettung gelernt haben
- Bei Atemstillstand mit **5 Beatmungen** beginnen, dann 30 zu 2
- Kein Wasser herausdrücken
- Immer in die Klinik, Verschlechterung ist noch nach Stunden möglich

!! Beim Hitzschlag entscheidet die Zeit bis zur Abkühlung, nicht die Zeit bis zur Klinik.`,
    fragen: [
      ['Läuferin im Ziel, 40,8 °C, schweißnass, redet wirr. Was ist es?', ['Hitzschlag'], ['Hitzeerschöpfung', 'Sonnenstich', 'Unterzuckerung sicher'], 'Verwirrtheit plus sehr hohe Temperatur. Schweiß schließt einen Hitzschlag nicht aus. Blutzucker trotzdem messen.'],
      ['Warum rubbelst du unterkühlte Arme und Beine nicht warm?', ['Kaltes Blut könnte zum Herzen strömen und Kammerflimmern auslösen'], ['Weil es unangenehm ist', 'Weil die Haut verbrennt', 'Weil Zittern dann aufhört'], 'Wärme gehört an den Rumpf, Bewegung wird vermieden.'],
      ['Wie beginnst du die Reanimation nach Ertrinken?', ['Mit 5 Beatmungen'], ['Mit Wasser aus der Lunge drücken', 'Mit dem AED im Wasser', 'Mit Bauchstößen'], 'Es fehlt Sauerstoff, also wird zuerst beatmet.'],
    ],
    karten: [
      ['Hitzschlag: entscheidendes Merkmal', 'Bewusstseinsveränderung bei Körpertemperatur über 40 °C.'],
      ['Unterkühlung: Muskelzittern hört auf', 'Mittlere Stufe, unter etwa 32 °C. Nur noch vorsichtig und waagerecht bewegen.'],
      ['Beste Kühlung beim Anstrengungshitzschlag', 'Eintauchen in kaltes Wasser, bis unter 39 °C. Erst kühlen, dann transportieren.'],
    ],
  },
  {
    id: 'spezial-bauch', titel: 'Bauch, Schwangerschaft, Geburt', min: 7,
    text: `
## Akutes Abdomen
Starke Bauchschmerzen, gespannte Bauchdecke, Kreislaufreaktion. Die genaue Ursache ist vor Ort zweitrangig. Wichtig ist: kritisch oder nicht?

| Ort | Denkbar |
| rechter Oberbauch | Gallenblase |
| rechter Unterbauch | Blinddarm |
| Oberbauch, gürtelförmig | Bauchspeicheldrüse, auch **Herzinfarkt** |
| Flanke, wellenförmig | Harnleiterstein |
| plötzlich, reißend, Rücken | Riss der Bauchaorta |

Lagerung nach Wunsch, oft mit **angewinkelten Knien** (Knierolle entspannt die Bauchdecke). Nüchtern lassen, Notruf, Schockzeichen überwachen.

!! Bei Frauen im gebärfähigen Alter mit Unterbauchschmerz immer an eine Schwangerschaft denken. Eine geplatzte Eileiterschwangerschaft kann in kurzer Zeit zum Verbluten führen.

Bluterbrechen (kaffeesatzartig oder rot) und schwarzer, klebriger Stuhl (Teerstuhl) sprechen für eine Blutung im Verdauungstrakt.

## Notfälle in der Schwangerschaft
- **Vena-cava-Kompressionssyndrom**: Etwa ab der 20. Woche drückt die Gebärmutter in Rückenlage auf die untere Hohlvene. Schwindel, Blässe, Kollaps. Lösung: **Linksseitenlage**
- **Präeklampsie**: hoher Blutdruck, Kopfschmerz, Augenflimmern, Oberbauchschmerz. Kommt ein Krampf dazu, ist es eine **Eklampsie**. Licht und Lärm meiden, Notarzt
- **Blutungen**: immer in die Klinik, Schock erwarten

Bei der Reanimation einer Hochschwangeren schiebt jemand die Gebärmutter mit den Händen nach links.

## Wenn die Geburt nicht wartet
Zeichen: Wehen alle zwei Minuten, Pressdrang, Köpfchen sichtbar. Dann bleibt ihr vor Ort.
1. Notarzt, Hebamme, möglichst Baby-Notarzt anfordern
2. Warmer Raum, warme Tücher
3. Damm mit der Hand stützen, Köpfchen langsam kommen lassen, **nicht ziehen**
4. Nach dem Kopf dreht sich das Kind, die Schultern folgen
5. **Abtrocknen, wärmen, auf den Bauch der Mutter**
6. Geburtszeit notieren
7. Nabelschnur frühestens nach einer Minute abklemmen, es eilt nicht. Ausnahme: Das Kind muss reanimiert werden

?? Was ist der APGAR-Wert? :: Er beschreibt den Zustand des Neugeborenen nach 1, 5 und 10 Minuten: Atmung, Puls, Grundtonus, Aussehen, Reflexe, jeweils 0 bis 2 Punkte. 7 bis 10 gilt als gut. Er dokumentiert, entscheidet aber nicht über den Beginn einer Beatmung. Dafür zählen Atmung und Herzfrequenz (unter 100 pro Minute: beatmen).

Die Plazenta kommt meist innerhalb von 30 Minuten. Nicht an der Nabelschnur ziehen, Plazenta mitnehmen. Starke Nachblutung: Gebärmutter durch die Bauchdecke massieren, Notarzt.`,
    fragen: [
      ['Hochschwangere wird in Rückenlage blass und schwindlig. Was hilft sofort?', ['Linksseitenlage'], ['Beine hoch in Rückenlage', 'Rechtsseitenlage und warten', 'Aufstehen lassen'], 'So drückt die Gebärmutter nicht mehr auf die untere Hohlvene.'],
      ['Was ist beim Neugeborenen direkt nach der Geburt am wichtigsten?', ['Abtrocknen und wärmen'], ['Sofort die Nabelschnur durchtrennen', 'Baden', 'An den Füßen hochhalten'], 'Neugeborene kühlen extrem schnell aus. Abtrocknen regt zugleich die Atmung an.'],
      ['26-Jährige, plötzlicher starker Unterbauchschmerz, blass, Puls 125. Woran musst du denken?', ['Geplatzte Eileiterschwangerschaft'], ['Regelschmerzen', 'Muskelkater', 'Sonnenstich'], 'Schockzeichen plus Unterbauchschmerz: innere Blutung, höchste Dringlichkeit.'],
    ],
    karten: [
      ['Vena-cava-Kompressionssyndrom: Lösung', 'Linksseitenlage.'],
      ['Eklampsie', 'Krampfanfall bei Schwangeren mit hohem Blutdruck. Lebensgefahr für Mutter und Kind.'],
      ['APGAR', 'Atmung, Puls, Grundtonus, Aussehen, Reflexe. Nach 1, 5 und 10 Minuten.'],
      ['Lagerung bei Bauchschmerz', 'Nach Wunsch, oft Knierolle mit angewinkelten Beinen.'],
    ],
  },
  {
    id: 'spezial-kinder', titel: 'Kinder als Patienten', min: 6,
    text: `
Kinder machen nur einen kleinen Teil der Einsätze aus. Gerade deshalb sind sie für alle belastend. Ein festes Vorgehen hilft.

## Das pädiatrische Dreieck
Aus der Tür heraus, ohne Berührung, in Sekunden:
- **Aussehen**: Spielt es, schaut es dich an, schreit es kräftig? Schlaff und teilnahmslos ist ein Alarmzeichen
- **Atemarbeit**: Einziehungen zwischen den Rippen, Nasenflügeln, Kopfnicken
- **Hautfarbe**: rosig, blass, marmoriert, bläulich

Ein lautes, wütendes Kind ist meist stabiler als ein stilles.

## Was anders ist
| Besonderheit | Folge |
| Große Zunge, enge Atemwege | schon wenig Schwellung verengt stark |
| Hoher Sauerstoffverbrauch | Sättigung fällt schnell |
| Kleines Blutvolumen (rund 80 ml pro kg) | wenig Blutverlust ist viel |
| Große Oberfläche | schnelles Auskühlen |
| Gute Kompensation | Blutdruck fällt erst ganz spät |

Ein langsamer Puls bei einem kranken Kind bedeutet fast immer Sauerstoffmangel. Unter 60 pro Minute mit schlechter Durchblutung wird gedrückt.

## Typische Krankheitsbilder
**Pseudokrupp**: 6 Monate bis 5 Jahre, nachts, bellender Husten, Stridor beim Einatmen. Beruhigen, aufrecht auf den Arm, kühle feuchte Luft. Bei Stridor in Ruhe Notarzt.

**Epiglottitis**: seltener seit der Impfung, aber lebensgefährlich. Hohes Fieber, Speichelfluss, kloßige Sprache, sitzt still nach vorn gebeugt. **Nicht in den Mund schauen**, nichts erzwingen, Notarzt.

**Fieberkrampf**: siehe Lektion Krampfanfall.

**Austrocknung** bei Durchfall: trockene Windel, keine Tränen, eingesunkene Fontanelle.

?? Wie schätze ich das Gewicht? :: Grobe Formel für 1 bis 10 Jahre: (Alter + 4) × 2. Ein Kind mit 4 Jahren wiegt also rund 16 kg. Genauer sind Maßbänder, die von der Körperlänge auf Gewicht, Tubusgröße und Dosierungen schließen. Fast alle Medikamente werden bei Kindern nach Gewicht dosiert, deshalb ist das die erste Frage.

## Umgang
Eltern einbinden und beim Kind lassen. Auf Augenhöhe gehen. Ehrlich sein: „Das piekst kurz“ statt „Das tut nicht weh“. Untersuchung am Teddy zeigen und bei den Füßen beginnen.

!! Passen Verletzung und Geschichte nicht zusammen, beobachtest du genau, dokumentierst neutral und informierst Rettungsdienst oder Klinik. Niemanden vor Ort beschuldigen.`,
    fragen: [
      ['Was gehört zum pädiatrischen Dreieck?', ['Aussehen', 'Atemarbeit', 'Hautfarbe'], ['Blutdruck', 'Blutzucker'], 'Alle drei erkennst du aus der Entfernung, ohne das Kind zu berühren.'],
      ['Kind mit hohem Fieber, Speichelfluss, sitzt still und nach vorn gebeugt. Was vermeidest du unbedingt?', ['In den Mund zu schauen'], ['Die Eltern dabeizulassen', 'Den Notarzt zu rufen', 'Ruhig zu sprechen'], 'Bei Epiglottitis kann jede Reizung den Atemweg vollständig verschließen.'],
      ['Was bedeutet ein langsamer Puls bei einem schwer kranken Kind meistens?', ['Sauerstoffmangel'], ['Gute Fitness', 'Fieber', 'Beruhigung'], 'Bradykardie ist beim Kind oft die letzte Stufe vor dem Stillstand. Atemweg und Beatmung!'],
    ],
    karten: [
      ['Gewicht schätzen, 1 bis 10 Jahre', '(Alter + 4) × 2 in kg.'],
      ['Pseudokrupp oder Epiglottitis?', 'Pseudokrupp: bellender Husten, kaum krank. Epiglottitis: hohes Fieber, Speichelfluss, kloßige Sprache, schwer krank.'],
      ['Blutvolumen bei Kindern', 'Rund 80 ml pro kg.'],
    ],
  },
  {
    id: 'spezial-psyche', titel: 'Psychische Krisen und Lebensende', min: 6,
    text: `
## Ruhe ist eine Maßnahme
Bei Panik, Wahn, Verzweiflung oder starker Erregung bist du selbst das Werkzeug. Langsam sprechen, kurze Sätze, eine Ansprechperson, Abstand lassen, Reize verringern, Wahlmöglichkeiten geben: „Möchten Sie sich hier hinsetzen oder lieber draußen?“

## Erst Körper, dann Psyche
Unruhe und Verwirrtheit können von Sauerstoffmangel, Unterzuckerung, Infekt, Kopfverletzung, Vergiftung oder Entzug kommen. ABCDE und Blutzucker gehören auch hier dazu.

## Suizidgedanken
Darauf ansprechen ist richtig. **Nachfragen löst keinen Suizid aus.** „Denken Sie daran, sich das Leben zu nehmen? Haben Sie überlegt, wie?“ Je konkreter der Plan, desto größer die Gefahr. Person nicht allein lassen, gefährliche Gegenstände unauffällig entfernen, Rettungsdienst und bei Gefahr Polizei hinzuziehen.

Hilfe rund um die Uhr, auch für dich selbst: Telefonseelsorge 0800 111 0 111 oder 0800 111 0 222, kostenlos.

?? Darf man jemanden gegen den Willen mitnehmen? :: Nur bei akuter Eigen- oder Fremdgefährdung infolge einer psychischen Erkrankung und nur auf gesetzlicher Grundlage, in NRW dem PsychKG. Zuständig sind die Ordnungsbehörde, ein ärztliches Zeugnis und das Gericht. Zwang ist nie Aufgabe des Sanitätsdienstes.

## Ältere Menschen
Verwirrtheit ist kein normales Altern. Ein **Delir** beginnt plötzlich und schwankt, ausgelöst etwa durch Infekt, Austrocknung oder Medikamente. Eine Demenz entwickelt sich über Monate und Jahre. Frage Angehörige: „Ist das neu?“

Beim Sturz: Warum ist die Person gestürzt? Nimmt sie Blutverdünner? Wie lange lag sie?

## Sterben und Angehörige
- Klar sprechen: „Ihr Mann ist gestorben.“ Keine Umschreibungen wie „Er hat es nicht geschafft“
- Schweigen aushalten, dableiben
- Angehörige dürfen bei einer Reanimation dabei sein, am besten begleitet
- Notfallseelsorge oder Krisenintervention früh anfordern

## Und du?
Schlafprobleme, Bilder im Kopf und Reizbarkeit sind nach belastenden Einsätzen normal und lassen meist nach Tagen nach. Halten sie länger als vier Wochen an, brauchst du fachliche Hilfe. Die Malteser haben dafür Teams der Einsatznachsorge.

!! Reden, schlafen, bewegen, nichts betäuben. Und: Wer nach Hilfe fragt, macht es richtig.`,
    fragen: [
      ['Jemand wirkt verzweifelt. Darfst du direkt nach Suizidgedanken fragen?', ['Ja, das entlastet oft und löst keinen Suizid aus'], ['Nein, das bringt ihn erst auf die Idee', 'Nur mit richterlicher Erlaubnis', 'Nur Ärzte dürfen fragen'], 'Offenes Fragen zeigt, dass man darüber sprechen kann, und hilft, die Gefahr einzuschätzen.'],
      ['82-Jähriger ist seit heute Morgen plötzlich verwirrt. Was ist wahrscheinlich?', ['Ein Delir mit körperlicher Ursache'], ['Normales Altern', 'Beginnende Demenz', 'Simulation'], 'Ein plötzlicher Beginn spricht für ein Delir. Infekt, Austrocknung, Zucker und Schlaganfall prüfen.'],
      ['Wie überbringt man eine Todesnachricht?', ['Klar und direkt: „Er ist gestorben“'], ['„Er ist eingeschlafen“', '„Wir haben ihn verloren“', 'Man verweist wortlos an die Klinik'], 'Umschreibungen werden im Schreck oft falsch verstanden.'],
    ],
    karten: [
      ['Delir oder Demenz?', 'Delir: plötzlich, schwankend, meist körperliche Ursache. Demenz: langsam über Monate bis Jahre.'],
      ['Telefonseelsorge', '0800 111 0 111 oder 0800 111 0 222, kostenlos, rund um die Uhr.'],
      ['Wann nach belastendem Einsatz fachliche Hilfe?', 'Wenn Beschwerden länger als etwa vier Wochen anhalten oder sehr stark sind.'],
    ],
  },
  ],
},
];
