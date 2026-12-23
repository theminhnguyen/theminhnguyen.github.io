export default [
{
  id: 'koerper', titel: 'Der Körper', kurz: 'Anatomie und Physiologie, so weit du sie zum Verstehen brauchst',
  lektionen: [
  {
    id: 'koerper-skelett', titel: 'Das Skelett', min: 6,
    text: `
Rund 206 Knochen tragen dich, schützen Organe und bilden Blut. Du musst nicht alle kennen. Wichtig sind die, die du tastest, schienst oder bei denen ein Bruch gefährlich wird.

@@ skelett

## Drei Aufgaben, drei Denkfragen
| Aufgabe | Frage bei einem Bruch |
| Stütze | Was kann die Person nicht mehr tragen oder bewegen? |
| Schutz | Welches Organ liegt darunter? |
| Blutbildung | Wie viel Blut kann hier verschwinden? |

Knochen sind durchblutet. Deshalb blutet ein Bruch auch dann, wenn die Haut heil ist.

## Die Wirbelsäule
Von oben nach unten: **7** Halswirbel, **12** Brustwirbel, **5** Lendenwirbel, dann Kreuzbein und Steißbein. Im Wirbelkanal läuft das Rückenmark. Es endet etwa auf Höhe des ersten oder zweiten Lendenwirbels.

!! Je höher das Rückenmark verletzt ist, desto mehr fällt aus. Oberhalb von C4 ist die eigene Atmung bedroht, weil der Zwerchfellnerv aus C3 bis C5 kommt.

## Lagebegriffe
Im Protokoll und am Funk brauchst du Wörter, die alle gleich verstehen. Rechts und links gelten immer **aus Sicht der betroffenen Person**.

| Begriff | Bedeutung | Beispiel |
| proximal | näher am Rumpf | Bruch am proximalen Unterarm: nahe dem Ellenbogen |
| distal | weiter weg vom Rumpf | Durchblutung distal der Verletzung prüfen |
| medial | zur Mitte hin | Innenknöchel |
| lateral | zur Seite hin | Außenknöchel |
| ventral | bauchwärts, vorn | Brustwand vorn |
| dorsal | rückenwärts, hinten | Handrücken |

?? Warum brechen Kinderknochen anders? :: Sie sind biegsamer und haben eine kräftige Knochenhaut. Oft knicken sie nur ein wie ein junger Zweig (Grünholzbruch). Außerdem gibt es Wachstumsfugen. Eine Verletzung dort kann das Wachstum stören, deshalb gehören schmerzhafte Schwellungen an Gelenken bei Kindern geröntgt. Und: Sind bei einem Kind Rippen gebrochen, war die Gewalt sehr groß.`,
    fragen: [
      ['Was bedeutet distal?', ['Weiter vom Rumpf entfernt'], ['Näher am Rumpf', 'Zur Körpermitte hin', 'Auf der Rückseite'], 'Beim Prüfen von DMS schaust du immer distal der Verletzung, also an Fingern oder Zehen.'],
      ['Untere Rippen auf der linken Seite sind gebrochen. Welches Organ kann bluten?', ['Milz'], ['Leber', 'Blinddarm', 'Harnblase'], 'Links unter den Rippen liegt die Milz, rechts die Leber.'],
      ['Wie viele Halswirbel hat ein Mensch?', ['7'], ['5', '10', '12'], '7 Halswirbel, 12 Brustwirbel, 5 Lendenwirbel.'],
    ],
    karten: [
      ['Wirbelsäule: Zahl der Wirbel', '7 Halswirbel, 12 Brustwirbel, 5 Lendenwirbel, dazu Kreuzbein und Steißbein.'],
      ['Proximal und distal', 'Proximal: näher am Rumpf. Distal: weiter weg.'],
      ['Medial und lateral', 'Medial: zur Mitte. Lateral: zur Seite.'],
      ['Unterarm: welcher Knochen auf der Daumenseite?', 'Speiche (Radius). Dort tastest du den Radialispuls.'],
      ['Woher kommt der Nerv für das Zwerchfell?', 'Aus dem Halsmark, C3 bis C5.'],
    ],
  },
  {
    id: 'koerper-organe', titel: 'Organe in Brust und Bauch', min: 6,
    text: `
Wer weiß, was wo liegt, kann Schmerzen und Verletzungen deuten. Tippe dich durch beide Ebenen. Die zweite liegt hinter der ersten.

@@ organe

## Feste und hohle Organe
| | Beispiele | Bei Verletzung |
| Feste Organe | Leber, Milz, Nieren | bluten stark, schnell Schock |
| Hohlorgane | Magen, Darm, Blase | Inhalt tritt aus, Bauchfell entzündet sich über Stunden |

Das erklärt, warum nach einem Aufprall zwei Zeitfenster gefährlich sind: Minuten für die Blutung, Stunden für die Entzündung.

## Die vier Quadranten
Denk dir ein Kreuz durch den Nabel.
| Quadrant | Was liegt dort? |
| rechts oben | Leber, Gallenblase |
| links oben | Magen, Milz |
| rechts unten | Blinddarm mit Wurmfortsatz |
| links unten | letzter Teil des Dickdarms |

Bei Frauen kommen unten beidseits Eierstock und Eileiter dazu. Hinten liegen Nieren, Bauchspeicheldrüse, Aorta und Hohlvene.

## Das Zwerchfell wandert
Beim Ausatmen steigt es bis etwa auf Höhe der Brustwarzen. Eine Stichwunde an der unteren Brustwand kann deshalb Lunge **und** Leber oder Milz treffen.

!! Schmerz sitzt nicht immer dort, wo das Problem ist. Die Milz kann in die linke Schulter ausstrahlen, die Gallenblase in die rechte, der Herzinfarkt in den Oberbauch.

?? Warum tut bei der Milz die Schulter weh? :: Blut im Bauch reizt das Zwerchfell. Dessen Nerv kommt aus dem Halsmark, wo auch das Gefühl der Schulterhaut ankommt. Das Gehirn kann die Herkunft nicht auseinanderhalten und meldet Schulterschmerz. Man nennt das übertragenen Schmerz.`,
    fragen: [
      ['Welche Organe bluten bei einem stumpfen Bauchtrauma besonders stark?', ['Leber', 'Milz'], ['Magen', 'Harnblase'], 'Feste Organe sind sehr gut durchblutet. Hohlorgane machen eher durch austretenden Inhalt Probleme.'],
      ['Fahrradlenker in den linken Oberbauch, jetzt Schmerz in der linken Schulter. Woran denkst du?', ['Verletzung der Milz'], ['Schlüsselbeinbruch rechts', 'Blinddarmentzündung', 'Muskelkater'], 'Blut unter dem Zwerchfell macht übertragenen Schmerz in der Schulter.'],
      ['Warum landen verschluckte Fremdkörper eher in der rechten Lunge?', ['Der rechte Hauptbronchus verläuft steiler'], ['Die rechte Lunge ist kleiner', 'Das Herz drückt sie dorthin', 'Links gibt es keine Bronchien'], 'Der steilere und weitere Weg nach rechts ist der direkte.'],
    ],
    karten: [
      ['Feste Organe im Bauch und ihre Gefahr', 'Leber, Milz, Nieren. Bei Verletzung starke Blutung.'],
      ['Hohlorgane und ihre Gefahr', 'Magen, Darm, Blase. Austretender Inhalt entzündet das Bauchfell über Stunden.'],
      ['Schmerz in der linken Schulter nach Bauchtrauma', 'Hinweis auf eine Milzverletzung (übertragener Schmerz).'],
      ['Was liegt hinter dem Magen?', 'Bauchspeicheldrüse, davor und daneben große Gefäße.'],
    ],
  },
  {
    id: 'koerper-atmung', titel: 'Atmung und Gasaustausch', min: 7,
    text: `
Fast jeder lebensbedrohliche Notfall endet gleich: Zellen bekommen zu wenig Sauerstoff. Wenn du den Weg des Sauerstoffs kennst, verstehst du, wo er unterbrochen sein kann.

@@ sauerstoffweg

## Der Weg der Luft
Nase und Mund, Rachen, Kehlkopf, Luftröhre, Bronchien, Bronchiolen, **Alveolen** (Lungenbläschen). Alles bis zu den Alveolen ist nur Leitung. Dieser **Totraum** beträgt bei Erwachsenen rund 150 ml: Luft, die bewegt, aber nicht genutzt wird.

## Wie Einatmen funktioniert
Zwerchfell und Zwischenrippenmuskeln dehnen den Brustkorb. Es entsteht Unterdruck, Luft strömt ein. Ausatmen geschieht in Ruhe passiv. Deshalb ist der dichte Brustkorb so wichtig: Bei einem Loch strömt Luft in den Pleuraspalt, und die Lunge fällt zusammen.

| Größe | Erwachsene in Ruhe |
| Atemfrequenz | 12 bis 20 pro Minute |
| Atemzugvolumen | rund 500 ml (6 bis 8 ml pro kg) |
| Atemminutenvolumen | rund 6 bis 8 Liter |

?? Warum ist schnelle, flache Atmung gefährlich? :: Rechne mit: 12 Atemzüge zu 500 ml sind 6 Liter pro Minute. Abzüglich 150 ml Totraum pro Zug bleiben 4,2 Liter für den Gasaustausch. Bei 30 Zügen zu 200 ml sind es ebenfalls 6 Liter, aber nur 1,5 Liter kommen an. Die Frequenz allein sagt also zu wenig. Schau immer auch auf die Tiefe.

## Gasaustausch
In den Alveolen diffundiert O2 ins Blut und CO2 hinaus. Die Einatemluft enthält 21 % O2, die Ausatemluft noch etwa 16 bis 17 %. Darum funktioniert Atemspende. Transportiert wird Sauerstoff fast vollständig am **Hämoglobin** der roten Blutkörperchen.

## Atemantrieb
Das Atemzentrum im Hirnstamm reagiert vor allem auf den **CO2-Gehalt** des Blutes, nicht auf den Sauerstoff. Steigt CO2, atmest du schneller. Bei manchen Menschen mit schwerer COPD verändert sich dieses Gleichgewicht. Sie können bei zu viel Sauerstoff CO2 anreichern.

!! Unterscheide Ventilation (Luft bewegen) und Oxygenierung (Sauerstoff aufnehmen). Sauerstoffgabe hilft bei zu wenig O2. Wer kaum noch atmet, braucht Beatmung.`,
    fragen: [
      ['Worauf reagiert das Atemzentrum bei Gesunden hauptsächlich?', ['CO2-Gehalt des Blutes'], ['O2-Gehalt der Luft', 'Blutdruck', 'Blutzucker'], 'Der CO2-Partialdruck ist der wichtigste Atemreiz. Sauerstoffmangel wirkt erst später.'],
      ['Eine Person atmet 32-mal pro Minute sehr flach. Was ist das Problem?', ['Ein großer Teil jedes Atemzugs bleibt im Totraum'], ['Sie nimmt zu viel Sauerstoff auf', 'Das Atemminutenvolumen ist automatisch zu hoch', 'Keines, schnell ist gut'], 'Der Totraum von rund 150 ml fällt bei jedem Zug an. Bei kleinen Zügen bleibt kaum etwas für die Alveolen.'],
      ['Wie viel Sauerstoff enthält die Ausatemluft ungefähr?', ['16 bis 17 %'], ['0 bis 2 %', '4 bis 5 %', '21 %'], 'Das reicht, um jemanden mit Atemspende zu versorgen.'],
    ],
    karten: [
      ['Normale Atemfrequenz Erwachsene', '12 bis 20 pro Minute.'],
      ['Was ist der anatomische Totraum?', 'Rund 150 ml Atemwege ohne Gasaustausch (Mund bis Bronchiolen).'],
      ['Ventilation oder Oxygenierung?', 'Ventilation: Luft bewegen, CO2 abatmen. Oxygenierung: Sauerstoff ins Blut aufnehmen.'],
      ['Sauerstoffanteil in Ein- und Ausatemluft', 'Einatemluft 21 %, Ausatemluft rund 16 bis 17 %.'],
    ],
  },
  {
    id: 'koerper-kreislauf', titel: 'Herz, Blut und Kreislauf', min: 8,
    text: `
Das Herz ist eine Doppelpumpe. Die rechte Seite schickt sauerstoffarmes Blut in die Lunge, die linke Seite sauerstoffreiches Blut in den Körper.

@@ kreislauf

## Der Weg des Blutes
Hohlvenen, rechter Vorhof, Trikuspidalklappe, rechte Kammer, Pulmonalklappe, Lungenarterie, Lunge, Lungenvenen, linker Vorhof, Mitralklappe, linke Kammer, Aortenklappe, **Aorta**, Körper.

Arterien führen vom Herzen weg, Venen zum Herzen hin. Der Sauerstoffgehalt entscheidet nicht über den Namen: Die Lungenarterie führt sauerstoffarmes Blut.

## Die Rechnung hinter dem Blutdruck
- **Herzzeitvolumen = Schlagvolumen × Herzfrequenz**: etwa 70 ml × 70 pro Minute, also rund 5 Liter
- **Blutdruck = Herzzeitvolumen × Gefäßwiderstand**

Damit kannst du Notfälle durchdenken. Verliert jemand Blut, sinkt das Schlagvolumen. Der Körper erhöht Frequenz und Gefäßwiderstand. Ergebnis: schneller Puls und blasse, kalte Haut bei noch **normalem Blutdruck**.

!! Ein normaler Blutdruck schließt einen Schock nicht aus. Der Druck fällt erst, wenn die Kompensation versagt. Tachykardie, Blässe, Kaltschweiß und Unruhe kommen früher.

## Erregungsleitung und EKG
Der Sinusknoten gibt den Takt vor (60 bis 100 pro Minute). Die Erregung läuft über Vorhöfe, AV-Knoten, His-Bündel, Tawara-Schenkel und Purkinje-Fasern.

@@ ekgkurve

- **P-Welle**: Vorhöfe werden erregt
- **QRS-Komplex**: Kammern werden erregt
- **T-Welle**: Kammern erholen sich

Das EKG zeigt Strom, nicht Pumpleistung. Es gibt geordnete EKG-Bilder ohne tastbaren Puls (PEA).

## Herzkranzgefäße
Das Herz versorgt sich selbst über die **Koronararterien**, und zwar vor allem in der Erschlaffungsphase (Diastole). Bei sehr schnellem Puls wird die Diastole kurz: Das Herz braucht mehr Sauerstoff und bekommt weniger.

## Blut
Rund 70 ml pro Kilogramm, also etwa 5 Liter bei 70 kg. Rote Blutkörperchen transportieren Sauerstoff, weiße wehren ab, Blutplättchen und Gerinnungsfaktoren dichten Lecks. Gerinnung funktioniert schlecht bei Kälte und Übersäuerung. Darum ist **Wärmeerhalt** bei Verletzten eine echte Therapie.`,
    fragen: [
      ['Welches Zeichen spricht früh für einen Blutverlust, obwohl der Blutdruck noch normal ist?', ['Schneller Puls mit blasser, kühler Haut'], ['Langsamer Puls mit roter Haut', 'Weite Pupillen', 'Fieber'], 'Der Körper hält den Druck durch höhere Frequenz und enggestellte Gefäße. Genau das siehst und tastest du.'],
      ['Was stellt der QRS-Komplex dar?', ['Erregung der Kammern'], ['Erregung der Vorhöfe', 'Erholung der Kammern', 'Öffnung der Aortenklappe'], 'P gehört zu den Vorhöfen, QRS zur Kammererregung, T zur Erholung.'],
      ['Welches Gefäß führt sauerstoffarmes Blut?', ['Lungenarterie'], ['Lungenvene', 'Aorta', 'Halsschlagader'], 'Arterie heißt nur: weg vom Herzen. Die Lungenarterie bringt sauerstoffarmes Blut zur Lunge.'],
      ['Warum ist Wärmeerhalt bei Blutungen so wichtig?', ['Unterkühltes Blut gerinnt schlechter'], ['Wärme steigert den Blutdruck dauerhaft', 'Kälte löst Tetanus aus', 'Wärme ersetzt verlorenes Volumen'], 'Unterkühlung, Übersäuerung und Gerinnungsstörung verstärken sich gegenseitig.'],
    ],
    karten: [
      ['Formel Herzzeitvolumen', 'Schlagvolumen × Herzfrequenz, in Ruhe rund 5 Liter pro Minute.'],
      ['Formel Blutdruck', 'Herzzeitvolumen × peripherer Gefäßwiderstand.'],
      ['Blutvolumen Erwachsene', 'Rund 70 ml pro kg Körpergewicht.'],
      ['Reihenfolge der Erregungsleitung', 'Sinusknoten, AV-Knoten, His-Bündel, Tawara-Schenkel, Purkinje-Fasern.'],
      ['P, QRS, T', 'P: Vorhoferregung. QRS: Kammererregung. T: Kammererholung.'],
    ],
  },
  {
    id: 'koerper-nerven', titel: 'Nerven, Hormone und Stoffwechsel', min: 6,
    text: `
## Das Gehirn ist anspruchsvoll
Es macht nur rund 2 % des Körpergewichts aus, verbraucht aber etwa 20 % des Sauerstoffs. Es hat kaum Reserven an Sauerstoff und Zucker. Nach etwa 10 Sekunden ohne Durchblutung wird man bewusstlos, nach drei bis fünf Minuten beginnen bleibende Schäden.

Bewusstseinsstörungen haben deshalb oft Ursachen **außerhalb** des Kopfes: zu wenig Sauerstoff, zu wenig Zucker, zu wenig Druck.

## Vegetatives Nervensystem
| | Sympathikus | Parasympathikus |
| Aufgabe | Kampf und Flucht | Ruhe und Verdauung |
| Puls | schneller | langsamer |
| Bronchien | weiter | enger |
| Pupillen | weit | eng |
| Haut | blass, schwitzig | normal |
| Verdauung | gebremst | angeregt |

Fast alle Schockzeichen sind Wirkungen des Sympathikus: Adrenalin und Noradrenalin versuchen, Herz und Hirn zu versorgen. Dieselben Botenstoffe werden als Medikamente eingesetzt.

?? Warum wird man beim Anblick von Blut ohnmächtig? :: Bei der vasovagalen Synkope überreagiert der Parasympathikus (Nervus vagus). Puls und Gefäßspannung fallen, das Gehirn wird kurz zu wenig durchblutet. Hinlegen löst das Problem meist in Sekunden, weil das Blut nicht mehr gegen die Schwerkraft nach oben muss.

## Zucker und Insulin
Insulin aus der Bauchspeicheldrüse öffnet den Zellen die Tür für Glukose. Ohne Insulin bleibt der Zucker im Blut, während die Zellen hungern.
- Normal nüchtern: etwa 70 bis 100 mg/dl
- Unterzuckerung: unter 70 mg/dl, Beschwerden oft unter 50 bis 60 mg/dl
- Umrechnung: 1 mmol/l entspricht rund 18 mg/dl

## Wärmehaushalt
Kerntemperatur 36 bis 37,5 °C. Wärme verlierst du durch Strahlung, Leitung (kalter Boden), Luftbewegung und Verdunstung. Nasse Kleidung und kalter Untergrund kühlen Verletzte viel schneller aus als kalte Luft allein.

## Nieren und Säure-Basen-Haushalt
Der pH-Wert des Blutes liegt eng zwischen 7,35 und 7,45. Sauerstoffmangel führt zu Milchsäure und damit zu Übersäuerung (Azidose). Der Körper gleicht über die Lunge in Minuten und über die Nieren in Stunden aus. Darum kann schnelle, tiefe Atmung ein Hinweis auf eine **Stoffwechselstörung** sein.`,
    fragen: [
      ['Welche Wirkungen gehören zum Sympathikus?', ['Weite Bronchien', 'Schneller Puls'], ['Enge Pupillen', 'Angeregte Verdauung'], 'Der Sympathikus bereitet auf Leistung vor: Puls, Bronchien und Pupillen gehen auf, Verdauung wird gebremst.'],
      ['Wie lange dauert es ungefähr, bis das Gehirn ohne Durchblutung bleibend geschädigt wird?', ['3 bis 5 Minuten'], ['10 Sekunden', '30 Minuten', '1 Stunde'], 'Bewusstlos wird man nach etwa 10 Sekunden, bleibende Schäden beginnen nach wenigen Minuten. Deshalb zählt die Reanimation durch Umstehende.'],
      ['Schnelle, tiefe Atmung ohne Lungenproblem kann hinweisen auf ...', ['eine Übersäuerung des Blutes'], ['zu viel Sauerstoff', 'einen zu hohen pH-Wert als Ursache', 'eine Unterkühlung'], 'Der Körper atmet CO2 ab, um Säure loszuwerden, zum Beispiel bei diabetischer Ketoazidose.'],
    ],
    karten: [
      ['Unterzuckerung: Grenzwert', 'Unter 70 mg/dl (3,9 mmol/l). Beschwerden häufig unter 50 bis 60 mg/dl.'],
      ['Normaler Blut-pH', '7,35 bis 7,45.'],
      ['Sympathikus: Puls, Bronchien, Pupillen', 'Puls schneller, Bronchien weit, Pupillen weit.'],
    ],
  },
  {
    id: 'koerper-werte', titel: 'Normalwerte und wie du misst', min: 6,
    text: `
## Erwachsene in Ruhe
| Wert | Normal | Wird kritisch |
| Atemfrequenz | 12 bis 20 | unter 10 oder über 30 |
| Sauerstoffsättigung | 95 bis 100 % | unter 90 % |
| Puls | 60 bis 100 | unter 40 oder über 150 |
| Blutdruck systolisch | 100 bis 140 mmHg | unter 90 mmHg |
| Rekapillarisierung | bis 2 Sekunden | darüber |
| Blutzucker | 70 bis 140 mg/dl | unter 60 mg/dl |
| Temperatur | 36 bis 37,5 °C | unter 35 oder über 40 °C |

## Kinder sind keine kleinen Erwachsenen
| Alter | Atmung pro Minute | Puls pro Minute |
| Neugeborene | 40 bis 60 | 120 bis 160 |
| Säuglinge | 30 bis 40 | 110 bis 160 |
| Kleinkinder | 20 bis 30 | 95 bis 140 |
| Schulkinder | 16 bis 24 | 80 bis 120 |

Das sind Richtwerte, die sich je nach Quelle leicht unterscheiden.

## So misst du richtig
- **Puls**: bei ansprechbaren Personen am Handgelenk (A. radialis), 15 Sekunden × 4, bei unregelmäßigem Puls eine volle Minute. Mit Zeige- und Mittelfinger, nicht mit dem Daumen.
- **Atmung**: zählen, ohne es anzukündigen. Wer es weiß, atmet anders.
- **Blutdruck**: Manschette in passender Größe, Mitte auf Herzhöhe, Arm entspannt. Über der Arterie abhören. Der erste Ton ist der systolische, das Verschwinden der diastolische Wert.
- **Rekapillarisierung**: Nagelbett oder Brustbein fünf Sekunden drücken, loslassen, Zeit bis zur Rosafärbung.

?? Wann lügt das Pulsoxymeter? :: Bei kalten Fingern und Schock (kein Signal), Bewegung, dunklem Nagellack oder Gelnägeln, bei Kohlenmonoxid (falsch hoch) und bei dunkler Haut (leicht zu hohe Werte möglich). Prüfe immer: Passt der angezeigte Puls zum getasteten?

!! Behandle den Menschen, nicht den Monitor. Ein Wert, der nicht zum Bild passt, wird nachgemessen, aber eine schlecht aussehende Person bleibt kritisch, auch wenn alle Zahlen gut sind.

Als Faustregel gilt außerdem: Ein tastbarer Puls am Handgelenk deutet auf einen noch ausreichenden Druck hin. Früher wurden dafür feste Werte gelehrt (80 mmHg), die sind aber unzuverlässig.`,
    fragen: [
      ['Welche Atemfrequenz ist bei einem Säugling normal?', ['35 pro Minute'], ['14 pro Minute', '18 pro Minute', '80 pro Minute'], 'Säuglinge atmen etwa 30- bis 40-mal pro Minute. 14 wären bei ihnen ein Alarmzeichen.'],
      ['Das Pulsoxymeter zeigt 82 %, die Person wirkt rosig und entspannt, ihre Hände sind eiskalt. Was tust du zuerst?', ['Messung prüfen: Finger wärmen, andere Stelle, Puls vergleichen'], ['Sofort beatmen', 'Den Wert ignorieren und gehen', 'Stabile Seitenlage'], 'Kalte Finger liefern schlechte Signale. Der Wert passt nicht zum Bild, also wird nachgemessen, während du die Person weiter beobachtest.'],
      ['Warum zählst du die Atmung unauffällig?', ['Weil Menschen anders atmen, sobald sie es bemerken'], ['Weil es die Schweigepflicht verlangt', 'Weil sonst der Puls steigt', 'Weil die Zählung ungenau sein darf'], 'Atmung lässt sich willentlich beeinflussen. Tu so, als würdest du noch den Puls tasten.'],
    ],
    karten: [
      ['Normaler Ruhepuls Erwachsene', '60 bis 100 pro Minute.'],
      ['Normale Rekapillarisierungszeit', 'Bis 2 Sekunden.'],
      ['Kritischer systolischer Blutdruck', 'Unter 90 mmHg.'],
      ['Atemfrequenz: ab wann kritisch (Erwachsene)?', 'Unter 10 oder über 30 pro Minute.'],
      ['Störfaktoren beim Pulsoxymeter', 'Kälte, Schock, Bewegung, Nagellack, CO (falsch hoch), dunkle Haut (leicht zu hoch).'],
    ],
  },
  ],
},
{
  id: 'beurteilen', titel: 'Menschen beurteilen', kurz: 'xABCDE, Anamnese, Übergabe: das Denkgerüst für jeden Einsatz',
  lektionen: [
  {
    id: 'beurteilen-abcde', titel: 'Das xABCDE-Schema', min: 9,
    text: `
xABCDE ist das wichtigste Werkzeug, das du lernst. Die Reihenfolge ist nach Gefährlichkeit sortiert: Was am schnellsten tötet, kommt zuerst. Die Grundregel lautet **treat first what kills first**.

@@ abcde

## Vorher: der Ersteindruck
In den ersten Sekunden beantwortest du eine Frage: **kritisch oder nicht kritisch?** Schau auf Haltung, Hautfarbe, Atemarbeit und Blickkontakt. Sprich die Person an. Wer in ganzen Sätzen antwortet, hat einen freien Atemweg, atmet und hat genug Blutdruck fürs Gehirn.

## x: Exsanguination, starke Blutung
Spritzende oder strömende Blutung nach außen? Sofort stoppen: Druck, Tourniquet, Wundfüllung. Erst danach weiter mit A.

## A: Airway, Atemweg
**Frage:** Ist der Atemweg frei und bleibt er es?
**Alarmzeichen:** Schnarchen, Gurgeln, pfeifendes Geräusch beim Einatmen (Stridor), Schwellung.
**Maßnahmen:** Mund ansehen, Fremdkörper entfernen, absaugen, Kopf überstrecken und Kinn anheben. Bei Verdacht auf Halswirbelsäulenverletzung den Unterkiefer vorschieben (Esmarch-Handgriff).

## B: Breathing, Belüftung
**Frage:** Reicht die Atmung aus?
**Prüfen:** Frequenz, Tiefe, Seitengleichheit, Atemhilfsmuskulatur, Geräusche, Sättigung.
**Maßnahmen:** Oberkörper hoch, Sauerstoff, bei unzureichender Atmung beatmen.

## C: Circulation, Kreislauf
**Frage:** Kommt genug Blut in den Organen an?
**Prüfen:** Puls (Frequenz, Rhythmus, Stärke), Hautfarbe und Temperatur, Rekapillarisierung, Blutdruck. Bei Trauma die großen Blutungsräume: Brustkorb, Bauch, Becken, Oberschenkel.
**Maßnahmen:** Flach lagern, Blutung stillen, Wärme erhalten.

## D: Disability, Neurologie
**Prüfen:** Wachheit (WASB oder GCS), Pupillen, Kraft und Gefühl an Armen und Beinen, **Blutzucker**.
**Maßnahmen:** Ursache suchen, Atemweg schützen, Zeitpunkt des Beginns notieren.

## E: Exposure, Umgebung
**Prüfen:** Entkleiden, soweit nötig, Verletzungen suchen, Hautausschlag, Einstiche, Temperatur.
**Maßnahmen:** Wärme erhalten, Würde schützen.

!! Findest du ein Problem, behandelst du es sofort, bevor du zum nächsten Buchstaben gehst. Nach jeder Maßnahme und bei jeder Verschlechterung beginnst du wieder vorne.

?? Warum steht D hinter C, wenn das Gehirn so empfindlich ist? :: Weil das Gehirn vom Rest abhängt. Ohne freien Atemweg, Atmung und Kreislauf hilft die beste neurologische Untersuchung nichts. Und viele Bewusstseinsstörungen lösen sich, sobald A, B und C stimmen.`,
    fragen: [
      ['Eine Person liegt am Boden, schnarchende Atmung, am Unterschenkel eine leicht blutende Schürfwunde. Was zuerst?', ['Atemweg freimachen'], ['Wunde verbinden', 'Blutdruck messen', 'Blutzucker messen'], 'Die Schürfwunde ist keine x-Blutung. Schnarchen bedeutet: Die Zunge verlegt den Atemweg, also ein A-Problem.'],
      ['Zu welchem Buchstaben gehört die Blutzuckermessung?', ['D'], ['A', 'B', 'C'], 'Bei jeder Bewusstseinsstörung wird der Blutzucker gemessen. Er gehört deshalb zu D.'],
      ['Du hast bei B Sauerstoff gegeben, bist jetzt bei D, und die Person wird plötzlich blau. Was tust du?', ['Wieder bei A beginnen'], ['D zu Ende führen', 'Nur die Sauerstoffmenge erhöhen', 'Mit E weitermachen'], 'Bei jeder Verschlechterung startet die Beurteilung von vorn.'],
      ['Welcher Handgriff eignet sich bei Verdacht auf eine Verletzung der Halswirbelsäule?', ['Esmarch-Handgriff'], ['Kopf kräftig überstrecken', 'Heimlich-Handgriff', 'Rautek-Griff'], 'Beim Esmarch-Handgriff wird nur der Unterkiefer vorgeschoben, die Halswirbelsäule bleibt weitgehend ruhig.'],
    ],
    karten: [
      ['Wofür steht das x in xABCDE?', 'Exsanguination: lebensbedrohliche äußere Blutung, wird vor allem anderen gestoppt.'],
      ['A: Alarmzeichen', 'Schnarchen, Gurgeln, Stridor, Schwellung, kein Luftstrom.'],
      ['B: Was prüfst du?', 'Frequenz, Tiefe, Seitengleichheit, Atemhilfsmuskulatur, Geräusche, SpO2.'],
      ['C: Was prüfst du?', 'Puls, Haut, Rekapillarisierung, Blutdruck, Blutungsräume.'],
      ['D: Was prüfst du?', 'WASB oder GCS, Pupillen, Motorik und Gefühl, Blutzucker.'],
      ['E: Was prüfst du?', 'Entkleiden, Verletzungen, Haut, Temperatur. Danach Wärme erhalten.'],
    ],
  },
  {
    id: 'beurteilen-anamnese', titel: 'Fragen, die weiterbringen', min: 7,
    text: `
Nach dem ersten ABCDE kommt das Gespräch. Gute Anamnese ist oft wertvoller als jedes Gerät. Beginne offen („Was ist passiert?“) und frage dann gezielt nach.

## SAMPLERS
| | Bedeutung | Beispielfrage |
| S | Symptome | Was macht Ihnen gerade am meisten zu schaffen? |
| A | Allergien | Vertragen Sie etwas nicht? |
| M | Medikamente | Was nehmen Sie regelmäßig? Heute auch? |
| P | Patientengeschichte | Hatten Sie so etwas schon einmal? Operationen? |
| L | Letzte Mahlzeit, letzter Toilettengang | Wann haben Sie zuletzt gegessen oder getrunken? |
| E | Ereignis | Was haben Sie gemacht, als es losging? |
| R | Risikofaktoren | Rauchen, Diabetes, lange Reise? |
| S | Schwangerschaft | Könnten Sie schwanger sein? |

## Schmerzen: OPQRST
- **O**nset: Beginn, plötzlich oder langsam?
- **P**rovocation: Was macht es schlimmer oder besser?
- **Q**uality: drückend, stechend, brennend, reißend?
- **R**adiation: Strahlt es aus?
- **S**everity: Stärke von 0 bis 10?
- **T**ime: Seit wann, dauerhaft oder in Wellen?

?? Warum ist „reißend“ ein Alarmwort? :: Ein schlagartig einsetzender, reißender Schmerz zwischen den Schulterblättern oder im Bauch kann auf einen Riss der Hauptschlagader hinweisen (Aortendissektion oder Aneurysma). Drückend und in den Arm ausstrahlend passt eher zum Herzinfarkt. Atemabhängig stechend eher zu Lunge, Rippen oder Rippenfell. Die Muster helfen, beweisen aber nichts.

## Medikamente erzählen Geschichten
Wer sagt „Ich habe nichts“, nimmt oft trotzdem fünf Tabletten. Achte besonders auf:
- **Blutverdünner** (Marcumar, Apixaban, Rivaroxaban, ASS): Jeder Sturz auf den Kopf wird gefährlicher
- **Betablocker** (Metoprolol, Bisoprolol): Der Puls bleibt trotz Schock langsam
- **Insulin**: Unterzuckerung möglich
- **Potenzmittel** wie Sildenafil: wichtig, bevor jemand Nitro bekommt

## Mit Menschen reden
Geh auf Augenhöhe. Stell dich mit Namen vor. Sag, was du tust, bevor du es tust. Eine Person spricht, die andere hört mit. Vermeide „Alles gut“ und „Keine Angst“. Besser: „Ich bleibe bei Ihnen. Der Rettungswagen ist unterwegs.“

!! Fremdanamnese nicht vergessen: Freunde, Angehörige, Ordner wissen oft, was die Person selbst nicht sagen kann oder will.`,
    fragen: [
      ['Welches Medikament kann verhindern, dass der Puls bei Blutverlust ansteigt?', ['Betablocker'], ['Blutverdünner', 'Schmerzmittel wie Ibuprofen', 'Insulin'], 'Betablocker bremsen den Sympathikus am Herzen. Ein Puls von 70 kann dann trotz Schock täuschend normal wirken.'],
      ['Wofür steht das P in OPQRST?', ['Provocation: Was verändert den Schmerz?'], ['Patientengeschichte', 'Puls', 'Position des Patienten'], 'P in SAMPLERS ist die Patientengeschichte, P in OPQRST fragt, was den Schmerz verstärkt oder lindert.'],
      ['Welche Schmerzbeschreibung lässt an einen Riss der Hauptschlagader denken?', ['Schlagartig, reißend, zwischen den Schulterblättern'], ['Brennend nach dem Essen', 'Atemabhängig stechend', 'Dumpf seit drei Wochen'], 'Plötzliches Maximum und reißender Charakter sind die klassischen Hinweise.'],
    ],
    karten: [
      ['SAMPLERS', 'Symptome, Allergien, Medikamente, Patientengeschichte, Letzte Mahlzeit, Ereignis, Risikofaktoren, Schwangerschaft.'],
      ['OPQRST', 'Onset, Provocation, Quality, Radiation, Severity, Time.'],
      ['Warum nach Potenzmitteln fragen?', 'Zusammen mit Nitroglyzerin droht ein gefährlicher Blutdruckabfall.'],
    ],
  },
  {
    id: 'beurteilen-gcs', titel: 'Bewusstsein messen: WASB und GCS', min: 6,
    text: `
## WASB: die Schnellversion
- **W**ach
- reagiert auf **A**nsprache
- reagiert auf **S**chmerzreiz
- **B**ewusstlos, keine Reaktion

Englisch AVPU. Reicht völlig für die ersten Sekunden.

## Glasgow Coma Scale (GCS)
Drei Bereiche, gewertet wird jeweils die **beste** Reaktion. Minimum 3, Maximum 15.

| Punkte | Augen öffnen | Verbale Antwort | Motorische Antwort |
| 6 | | | befolgt Aufforderungen |
| 5 | | orientiert | gezielte Abwehr |
| 4 | spontan | verwirrt | ungezielte Abwehr (Zurückziehen) |
| 3 | auf Ansprache | einzelne Wörter | Beugesynergismen |
| 2 | auf Schmerzreiz | Laute | Strecksynergismen |
| 1 | keine | keine | keine |

Merkhilfe für die Maxima: Augen 4 (vier Augen), Verbal 5 (V ist die römische Fünf), Motorik 6 (Sechszylinder).

## Einordnung bei Schädel-Hirn-Trauma
- 13 bis 15: leicht
- 9 bis 12: mittelschwer
- 3 bis 8: schwer

Bei 8 oder weniger sind die Schutzreflexe meist unzuverlässig. Dann droht, dass Erbrochenes in die Lunge gelangt.

?? Zählt nur die Gesamtzahl? :: Gib immer die Einzelwerte an, zum Beispiel „GCS 11, E3 V3 M5“. Eine 11 kann sehr verschieden aussehen. Und der Verlauf ist wichtiger als der Einzelwert: Ein Abfall um zwei Punkte ist ein Alarmsignal, auch wenn der neue Wert noch ordentlich klingt.

## Orientierung prüfen
Vier Fragen: Person (Wie heißen Sie?), Ort (Wo sind wir?), Zeit (Welcher Monat?), Situation (Was ist passiert?). Erst wer alle vier kennt, gilt als voll orientiert.

## Pupillen
Schau auf Größe, Seitengleichheit und Lichtreaktion.
- beide sehr eng: Opioide denkbar
- beide weit: Sauerstoffmangel, bestimmte Drogen
- **einseitig weit und lichtstarr** bei Bewusstseinsstörung: Druck im Schädel, höchste Eile

Etwa jeder fünfte Mensch hat von Natur aus leicht ungleiche Pupillen. Entscheidend ist das Gesamtbild.

!! Übe die GCS im Trainer unter „Üben“. Nach zwanzig Personen sitzt sie.`,
    fragen: [
      ['Eine Person öffnet die Augen auf Ansprache, antwortet verwirrt und befolgt Aufforderungen. GCS?', ['13'], ['11', '12', '14'], 'Augen 3, verbal 4, motorisch 6: zusammen 13.'],
      ['Was ist der niedrigste mögliche GCS-Wert?', ['3'], ['0', '1', '5'], 'In jedem Bereich gibt es mindestens einen Punkt.'],
      ['Eine bewusstlose Person hat rechts eine weite, lichtstarre Pupille. Was befürchtest du?', ['Steigenden Druck im Schädel'], ['Unterzuckerung', 'Harmlose Müdigkeit', 'Opioidwirkung'], 'Eine einseitig weite, starre Pupille bei Bewusstseinsstörung spricht für eine Einklemmung. Opioide machen beide Pupillen eng.'],
    ],
    karten: [
      ['GCS: Maximalwerte', 'Augen 4, verbal 5, motorisch 6. Zusammen 15.'],
      ['GCS 8 oder weniger bedeutet ...', 'Schwere Bewusstseinsstörung, Schutzreflexe unzuverlässig, Aspirationsgefahr.'],
      ['Motorik 5 oder 4?', '5: gezielte Abwehr, greift zum Reiz. 4: zieht ungezielt zurück.'],
      ['Beidseits enge Pupillen, flache Atmung, bewusstlos', 'Verdacht auf Opioidvergiftung.'],
    ],
  },
  {
    id: 'beurteilen-uebergabe', titel: 'Übergabe und Teamarbeit', min: 5,
    text: `
An Schnittstellen gehen Informationen verloren. Eine gute Übergabe dauert unter einer Minute und folgt einem festen Schema.

## ISOBAR
| | Inhalt | Beispiel |
| I | Identifikation | Herr K., 58 Jahre |
| S | Situation | Brustschmerz seit 20 Minuten |
| O | Observation | A frei, B 22/min SpO2 95 %, C 110/min RR 150/90 kaltschweißig, D wach, E unauffällig |
| B | Background | Bluthochdruck, Raucher, keine Allergien, nimmt Ramipril |
| A | Assessment und Maßnahmen | Verdacht akutes Koronarsyndrom, Oberkörper hoch, beengende Kleidung geöffnet |
| R | Responsibility, Risiken | Noch offen: EKG. Ehefrau wartet am Eingang |

Vor der Übergabe: alle hören zu, niemand fasst die Person an, außer es ist lebenswichtig („Hands off“). Danach: „Gibt es Fragen?“

## Kommunikation im Team
- **Closed Loop**: „Lena, bitte Blutdruck messen.“ „Ich messe Blutdruck.“ „Blutdruck ist 150 zu 90.“ Auftrag, Bestätigung, Rückmeldung.
- **10-für-10**: zehn Sekunden innehalten für die nächsten zehn Minuten. Was ist das Hauptproblem? Was fehlt? Wer macht was?
- **Speak up**: Wer eine Gefahr sieht, sagt es, unabhängig von Rang und Erfahrung.

?? Was heißt CRM? :: Crew Resource Management kommt aus der Luftfahrt. Die meisten schweren Fehler entstehen nicht durch fehlendes Wissen, sondern durch schlechte Kommunikation, unklare Rollen und Tunnelblick. Deshalb werden Führung, Aufgabenverteilung und offene Rückmeldung genauso trainiert wie Handgriffe.

## Nachforderung
Wenn du den Rettungsdienst anforderst, nennst du: Wo genau, was ist passiert, wie viele Betroffene, welcher Zustand, welche Besonderheiten (Zufahrt, Einweiser). Dann auf Rückfragen warten.

!! Sprich Personen mit Namen an. „Kann mal jemand ...“ bedeutet in der Praxis: Niemand macht es.`,
    fragen: [
      ['Was gehört zu einer Closed-Loop-Kommunikation?', ['Auftrag, Bestätigung und Rückmeldung'], ['Auftrag an alle im Raum', 'Funkstille nach dem Auftrag', 'Schriftliche Freigabe'], 'So bemerkt das Team sofort, wenn ein Auftrag nicht oder falsch angekommen ist.'],
      ['Wohin gehören Vorerkrankungen und Medikamente bei ISOBAR?', ['Background'], ['Situation', 'Observation', 'Responsibility'], 'B steht für den Hintergrund: Vorgeschichte, Medikamente, Allergien.'],
    ],
    karten: [
      ['ISOBAR', 'Identifikation, Situation, Observation, Background, Assessment, Responsibility.'],
      ['10-für-10-Prinzip', 'Zehn Sekunden Teampause, um die nächsten zehn Minuten zu planen.'],
      ['Closed Loop', 'Auftrag aussprechen, bestätigen, Ergebnis zurückmelden.'],
    ],
  },
  ],
},
{
  id: 'rea', titel: 'Reanimation', kurz: 'Kreislaufstillstand erkennen und behandeln, nach den Leitlinien 2025',
  lektionen: [
  {
    id: 'rea-basis', titel: 'Basismaßnahmen bei Erwachsenen', min: 8,
    text: `
Stand: Leitlinien des European Resuscitation Council und des Deutschen Rats für Wiederbelebung von **2025**.

In Deutschland erleiden jedes Jahr deutlich über 50 000 Menschen außerhalb einer Klinik einen Kreislaufstillstand mit Reanimationsversuch. Jede Minute ohne Herzdruckmassage senkt die Überlebenschance um rund 10 %.

## Prüfen, rufen, drücken
1. **Prüfen**: Ist es sicher? Laut ansprechen, an den Schultern rütteln.
2. **Rufen**: Keine Reaktion? Sofort Hilfe holen und 112 wählen, Telefon auf Lautsprecher. Seit 2025 steht der Notruf **vor** der Atemkontrolle. Die Leitstelle hilft beim Beurteilen.
3. **Atmung prüfen**: Kopf überstrecken, höchstens 10 Sekunden sehen, hören, fühlen. Keine oder keine normale Atmung bedeutet Kreislaufstillstand.
4. **Drücken**: sofort beginnen. AED holen lassen und einschalten, sobald er da ist.

!! Schnappatmung ist keine Atmung. Einzelne, langsame, schnarchende Atemzüge kommen in den ersten Minuten häufig vor. Im Zweifel: reanimieren.

## Gute Herzdruckmassage
| Merkmal | Ziel |
| Druckpunkt | untere Hälfte des Brustbeins, Mitte des Brustkorbs |
| Tiefe | mindestens 5 cm, höchstens 6 cm |
| Frequenz | 100 bis 120 pro Minute |
| Entlastung | nach jedem Druck vollständig |
| Unterlage | fest. Liegt jemand im Bett: dort beginnen und tiefer drücken, nicht erst umlagern |
| Verhältnis | 30 Kompressionen zu 2 Beatmungen |
| Pausen | so kurz wie möglich, unter 10 Sekunden |
| Wechsel | alle 2 Minuten |

Beatmung: jeweils etwa **eine Sekunde**, bis sich der Brustkorb sichtbar hebt. Zu viel Volumen bläst den Magen auf. Wer nicht beatmen kann oder will, drückt ohne Pause.

?? Warum ist jede Pause so teuer? :: Der Druck in den Herzkranzgefäßen baut sich erst über mehrere Kompressionen auf. Bei jeder Unterbrechung bricht er sofort zusammen und muss neu aufgebaut werden. Zehn Sekunden Pause kosten also mehr als zehn Sekunden Durchblutung.

@@ rea-takt

## Der AED
@@ pads

- Einschalten, Anweisungen befolgen, während jemand weiterdrückt
- Ein Pad rechts unter das Schlüsselbein, eines links seitlich unter die Achselhöhle
- Brust trocknen, starke Behaarung rasieren, Pflaster mit Medikamenten entfernen
- Niemand berührt die Person bei Analyse und Schock
- **Nach dem Schock sofort weiterdrücken**, ohne Pulskontrolle

Bist du allein, gehen Notruf und Drücken vor. Du verlässt die Person nicht, um einen AED zu suchen.`,
    fragen: [
      ['Eine Person reagiert nicht. Was kommt nach den Leitlinien 2025 als Nächstes?', ['112 wählen und Lautsprecher einschalten'], ['Eine Minute lang die Atmung beobachten', 'Stabile Seitenlage', 'Puls an der Halsschlagader suchen'], 'Seit 2025 kommt der Notruf vor der Atemkontrolle. Die Leitstelle unterstützt am Telefon.'],
      ['Welche Kombination aus Tiefe und Frequenz ist richtig?', ['5 bis 6 cm, 100 bis 120 pro Minute'], ['3 bis 4 cm, 80 bis 100 pro Minute', '7 bis 8 cm, 100 bis 120 pro Minute', '5 bis 6 cm, 130 bis 150 pro Minute'], 'Zu schnell verringert die Füllung des Herzens, zu tief erhöht das Verletzungsrisiko.'],
      ['Was tust du direkt nach einem AED-Schock?', ['Sofort weiter drücken'], ['Puls tasten', 'Atmung 10 Sekunden prüfen', 'Pads neu aufkleben'], 'Auch nach erfolgreicher Defibrillation pumpt das Herz anfangs oft nicht ausreichend.'],
      ['Die bewusstlose Person macht alle 10 Sekunden einen schnarchenden Atemzug. Das ist ...', ['ein Kreislaufstillstand mit Schnappatmung'], ['ausreichende Atmung', 'ein Grund zu warten', 'tiefer Schlaf'], 'Schnappatmung wird am häufigsten falsch gedeutet. Sofort drücken.'],
    ],
    karten: [
      ['Drucktiefe und Frequenz bei Erwachsenen', '5 bis 6 cm, 100 bis 120 pro Minute.'],
      ['Verhältnis Kompression zu Beatmung, Erwachsene', '30 zu 2.'],
      ['Wo kleben die AED-Pads?', 'Rechts unter dem Schlüsselbein und links seitlich unter der Achselhöhle.'],
      ['Neue Reihenfolge seit 2025', 'Prüfen, rufen (112, Lautsprecher), dann Atmung prüfen und drücken.'],
      ['Wie oft beim Drücken wechseln?', 'Alle 2 Minuten, mit möglichst kurzer Pause.'],
    ],
  },
  {
    id: 'rea-kinder', titel: 'Kinder und Säuglinge', min: 6,
    text: `
Bei Erwachsenen ist meist das Herz die Ursache. Bei Kindern ist es fast immer **Sauerstoffmangel**: Verschlucken, Ertrinken, Atemwegsinfekte. Das Herz bleibt stehen, weil der Sauerstoff fehlt. Deshalb beginnt die Kinderreanimation mit Beatmung.

## Ablauf
1. Ansprechen, sanft stimulieren
2. Um Hilfe rufen, 112 mit Lautsprecher
3. Atemweg öffnen: beim Säugling **Neutralposition** (Schnüffelstellung), beim Kind leicht überstrecken
4. **5 Initialbeatmungen**
5. Ohne Lebenszeichen: Herzdruckmassage

| | Säugling (unter 1 Jahr) | Kind |
| Technik | zwei Daumen, Hände umfassen den Brustkorb | eine oder zwei Hände |
| Tiefe | mindestens ein Drittel des Brustkorbs, etwa 4 cm | mindestens ein Drittel, etwa 5 cm |
| Frequenz | 100 bis 120 | 100 bis 120 |
| Verhältnis (geschult) | 15 zu 2 | 15 zu 2 |
| Beatmung | Mund auf Mund und Nase | Mund auf Mund |

Wer nur die Erwachsenenreanimation gelernt hat, macht 5 Beatmungen und dann 30 zu 2. Das ist viel besser, als aus Unsicherheit nichts zu tun.

?? Was hat sich 2025 beim Säugling geändert? :: Die Zwei-Daumen-Technik wird jetzt in allen Situationen empfohlen. Früher durfte jemand allein auch zwei Finger benutzen. Mit den Daumen wird tiefer und gleichmäßiger gedrückt.

## AED bei Kindern
Kinderpads oder Kindermodus verwenden, wenn vorhanden. Sonst die normalen Pads. Bei Kindern unter 25 kg klebt eins vorn auf die Brust und eins auf den Rücken, damit sie sich nicht berühren.

## Neugeborene direkt nach der Geburt
Eigene Regeln: abtrocknen, wärmen, stimulieren. Atmet das Kind nicht, zuerst 5 Beatmungen. Bleibt die Herzfrequenz trotz 30 Sekunden guter Beatmung unter 60, folgt Herzdruckmassage im Verhältnis **3 zu 1**. Muss reanimiert werden, wird innerhalb von 30 Sekunden abgenabelt.

## Fremdkörper im Atemweg
| Situation | Vorgehen |
| Kann husten | Zum Husten ermutigen, beobachten |
| Hustet nicht wirksam, ist wach | 5 Schläge zwischen die Schulterblätter, dann 5 Oberbauchkompressionen, im Wechsel |
| Säugling | 5 Rückenschläge, dann 5 **Brustkorb**kompressionen, keine Bauchstöße |
| Bewusstlos | Reanimation beginnen |

!! Nach Oberbauchkompressionen immer ärztlich untersuchen lassen: Leber, Milz und Magen können verletzt sein.`,
    fragen: [
      ['Warum beginnt die Kinderreanimation mit Beatmungen?', ['Weil meist Sauerstoffmangel die Ursache ist'], ['Weil Kinderherzen nicht gedrückt werden dürfen', 'Weil der AED sonst nicht funktioniert', 'Weil Kinder größere Lungen haben'], 'Das kindliche Herz ist meist gesund und steht still, weil Sauerstoff fehlt.'],
      ['Ein Säugling hat sich verschluckt, hustet nicht mehr wirksam, ist wach. Was tust du?', ['5 Rückenschläge, dann 5 Brustkorbkompressionen'], ['5 Oberbauchkompressionen', 'Mit dem Finger blind im Mund suchen', 'An den Füßen hochhalten und schütteln'], 'Bauchstöße sind bei Säuglingen tabu, weil sie Organe verletzen können.'],
      ['Welches Verhältnis nutzen geschulte Helfende bei Kindern?', ['15 zu 2'], ['30 zu 2', '3 zu 1', '5 zu 1'], '15 zu 2 nach 5 Initialbeatmungen. 3 zu 1 gilt nur für Neugeborene direkt nach der Geburt.'],
    ],
    karten: [
      ['Kinderreanimation: Start', '5 Initialbeatmungen, danach 15 zu 2 (geschult).'],
      ['Drucktechnik beim Säugling', 'Zwei Daumen, Hände umfassen den Brustkorb. Seit 2025 in allen Situationen empfohlen.'],
      ['Drucktiefe bei Kindern', 'Mindestens ein Drittel des Brustkorbdurchmessers.'],
      ['Neugeborenes nach der Geburt: Verhältnis', '3 Kompressionen zu 1 Beatmung.'],
      ['Verschlucken beim Säugling', '5 Rückenschläge, 5 Brustkorbkompressionen. Keine Bauchstöße.'],
    ],
  },
  {
    id: 'rea-erweitert', titel: 'Erweiterte Maßnahmen und Rhythmen', min: 9,
    text: `
Wenn Rettungsdienst und Notarzt dazukommen, läuft der erweiterte Algorithmus. Als Rettungssanitäter arbeitest du darin mit. Du musst wissen, was als Nächstes kommt, damit du es vorbereiten kannst.

## Vier Rhythmen, zwei Wege
@@ ekg-stillstand

| Schockbar | Nicht schockbar |
| Kammerflimmern (VF): ungeordnetes Zittern | Asystolie: Nulllinie |
| Pulslose ventrikuläre Tachykardie (pVT): breit und schnell | PEA: geordnetes EKG, aber kein Puls |

Eine Asystolie wird **nicht** geschockt. Der Schock soll chaotische Aktivität beenden, damit der Sinusknoten wieder übernimmt. Wo keine Aktivität ist, gibt es nichts zu ordnen.

## Der Rhythmus der zwei Minuten
Analyse, gegebenenfalls Schock, 2 Minuten drücken, Analyse. In den zwei Minuten: Zugang, Atemweg, Medikamente, Ursachen suchen.

| Medikament | Schockbar | Nicht schockbar |
| Adrenalin 1 mg | nach dem 3. Schock | so früh wie möglich |
| Wiederholung | alle 3 bis 5 Minuten | alle 3 bis 5 Minuten |
| Amiodaron | 300 mg nach dem 3., 150 mg nach dem 5. Schock | nicht |

Zugang bevorzugt in die Vene. Gelingt das nach zwei Versuchen nicht, kommt der Knochen infrage (intraossär).

## Umkehrbare Ursachen: 4H und HITS
- **H**ypoxie, **H**ypovolämie, **H**ypo-/Hyperkaliämie und andere Stoffwechselstörungen, **H**ypo-/Hyperthermie
- **H**erzbeuteltamponade, **I**ntoxikation, **T**hromboembolie (Lunge, Herz), **S**pannungspneumothorax

## Kapnografie
Gemessen wird das CO2 in der Ausatemluft (etCO2). Sie zeigt, ob der Beatmungsschlauch richtig liegt, wie gut gedrückt wird, und ein plötzlicher Anstieg spricht für die Rückkehr des Kreislaufs (ROSC).

## Nach dem ROSC
- Wieder ABCDE
- Sauerstoff nach Messung: Ziel SpO2 94 bis 98 %
- 12-Kanal-EKG, Blutdruck stützen
- **Fieber verhindern**. Aktives Herunterkühlen wird 2025 nicht mehr empfohlen
- Transport in ein geeignetes Zentrum

?? Wann wird aufgehört? :: Das entscheidet die Notärztin oder der Notarzt. Ein Anhaltspunkt aus den Leitlinien: durchgehende Asystolie über 20 Minuten trotz erweiterter Maßnahmen, ohne umkehrbare Ursache. Nicht begonnen wird bei sicheren Todeszeichen (Totenflecken, Leichenstarre, Fäulnis, mit dem Leben nicht vereinbare Verletzungen) oder wenn eine gültige Patientenverfügung es ausschließt und bekannt ist. Im Zweifel beginnst du.

!! Medikamente retten beim Kreislaufstillstand weniger als gutes Drücken und früher Strom. Lass dich von Zugang und Technik nie vom Thorax ablenken.`,
    fragen: [
      ['Welche Rhythmen sind schockbar?', ['Kammerflimmern', 'Pulslose ventrikuläre Tachykardie'], ['Asystolie', 'Pulslose elektrische Aktivität'], 'Bei Asystolie und PEA gibt es kein elektrisches Chaos, das ein Schock beenden könnte.'],
      ['Wann wird Adrenalin bei Asystolie gegeben?', ['So früh wie möglich'], ['Nach dem 3. Schock', 'Nach 20 Minuten', 'Gar nicht'], 'Nur bei schockbaren Rhythmen wartet man bis nach dem 3. Schock.'],
      ['Wofür steht das S in HITS?', ['Spannungspneumothorax'], ['Sepsis', 'Schock', 'Synkope'], 'Herzbeuteltamponade, Intoxikation, Thromboembolie, Spannungspneumothorax.'],
      ['Während der Reanimation springt das etCO2 plötzlich deutlich hoch. Was bedeutet das wahrscheinlich?', ['Der Kreislauf kehrt zurück'], ['Der Tubus liegt in der Speiseröhre', 'Es wird zu schnell gedrückt', 'Der AED ist defekt'], 'Ein eigener Kreislauf bringt angestautes CO2 in die Lunge, der Wert springt.'],
    ],
    karten: [
      ['Schockbare Rhythmen', 'Kammerflimmern und pulslose ventrikuläre Tachykardie.'],
      ['Adrenalin bei der Reanimation Erwachsener', '1 mg alle 3 bis 5 Minuten. Nicht schockbar: sofort. Schockbar: nach dem 3. Schock.'],
      ['Amiodaron bei der Reanimation', '300 mg nach dem 3. Schock, 150 mg nach dem 5. Schock.'],
      ['Die 4 H', 'Hypoxie, Hypovolämie, Hypo-/Hyperkaliämie (Stoffwechsel), Hypo-/Hyperthermie.'],
      ['HITS', 'Herzbeuteltamponade, Intoxikation, Thromboembolie, Spannungspneumothorax.'],
      ['Sichere Todeszeichen', 'Totenflecken, Leichenstarre, Fäulnis, mit dem Leben nicht vereinbare Verletzungen.'],
    ],
  },
  ],
},
];
