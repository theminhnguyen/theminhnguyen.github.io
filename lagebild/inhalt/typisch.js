// Typische Fälle. Aufbau: [Name, Einordnung, was du siehst, was du machst, wann du nachforderst]
export const TYPISCH = {
san: [
  ['Blase, Schürfwunde, Schnitt', 'sehr häufig', 'Neue Schuhe, Scherben, ein Sturz auf Kies. Oft kommt die Person selbst zu euch.', 'Handschuhe, spülen, abdecken. Nach Tetanus fragen. Blasen geschlossen lassen und polstern.', 'Tiefe oder klaffende Wunde, Taubheit, Fremdkörper oder eine Blutung, die nicht steht.'],
  ['Umgeknickt oder gestürzt', 'sehr häufig', 'Schwellung am Knöchel, Schmerz beim Auftreten.', 'Hinsetzen, hochlagern, kühlen, Druckverband. Durchblutung, Motorik und Sensibilität prüfen.', 'Fehlstellung, offene Wunde am Bruch, Kribbeln, keine vier Schritte möglich.'],
  ['Kopfschmerz', 'häufig', 'Laute Musik, wenig getrunken, zu viel Sonne.', 'Schatten, Ruhe, Wasser. Werte messen und nachfragen, wie es begann. Keine Tabletten abgeben.', 'Schlagartig wie nie zuvor, Fieber mit steifem Nacken, Ausfälle, Sturz auf den Kopf.'],
  ['Kreislauf und kurze Ohnmacht', 'häufig', 'Blass, kaltschweißig, „mir wird schwarz“. Langes Stehen, Gedränge, Hitze.', 'Hinlegen, Beine hoch, Luft schaffen. Puls, Blutdruck, Blutzucker. Fragen, ob beim Fallen etwas verletzt wurde.', 'Wird nicht rasch klar, Brustschmerz, Atemnot, Ohnmacht bei Belastung, Herzerkrankung.'],
  ['Insektenstich und Zecke', 'häufig im Sommer', 'Rötung, Schwellung, Juckreiz.', 'Stachel zügig entfernen, kühlen. Zecke gerade herausziehen und das Datum notieren lassen.', 'Stich in Mund oder Rachen, Quaddeln am ganzen Körper, Heiserkeit, Atemnot, Schwindel.'],
  ['Übelkeit und Bauchschmerz', 'häufig', 'Falsch gegessen, Alkohol, Infekt.', 'Bequem lagern, Beutel reichen, fragen: seit wann, wo genau, schwanger?', 'Harter Bauch, Blut, starker Schmerz, Schwangerschaft, Kreislauf wird schwach.'],
  ['Zu viel Alkohol', 'seltener als gedacht, aber heikel', 'Lallen, Erbrechen, schläfrig. Freunde sagen: „Der hat nur getrunken.“', 'Ansprechen, Werte und Blutzucker messen, Kopf abtasten, warm halten. Nicht allein lassen. Schläfrig, aber normale Atmung: Seitenlage, wenn kein Unfall im Spiel ist.', 'Nicht richtig erweckbar, auffällige Atmung, Kopfverletzung, unterkühlt, andere Drogen, sehr jung.'],
  ['Hitze', 'je nach Wetter', 'Kopfschmerz, Schwindel, Krämpfe, viel geschwitzt.', 'Schatten, hinlegen, Kleidung öffnen, kühlen, trinken lassen, wenn die Person klar ist.', 'Verwirrt oder nicht ansprechbar: Hitzschlag. Sofort kräftig kühlen und Notruf.'],
  ['Kopf gestoßen', 'regelmäßig', 'Platzwunde, viel Blut, oft wenig dahinter.', 'Wunde abdrücken, nach Erinnerung und Übelkeit fragen, Pupillen und GCS prüfen, wiederholen.', 'Bewusstlos gewesen, Erinnerungslücke, wiederholtes Erbrechen, Blutverdünner, wird schläfriger.'],
  ['Panik und schnelles Atmen', 'regelmäßig', 'Kribbeln in den Händen, Angst, Enge im Gedränge.', 'Raus aus der Menge, ruhig sprechen, langsam ausatmen lassen. Erst messen, dann beruhigen.', 'Niedrige Sättigung, Brustschmerz, erste Attacke im Leben, keine Besserung.'],
  ['Brustschmerz oder Atemnot', 'selten, jedes Mal ernst', 'Druck auf der Brust, kalter Schweiß, ringt nach Luft.', 'Notruf sofort. Hinsetzen lassen, beruhigen, Werte messen, AED holen.', 'Immer.'],
  ['Kreislaufstillstand', 'sehr selten', 'Reagiert nicht, atmet nicht normal.', 'Notruf, drücken, AED. Alles andere kann warten.', 'Immer und sofort.'],
],
rd: [
  ['Sturz im Alter', 'Wohnung oder Pflegeheim', 'Schmerz an Hüfte oder Handgelenk, liegt manchmal schon lange.', 'Ursache des Sturzes suchen, Schmerz behandeln lassen, schonend umlagern, wärmen.', 'Gerinnungshemmer, Bewusstsein, Auskühlung. Warum ist die Person gefallen?'],
  ['Brustschmerz', 'zu Hause oder unterwegs', 'Druck, Schweiß, Angst.', '12-Kanal-EKG in den ersten zehn Minuten, Zugang vorbereiten, Klinik mit Herzkatheter anmelden.', 'Das EKG kann am Anfang unauffällig sein.'],
  ['Atemnot', 'COPD, Asthma, Herzschwäche', 'Sitzt aufrecht, spricht in Wortfetzen.', 'Aufrecht lagern, Sauerstoff nach Zielwert, Vernebler oder CPAP vorbereiten.', 'Wer müde wird, wird nicht besser, sondern erschöpft.'],
  ['Schlaganfall', 'zählt gegen die Uhr', 'Hängender Mundwinkel, Arm sinkt ab, Sprache verwaschen.', 'BE-FAST, Blutzucker, Zeitpunkt „zuletzt gesund gesehen“, Voranmeldung in der Stroke Unit.', 'Angehörige oder ihre Telefonnummer mitnehmen.'],
  ['Krampfanfall oder Unterzucker', 'oft vorbei, wenn ihr eintrefft', 'Verwirrt, müde, Zungenbiss oder kaltschweißig.', 'Atemweg, Blutzucker, Medikamente vorbereiten, falls es weitergeht.', 'Erster Anfall, Dauer über fünf Minuten, wacht nicht auf.'],
  ['Psychische Krise', 'Ruhe statt Tempo', 'Angst, Verzweiflung, Suizidgedanken, manchmal Alkohol.', 'Eine Person spricht. Zuhören, Sicherheit schaffen, offen nachfragen.', 'Eigenschutz. Körperliche Ursachen ausschließen.'],
  ['Hilflose Person', 'das Stichwort sagt fast nichts', 'Hinter der Tür kann alles sein: gestürzt, betrunken, bewusstlos oder nur einsam.', 'Offen bleiben, xABCDE, Umfeld ansehen.', 'Manchmal ist die Lösung ein Anruf bei der Tochter und keine Klinik.'],
  ['Krankentransport', 'planbar und oft unterschätzt', 'Dialyse, Entlassung, Verlegung.', 'Tragen, sichern, Unterlagen prüfen, unterwegs da sein.', 'Für viele Menschen bist du an diesem Tag das längste Gespräch.'],
],
};

// Übung „Nachmittag auf dem Stadtfest“: [Lage, 0 = selbst versorgen | 1 = Rettungsdienst rufen, Begründung, Lektion]
export const STREIFE = [
  ['Frau, 31. Blase an der Ferse, neue Sandalen. Sonst geht es ihr gut.', 0, 'Polstern, abdecken, fertig. So sieht ein großer Teil deiner Arbeit aus.', 'san-klein'],
  ['Kind, 8, auf Kies gefallen. Knie aufgeschürft, läuft normal, weint.', 0, 'Spülen, abdecken, trösten. Eltern an den Tetanusschutz erinnern.', 'trauma-knochen'],
  ['Mann, 24, umgeknickt. Knöchel geschwollen, kann auftreten, Gefühl und Farbe normal.', 0, 'Kühlen, Druckverband, hochlagern. Wird es schlimmer, soll er zum Arzt.', 'trauma-knochen'],
  ['Frau, 19, nach zwei Stunden in der Sonne kurz schwindlig. Im Schatten liegend geht es ihr schnell besser. Werte normal.', 0, 'Klarer Auslöser, rasche Erholung. Trinken lassen, beobachten, nicht allein weiterschicken.', 'neuro-krampf'],
  ['Mann, 45, Wespenstich am Unterarm. Rötung nur um den Stich, keine Beschwerden.', 0, 'Örtliche Reaktion. Kühlen und sagen, bei welchen Zeichen er wiederkommen soll.', 'kreislauf-anaphylaxie'],
  ['Frau, 38, Kopfschmerz seit dem Mittag. Hat kaum getrunken. Kein Fieber, klar im Kopf, Werte normal.', 0, 'Ruhe, Schatten, Wasser. Tabletten gibst du nicht ab. Kommt sie wieder, denkst du neu nach.', 'san-klein'],
  ['Junge, 12, Nasenbluten seit fünf Minuten. Keine Verletzung, keine Medikamente.', 0, 'Nach vorn beugen, zehn Minuten fest zudrücken. Erst wenn es nicht steht, geht es weiter.', 'san-klein'],
  ['Mann, 27, Zecke in der Kniekehle, seit heute früh. Keine Rötung.', 0, 'Gerade herausziehen, Datum notieren. Bei wandernder Rötung zum Arzt.', 'san-klein'],
  ['Mann, 58, sitzt blass auf einer Bank, reibt sich die Brust. „Ist bestimmt der Magen.“ Er schwitzt kalt.', 1, 'Brustdruck und kalter Schweiß reichen für den Verdacht auf einen Herzinfarkt.', 'kreislauf-acs'],
  ['Jugendliche, 16, hat getrunken. Öffnet die Augen nur auf Schmerzreiz. Die Freunde wollen sie heimtragen.', 1, 'Nicht richtig erweckbar ist ein Notfall. Atemweg sichern, Blutzucker, Wärme.', 'neuro-gift'],
  ['Frau, 24, Wespenstich am Arm. Jetzt Quaddeln am Bauch und heisere Stimme.', 1, 'Die Reaktion hat den ganzen Körper erreicht. Das ist eine Anaphylaxie.', 'kreislauf-anaphylaxie'],
  ['Mann, 71, gestolpert, kleine Platzwunde an der Stirn. Er nimmt einen Blutverdünner und wirkt müde.', 1, 'Blutverdünner und Müdigkeit nach einem Kopfstoß: Eine Hirnblutung ist möglich.', 'trauma-kopf'],
  ['Läufer, 34, im Zielbereich. Heiß, verwirrt, torkelt.', 1, 'Hitze und Verwirrtheit bedeuten Hitzschlag. Sofort kühlen, während jemand anruft.', 'spezial-umwelt'],
  ['Frau, 66, findet plötzlich keine Worte. Nach zehn Minuten ist alles wieder normal.', 1, 'Auch wenn es vorbei ist: Eine TIA ist der Vorbote eines Schlaganfalls.', 'neuro-schlaganfall'],
  ['Mann, 22, bricht beim Fußballturnier im Sprint zusammen. Nach zwanzig Sekunden wieder wach.', 1, 'Ohnmacht unter Belastung kann vom Herzen kommen. Das klärt eine Klinik.', 'neuro-krampf'],
  ['Mann, 40, Schnitt an der Hand. Zwei Finger fühlen sich taub an.', 1, 'Taubheit spricht für einen verletzten Nerv. Verbinden, die Wunde muss in der Klinik versorgt werden.', 'trauma-knochen'],
];
