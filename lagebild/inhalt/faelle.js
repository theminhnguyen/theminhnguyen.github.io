// Übungseinsätze. Jeder Schritt: lage (Text), werte (nur was schon gemessen ist), frage,
// wahl: [Text, Punkte 2 gut | 1 vertretbar | 0 falsch, Rückmeldung, Minuten]
// werte: af Atemfrequenz, sp SpO2, hf Puls, rr Blutdruck, gcs, bz Blutzucker, t Temperatur
export default [
{
  id: 'stadtfest', titel: 'Brustschmerz am Stadtfest', bereich: 'Sanitätsdienst', lektionen: ['kreislauf-acs', 'beurteilen-abcde'],
  meldung: { stichwort: 'HILFELEISTUNG INTERN', ort: 'Marktplatz, Sitzbank am Brunnen', text: 'Männliche Person, Kreislauf', zeit: '15:42' },
  rolle: 'Fußstreife zu zweit, Sanitätsrucksack, AED. Der Rettungsdienst braucht etwa 8 Minuten.',
  schritte: [
    { lage: 'Ein Mann, Ende fünfzig, sitzt vornübergebeugt auf einer Bank. Er ist grau im Gesicht, die Stirn glänzt vor Schweiß. Seine Frau winkt euch heran. Sie sagt: „Der hat bestimmt nur zu wenig getrunken.“', werte: {}, frage: 'Was ist dein erster Eindruck?', wahl: [
      ['Kritisch. Rucksack auf, strukturiert nach xABCDE beginnen', 2, 'Grau, kaltschweißig, vornübergebeugt: Das reicht für „kritisch“, noch bevor du etwas gemessen hast.', 1],
      ['Ihm Wasser geben und in fünf Minuten wiederkommen', 0, 'Die Erklärung der Ehefrau ist verlockend, passt aber nicht zu grauer, kaltschweißiger Haut.', 6],
      ['Ihn bitten, mit euch zum Sanitätszelt zu laufen', 0, 'Jeder Schritt belastet sein Herz. Der Rucksack kommt zu ihm, nicht er zum Zelt.', 5],
    ]},
    { lage: 'Er spricht in ganzen Sätzen: „Mir drückt es auf der Brust, seit einer Viertelstunde. Mir ist schlecht.“ Atemweg frei, Atmung beidseits gleich, etwas schnell.', werte: { af: '22', sp: '96 %' }, frage: 'Die Sättigung beträgt 96 %. Gibst du Sauerstoff?', wahl: [
      ['Nein, Wert weiter überwachen, Oberkörper hoch lagern', 2, 'Bei ausreichender Sättigung bringt Sauerstoff keinen Vorteil. Die Lagerung entlastet ihn.', 1],
      ['Ja, 15 Liter über die Reservoirmaske', 1, 'Schadet kurzfristig wenig, ist aber nicht angezeigt. Zu viel Sauerstoff kann Herzkranzgefäße verengen.', 1],
      ['Flach hinlegen, Beine hoch', 0, 'Mehr Blut fließt zum Herzen zurück und belastet es zusätzlich.', 2],
    ]},
    { lage: 'Deine Kollegin misst. Der Puls ist regelmäßig, die Haut kalt und nass, die Rekapillarisierung dauert 2 Sekunden.', werte: { af: '22', sp: '96 %', hf: '104', rr: '155/95' }, frage: 'Was passiert jetzt als Nächstes?', wahl: [
      ['Rettungsdienst mit Notarzt nachfordern und AED neben ihn stellen', 2, 'Der Verdacht reicht. Kammerflimmern droht in der ersten Stunde am häufigsten.', 1],
      ['Erst die Anamnese vollständig abschließen, dann entscheiden', 1, 'Anamnese ist wichtig, geht aber parallel. Die Nachforderung hätte schon laufen können.', 4],
      ['Den Hausarzt anrufen lassen', 0, 'Bei Verdacht auf Herzinfarkt führt der Weg direkt ins Katheterlabor.', 8],
    ]},
    { lage: 'Er berichtet: Druck hinter dem Brustbein, zieht in den linken Arm, Stärke 7 von 10. Bluthochdruck, Raucher. Seine Frau hält dir ein Nitrospray hin: „Das hat mein Vater immer genommen!“', werte: { af: '22', sp: '96 %', hf: '104', rr: '155/95', gcs: '15', bz: '118' }, frage: 'Wie reagierst du?', wahl: [
      ['Freundlich ablehnen und weiter beobachten, Medikamente gibt der Rettungsdienst', 2, 'Fremdes Medikament, kein EKG, Potenzmittel nicht abgefragt: gute Gründe, es nicht zu geben.', 0],
      ['Zwei Hübe geben, der Blutdruck ist ja hoch', 0, 'Bei einem Rechtsherzinfarkt oder nach Potenzmitteln kann der Kreislauf zusammenbrechen. Außerdem liegt das außerhalb deiner Kompetenz.', 1],
      ['Das Spray wortlos wegnehmen', 1, 'In der Sache richtig, aber die Ehefrau ist jetzt verunsichert. Ein Satz Erklärung hilft allen.', 0],
    ]},
    { lage: 'Plötzlich verdreht er die Augen, sackt zusammen, zuckt kurz. Dann ein einzelner, schnarchender Atemzug.', werte: { af: '?', sp: '—', hf: '?', gcs: '3' }, frage: 'Was tust du?', wahl: [
      ['Auf den Boden, sofort drücken, Kollegin klebt den AED', 2, 'Schnappatmung ist Kreislaufstillstand. Ihr wart vorbereitet, der erste Schock fällt nach unter einer Minute.', 1],
      ['Stabile Seitenlage, es ist ein Krampfanfall', 0, 'Kurzes Zucken kommt zu Beginn eines Kreislaufstillstands häufig vor. Entscheidend ist die Atmung.', 3],
      ['Eine Minute lang Puls suchen', 0, 'Pulstasten ist unzuverlässig und kostet Zeit. Keine normale Atmung reicht als Zeichen.', 2],
    ]},
    { lage: 'Der AED sagt: „Schock empfohlen.“ Alle treten zurück, du löst aus. Der Körper zuckt.', werte: { gcs: '3' }, frage: 'Und jetzt?', wahl: [
      ['Sofort weiterdrücken, zwei Minuten lang', 2, 'Genau. Nach anderthalb Minuten beginnt er sich zu bewegen und zu atmen. Der Rettungsdienst trifft ein.', 2],
      ['Atmung und Puls gründlich prüfen', 0, 'Direkt nach dem Schock pumpt das Herz oft noch nicht. Jede Pause senkt die Chance.', 1],
      ['Noch einmal schocken', 0, 'Der AED analysiert erst nach zwei Minuten neu. Bis dahin wird gedrückt.', 1],
    ]},
  ],
  fazit: 'Entscheidend war nicht der Schock, sondern dass der AED schon neben dem Mann stand. Wer das Schlimmste mitdenkt, gewinnt die Minute, auf die es ankommt.',
},
{
  id: 'volkslauf', titel: 'Kollaps im Zielbereich', bereich: 'Sanitätsdienst', lektionen: ['spezial-umwelt', 'neuro-zucker'],
  meldung: { stichwort: 'PERSON KOLLABIERT', ort: 'Volkslauf, 50 m hinter dem Ziel', text: 'Läuferin, verwirrt', zeit: '12:18' },
  rolle: 'Team in der Unfallhilfsstelle am Ziel. 29 °C, schwül. Eine Wanne mit kaltem Wasser und Eis steht bereit.',
  schritte: [
    { lage: 'Eine Läuferin, etwa 30, taumelt, sinkt auf die Knie. Sie redet wirr und schlägt nach der Helferin. Die Haut ist rot und schweißnass.', werte: {}, frage: 'Welche Ursachen musst du sofort bedenken?', wahl: [
      ['Hitzschlag, Unterzuckerung und Sauerstoffmangel', 2, 'Verwirrtheit bei Belastung hat viele Ursachen. Diese drei sind schnell messbar und behandelbar.', 1],
      ['Sie ist erschöpft, das ist nach einem Lauf normal', 0, 'Erschöpfte sind müde, aber orientiert. Verwirrtheit ist nie normal.', 5],
      ['Sie hat sicher Drogen genommen', 0, 'Möglich, aber eine voreilige Festlegung. Du würdest das Wahrscheinlichere übersehen.', 3],
    ]},
    { lage: 'Ihr bringt sie in den Schatten. Atemweg frei, schnelle Atmung, kräftiger schneller Puls.', werte: { af: '32', sp: '97 %', hf: '156', rr: '105/60', gcs: '12' }, frage: 'Welche Messungen brauchst du jetzt unbedingt?', wahl: [
      ['Blutzucker und Körpertemperatur, möglichst rektal', 2, 'Ohr- und Stirnthermometer zeigen nach dem Sport oft viel zu niedrige Werte.', 1],
      ['Temperatur an der Stirn genügt', 1, 'Schweiß und Wind verfälschen den Wert nach unten. Ein niedriger Wert schließt nichts aus.', 1],
      ['Nichts weiter, sie soll erst einmal trinken', 0, 'Bei gestörtem Bewusstsein ist Trinken gefährlich, und die Ursache bleibt unklar.', 4],
    ]},
    { lage: 'Der Blutzucker ist in Ordnung. Das Thermometer zeigt 41,1 °C.', werte: { af: '32', sp: '97 %', hf: '156', rr: '105/60', gcs: '12', bz: '92', t: '41,1 °C' }, frage: 'Was hat Vorrang?', wahl: [
      ['Sofort in die Kaltwasserwanne, Kopf halten, parallel Notarzt rufen', 2, 'Eintauchen kühlt am schnellsten. Jede Minute über 40 °C schädigt Organe.', 1],
      ['Rettungswagen rufen und bis dahin zudecken', 0, 'Zudecken staut die Hitze. Die Kühlung darf nicht auf den Transport warten.', 8],
      ['Nasse Tücher auf Stirn und Waden', 1, 'Besser als nichts, aber viel zu langsam, wenn eine Wanne bereitsteht.', 5],
    ]},
    { lage: 'Nach zehn Minuten im Wasser wird sie ruhiger und nennt ihren Namen.', werte: { af: '24', sp: '98 %', hf: '122', rr: '110/65', gcs: '14', t: '38,8 °C' }, frage: 'Wie geht es weiter?', wahl: [
      ['Herausnehmen, abtrocknen, weiter überwachen, Transport in die Klinik', 2, 'Unter 39 °C wird das aktive Kühlen beendet, damit sie nicht auskühlt.', 1],
      ['Weiter kühlen, bis sie zittert und 36 °C hat', 0, 'Die Temperatur fällt nach dem Bad noch weiter. So entsteht eine Unterkühlung.', 5],
      ['Entlassen, sie ist ja wieder klar', 0, 'Leber, Nieren und Muskeln können Stunden später versagen. Das muss in die Klinik.', 0],
    ]},
  ],
  fazit: 'Erst kühlen, dann transportieren. Schweiß schließt einen Hitzschlag nicht aus. Der entscheidende Hinweis war die Verwirrtheit.',
},
{
  id: 'wespe', titel: 'Stich im Biergarten', bereich: 'Sanitätsdienst', lektionen: ['kreislauf-anaphylaxie'],
  meldung: { stichwort: 'ALLERGIE', ort: 'Biergarten, Tisch 14', text: 'Junge Frau, Wespenstich, Atemnot', zeit: '18:05' },
  rolle: 'Fußstreife zu zweit mit Rucksack und Sauerstoff.',
  schritte: [
    { lage: 'Eine 24-Jährige sitzt am Tisch und kratzt sich an Hals und Armen, überall Quaddeln. Ihre Stimme ist heiser. „Ich krieg schlecht Luft.“', werte: { af: '26' }, frage: 'Wie ordnest du das ein?', wahl: [
      ['Anaphylaxie mit Beteiligung der Atemwege, lebensbedrohlich', 2, 'Heisere Stimme und Atemnot zeigen, dass es nicht bei der Haut bleibt.', 0],
      ['Lokale Reaktion, kühlen und beobachten', 0, 'Die Reaktion ist weit vom Stich entfernt. Das ist systemisch.', 5],
      ['Panik nach dem Stich, beruhigen', 0, 'Angst hat sie sicher. Quaddeln und Heiserkeit macht Angst aber nicht.', 5],
    ]},
    { lage: 'In ihrer Handtasche ist ein Autoinjektor. „Den hab ich noch nie benutzt“, sagt sie.', werte: { af: '28', sp: '93 %', hf: '128' }, frage: 'Was tust du?', wahl: [
      ['Sie sofort unterstützen, ihn seitlich in den Oberschenkel zu setzen', 2, 'Früh gegebenes Adrenalin ist die wichtigste Maßnahme. Durch die Hose ist möglich.', 1],
      ['Auf den Notarzt warten, der entscheidet', 0, 'Es ist ihr verordnetes Notfallmedikament für genau diesen Moment. Warten kann tödlich sein.', 9],
      ['Erst eine Allergietablette geben', 0, 'Wirkt frühestens nach einer halben Stunde und nicht gegen Atemnot oder Schock.', 4],
    ]},
    { lage: 'Der Injektor ist gesetzt, der Notarzt gerufen. Sie sagt, ihr sei schwarz vor Augen, und will zur Toilette aufstehen.', werte: { af: '28', sp: '94 %', hf: '136', rr: '82/50', gcs: '15' }, frage: 'Wie lagerst du sie?', wahl: [
      ['Hinlegen, Beine hoch, Oberkörper nur so weit erhöht, wie die Atmung es braucht', 2, 'Jetzt steht der Kreislauf im Vordergrund. Aufstehen könnte zum Stillstand führen.', 1],
      ['Sie zur Toilette begleiten und stützen', 0, 'Plötzliches Aufrichten bei Anaphylaxie hat schon zu Kreislaufstillständen geführt.', 2],
      ['Aufrecht sitzen lassen', 1, 'Gut für die Atmung, schlecht bei 82 systolisch. Hier gewinnt der Kreislauf.', 1],
    ]},
    { lage: 'Fünf Minuten später: Quaddeln unverändert, die Atmung pfeift, der Blutdruck steigt kaum. Sie hat einen zweiten Injektor.', werte: { af: '30', sp: '92 %', hf: '134', rr: '86/50', gcs: '15' }, frage: 'Was jetzt?', wahl: [
      ['Zweite Dosis geben, Sauerstoff mit 15 Litern', 2, 'Nach 5 Minuten ohne Besserung ist die zweite Dosis vorgesehen.', 1],
      ['Kein zweites Mal, das wäre eine Überdosis', 0, 'Die Gefahr der Anaphylaxie ist viel größer als die der zweiten Dosis.', 5],
      ['Nur den Sauerstoff aufdrehen', 1, 'Sauerstoff ist richtig, beseitigt aber die Ursache nicht.', 3],
    ]},
    { lage: 'Es wirkt. Die Stimme wird klarer, der Druck steigt auf 105. „Mir geht es wieder gut. Ich fahre mit meinem Freund heim.“', werte: { af: '18', sp: '98 %', hf: '108', rr: '105/65', gcs: '15' }, frage: 'Was sagst du?', wahl: [
      ['Erklären, dass die Reaktion Stunden später zurückkommen kann, und zur Klinik raten', 2, 'Der biphasische Verlauf ist der Grund für die Überwachung. Eine gute Erklärung überzeugt die meisten.', 1],
      ['Ihr zustimmen, sie ist erwachsen', 0, 'Sie darf ablehnen, aber nur nach Aufklärung. Die fehlt hier völlig.', 0],
      ['Ihr verbieten zu gehen', 1, 'Das Ziel stimmt, der Weg nicht. Verbieten kannst du nichts, aufklären schon.', 1],
    ]},
  ],
  fazit: 'Adrenalin früh, flach lagern, nach fünf Minuten nachlegen, Klinik. Vier Schritte, die du auswendig können solltest.',
},
{
  id: 'roller', titel: 'Motorroller gegen Auto', bereich: 'Rettungsdienst', lektionen: ['trauma-blutung', 'trauma-kopf'],
  meldung: { stichwort: 'VU MIT PERSONENSCHADEN', ort: 'Landstraße, Einmündung Feldweg', text: 'Rollerfahrer unter Leitplanke', zeit: '21:27' },
  rolle: 'Praktikant auf dem Rettungswagen mit Notfallsanitäterin und Rettungssanitäter. Es ist dunkel und kühl, 9 °C.',
  schritte: [
    { lage: 'Blaulicht spiegelt sich auf nassem Asphalt. Ein Mann liegt an der Leitplanke und stöhnt. Autos fahren langsam vorbei.', werte: {}, frage: 'Womit beginnt dein Einsatz?', wahl: [
      ['Einsatzstelle absichern, Überblick verschaffen: Gefahren, Anzahl der Verletzten', 2, 'Der vorbeifahrende Verkehr ist die größte Gefahr für euch alle.', 1],
      ['Zum Verletzten rennen', 0, 'Verständlich, aber gefährlich. Ein zweiter Unfall hilft ihm nicht.', 0],
      ['Fotos für die Übergabe machen', 1, 'Der Unfallmechanismus ist wichtig, kommt aber nach Sicherheit und Erstversorgung.', 1],
    ]},
    { lage: 'Er trägt einen Helm. Aus dem rechten Oberschenkel pulsiert hellrotes Blut durch die zerrissene Hose. Unter ihm steht eine Lache.', werte: {}, frage: 'Was hat Vorrang?', wahl: [
      ['Blutung stoppen: Druck, sofort Tourniquet oberhalb der Wunde', 2, 'Das ist das x in xABCDE. Spritzende Blutung kommt vor allem anderen.', 1],
      ['Helm abnehmen', 0, 'Der Atemweg ist wichtig, aber er stöhnt, also atmet er. Er verblutet gerade.', 2],
      ['Blutdruck messen', 0, 'Das Ergebnis ändert nichts. In zwei Minuten kann es zu spät sein.', 2],
    ]},
    { lage: 'Das Tourniquet sitzt, die Blutung steht. Du rufst „21 Uhr 31“, die Kollegin schreibt mit. Die Atemgeräusche hinter dem Visier werden schnarchend.', werte: { af: '10' }, frage: 'Wie geht es weiter?', wahl: [
      ['Helm zu zweit abnehmen, Kopf stabilisieren, Esmarch-Handgriff', 2, 'Eine Person hält Kopf und Hals, die andere zieht den Helm. Dann nur den Unterkiefer vorschieben.', 1],
      ['Helm wegen der Halswirbelsäule auf keinen Fall abnehmen', 0, 'Ein verlegter Atemweg tötet sicher, die Verletzung der Halswirbelsäule ist nur möglich.', 3],
      ['Helm allein schnell herunterziehen', 1, 'Der Atemweg wird frei, aber der Hals ist ungeschützt. Zu zweit dauert es kaum länger.', 1],
    ]},
    { lage: 'Der Atemweg ist frei, Sauerstoff läuft. Atemgeräusche beidseits gleich. Er ist blass, kalt, die Beckenknochen schmerzen.', werte: { af: '28', sp: '94 %', hf: '132', rr: '88/60', gcs: '13' }, frage: 'Welche Maßnahme passt zu C?', wahl: [
      ['Beckenschlinge auf Höhe der Rollhügel, Wärmeerhalt', 2, 'Schockindex 1,5, Schmerz und Mechanismus: Das Becken ist eine wahrscheinliche Blutungsquelle.', 2],
      ['Becken kräftig auf Stabilität prüfen', 0, 'Rütteln kann Gerinnsel lösen und die Blutung verstärken.', 1],
      ['Beine hochlagern', 0, 'Bei Beckenverletzung schadet das. Und der Oberschenkel ist wahrscheinlich gebrochen.', 1],
    ]},
    { lage: 'Er friert und fragt immer wieder, was passiert ist. Pupillen gleich, Bewegung in allen vier Gliedmaßen. Der Notarzt ist noch 12 Minuten entfernt, das Traumazentrum 15 Minuten.', werte: { af: '26', sp: '97 %', hf: '128', rr: '90/60', gcs: '14', bz: '134', t: '35,4 °C' }, frage: 'Was schlägst du dem Team vor?', wahl: [
      ['Zügig einladen, Rendezvous mit dem Notarzt, Schockraum voranmelden', 2, 'Eine innere Blutung wird im Operationssaal gestoppt, nicht auf der Landstraße.', 2],
      ['Vor Ort warten und alle Wunden verbinden', 0, 'Zwölf Minuten Blutung ins Becken. Verbände sehen gut aus, lösen das Problem aber nicht.', 12],
      ['Ins nächste Krankenhaus ohne Unfallchirurgie, das ist nur 6 Minuten entfernt', 1, 'Schnell da, aber dann muss er verlegt werden. Die nächste geeignete Klinik ist das Ziel.', 6],
    ]},
  ],
  fazit: 'xABCDE hat die Reihenfolge vorgegeben, nicht das lauteste Problem. Blutung, Atemweg, Becken, Wärme, Transport.',
},
{
  id: 'ausflug', titel: 'Kaffeefahrt mit Zwischenfall', bereich: 'Rettungsdienst', lektionen: ['neuro-schlaganfall', 'beurteilen-uebergabe'],
  meldung: { stichwort: 'NEUROLOGISCHER NOTFALL', ort: 'Café am See, Terrasse', text: 'Seniorin, spricht komisch', zeit: '14:36' },
  rolle: 'Zweite Kraft auf dem Rettungswagen.',
  schritte: [
    { lage: 'Eine Dame, 76, sitzt schief im Stuhl. Der Kaffee ist umgekippt. Ein Mundwinkel hängt. Ihre Freundin ist aufgelöst.', werte: { af: '16', sp: '95 %' }, frage: 'Atemweg und Atmung sind in Ordnung. Was prüfst du für den Verdacht?', wahl: [
      ['BE-FAST: Gleichgewicht, Sehen, Gesicht, Arme, Sprache, Zeit', 2, 'Der rechte Arm sinkt ab, die Wörter sind durcheinander. Drei auffällige Punkte.', 1],
      ['Ob sie zu viel Sonne hatte', 0, 'Ein hängender Mundwinkel ist kein Sonnenstich.', 3],
      ['Zuerst die Versichertenkarte', 0, 'Kann später jemand mitbringen.', 3],
    ]},
    { lage: 'Sie versucht zu sprechen, es kommen falsche Wörter. Sie wirkt verzweifelt.', werte: { af: '16', sp: '95 %', hf: '88', rr: '182/98', gcs: '13' }, frage: 'Welche Messung darf jetzt nicht fehlen?', wahl: [
      ['Blutzucker', 2, '108 mg/dl, damit ist eine Unterzuckerung ausgeschlossen.', 1],
      ['Blutdruck am anderen Arm', 1, 'Kann sinnvoll sein. Der Blutzucker ist aber wichtiger, weil er eine sofort behandelbare Ursache zeigt.', 1],
      ['Keine, die Diagnose steht', 0, 'Unterzuckerung sieht manchmal genauso aus.', 0],
    ]},
    { lage: 'Der Blutdruck ist hoch. Der Kollege fragt: „Senken wir den?“', werte: { af: '16', sp: '95 %', hf: '88', rr: '182/98', gcs: '13', bz: '108' }, frage: 'Was sagst du?', wahl: [
      ['Nein, das Gehirn braucht den Druck. Oberkörper leicht hoch und überwachen', 2, 'Der hohe Druck hält das gefährdete Gewebe am Leben. Ohne ärztliche Anweisung wird nichts gesenkt.', 0],
      ['Ja, so schnell wie möglich auf 120', 0, 'Das gefährdete Gewebe um den Infarkt würde absterben.', 0],
      ['Sie soll etwas trinken, das beruhigt', 0, 'Schluckstörung! Sie könnte sich verschlucken.', 0],
    ]},
    { lage: 'Du wendest dich an die Freundin.', werte: { af: '16', sp: '95 %', hf: '88', rr: '182/98', gcs: '13', bz: '108' }, frage: 'Welche Frage ist jetzt die wichtigste?', wahl: [
      ['„Wann haben Sie sie zuletzt ganz normal erlebt?“', 2, '„Um zehn nach zwei hat sie noch bestellt und gescherzt.“ Damit ist eine Lyse zeitlich möglich.', 1],
      ['„Wann haben Sie den Notruf gewählt?“', 0, 'Das steht im Einsatzprotokoll. Es zählt der Beginn der Beschwerden.', 1],
      ['„Welche Vorerkrankungen hat sie?“', 1, 'Wichtig, vor allem Blutverdünner. Der Zeitpunkt entscheidet aber über die Therapie.', 1],
    ]},
    { lage: 'Zwei Kliniken: eine in 7 Minuten ohne Stroke Unit, eine in 16 Minuten mit Stroke Unit.', werte: { af: '16', sp: '95 %', hf: '86', rr: '178/96', gcs: '13', bz: '108' }, frage: 'Wohin, und wie?', wahl: [
      ['Stroke Unit, mit Voranmeldung und Telefonnummer der Freundin', 2, 'Das Team steht bereit, die CT ist frei. Die Voranmeldung spart oft mehr Zeit als die Fahrt.', 0],
      ['Die nähere Klinik', 0, 'Dort müsste sie weiterverlegt werden. Das kostet oft über eine Stunde.', 60],
      ['Stroke Unit, Anmeldung machen wir bei Ankunft', 1, 'Richtiges Ziel. Ohne Anmeldung vergehen dort wertvolle Minuten.', 15],
    ]},
  ],
  fazit: 'Zeit ist Hirn. Wichtig waren Blutzucker, genauer Beginn, richtige Klinik und Voranmeldung. Und jemand, der während der Fahrt ihre Hand hält.',
},
{
  id: 'busunfall', titel: 'Reisebus auf der Seite', bereich: 'Katastrophenschutz', lektionen: ['manv-sichtung', 'manv-raum'],
  meldung: { stichwort: 'VU BUS', ort: 'Bundesstraße, Abfahrt Gewerbegebiet', text: 'Reisebus umgekippt, Zahl der Verletzten unklar', zeit: '08:11' },
  rolle: 'Ihr seid zu zweit das erste Fahrzeug am Ort.',
  schritte: [
    { lage: 'Der Bus liegt auf der Seite, Rauch ist nicht zu sehen. Menschen klettern heraus, manche sitzen am Hang, viele rufen. Ihr seht mindestens 20 Personen.', werte: {}, frage: 'Was tust du als Erstes?', wahl: [
      ['Lagemeldung absetzen und ausdrücklich MANV melden', 2, 'Damit läuft die große Alarmierung an. Eine geschätzte Zahl genügt.', 1],
      ['Zur nächsten schreienden Person laufen', 0, 'Wer schreit, atmet. Und ohne Meldung kommt niemand nach.', 6],
      ['Warten, bis die Feuerwehr da ist', 0, 'Ihr seid die Ersten, also führt ihr, bis jemand übernimmt.', 8],
    ]},
    { lage: 'Die Leitstelle bestätigt. Eure Zufahrt ist die einzige.', werte: {}, frage: 'Wo stellt ihr das Fahrzeug ab?', wahl: [
      ['Vor der Einsatzstelle mit Abstand, sodass andere vorbeikommen', 2, 'Und Warnblinker und Blaulicht an, damit Nachrückende euch finden.', 0],
      ['Direkt am Bus, dann ist der Weg kurz', 0, 'Ihr steht im Gefahrenbereich und blockiert Feuerwehr und Rettungswagen.', 3],
      ['Quer auf der Straße, damit niemand vorbeikann', 1, 'Verkehrsschutz ist wichtig, aber so sperrt ihr auch die Nachrückenden aus.', 2],
    ]},
    { lage: 'Es ist laut. Viele laufen durcheinander.', werte: {}, frage: 'Wie bringst du schnell Ordnung hinein?', wahl: [
      ['Laut rufen: „Wer laufen kann, geht bitte zu dem Baum dort drüben!“', 2, 'Vierzehn Menschen setzen sich in Bewegung. Das sind vorerst die Grünen, und du siehst jetzt die anderen.', 1],
      ['Alle einzeln nach Namen fragen', 0, 'Registrierung kommt später.', 8],
      ['Alle bitten, zurück in den Bus zu gehen', 0, 'Zurück in die Gefahrenzone? Auf keinen Fall.', 2],
    ]},
    { lage: 'Am Hang liegt ein Mann. Er atmet nicht. Du überstreckst den Kopf: keine Atmung. Neben ihm liegt eine Frau, ihr Unterarm spritzt Blut.', werte: {}, frage: 'Was tust du?', wahl: [
      ['Mann kennzeichnen, weiter zur Frau, Blutung mit Tourniquet stoppen, Rot', 2, 'Das ist der härteste Moment. Mit zwei Händen kannst du nur eine Person retten, und das ist sie.', 1],
      ['Beim Mann mit der Reanimation beginnen', 0, 'Im normalen Einsatz richtig. Hier wärst du für 20 Minuten gebunden und die Frau würde verbluten.', 20],
      ['Beide als Gelb kennzeichnen', 0, 'Beide sind falsch eingestuft: Er atmet nicht, sie blutet lebensbedrohlich.', 1],
    ]},
    { lage: 'Eine junge Frau sitzt am Reifen, kann nicht aufstehen, Unterschenkel offen gebrochen. Atmung 24, Radialispuls tastbar, sie drückt auf Aufforderung deine Hand.', werte: { af: '24', hf: 'tastbar' }, frage: 'Welche Kategorie?', wahl: [
      ['Gelb', 2, 'Nicht gehfähig, aber keines der roten Kriterien erfüllt.', 0],
      ['Rot, der Bruch sieht schlimm aus', 0, 'Der Anblick zählt nicht. Übersichtung bindet Kräfte, die andere brauchen.', 0],
      ['Grün', 0, 'Grün heißt gehfähig. Das ist sie nicht.', 0],
    ]},
    { lage: 'Zwei weitere Rettungswagen treffen ein. Eine Besatzung will sofort eine leicht verletzte, sehr laute Frau in die nächste Klinik fahren.', werte: {}, frage: 'Was sagst du?', wahl: [
      ['„Noch kein Transport. Bitte zur Patientenablage, dort liegen zwei Rote.“', 2, 'Transport steuert die Führung. Zuerst kommen die Roten, und die Kliniken werden gezielt verteilt.', 1],
      ['„Gut, dann ist es hier leiser.“', 0, 'Ein Fahrzeug weg, eine Klinik belegt, keinem Roten geholfen.', 40],
      ['Nichts, sie wissen schon, was sie tun', 0, 'Du hast den Überblick, sie haben ihn noch nicht. Sprich es an.', 10],
    ]},
  ],
  fazit: 'Ihr habt fast niemanden behandelt und trotzdem Leben gerettet: durch Meldung, Struktur und Vorsichtung. Dass sich das falsch anfühlt, ist normal. Deshalb gehört ein Gespräch danach dazu.',
},
{
  id: 'bombe', titel: 'Bombenfund, 600 Menschen', bereich: 'Katastrophenschutz', lektionen: ['betreuung-dienst', 'kats-fuehrung'],
  meldung: { stichwort: 'EVAKUIERUNG KAMPFMITTELFUND', ort: 'Dreifachturnhalle, Schulzentrum', text: 'Betreuungsstelle aufbauen und betreiben', zeit: '16:50' },
  rolle: 'Du bist in der Betreuungsgruppe und übernimmst mit drei anderen den Eingangsbereich.',
  schritte: [
    { lage: 'Ihr kommt an einer leeren Turnhalle an. In 90 Minuten werden die ersten Menschen erwartet.', werte: {}, frage: 'Deine Gruppenführerin schickt dich zum Erkunden. Worauf achtest du?', wahl: [
      ['Zufahrt, Notausgänge, Toiletten, Strom, Heizung, Barrierefreiheit', 2, 'Toiletten und Fluchtwege entscheiden, wie viele Menschen überhaupt hineindürfen.', 5],
      ['Wo die Feldbetten am schönsten stehen', 0, 'Aufbauen ohne Erkundung heißt meistens zweimal aufbauen.', 20],
      ['Nur auf die Größe der Halle', 1, 'Ein Teil des Bildes. Mit zwei Toiletten hilft auch eine riesige Halle nicht.', 10],
    ]},
    { lage: 'Die ersten 40 Menschen stehen vor der Tür. Es regnet. Die Registrierung ist noch nicht fertig.', werte: {}, frage: 'Was entscheidest du?', wahl: [
      ['Alle ins Trockene lassen, Wartebereich innen, Registrierung danach', 2, 'Schutz zuerst, dann Verwaltung. Eine Person zählt am Eingang mit.', 2],
      ['Draußen warten lassen, bis alles steht', 0, 'Nass, kalt, verärgert: So beginnt man eine lange Nacht nicht.', 25],
      ['Einfach alle hineinlassen, Listen brauchen wir nicht', 1, 'Drinnen ist richtig. Ohne Registrierung lassen sich Angehörige aber später nicht finden.', 0],
    ]},
    { lage: 'Ein älterer Mann ist unruhig. Er braucht ein Sauerstoffgerät mit Stromanschluss, der Akku reicht noch 20 Minuten.', werte: { sp: '91 %' }, frage: 'Was tust du?', wahl: [
      ['Platz an einer gesicherten Steckdose organisieren und die Sanitätsstation informieren', 2, 'Strom löst das akute Problem, die Sanitätsstation behält ihn im Blick. Seine Zielwerte kennt er oft selbst.', 3],
      ['Ihn bitten, sich hinzulegen und sparsam zu atmen', 0, 'Ohne Gerät wird er in 20 Minuten zum Notfall.', 20],
      ['Sofort einen Rettungswagen rufen', 1, 'Als Reserve denkbar, wenn es keinen Strom gibt. Hier lässt es sich in drei Minuten lösen.', 15],
    ]},
    { lage: 'Eine Frau mit Hund kommt. „Ohne ihn gehe ich wieder nach Hause.“ Einige Menschen in der Halle haben Angst vor Hunden.', werte: {}, frage: 'Wie löst du das?', wahl: [
      ['Einen eigenen Raum, etwa eine Umkleide, für Menschen mit Tieren einrichten', 2, 'Ein Klassiker, auf den man sich vorbereiten kann. Sonst kehren Menschen in den Gefahrenbereich zurück.', 5],
      ['Tiere sind verboten, sie muss gehen', 0, 'Sie würde in den Evakuierungsbereich zurückgehen und die Entschärfung verzögern.', 30],
      ['Hund in die Halle, die anderen sollen sich nicht so anstellen', 0, 'Das erzeugt Konflikte, die euch die ganze Nacht beschäftigen.', 10],
    ]},
    { lage: '21:30 Uhr. Die Entschärfung verzögert sich. Gerüchte machen die Runde, die Stimmung kippt. Offizielle Neuigkeiten gibt es nicht.', werte: {}, frage: 'Was hilft?', wahl: [
      ['Durchsage: Stand unverändert, nächste Information um 22 Uhr, warme Getränke am Tresen', 2, 'Verlässlichkeit beruhigt, auch ohne Inhalt. Wichtig ist, dass um 22 Uhr wirklich jemand spricht.', 2],
      ['Nichts sagen, sonst gibt es Unruhe', 0, 'Die Unruhe ist schon da. Schweigen füttert Gerüchte.', 30],
      ['Versprechen, dass es um 23 Uhr vorbei ist', 0, 'Wenn es nicht stimmt, glaubt euch danach niemand mehr.', 0],
    ]},
    { lage: '01:15 Uhr, Entwarnung. Alle sind müde, auch du. Die Halle ist leer und sieht wüst aus.', werte: {}, frage: 'Wie endet dein Einsatz?', wahl: [
      ['Gemeinsam zurückbauen, Material prüfen, kurze Nachbesprechung, dann nach Hause', 2, 'Der Einsatz endet, wenn das Material wieder einsatzbereit ist und ihr miteinander gesprochen habt.', 45],
      ['Direkt fahren, aufräumen kann die Schule', 0, 'Morgen um acht ist hier Sportunterricht, und die nächste Alarmierung kommt vielleicht auch.', 0],
      ['Noch drei Stunden perfekt putzen und dann selbst heimfahren', 1, 'Guter Wille, aber übermüdet zu fahren ist gefährlich. Kräfte ablösen lassen gehört zur Führung.', 180],
    ]},
  ],
  fazit: 'Kein Blut, kein Blaulicht, und doch ein kompletter Katastrophenschutzeinsatz. Wenn dir diese Art zu helfen liegt, ist der Betreuungsdienst vielleicht dein Platz.',
},
{
  id: 'zelt', titel: '„Der ist nur betrunken“', bereich: 'Sanitätsdienst', lektionen: ['neuro-gift', 'beurteilen-gcs'],
  meldung: { stichwort: 'HILFLOSE PERSON', ort: 'Schützenfest, hinter dem Zelt', text: 'Junger Mann, alkoholisiert, schläft', zeit: '23:54' },
  rolle: 'Fußstreife zu zweit. Freunde stehen daneben und lachen.',
  schritte: [
    { lage: 'Ein etwa 20-Jähriger liegt auf dem Rücken im Gras, riecht nach Bier und schnarcht. „Lasst ihn pennen, der verträgt nichts“, sagt ein Freund.', werte: {}, frage: 'Was machst du zuerst?', wahl: [
      ['Laut ansprechen, Schmerzreiz setzen, Atemweg prüfen', 2, 'Er brummt und wehrt deine Hand gezielt ab, öffnet die Augen aber nicht. Mit überstrecktem Kopf hört das Schnarchen auf.', 1],
      ['Decke drauf und in einer halben Stunde wiederkommen', 0, 'Rückenlage, Alkohol, Schnarchen: Wenn er erbricht, erstickt er.', 30],
      ['Gleich in die Seitenlage und weiter zur nächsten Person', 1, 'Die Seitenlage schützt ihn. Aber du weißt noch nicht, was ihm fehlt.', 2],
    ]},
    { lage: 'Augen öffnet er nicht, er gibt nur Laute von sich und greift gezielt nach deiner Hand.', werte: { af: '14', sp: '95 %', hf: '92' }, frage: 'Wie hoch ist die GCS?', wahl: [
      ['8 (E1 V2 M5)', 2, 'Augen 1, Laute 2, gezielte Abwehr 5. Mit 8 Punkten ist das ein kritischer Patient, kein Schläfer.', 0],
      ['12, er reagiert ja', 0, 'Rechne nach: 1 + 2 + 5 = 8.', 0],
      ['3, er ist bewusstlos', 0, 'Bei 3 gäbe es gar keine Reaktion. Er wehrt aber gezielt ab.', 0],
    ]},
    { lage: 'Er liegt jetzt auf der Seite, ihr bleibt dabei.', werte: { af: '14', sp: '95 %', hf: '92', rr: '135/80', gcs: '8' }, frage: 'Was suchst du, bevor du „Alkohol“ glaubst?', wahl: [
      ['Blutzucker, Temperatur, Kopf abtasten, Pupillen', 2, 'Blutzucker 88. Am Hinterkopf spürst du eine teigige Schwellung, die Finger sind blutig.', 2],
      ['Einen Alkoholtest', 0, 'Der Wert sagt nichts darüber, was sonst noch los ist.', 2],
      ['Seinen Ausweis', 1, 'Später nützlich, aber keine medizinische Priorität.', 2],
    ]},
    { lage: 'Eine Freundin sagt leise: „Er ist vor einer Stunde die Treppe an der Bühne runtergefallen. Danach ging es ihm aber gut.“', werte: { af: '14', sp: '95 %', hf: '64', rr: '165/85', gcs: '7', bz: '88' }, frage: 'Was denkst du jetzt?', wahl: [
      ['Schädel-Hirn-Trauma mit freiem Intervall, Notarzt sofort', 2, 'Erst gut, dann eingetrübt, der Druck steigt, der Puls fällt: Der Hirndruck nimmt zu.', 1],
      ['Er schläft jetzt tiefer, das ist normal', 0, 'Die GCS fällt und der Puls wird langsamer, während der Druck steigt. Das ist der Cushing-Reflex.', 20],
      ['Er braucht einen Kaffee', 0, 'Er würde ihn einatmen.', 5],
    ]},
    { lage: 'Der Notarzt ist unterwegs. Er würgt.', werte: { af: '10', sp: '91 %', hf: '56', rr: '180/90', gcs: '7', bz: '88' }, frage: 'Worauf konzentrierst du dich?', wahl: [
      ['Atemweg frei halten, absaugen, Sauerstoff, bei Bedarf beatmen', 2, 'Sauerstoffmangel würde das verletzte Gehirn weiter schädigen. Genau diesen Schaden kannst du verhindern.', 2],
      ['Kopf der Wunde wegen fest verbinden', 1, 'Eine Auflage ist in Ordnung, hat jetzt aber keinen Vorrang.', 3],
      ['Auf den Rücken drehen, damit er besser liegt', 0, 'Beim Erbrechen in Rückenlage läuft alles in die Lunge.', 1],
    ]},
  ],
  fazit: 'Alkohol war da, aber nicht die Ursache. Der Unterschied lag in einer Minute gründlicher Untersuchung und einer Freundin, der jemand zugehört hat.',
},
];
