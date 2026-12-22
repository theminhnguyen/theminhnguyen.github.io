export default [
{
  id: 'kats', titel: 'Katastrophenschutz', kurz: 'Wer wofür zuständig ist, Einheiten, Führung, taktische Zeichen',
  lektionen: [
  {
    id: 'kats-system', titel: 'Wer macht was im Bevölkerungsschutz?', min: 7,
    text: `
## Begriffe
- **Katastrophenschutz**: Schutz vor Katastrophen im Frieden. Zuständig sind die **Länder**
- **Zivilschutz**: Schutz der Bevölkerung im Verteidigungsfall. Zuständig ist der **Bund**
- **Bevölkerungsschutz**: Oberbegriff für beides

Das System ist gemeinsam gebaut: Der Bund ergänzt die Länder mit Fahrzeugen und Ausbildung, die Länder nutzen diese auch im Alltag. Geleitet wird vor Ort vom Kreis oder der kreisfreien Stadt.

## Rechtsgrundlagen
| Ebene | Gesetz |
| Bund | Zivilschutz- und Katastrophenhilfegesetz (ZSKG) |
| NRW | Gesetz über den Brandschutz, die Hilfeleistung und den Katastrophenschutz (BHKG) |
| andere Länder | eigene Katastrophenschutzgesetze |

## Wer dabei ist
- **Feuerwehren**: Brand, technische Rettung, Gefahrstoffe
- **THW**: Bundesanstalt für Technik, Räumen, Strom, Wasser
- **Hilfsorganisationen**: Sanitätsdienst, Betreuung, Verpflegung, Wasserrettung
- **Bundeswehr**: Amtshilfe auf Anforderung
- **BBK**: Bundesamt für Bevölkerungsschutz und Katastrophenhilfe, Konzepte, Ausstattung, Warnung

Fast alles davon wird von Ehrenamtlichen getragen.

## Warnung
Der Bund betreibt das Modulare Warnsystem (MoWaS). Es erreicht Radio und Fernsehen, Apps wie **NINA**, Stadtinformationstafeln und **Cell Broadcast**, das seit 2023 Nachrichten direkt an Handys im betroffenen Gebiet schickt. Sirenen: eine Minute auf- und abschwellend bedeutet Warnung, eine Minute Dauerton Entwarnung.

?? Was haben die letzten Jahre verändert? :: Die Pandemie, die Flut im Juli 2021 in Rheinland-Pfalz und NRW mit mehr als 180 Toten und der russische Angriff auf die Ukraine haben Schwächen gezeigt: späte Warnungen, ausgefallene Kommunikation, unklare Zuständigkeiten. Seitdem wird wieder stärker in Zivilschutz, Sirenen und Einheiten investiert. Wer heute einsteigt, erlebt ein System im Umbau.

## Selbst vorbereitet sein
Wer im Katastrophenschutz hilft, muss seine Familie versorgt wissen. Das BBK empfiehlt einen Vorrat für bis zu zehn Tage, mindestens aber für drei. Dazu gehören pro Person und Tag rund 2 Liter Getränke, haltbare Lebensmittel, Taschenlampe, Batterieradio, Hausapotheke, Dokumentenmappe.

!! Im Verteidigungsfall ist der Bund zuständig, bei Hochwasser das Land. Die Menschen und Fahrzeuge vor Ort sind oft dieselben.`,
    fragen: [
      ['Wer ist für den Katastrophenschutz im Frieden zuständig?', ['Die Länder'], ['Der Bund', 'Die Bundeswehr', 'Die Hilfsorganisationen selbst'], 'Der Bund ist für den Zivilschutz zuständig und unterstützt die Länder.'],
      ['Welche Aufgabe übernehmen Hilfsorganisationen vor allem?', ['Sanitäts- und Betreuungsdienst'], ['Brandbekämpfung', 'Amtshilfe mit Panzern', 'Gesetzgebung'], 'Brand ist Sache der Feuerwehr, schwere Technik des THW.'],
      ['Was bedeutet ein eine Minute langer Dauerton der Sirene?', ['Entwarnung'], ['Warnung', 'Feueralarm für alle', 'Luftangriff'], 'Warnung ist ein auf- und abschwellender Ton von einer Minute.'],
    ],
    karten: [
      ['Katastrophenschutz oder Zivilschutz?', 'Katastrophenschutz: Länder, Frieden. Zivilschutz: Bund, Verteidigungsfall.'],
      ['Gesetz in NRW', 'BHKG: Brandschutz, Hilfeleistung und Katastrophenschutz.'],
      ['Sirenensignal Warnung', 'Eine Minute auf- und abschwellender Ton.'],
      ['Cell Broadcast', 'Warnnachricht direkt an alle Handys in einem Gebiet, ohne App. Seit 2023 in Deutschland.'],
    ],
  },
  {
    id: 'kats-einheiten', titel: 'Einheiten und Stärken', min: 7,
    text: `
## Stärke lesen
Die Schreibweise lautet **Führer / Unterführer / Helfer // Gesamt**. Zum Beispiel bedeutet 1/3/18//22: eine Zugführerin, drei Gruppenführer, achtzehn Helfende, zusammen 22.

| Einheit | Ungefähre Größe |
| Trupp | 2 bis 3 |
| Staffel | 6 |
| Gruppe | 9 bis 12 |
| Zug | rund 22 bis 30 |
| Bereitschaft oder Verband | mehrere Züge |

## Die Einsatzeinheit in NRW
Ein erweiterter Zug mit **33 Kräften** (2/7/24//33), der Sanitäts- und Betreuungsdienst verbindet. Er besteht aus vier Teilen:
- **Führungstrupp**
- **Sanitätsgruppe** mit Ärztin oder Arzt, Gerätewagen Sanität und Krankentransportwagen
- **Betreuungsgruppe**: versorgt Betroffene mit Unterkunft, Verpflegung und Information
- **Technik und Sicherheit**: Strom, Licht, Zelte, Heizung, Sicherheit im Einsatz

Einsatzeinheiten werden in NRW von den Hilfsorganisationen gestellt. Als neue Kraft ist das dein wahrscheinlichster Platz im Katastrophenschutz.

## Größere Bausteine in NRW
| Konzept | Leistung |
| BHP-B 50 | Behandlungsplatz-Bereitschaft, ausgelegt auf 50 Verletzte pro Stunde |
| BTP-B 500 | Betreuungsplatz-Bereitschaft, ausgelegt auf 500 Betroffene |
| PT-Z 10 | Patiententransport-Zug, ausgelegt auf 10 Patientinnen und Patienten |

Der Vorteil: Eine Nachbarstadt weiß genau, was sie bekommt, wenn sie einen solchen Baustein anfordert.

## Medizinische Task Force des Bundes
**61 Einheiten** sind bundesweit vorgesehen. Eine MTF hat laut BBK rund **138 Kräfte** und 27 Fahrzeuge in fünf Teileinheiten:

| Teileinheit | Kräfte |
| Führung | 9 |
| Behandlung | 66 |
| Dekontamination Verletzter | 36 |
| Logistik | 15 |
| Patiententransport | 12 |

?? Wofür braucht man eine MTF? :: Sie kommt überörtlich, wenn die Kräfte einer Region nicht reichen oder erschöpft sind, bei besonders vielen Verletzten oder wenn Verletzte zusätzlich mit Gefahrstoffen kontaminiert sind. Sie ist kein Schnelleingreiftrupp: Vorlauf und längere Einsatzdauer sind eingeplant.

!! Zahlen und Ausstattung ändern sich mit den Konzepten. Merke dir das Prinzip: standardisierte Bausteine, die überall gleich funktionieren.`,
    fragen: [
      ['Was bedeutet die Stärkeangabe 1/2/9//12?', ['1 Führer, 2 Unterführer, 9 Helfende, 12 gesamt'], ['1 Zug, 2 Gruppen, 9 Fahrzeuge', '12 Führungskräfte', '1 Arzt, 2 Notfallsanitäter, 9 Patienten'], 'Führer, Unterführer, Helfende, dann die Gesamtzahl.'],
      ['Welche Teile gehören zur Einsatzeinheit NRW?', ['Sanitätsgruppe', 'Betreuungsgruppe'], ['Löschzug', 'Hundestaffel'], 'Dazu kommen Führungstrupp und Technik und Sicherheit.'],
      ['Wofür steht MTF?', ['Medizinische Task Force'], ['Mobiler Transportführer', 'Malteser Technik Fahrzeug', 'Medizinischer Truppführer'], 'Eine Einheit des Bundes für die ergänzende Hilfe, betrieben mit den Ländern.'],
    ],
    karten: [
      ['Stärkeschreibweise', 'Führer / Unterführer / Helfer // Gesamt.'],
      ['Stärke der Einsatzeinheit NRW', '33 Kräfte: 2/7/24//33.'],
      ['Fünf Teileinheiten der MTF', 'Führung, Behandlung, Patiententransport, Dekontamination Verletzter, Logistik.'],
      ['BHP-B 50', 'Behandlungsplatz-Bereitschaft NRW, ausgelegt auf 50 Verletzte pro Stunde.'],
    ],
  },
  {
    id: 'kats-fuehrung', titel: 'Führung und taktische Zeichen', min: 7,
    text: `
## Der Führungsvorgang
Er ist in der Dienstvorschrift 100 beschrieben und läuft im Kreis:

@@ fuehrung

1. **Lagefeststellung**: Erkunden. Ort, Zeit, Wetter, Schaden, eigene Kräfte
2. **Planung**: Beurteilen und entschließen. Welche Gefahr zuerst? Welche Möglichkeiten gibt es, welche ist die beste?
3. **Befehl**: klar und vollständig
4. **Kontrolle**: Wirkt es? Damit beginnt die nächste Lagefeststellung

Genau so ist auch diese App gedacht: erst ein Lagebild, dann der Entschluss.

## Befehlsschema
**Einheit, Auftrag, Mittel, Ziel, Weg.**
„Trupp 1, zwei Verletzte aus der Patientenablage zum Behandlungsplatz bringen, mit Trage, über den nördlichen Zufahrtsweg, vor.“

Du wiederholst den Befehl. So merkt ihr Missverständnisse sofort.

## Auftragstaktik
Dir wird gesagt, **was** erreicht werden soll. Das Wie liegt möglichst bei dir. Das setzt Vertrauen und gute Ausbildung voraus.

## Meldung nach oben
Kurz und ohne Vermutung: Wo bin ich, was sehe ich, was tue ich, was brauche ich? Lage, Maßnahmen, Nachforderung.

## Taktische Zeichen
Auf der Lagekarte zeigen genormte Symbole, wer wo ist. Form sagt, **was** es ist, Farbe sagt, **wer** es ist, Punkte und Striche sagen, **wie groß**.

@@ zeichen

?? Was ist die Führungskennzeichnung im Einsatz? :: Funktionswesten machen Rollen sichtbar. Farben unterscheiden sich nach Land und Organisation, in vielen Bereichen trägt die Einsatzleitung Gelb, die Leitende Notärztin oder der Leitende Notarzt und die organisatorische Leitung eigene Farben. Präg dir ein, was bei euch gilt.

!! Als Helfende hast du genau eine Führungskraft. Von ihr kommen Aufträge, an sie gehen Meldungen. Niemand arbeitet auf eigene Faust.`,
    fragen: [
      ['Welche Reihenfolge hat der Führungsvorgang?', ['Lagefeststellung, Planung, Befehl, Kontrolle'], ['Befehl, Planung, Kontrolle, Lage', 'Planung, Lage, Befehl, Pause', 'Kontrolle, Befehl, Planung, Lage'], 'Nach der Kontrolle beginnt der Kreis von vorn.'],
      ['Was gibt auf taktischen Zeichen die Farbe an?', ['Zu wem die Einheit gehört'], ['Wie groß die Einheit ist', 'Wie dringend der Einsatz ist', 'Welche Sichtungskategorie gilt'], 'Zum Beispiel Rot für Feuerwehr und Blau für THW.'],
      ['Was kommt im Befehlsschema nach der Einheit?', ['Auftrag'], ['Ziel', 'Mittel', 'Weg'], 'Einheit, Auftrag, Mittel, Ziel, Weg.'],
    ],
    karten: [
      ['Befehlsschema', 'Einheit, Auftrag, Mittel, Ziel, Weg.'],
      ['Führungsvorgang', 'Lagefeststellung, Planung (Beurteilung und Entschluss), Befehl, Kontrolle.'],
      ['Taktische Zeichen: Farben', 'Feuerwehr rot, THW blau, Hilfsorganisationen weiß, Polizei grün, Führung gelb.'],
      ['Auftragstaktik', 'Das Ziel ist vorgegeben, den Weg wählt die ausführende Einheit.'],
    ],
  },
  ],
},
{
  id: 'manv', titel: 'Viele Verletzte', kurz: 'Massenanfall, Sichtung und der Weg der Patienten',
  lektionen: [
  {
    id: 'manv-sichtung', titel: 'Sichtung und Vorsichtung', min: 8,
    text: `
Ein **Massenanfall von Verletzten oder Erkrankten (MANV)** liegt vor, wenn die vorhandenen Kräfte nicht für alle gleichzeitig reichen. Das kann mit vier Verletzten beginnen.

Der Grundsatz ändert sich: Statt bestmöglicher Hilfe für einen gilt **bestmögliche Hilfe für möglichst viele**.

## Sichtungskategorien
| Kategorie | Farbe | Bedeutung | Konsequenz |
| SK I | rot | vital bedroht | sofort behandeln |
| SK II | gelb | schwer verletzt oder erkrankt | dringlich behandeln |
| SK III | grün | leicht verletzt oder erkrankt | nicht dringlich |
| SK IV | blau | ohne Überlebenschance | palliativ versorgen |

Tote erhalten keine Kategorie, sondern eine schwarze Kennzeichnung.

**Sichtung ist ärztliche Aufgabe.** Bis genug Ärzte da sind, machst du die **Vorsichtung**. Sie soll vor allem die Roten finden. SK IV wird in der Vorsichtung nicht vergeben.

## So läuft eine Vorsichtung (nach mSTaRT)
Höchstens 30 bis 60 Sekunden pro Person. Das erste Ja entscheidet.
1. Kann die Person gehen? **Grün**
2. Atmet sie nicht, auch nach Freimachen der Atemwege? **Keine Atmung**, kennzeichnen, weiter
3. Atemfrequenz unter 10 oder über 30? **Rot**
4. Spritzende Blutung? Stoppen, **Rot**
5. Kein Puls am Handgelenk? **Rot**
6. Befolgt sie einfache Aufforderungen nicht? **Rot**
7. Nichts davon? **Gelb**

Erlaubt sind nur zwei Handgriffe: Atemweg freimachen und lebensbedrohliche Blutung stoppen. Dann weitergehen.

?? Es gibt noch PRIOR. Was ist der Unterschied? :: PRIOR wurde 2014 vom BBK mit der Deutschen Gesellschaft für Katastrophenmedizin entwickelt. Es folgt dem ABCDE-Schema, stoppt zuerst lebensbedrohliche Blutungen und berücksichtigt auch Erkrankungen, etwa starke Schmerzen am Rumpf. Die Gehfähigkeit steht nicht am Anfang. Welches Verfahren gilt, legt dein Rettungsdienstbereich fest. Lerne das örtliche.

## Warum das so schwer ist
Du gehst an Menschen vorbei, die um Hilfe rufen. Alles in dir will bleiben. Wer bei der ersten Person hängen bleibt, übersieht vielleicht die fünf, die mit einem Handgriff zu retten wären. Deshalb wird es geübt, und deshalb gibt es danach Gespräche.

!! Sichtung ist ein Momentbild. Menschen verschlechtern sich. Es wird wiederholt gesichtet, an jeder Station neu.

Im Trainer „Vorsichtung“ kannst du das unter Zeitdruck üben.`,
    fragen: [
      ['Eine Frau sitzt, kann nicht aufstehen, Atmung 34 pro Minute. Welche Kategorie in der Vorsichtung?', ['Rot'], ['Gelb', 'Grün', 'Blau'], 'Atemfrequenz über 30 führt direkt zu Rot.'],
      ['Wer darf SK IV (blau) vergeben?', ['Ärztinnen und Ärzte bei der Sichtung'], ['Jede Einsatzkraft bei der Vorsichtung', 'Die Polizei', 'Die Leitstelle'], 'Es setzt Kenntnis der Ressourcen und ärztliche Beurteilung voraus.'],
      ['Welche Maßnahmen sind während der Vorsichtung vorgesehen?', ['Atemweg freimachen', 'Lebensbedrohliche Blutung stoppen'], ['Herzdruckmassage über 20 Minuten', 'Bruch sorgfältig schienen'], 'Alles andere kostet Zeit, die anderen das Leben kosten kann.'],
      ['Wann liegt ein MANV vor?', ['Wenn die Kräfte nicht für alle gleichzeitig reichen'], ['Erst ab 50 Verletzten', 'Nur bei Naturkatastrophen', 'Bei jedem Verkehrsunfall'], 'Entscheidend ist das Verhältnis von Bedarf und Mitteln.'],
    ],
    karten: [
      ['SK I bis IV mit Farben', 'I rot: vital bedroht. II gelb: schwer. III grün: leicht. IV blau: ohne Überlebenschance.'],
      ['Kennzeichnung von Toten', 'Schwarz, keine eigene Sichtungskategorie.'],
      ['Rot-Kriterien nach mSTaRT', 'Atmung unter 10 oder über 30, spritzende Blutung, kein Radialispuls, befolgt keine Aufforderungen.'],
      ['Ziel der Vorsichtung', 'Die roten Patienten möglichst schnell finden.'],
    ],
  },
  {
    id: 'manv-raum', titel: 'Ordnung im Raum', min: 6,
    text: `
Bei großen Lagen entscheidet Ordnung über Leben. Ohne Struktur verstopfen Fahrzeuge die Zufahrt, und Leichtverletzte belegen die Kliniken.

@@ raumordnung

## Die Stationen
- **Schadenstelle**: Rettung meist durch Feuerwehr, oft Gefahrenbereich
- **Patientenablage**: erster Sammelpunkt außerhalb der Gefahr, Vorsichtung, lebensrettende Handgriffe
- **Behandlungsplatz (BHP)**: Sichtung am Eingang, Zonen Rot, Gelb, Grün, Blau, Dokumentation
- **Rettungsmittelhalteplatz**: Rettungswagen stehen abfahrbereit
- **Bereitstellungsraum**: Reserve weiter außerhalb, wartet auf Abruf
- **Betreuungsstelle**: Unverletzte, Angehörige, Leichtverletzte

## Wer führt?
| Kürzel | Funktion |
| LNA | Leitende Notärztin oder Leitender Notarzt: medizinische Leitung |
| OrgL | Organisatorische Leitung Rettungsdienst: Kräfte, Raum, Transport |
| EAL | Einsatzabschnittsleitung |

## Du bist als Erste vor Ort
Das ist die schwierigste Situation. Das erste Team behandelt **nicht**, es führt, bis jemand übernimmt:
1. Überblick verschaffen, Eigenschutz, Fahrzeug so abstellen, dass andere durchkommen
2. **Erste Meldung** an die Leitstelle: Was, wo, ungefähr wie viele, Gefahren, Anfahrt
3. „MANV“ ausdrücklich aussprechen, denn das löst das Alarmpaket aus
4. Gehfähige laut an einen Sammelpunkt schicken
5. Vorsichtung beginnen
6. Patientenablage festlegen
7. Übergabe an die nachrückende Führung

?? Was ist die häufigste Panne? :: Kommunikation und Transport. Die ersten Fahrzeuge laden die lautesten statt der kritischsten Personen ein und fahren in die nächste Klinik. Die ist dann überfüllt, während andere leer bleiben. Deshalb steuert eine zentrale Stelle die Verteilung, und niemand fährt ohne Freigabe.

## Registrierung
Jede Person bekommt eine **Patientenanhängekarte** mit Nummer, Kategorie, Befunden und Ziel. Sie ermöglicht später auch, Angehörigen Auskunft zu geben. Für die Suche nach Vermissten gibt es Kreisauskunftsbüros und Personenauskunftsstellen.

!! In den ersten Minuten herrscht immer Chaos. Deine Aufgabe ist, es zu verkleinern, nicht es sofort zu beenden.`,
    fragen: [
      ['Du bist mit dem ersten Fahrzeug an einem Busunfall mit etwa 20 Verletzten. Was tust du zuerst?', ['Überblick verschaffen und Lagemeldung absetzen'], ['Die erste schwer verletzte Person vollständig behandeln', 'Drei Leichtverletzte einladen und losfahren', 'Auf den Notarzt warten'], 'Erst die Meldung bringt die nötigen Kräfte in Bewegung.'],
      ['Wo warten nachrückende Fahrzeuge auf ihren Abruf?', ['Bereitstellungsraum'], ['Patientenablage', 'Schadenstelle', 'Behandlungsplatz'], 'So bleiben Zufahrten frei und die Führung behält den Überblick.'],
      ['Wer hat bei einem MANV die medizinische Leitung?', ['Leitende Notärztin oder Leitender Notarzt'], ['Der erste Rettungssanitäter dauerhaft', 'Die Polizei', 'Die nächste Klinik'], 'LNA leitet medizinisch, OrgL organisatorisch.'],
    ],
    karten: [
      ['LNA und OrgL', 'LNA: medizinische Leitung. OrgL: organisatorische Leitung Rettungsdienst.'],
      ['Weg eines Patienten beim MANV', 'Schadenstelle, Patientenablage, Behandlungsplatz, Rettungsmittelhalteplatz, Klinik.'],
      ['Aufgabe des ersten Teams beim MANV', 'Überblick, Lagemeldung, Vorsichtung, Struktur. Nicht einzelne Personen behandeln.'],
    ],
  },
  ],
},
{
  id: 'betreuung', titel: 'Betreuung, CBRN, Funk', kurz: 'Menschen versorgen, Gefahrstoffe erkennen, sicher funken',
  lektionen: [
  {
    id: 'betreuung-dienst', titel: 'Betreuungsdienst und PSNV', min: 7,
    text: `
Nach einer Katastrophe sind die meisten Betroffenen nicht verletzt. Sie sind nass, müde, hungrig, haben Angst und wissen nicht, wo ihre Familie ist. Der Betreuungsdienst kümmert sich um sie. Er wird unterschätzt und ist oft der größte Teil des Einsatzes.

## Typische Lagen
Evakuierung bei Bombenentschärfung, Wohnhausbrand, Stromausfall, gestrandete Reisende, Hochwasser, Ankunft vieler Geflüchteter.

## Was Menschen brauchen
| Bedürfnis | Umsetzung |
| Schutz | Unterkunft, Wärme, trockene Kleidung |
| Trinken und Essen | früh heiße Getränke, später Mahlzeiten, Babynahrung, Allergien |
| Hygiene | Toiletten, Waschmöglichkeit, Windeln |
| Information | regelmäßig, ehrlich, auch wenn es nichts Neues gibt |
| Kontakt | Ladestationen, Registrierung, Zusammenführung |
| Privatsphäre | ruhige Bereiche, Familien zusammen, Gebetsraum |

Denk an Menschen mit Pflegebedarf, Medikamenten, Sauerstoffgeräten, Sprachbarrieren und an Haustiere. Viele weigern sich, ohne ihr Tier zu gehen.

## Aufbau einer Betreuungsstelle
1. **Erkunden**: Größe, Zufahrt, Toiletten, Strom, Heizung, Brandschutz
2. **Einrichten**: Eingang mit Registrierung, Aufenthalt, Essen, Schlafen, Sanitätsstation, Rückzugsraum, Bereich für Kinder
3. **Betreiben**: Schichtplan, Hygiene, Information, Lagemeldungen
4. **Zurückbauen**: Reinigen, Übergabe, Nachbereitung

## Verpflegung
Hygiene ist hier Gesundheitsschutz. Wer mit Lebensmitteln arbeitet, braucht eine Belehrung nach § 43 Infektionsschutzgesetz. Heißes bleibt über 65 °C, Kühlware kalt, Allergene werden ausgewiesen.

## Psychosoziale Notfallversorgung (PSNV)
- **PSNV-B** für Betroffene: Notfallseelsorge, Krisenintervention
- **PSNV-E** für Einsatzkräfte: Einsatznachsorge

Für alle gilt psychische Erste Hilfe. Die vier **S-Regeln**: **S**agen, dass man da ist und was geschieht. **S**chützen vor Blicken und Reizen. Behutsam **S**ozialen und körperlichen Kontakt anbieten. **S**prechen und zuhören.

?? Soll man Betroffene zum Erzählen bringen? :: Nein, nicht drängen. Wer reden will, soll dürfen, aber Ausfragen kann belasten. Hilfreicher sind Sicherheit, Orientierung, Verbindung zu Angehörigen und das Gefühl, selbst etwas tun zu können. Eine kleine Aufgabe wie Tee verteilen gibt Kontrolle zurück.

!! Falsche Versprechen zerstören Vertrauen. „Das weiß ich nicht, ich frage nach und komme um 15 Uhr wieder“ ist eine gute Antwort, wenn du um 15 Uhr wiederkommst.`,
    fragen: [
      ['Es gibt seit einer Stunde keine Neuigkeiten zur Bombenentschärfung. Was sagst du den Wartenden?', ['Dass es nichts Neues gibt und wann du wieder informierst'], ['Nichts, um niemanden zu beunruhigen', 'Dass es gleich vorbei ist', 'Dass sie im Internet schauen sollen'], 'Regelmäßige Information, auch ohne Neuigkeit, verhindert Gerüchte und Unruhe.'],
      ['Für wen ist PSNV-E da?', ['Für Einsatzkräfte'], ['Für Erkrankte in der Klinik', 'Für Angehörige', 'Für Ersthelfende ausschließlich'], 'PSNV-B richtet sich an Betroffene, PSNV-E an Einsatzkräfte.'],
      ['Was gehört zur Erkundung einer Betreuungsstelle?', ['Toiletten', 'Zufahrt und Strom'], ['Operationssaal', 'Hubschrauberhangar'], 'Ohne ausreichende Toiletten wird jede Unterkunft in Stunden zum Problem.'],
    ],
    karten: [
      ['PSNV-B und PSNV-E', 'B: für Betroffene. E: für Einsatzkräfte.'],
      ['Vier S-Regeln der psychischen Ersten Hilfe', 'Sagen, was geschieht. Schützen. Sozialen Kontakt anbieten. Sprechen und zuhören.'],
      ['Belehrung für die Arbeit mit Lebensmitteln', '§ 43 Infektionsschutzgesetz.'],
    ],
  },
  {
    id: 'betreuung-cbrn', titel: 'Gefahrstoffe: CBRN', min: 7,
    text: `
CBRN steht für **c**hemisch, **b**iologisch, **r**adiologisch, **n**uklear. Als Sanitätskraft gehst du nicht in den Gefahrenbereich. Du musst ihn aber erkennen, bevor du darin stehst.

## GAMS-Regel
- **G**efahr erkennen
- **A**bsperren und Abstand halten
- **M**enschenrettung nur unter Eigenschutz
- **S**pezialkräfte anfordern

Ohne genaue Kenntnis gilt als erste Orientierung: Gefahrenbereich 50 Meter, Absperrbereich 100 Meter. Bei Explosionsgefahr deutlich mehr. **Mit dem Wind** anfahren, also Wind im Rücken, und von oben kommen, denn viele Gase sind schwerer als Luft.

## Hinweise ohne Messgerät
- Mehrere Menschen mit gleichen Beschwerden
- Tote Tiere, verfärbte Pflanzen
- Ungewöhnlicher Geruch, Nebel, Zischen
- Warntafel, Gefahrzettel, beschädigte Behälter

## Orangefarbene Warntafel
@@ warntafel

Oben steht die **Gefahrnummer** (Kemler-Zahl), unten die **UN-Nummer** des Stoffes. 33/1203 ist Benzin.

| Ziffer | Bedeutung |
| 2 | Entweichen von Gas |
| 3 | entzündbare Flüssigkeit |
| 4 | entzündbarer fester Stoff |
| 5 | brandfördernd |
| 6 | giftig oder ansteckend |
| 7 | radioaktiv |
| 8 | ätzend |
| 9 | spontane heftige Reaktion |

Verdoppelte Ziffer: Gefahr nimmt zu. **X** davor: Stoff reagiert gefährlich mit Wasser. Eine 0 füllt auf.

## Dekontamination
Kontaminierte Menschen werden **vor** der Behandlung dekontaminiert. Das Entfernen der Kleidung beseitigt bereits den größten Teil. Danach mit Wasser und Seife spülen. Unterschieden werden Dekon P (Personen, meist Einsatzkräfte) und Dekon V (Verletzte).

Lebensrettende Handgriffe wie Blutstillung sind auch vorher möglich, von Kräften mit passender Schutzausrüstung.

## Strahlung
Drei A: **Abstand** halten, **Aufenthaltszeit** begrenzen, **Abschirmung** nutzen. Doppelter Abstand zu einer punktförmigen Quelle bedeutet nur noch ein Viertel der Dosis. Kontamination (Stoff auf der Haut) und Inkorporation (Stoff im Körper) sind gefährlicher als bloße kurze Bestrahlung von außen.

?? Kann ich mich an einer bestrahlten Person anstecken? :: Nein. Wer nur von außen bestrahlt wurde, strahlt nicht selbst. Anders bei Kontamination: Dann haftet radioaktiver Staub auf Kleidung und Haut und kann übertragen werden. Deshalb: Handschuhe, Maske, Kleidung verpacken.

!! Riecht es komisch und liegen mehrere Personen am Boden, bist du schon zu nah. Zurück, Wind prüfen, melden.`,
    fragen: [
      ['Was bedeutet die obere Zahl 33 auf der Warntafel?', ['Leicht entzündbare Flüssigkeit'], ['Stark giftiges Gas', 'Radioaktiver Stoff', 'Stark ätzend'], 'Die 3 steht für entzündbare Flüssigkeit, die Verdopplung verstärkt die Gefahr.'],
      ['Wie näherst du dich einem Gefahrgutunfall?', ['Mit dem Wind im Rücken'], ['Gegen den Wind', 'Durch die Senke', 'So nah wie möglich'], 'So werden Dämpfe von dir weggetragen.'],
      ['Welche Maßnahme entfernt den größten Teil einer äußeren Kontamination?', ['Kleidung ausziehen'], ['Sauerstoff geben', 'Hände desinfizieren', 'Rettungsdecke umlegen'], 'Mit der Kleidung verschwindet der Großteil des Stoffes.'],
    ],
    karten: [
      ['GAMS', 'Gefahr erkennen, Absperren, Menschenrettung unter Eigenschutz, Spezialkräfte anfordern.'],
      ['Warntafel oben und unten', 'Oben Gefahrnummer, unten UN-Nummer.'],
      ['X vor der Gefahrnummer', 'Reagiert gefährlich mit Wasser.'],
      ['Drei A im Strahlenschutz', 'Abstand, Aufenthaltszeit, Abschirmung.'],
      ['Dekon P und Dekon V', 'P: Personen, meist Einsatzkräfte. V: Verletzte.'],
    ],
  },
  {
    id: 'betreuung-funk', titel: 'Sprechfunk', min: 6,
    text: `
Rettungsdienst, Feuerwehr, Katastrophenschutz und Polizei nutzen den **BOS-Digitalfunk** (Standard TETRA). BOS heißt Behörden und Organisationen mit Sicherheitsaufgaben.

## Zwei Betriebsarten
- **TMO** (Netzbetrieb): über Funkmasten, große Reichweite, in Gruppen
- **DMO** (Direktbetrieb): von Gerät zu Gerät, begrenzte Reichweite, nützlich in Gebäuden oder ohne Netz

## Gute Funkdisziplin
**Denken, drücken, schlucken, sprechen.** Nach dem Drücken der Taste einen Moment warten, sonst fehlt der Anfang.
- Kurz, deutlich, normale Lautstärke
- Zahlen einzeln, „zwo“ statt „zwei“
- Keine Namen und Diagnosen von Patienten, soweit vermeidbar
- Höflichkeitsfloskeln weglassen, Siezen
- Vor dem Sprechen zuhören, ob die Gruppe frei ist

## Aufbau eines Gesprächs
| Schritt | Beispiel |
| Anruf | „Einsatzleitung von Streife 2, kommen.“ |
| Anrufantwort | „Hier Einsatzleitung, kommen.“ |
| Nachricht | „Eine Person, Kreislaufprobleme, Bühne links, benötigen Trage, kommen.“ |
| Bestätigung | „Verstanden, Trage zur Bühne links, Ende.“ |

Wichtige Informationen lässt du **wiederholen**. „Ende“ sagt, wer das Gespräch eröffnet hat oder schließt. „Kommen und Ende“ gibt es nur im Film.

## Statusmeldungen
Per Tastendruck, ohne zu sprechen:
| Status | Bedeutung |
| 1 | einsatzbereit über Funk |
| 2 | einsatzbereit auf der Wache |
| 3 | Einsatz übernommen |
| 4 | am Einsatzort |
| 5 | Sprechwunsch |
| 6 | nicht einsatzbereit |
| 7 | Patient aufgenommen |
| 8 | am Zielort |
| 0 | dringender Sprechwunsch |

Die Bedeutung kann regional leicht abweichen.

?? Was macht die Notruftaste? :: Sie sendet einen Notruf an die Leitstelle oder Gruppe und schaltet das Mikrofon für kurze Zeit frei, meist mit Vorrang vor anderen Gesprächen. Sie ist für Gefahr für Einsatzkräfte gedacht. Versehentlich gedrückt? Sofort melden, sonst rückt Hilfe an.

## Buchstabieren
Im Einsatz hörst du oft noch das alte Alphabet mit Vornamen (Anton, Berta, Cäsar). Seit 2022 empfiehlt die DIN 5009 Städtenamen (Aachen, Berlin, Chemnitz). Im Trainer kannst du beide üben.

!! Funk ist nicht privat. Sag nur, was auch Umstehende hören dürfen.`,
    fragen: [
      ['Was bedeutet Status 4?', ['Am Einsatzort'], ['Patient aufgenommen', 'Sprechwunsch', 'Nicht einsatzbereit'], '3 übernommen, 4 am Einsatzort, 7 Patient aufgenommen, 8 am Zielort.'],
      ['Du bist im Keller ohne Netz. Welche Betriebsart hilft?', ['DMO'], ['TMO', 'WLAN', 'Status 6'], 'Im Direktbetrieb sprechen die Geräte ohne Funkmast miteinander.'],
      ['Warum wartest du nach dem Drücken der Sprechtaste kurz?', ['Damit der Anfang der Nachricht nicht verloren geht'], ['Aus Höflichkeit', 'Um den Akku zu schonen', 'Damit die Leitstelle mitschreibt'], 'Das Gerät braucht einen Moment, bis die Verbindung steht.'],
    ],
    karten: [
      ['TMO und DMO', 'TMO: Netzbetrieb über Masten. DMO: Direktbetrieb von Gerät zu Gerät.'],
      ['Status 3, 4, 7, 8', '3 Einsatz übernommen, 4 am Einsatzort, 7 Patient aufgenommen, 8 am Zielort.'],
      ['Merksatz fürs Funken', 'Denken, drücken, schlucken, sprechen.'],
      ['BOS', 'Behörden und Organisationen mit Sicherheitsaufgaben.'],
    ],
  },
  ],
},
];
