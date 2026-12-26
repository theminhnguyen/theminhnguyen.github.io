export default [
{
  id: 'sanitaetsdienst', titel: 'Sanitätsdienst', kurz: 'Vom Dienstplan bis zum Abbau, mit Gerätecheck und Tragen',
  lektionen: [
  {
    id: 'san-ablauf', titel: 'Ein Dienst von Anfang bis Ende', min: 7,
    text: `
## Vorher: die Planung
Wie viele Kräfte nötig sind, hängt ab von Besucherzahl, Art der Veranstaltung, Wetter, Gelände, Alkohol und Erfahrungen aus den Vorjahren. Häufig genannte Rechenhilfen sind das **Maurer-Schema** und der **Kölner Algorithmus**. Sie liefern Anhaltspunkte, die Genehmigungsbehörde legt den Bedarf fest.

## Einsatzkräfte am Platz
| Element | Aufgabe |
| Einsatzleitung | Überblick, Funk, Kontakt zu Veranstalter, Feuerwehr, Leitstelle |
| Unfallhilfsstelle (UHS) | feste Anlaufstelle mit Liege, Material, Privatsphäre |
| Fußstreife | meist zwei Personen, bewegen sich im Gelände |
| Rettungsmittel | Krankentransport- oder Rettungswagen |

## Der Ablauf
1. **Eintreffen**: anmelden, Ausrüstung holen, umziehen
2. **Einweisung**: Lage, Zuständigkeit, Funk, Treffpunkte, Rettungswege
3. **Materialcheck**: Sauerstoffdruck, AED-Status, Rucksack vollständig, Funkgerät geladen
4. **Dienst**: Streife oder UHS, Pausen, Essen und Trinken
5. **Einsatz**: Meldung, Anfahrt, Versorgung, Dokumentation, wieder einsatzbereit melden
6. **Ende**: Material auffüllen, desinfizieren, Nachbesprechung

## Mitdenken auf der Streife
Präge dir ein: Wo sind AED, Notausgänge, Zufahrten, Wasser, Schatten? Wo staut sich die Menge? Bühnenrand und Theke sind Schwerpunkte. Du siehst Probleme oft, bevor jemand ruft.

?? Was passiert, wenn der Rettungsdienst kommt? :: Der Rettungsdienst übernimmt die Versorgung, ihr übergebt strukturiert und unterstützt. Ihr weist ein, haltet Wege frei, tragt mit. Eine frühe Nachforderung ist kein Eingeständnis von Schwäche. Zu spät anzurufen ist der häufigere Fehler.

## Der Rucksack
Sinnvoll nach ABCDE gepackt: Absaugung, Beatmungsbeutel und Tuben; Sauerstoff und Pulsoxymeter; Verbandmaterial, Tourniquet, Blutdruckmanschette; Blutzuckermessgerät und Pupillenleuchte; Schere, Rettungsdecke, Thermometer. Du musst alles blind finden. Das lernst du nur durch Aus- und Einräumen.

!! Wer nachts im Rucksack sucht, hat tagsüber nicht geübt. Frag bei deinem ersten Dienst, ob du ihn einmal komplett auspacken darfst.`,
    fragen: [
      ['Wer legt letztlich fest, wie viel Sanitätsdienst eine Veranstaltung braucht?', ['Die Genehmigungsbehörde'], ['Das Maurer-Schema allein', 'Jede Einsatzkraft selbst', 'Die Krankenkasse'], 'Rechenmodelle geben Anhaltspunkte, die Behörde entscheidet im Rahmen der Genehmigung.'],
      ['Was gehört vor Dienstbeginn zum Materialcheck?', ['Sauerstoffdruck prüfen', 'AED-Status prüfen'], ['Rettungswagen betanken lassen durch den Veranstalter', 'Protokolle vorausfüllen'], 'Was nicht geprüft wurde, funktioniert im Einsatz vielleicht nicht.'],
    ],
    karten: [
      ['UHS', 'Unfallhilfsstelle: feste Anlaufstelle des Sanitätsdienstes.'],
      ['Wozu dient das Maurer-Schema?', 'Rechenhilfe für die Zahl der Sanitätskräfte bei Veranstaltungen.'],
    ],
  },
  {
    id: 'san-haeufig', titel: 'Die häufigsten Fälle', min: 8,
    text: `
Was kommt wirklich auf dich zu? Bei großen Festivals wurde das gezählt. Die Antwort beruhigt: Das meiste ist klein, und fast alle gehen danach zurück aufs Fest.

## Von 100 Menschen, die Hilfe suchen

@@ hundert

Die Verteilung stammt aus der Auswertung eines Musikfestivals in Belgien mit über 12.000 Versorgungen. Etwa eine von hundert Personen kam in die Klinik.

## Was gezählt wurde
- **Belgien 2019**, 12.451 Versorgungen: Blasen 14 %, Schnitt- und Schürfwunden 12 %, Kopfschmerz 7 %. In die Klinik: 1 %.
- **Österreich 2011 bis 2017**, 13.759 Versorgungen: Verletzungen 47 %, Alkohol und Drogen 5 %. In die Klinik: 4 %.
- **England 2022**, 2.828 Personen: Gelenke, Magen-Darm und Blasen je etwa 7 %, Alkohol und Drogen 5 %.
- **Rock im Park 2025**, 2.433 Hilfeleistungen: Zeckenbisse lagen mit 145 Fällen vorn. In die Klinik: gut 5 %.

Alkohol ist also seltener, als viele denken. Er macht aber mehr Arbeit: Im belgischen Beispiel ging rund jeder fünfte Transport auf Alkohol oder Drogen zurück.

?? Gilt das auch für ein Stadtfest oder Karneval? :: Nur ungefähr. Ein Stadtfest hat mehr ältere und mehr sehr junge Gäste, also mehr Kreislauf, Stürze und Herzprobleme. Bei Karneval und Schützenfest spielt Alkohol eine größere Rolle. Zahlen für Dormagen habe ich nicht gefunden. Frag die Gruppe nach ihrer Erfahrung.

## Zwölf typische Fälle
Tippe einen Fall an. Die Reihenfolge geht ungefähr von häufig nach selten.

@@ typisch-san

## So läuft fast jeder Fall ab
1. **Hingehen und schauen**: Ist es sicher? Wie wirkt die Person?
2. **Vorstellen und fragen**, ob du helfen darfst
3. **xABCDE**, auch bei Kleinigkeiten in wenigen Sekunden
4. **Versorgen** und Werte messen
5. **Entscheiden**: zurück aufs Fest, beobachten oder nachfordern
6. **Erklären**, wann die Person wiederkommen oder 112 rufen soll
7. **Dokumentieren**, auffüllen, wieder einsatzbereit melden

Die Entscheidung in Schritt 5 kannst du üben: unter „Üben“ bei **Nachmittag auf dem Stadtfest**.

!! In mehr als neunzig von hundert Fällen genügt Erste Hilfe. Deine Aufgabe ist es, die anderen zu erkennen.`,
    fragen: [
      ['Was führt bei den ausgewerteten Festivals die Liste an?', ['Kleine Verletzungen wie Blasen und Schürfwunden'], ['Alkoholvergiftungen', 'Herzinfarkte', 'Knochenbrüche'], 'Alkohol und Drogen lagen in zwei Auswertungen bei etwa 5 Prozent.'],
      ['Jemand hat eine kleine Schnittwunde, aber zwei Finger sind taub. Was gilt?', ['Verbinden und in die Klinik'], ['Pflaster und zurück aufs Fest', 'Eine Stunde beobachten', 'Finger kräftig massieren'], 'Taubheit spricht für eine Nervenverletzung. Die Größe der Wunde sagt darüber nichts.'],
      ['Was gehört auch bei einer Kleinigkeit immer dazu?', ['Kurzer Check nach xABCDE', 'Sagen, wann die Person wiederkommen soll'], ['Eine Kopfschmerztablette', 'Ein Rettungswagen zur Sicherheit'], 'So findest du den einen gefährlichen Fall unter vielen harmlosen.'],
    ],
    karten: [
      ['Wie viele von 100 Versorgten kommen bei Festivals in die Klinik?', 'Je nach Veranstaltung etwa 1 bis 5.'],
      ['Welche drei Beschwerden führten beim Festival in Belgien?', 'Blasen, Schnitt- und Schürfwunden, Kopfschmerz.'],
      ['Alarmzeichen bei kurzer Ohnmacht', 'Unter Belastung, ohne Vorwarnung, mit Brustschmerz, bei Herzerkrankung oder wenn die Person nicht rasch klar wird.'],
    ],
  },
  {
    id: 'rd-geraete', titel: 'Medizinprodukte und Gerätecheck', min: 7,
    text: `
Defibrillator, Absaugpumpe, Beatmungsgerät, Spritzenpumpe, aber auch Pflaster und Trage: Alles, was der Behandlung dient, ist ein **Medizinprodukt**. Fehler damit sind selten spektakulär. Meist war ein Akku leer, eine Elektrode abgelaufen oder niemand kannte den Knopf.

## Die Regeln
In Deutschland gilt die **Medizinprodukte-Betreiberverordnung** (MPBetreibV). Für dich heißt das:
- Benutzen darfst du nur Geräte, für die du die nötige Ausbildung oder Erfahrung hast **und** in die du eingewiesen bist
- Vor jeder Anwendung überzeugst du dich, dass das Gerät funktioniert und in Ordnung ist
- Die Gebrauchsanweisung muss erreichbar sein
- Für besonders kritische Geräte (Anlage 1 der Verordnung, zum Beispiel Defibrillatoren) gelten strengere Regeln: Die Einweisung wird belegt und ein Medizinproduktebuch geführt

!! „Ich habe das mal bei jemandem gesehen“ ist keine Einweisung. Ohne Einweisung fasst du das Gerät im Einsatz nicht an, außer als Laie einen AED: Der ist dafür gebaut.

## Der Check zu Dienstbeginn
| Gerät | Worauf du achtest |
| AED, Defibrillator | Statusanzeige, Akku, Ablaufdatum der Pads, Kinderpads, Rasierer, Schere |
| Sauerstoff | Druck, Druckminderer dicht, Masken, Schlüssel, Reserveflasche |
| Absaugpumpe | läuft, saugt an (Schlauch abknicken: Sog steigt), Behälter leer, Katheter |
| Beatmungsbeutel | Ventil, Reservoir, Masken in allen Größen, Gegendruck beim Zuhalten |
| Blutdruckmessgerät | Manschettengrößen, hält den Druck |
| Blutzuckermessgerät | Teststreifen: Ablaufdatum, passend zum Gerät |
| Taschenlampe, Funk | geladen |

## Prüffristen lesen
Auf vielen Geräten kleben Plaketten:
- **STK**: sicherheitstechnische Kontrolle
- **MTK**: messtechnische Kontrolle, zum Beispiel bei Blutdruckmessgeräten

Ist das Datum abgelaufen, wird das Gerät nicht eingesetzt, sondern gemeldet.

## Defekt? Drei Schritte
1. **Raus** aus dem Einsatz, deutlich kennzeichnen
2. **Melden** an die zuständige Person, Ersatz besorgen
3. **Aufschreiben**, was passiert ist

Ist jemand durch ein Gerät zu Schaden gekommen oder wäre es fast, muss das gemeldet werden, und das Gerät bleibt unverändert zur Untersuchung liegen.

## Einmal ist einmal
Das Symbol mit der **durchgestrichenen 2** bedeutet: nicht wiederverwenden. Mehrfach verwendbare Teile gehen gekennzeichnet in die Aufbereitung. Eine beschädigte Sterilverpackung heißt: nicht mehr steril.

?? Was tun, wenn das Gerät mitten im Einsatz ausfällt? :: Geh zurück zur einfachsten Methode. Pulsoxymeter tot: Haut, Atemfrequenz, Lippen. Blutdruckgerät defekt: Puls tasten, Rekapillarisierung. Beatmungsgerät streikt: abkoppeln und mit dem Beutel weiterbeatmen. Fehlersuche macht jemand, der gerade nicht behandelt. Deshalb übst du die Handgriffe ohne Technik zuerst.`,
    fragen: [
      ['Wann darfst du im Dienst ein Beatmungsgerät bedienen?', ['Wenn du dafür ausgebildet und eingewiesen bist'], ['Sobald du es dir im Internet angesehen hast', 'Wenn niemand anders da ist', 'Immer, es hat ja eine Automatik'], 'Einweisung und Qualifikation sind beide nötig.'],
      ['Die Prüfplakette am Monitor ist seit zwei Monaten abgelaufen. Was tust du?', ['Nicht einsetzen und melden'], ['Trotzdem nehmen, er geht ja noch', 'Plakette entfernen', 'Selbst aufschrauben und prüfen'], 'Ein abgelaufenes Gerät gehört aus dem Verkehr, bis es geprüft ist.'],
      ['Was bedeutet das Symbol mit der durchgestrichenen 2?', ['Nicht wiederverwenden'], ['Nur für zwei Personen', 'Zweite Wahl', 'Haltbar zwei Jahre'], 'Einmalprodukte werden nach einer Anwendung entsorgt.'],
      ['Das Beatmungsgerät fällt aus. Erste Maßnahme?', ['Mit dem Beutel weiterbeatmen'], ['Gebrauchsanweisung lesen', 'Akku suchen', 'Hersteller anrufen'], 'Erst die Person, dann das Gerät.'],
    ],
    karten: [
      ['MPBetreibV', 'Medizinprodukte-Betreiberverordnung: regelt, wer Geräte benutzen darf und wie sie geprüft werden.'],
      ['Voraussetzungen, um ein Gerät zu benutzen', 'Ausbildung oder Erfahrung, Einweisung, Funktionsprüfung vor der Anwendung.'],
      ['STK und MTK', 'Sicherheitstechnische und messtechnische Kontrolle.'],
      ['Defektes Gerät: drei Schritte', 'Aus dem Einsatz nehmen und kennzeichnen, melden, aufschreiben.'],
    ],
  },
  {
    id: 'rd-transport', titel: 'Heben, tragen, transportieren', min: 6,
    text: `
## Dein Rücken
Rückenschäden beenden mehr Laufbahnen im Rettungsdienst als dramatische Unfälle.
- Nah heran, Füße schulterbreit, Last nah am Körper
- Aus den Beinen heben, Rücken gerade, nicht verdrehen
- Eine Person gibt Kommandos: „Achtung, hebt an – hebt!“
- Früh Tragehilfe anfordern, auch über die Feuerwehr

## Transporthilfen
| Gerät | Geeignet für |
| Tragestuhl | wache Personen, enge Treppen |
| Tragetuch | kurze Strecken, sehr enge Räume |
| Schaufeltrage | Verletzte ohne viel Bewegung aufnehmen |
| Vakuummatratze | Ruhigstellung des ganzen Körpers |
| Spineboard | Rettung aus Gefahr oder Fahrzeug, nicht für lange Transporte |
| Fahrtrage | Standard im Fahrzeug |

Auf Treppen geht es mit den Füßen voran abwärts und mit dem Kopf voran aufwärts, damit der Kopf nicht tiefer liegt.

## Lagerung nach Problem
| Problem | Lagerung |
| Atemnot, Herz | Oberkörper hoch |
| Schock durch Volumenmangel | flach, Beine erhöht |
| Schädel-Hirn-Trauma, stabil | 30 Grad Oberkörper hoch, Kopf gerade |
| Bewusstlos mit normaler Atmung | Seitenlage, nach Unfall Rückenlage mit Esmarch-Handgriff |
| Hochschwanger | linke Seite |
| Bauchschmerz | Knie angewinkelt |
| Verletzung an Brustkorb, wach | oft auf der verletzten Seite angenehmer |

?? Rettung bei akuter Gefahr: Was ist der Rautek-Griff? :: Von hinten unter den Achseln hindurchgreifen, einen Unterarm der Person quer vor ihrem Bauch mit beiden Händen fassen und sie rückwärts ziehen. Er dient nur dazu, jemanden schnell aus unmittelbarer Gefahr zu holen. Für Verletzte mit möglicher Wirbelsäulenverletzung ist er sonst zu grob.

## Während der Fahrt
Immer angeschnallt, auch die Patientin oder der Patient mit allen Gurten einschließlich Schultergurten. Lose Geräte sichern: Ein Monitor mit 8 kg wird beim Aufprall zum Geschoss. Vitalwerte weiter erheben, reden, Veränderungen melden.

## Zielklinik
Nächste **geeignete** Klinik, nicht einfach die nächste: Herzkatheter, Stroke Unit, Traumazentrum, Kinderklinik. Bei kritischen Personen kündigt ihr euch an, damit das Team im Schockraum bereitsteht.

!! Transport ist Therapie, wenn die Lösung nur in der Klinik liegt. Bei innerer Blutung ist jede Minute am Einsatzort eine verlorene.`,
    fragen: [
      ['Wie wird jemand auf der Trage die Treppe hinuntergetragen?', ['Füße voran'], ['Kopf voran', 'Seitlich', 'Spielt keine Rolle'], 'So bleibt der Kopf höher als die Beine und die Person sieht, wohin es geht.'],
      ['Welche Klinik ist das richtige Ziel?', ['Die nächste geeignete'], ['Immer die nächste', 'Immer die größte', 'Die mit freiem Parkplatz'], 'Ein Schlaganfall in einer Klinik ohne Stroke Unit verliert wertvolle Zeit durch Verlegung.'],
    ],
    karten: [
      ['Wofür ist der Rautek-Griff gedacht?', 'Schnelles Retten aus unmittelbarer Gefahr.'],
      ['Lagerung Schädel-Hirn-Trauma, stabiler Kreislauf', 'Oberkörper 30 Grad erhöht, Kopf in Mittelstellung.'],
    ],
  },
  {
    id: 'san-klein', titel: 'Kleine Fälle, gute Entscheidungen', min: 6,
    text: `
Die meisten Hilfeleistungen sind klein. Die Kunst liegt darin, den einen gefährlichen Fall darunter zu erkennen.

## Häufig und wie du damit umgehst
| Problem | Vorgehen | Aufpassen bei |
| Blase am Fuß | geschlossen lassen, polstern | Diabetes, Entzündung |
| Schnittwunde | spülen, abdecken, Tetanus fragen | klaffend, tief, Taubheit |
| Nasenbluten | nach vorn beugen, Nasenflügel 10 Minuten zudrücken | Blutverdünner, über 20 Minuten |
| Wespenstich | kühlen, Stachel entfernen | Mund, Rachen, Allergie |
| Kreislaufschwäche | hinlegen, Beine hoch, trinken | Brustschmerz, Belastung, Alter |
| Umgeknickt | PECH, DMS | kann nicht 4 Schritte gehen |
| Zecke | gerade herausziehen, Datum notieren | wandernde Rötung |

Ein geschlossener Stich im Rachen kann den Atemweg zuschwellen lassen: Eis lutschen lassen, Notruf.

## Medikamente
Im Sanitätsdienst werden in der Regel **keine Medikamente** abgegeben, auch keine Kopfschmerztablette. Du kennst Allergien und Wechselwirkungen nicht, und es ist rechtlich heikel. Eigene Medikamente darf die Person selbst nehmen.

## Wann in die Klinik?
Frage dich:
- Gibt es ein Problem bei ABCDE?
- Passt die Geschichte zu etwas Gefährlichem?
- Wird es schlechter statt besser?
- Ist die Person zu Hause sicher, und ist jemand dabei?

Bist du unsicher, ist die Antwort Rettungsdienst oder ärztliche Abklärung. Sag klar, wann die Person wiederkommen oder 112 rufen soll.

?? Was sind Red Flags? :: Warnzeichen, die eine harmlose Erklärung unwahrscheinlich machen. Beispiele beim Kopfschmerz: schlagartig wie nie zuvor (Hirnblutung), Fieber mit Nackensteife (Meningitis), neurologische Ausfälle, nach Sturz mit Blutverdünnern. Beim Rückenschmerz: Taubheit im Reithosenbereich oder Probleme beim Wasserlassen. Diese Listen zu kennen macht den Unterschied zwischen Pflaster und Lebensrettung.

!! Freundlichkeit ist Teil der Behandlung. Für dich ist es die zwanzigste Blase, für die andere Person der Moment, in dem sich jemand kümmert.`,
    fragen: [
      ['Wie behandelst du Nasenbluten?', ['Kopf nach vorn, Nasenflügel 10 Minuten zudrücken'], ['Kopf in den Nacken', 'Watte tief einführen', 'Flach hinlegen'], 'Im Nacken läuft das Blut in den Magen, Erbrechen folgt.'],
      ['Eine Besucherin möchte eine Kopfschmerztablette. Was ist üblich?', ['Keine Abgabe, stattdessen nach Warnzeichen fragen'], ['Eine Tablette geben und nicht dokumentieren', 'Zwei Tabletten geben', 'Sie ohne Gespräch wegschicken'], 'Medikamentenabgabe gehört in der Regel nicht zum Sanitätsdienst. Nachfragen lohnt sich immer.'],
      ['Welcher Kopfschmerz ist ein Alarmzeichen?', ['Schlagartig, der stärkste des Lebens'], ['Drückend nach zu wenig Schlaf', 'Leicht nach einem lauten Konzert', 'Bekannte Migräne wie immer'], 'Der Donnerschlagkopfschmerz ist typisch für eine Hirnblutung.'],
    ],
    karten: [
      ['Nasenbluten', 'Kopf nach vorn, Nasenflügel mindestens 10 Minuten zudrücken, Nacken kühlen möglich.'],
      ['Red Flags beim Kopfschmerz', 'Schlagartig, Fieber mit Nackensteife, Ausfälle, nach Trauma oder mit Blutverdünnern.'],
    ],
  },
  ],
},
{
  id: 'rettungsdienst', titel: 'Rettungsdienst', kurz: 'Leitstelle, Fahrzeuge und Assistenz: wie es nach dem Sanitätsdienst weitergeht',
  lektionen: [
  {
    id: 'rd-system', titel: 'Leitstelle, Fahrzeuge, Rollen', min: 7,
    text: `
## Was nach 112 passiert
Die Leitstelle fragt strukturiert ab, legt ein **Einsatzstichwort** fest, alarmiert nach der Alarm- und Ausrückeordnung und leitet bei Bedarf telefonisch zur Reanimation an. Rettungsdienst ist Ländersache. Träger sind Kreise und kreisfreie Städte. Die **Hilfsfrist** gibt vor, wie schnell Hilfe eintreffen soll, je nach Land meist 8 bis 15 Minuten.

## Fahrzeuge
| Kürzel | Name | Besatzung (typisch) | Aufgabe |
| KTW | Krankentransportwagen | Rettungssanitäter und Rettungshelfer | Transport ohne akute Lebensgefahr |
| RTW | Rettungswagen | Notfallsanitäter und Rettungssanitäter | Notfallrettung |
| NEF | Notarzteinsatzfahrzeug | Notärztin oder Notarzt mit Notfallsanitäter | bringt ärztliche Hilfe zum RTW |
| RTH | Rettungshubschrauber | Pilot, HEMS TC, Notarzt | schneller Zubringer, Transport |
| ITW | Intensivtransportwagen | Intensivmedizinisches Team | Verlegung Schwerkranker |

RTW und NEF fahren getrennt und treffen sich am Einsatzort: das **Rendezvous-System**. Vielerorts gibt es zusätzlich den Telenotarzt, der per Video und Datenübertragung unterstützt.

## Deine Rolle als Rettungssanitäter
- Fahren, auch mit Sonderrechten
- Assistieren: EKG kleben, Infusion vorbereiten, Medikamente anreichen
- Auf dem KTW eigenverantwortlich betreuen
- Fahrzeug prüfen, auffüllen, desinfizieren

## Sonderrechte und Wegerecht
| | § 35 StVO Sonderrechte | § 38 StVO Wegerecht |
| Bedeutung | Man darf von Verkehrsregeln abweichen | Andere müssen freie Bahn schaffen |
| Voraussetzung | höchste Eile, um Leben zu retten oder schwere gesundheitliche Schäden abzuwenden | dasselbe, zusätzlich **Blaulicht und Martinshorn zusammen** |

Beides entbindet nicht von Rücksicht. Bei Rot in die Kreuzung nur im Schritttempo und wenn alle dich wahrgenommen haben. Das Unfallrisiko auf Einsatzfahrten ist um ein Vielfaches erhöht.

?? Gelten Sonderrechte auch im Privatauto zur Unterkunft? :: Das ist umstritten und hängt vom Land und der Organisation ab. Selbst wenn sie im Einzelfall anerkannt werden, bist du ohne Blaulicht für andere nicht erkennbar und trägst das volle Risiko. Halte dich an die Verkehrsregeln.

!! Wer nicht ankommt, hilft nicht. Sicherheit geht vor Geschwindigkeit.`,
    fragen: [
      ['Wann hast du Wegerecht nach § 38 StVO?', ['Mit Blaulicht und Martinshorn zusammen'], ['Mit Blaulicht allein', 'Mit Warnblinker', 'Immer im Rettungswagen'], 'Erst die Kombination verpflichtet andere, freie Bahn zu schaffen.'],
      ['Was bedeutet Rendezvous-System?', ['Rettungswagen und Notarzt fahren getrennt zum Einsatzort'], ['Zwei Rettungswagen fahren immer gemeinsam', 'Der Patient fährt dem Notarzt entgegen', 'Übergabe erfolgt immer auf Parkplätzen'], 'So kann der Notarzt nach der Versorgung wieder frei werden, wenn er nicht begleiten muss.'],
      ['Wer besetzt typischerweise den Rettungswagen?', ['Notfallsanitäter und Rettungssanitäter'], ['Zwei Rettungshelfer', 'Notarzt und Pilot', 'Einsatzsanitäter allein'], 'Die genaue Mindestqualifikation regelt das Landesrecht.'],
    ],
    karten: [
      ['§ 35 oder § 38 StVO?', '§ 35: Sonderrechte, selbst abweichen. § 38: Wegerecht, andere müssen Platz machen, nur mit Blaulicht und Martinshorn.'],
      ['NEF', 'Notarzteinsatzfahrzeug. Bringt den Notarzt, transportiert keine Patienten.'],
      ['Hilfsfrist', 'Vorgabe, in welcher Zeit Hilfe eintreffen soll. Je nach Land meist 8 bis 15 Minuten.'],
    ],
  },
  {
    id: 'rd-haeufig', titel: 'Typische Einsätze im Rettungsdienst', min: 6,
    text: `
Filme zeigen Unfälle. Der Alltag sind vor allem Krankheiten, oft bei älteren Menschen und zu Hause.

## Was eine Stadt gezählt hat
In Aachen wurden 1.935 Einsätze ausgewertet, bei denen ein Rettungswagen **ohne Notarzt** unterwegs war. Dokumentiert waren unter anderem:

| Beschwerde | Anteil |
| Schmerzen | 29 % |
| Neurologische Ausfälle | 24 % |
| Atemnot | 10 % |
| Enge in der Brust | 4 % |
| Sehr hoher Blutdruck | 4 % |

Einsätze mit Notarzt und rein psychiatrische Einsätze sind darin nicht enthalten. Die schwersten Fälle fehlen also.

## Acht typische Einsätze

@@ typisch-rd

## Der größte Unterschied zum Sanitätsdienst
Du kommst in fremde Wohnungen und kennst nur ein Stichwort. Die Menschen sind im Schnitt älter und kränker, und am Ende steht meist ein Transport.

!! Das Stichwort ist eine Vermutung. Was wirklich los ist, findest du vor Ort heraus.`,
    fragen: [
      ['Was prägt den Alltag im Rettungsdienst am stärksten?', ['Erkrankungen, oft bei älteren Menschen'], ['Schwere Verkehrsunfälle', 'Brände', 'Geburten'], 'Unfälle gehören dazu, bestimmen aber nicht den Alltag.'],
      ['Eine ältere Frau ist gestürzt. Welche Frage darfst du nicht vergessen?', ['Warum ist sie gestürzt?', 'Nimmt sie einen Blutverdünner?'], ['Welches Fernsehprogramm lief?', 'Wie alt ist der Teppich?'], 'Hinter einem Sturz kann ein Kreislaufproblem oder Schlaganfall stecken. Blutverdünner machen Blutungen gefährlicher.'],
    ],
    karten: [
      ['Häufigste Beschwerden im Rettungswagen ohne Notarzt (Aachen)', 'Schmerzen 29 %, neurologische Ausfälle 24 %, Atemnot 10 %.'],
      ['Sturz im Alter: woran denken?', 'Ursache des Sturzes, Blutverdünner, Auskühlung, lange Liegezeit.'],
    ],
  },
  {
    id: 'rd-assistenz', titel: 'Assistenz: Infusion, Medikament, EKG', min: 8,
    text: `
Gute Assistenz heißt, einen Schritt vorauszudenken. Diese Handgriffe übst du in der Schule hundertfach. Hier lernst du die Logik dahinter.

## Venösen Zugang vorbereiten
Handschuhe, Stauschlauch, Hautdesinfektion, Tupfer, Verweilkanülen, Fixierpflaster, Spülung, Abwurfbehälter.

| Farbe | Größe | Verwendung |
| orange | 14 G | sehr großer Fluss, Trauma |
| grau | 16 G | großer Fluss |
| grün | 18 G | Standard Rettungsdienst |
| rosa | 20 G | normale Infusion |
| blau | 22 G | dünne Venen, Kinder |

Je kleiner die Gauge-Zahl, desto dicker die Kanüle. Einwirkzeit des Desinfektionsmittels einhalten.

## Infusion vorbereiten
1. Lösung, Ablaufdatum, Unversehrtheit und Klarheit prüfen
2. Rollklemme schließen, Dorn steril einstechen
3. Tropfkammer halb füllen
4. Belüftung öffnen, System **luftfrei** laufen lassen
5. Steril verschlossen bereithalten

## Medikamente: 6-R-Regel
Richtige Person, richtiges Medikament, richtige Dosis, richtiger Weg, richtige Zeit, richtige Dokumentation.

Beim Aufziehen: Ampulle laut vorlesen, Beschriftung zeigen, Spritze **sofort beschriften**. Beim Anreichen Name und Konzentration nennen: „Adrenalin, ein Milligramm auf zehn Milliliter.“ Leere Ampulle aufbewahren.

?? Wie rechnet man eine Verdünnung? :: Adrenalin gibt es meist als 1 mg in 1 ml, also 1 zu 1000. Mit 9 ml Kochsalzlösung werden daraus 10 ml mit 0,1 mg pro ml, also 1 zu 10 000. Allgemein: Konzentration = Wirkstoffmenge ÷ Gesamtvolumen. Gesuchtes Volumen = gewünschte Dosis ÷ Konzentration. Beispiel: 0,3 mg bei 0,1 mg/ml sind 3 ml.

## EKG kleben
**Extremitäten**, im Uhrzeigersinn ab rechtem Arm: rot (rechter Arm), gelb (linker Arm), grün (linkes Bein), schwarz (rechtes Bein). Merkhilfe: Ampel, und Schwarz bleibt übrig.

**Brustwand:**
- V1: 4. Zwischenrippenraum rechts neben dem Brustbein
- V2: 4. Zwischenrippenraum links neben dem Brustbein
- V4: 5. Zwischenrippenraum, Mitte des Schlüsselbeins
- V3: zwischen V2 und V4
- V5: vordere Achsellinie, Höhe V4
- V6: mittlere Achsellinie, Höhe V4

@@ ekg-lernen

!! Unsicher, was du aufziehen sollst? Nachfragen. Verwechslungen gehören zu den häufigsten schweren Fehlern und sind fast immer vermeidbar.`,
    fragen: [
      ['Welche Kanüle hat den größten Durchmesser?', ['14 G'], ['18 G', '20 G', '22 G'], 'Kleine Gauge-Zahl bedeutet große Kanüle.'],
      ['1 mg Adrenalin in 1 ml wird mit 9 ml NaCl verdünnt. Wie viel Wirkstoff ist in 1 ml?', ['0,1 mg'], ['1 mg', '0,01 mg', '0,9 mg'], '1 mg verteilt sich auf 10 ml.'],
      ['Wo klebt V4?', ['5. Zwischenrippenraum, Mitte des Schlüsselbeins'], ['4. Zwischenrippenraum rechts neben dem Brustbein', 'Mittlere Achsellinie', 'Linker Arm'], 'V4 wird vor V3 geklebt, weil V3 genau zwischen V2 und V4 liegt.'],
      ['Welche Farbe gehört an den linken Arm?', ['Gelb'], ['Rot', 'Grün', 'Schwarz'], 'Rot rechter Arm, gelb linker Arm, grün linkes Bein, schwarz rechtes Bein.'],
    ],
    karten: [
      ['6-R-Regel', 'Richtige Person, Medikament, Dosis, Weg, Zeit, Dokumentation.'],
      ['EKG-Farben an den Extremitäten', 'Rot: rechter Arm. Gelb: linker Arm. Grün: linkes Bein. Schwarz: rechtes Bein.'],
      ['Position V1 und V2', '4. Zwischenrippenraum, rechts und links neben dem Brustbein.'],
      ['Gauge-Regel', 'Je kleiner die Zahl, desto größer die Kanüle. Standard im Rettungsdienst: grün, 18 G.'],
      ['Konzentration berechnen', 'Wirkstoffmenge ÷ Gesamtvolumen.'],
    ],
  },
  ],
},
];
