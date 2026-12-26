// Was eine Lektion für deine Rolle bedeutet: [Bereich, im Sanitätsdienst, im Rettungsdienst oder Katastrophenschutz].
// Bereich: san = gehört zum Einstieg, kats = Katastrophenschutz, rd = erst für den Rettungsdienst nötig.
export const BEREICHE = { san: 'Sanitätsdienst', kats: 'Katastrophenschutz', rd: 'Rettungsdienst' };
export const LERNWEGE = {
  san: ['Nur Sanitätsdienst', ['san'], 'Der übliche Einstieg im Ehrenamt. Alles andere bleibt offen und ist als „später“ markiert.'],
  kats: ['Mit Katastrophenschutz', ['san', 'kats'], 'Dazu kommen Großlagen, Betreuung und Gefahrstoffe. Nur der Rettungsdienst ist als „später“ markiert.'],
  alles: ['Alles', ['san', 'kats', 'rd'], 'Der ganze Weg bis zur Vorbereitung auf den Rettungssanitäter.'],
};
export const ROLLEN = {
'malteser-wer': ['san'], 'malteser-bereiche': ['san'], 'malteser-vorort': ['san'], 'malteser-weg': ['san'], 'malteser-alltag': ['san'],

'recht-duerfen': ['san', 'Du wirst an deiner Ausbildung gemessen: Erste Hilfe und Sanitätsausbildung. Im Zweifel nachfordern.', 'Der Maßstab steigt mit der Qualifikation. Medikamente und Zugänge bereitest du vor, andere entscheiden.'],
'recht-schweigen': ['san', 'Einsatzprotokoll der Organisation. Vorsicht bei Kollegen und Bekannten auf dem Fest, die fragen.', 'Rettungsdienstprotokoll, oft digital. Es geht mit in die Klinik und wird Teil der Behandlung.'],
'recht-gefahren': ['san', 'Gedränge, Bühne, Technik, Wetter, Alkohol. Du kennst das Gelände vorher.', 'Straßenverkehr, fremde Wohnungen, jede Lage neu. Du kennst vorher nur das Stichwort.'],
'recht-gewalt': ['san', 'Meist Alkohol und Gruppen. Der Ordnungsdienst ist in der Nähe, klärt vorher den Weg zu ihm.', 'Oft in Wohnungen, zu zweit und ohne Ordnungsdienst. Die Polizei kommt über die Leitstelle.'],
'recht-hygiene': ['san', 'Handschuhe, Händedesinfektion, Liege nach jeder Person abwischen.', 'Zusätzlich das Fahrzeug aufbereiten, auch nach Transporten mit Infektionen.'],

'koerper-skelett': ['san', 'Du beschreibst, wo es wehtut, und weißt, was darunter liegt.', 'Dieselbe Grundlage. In der Prüfung werden die Fachbegriffe erwartet.'],
'koerper-organe': ['san', 'Du ordnest Schmerz und Prellung einem Organ zu und erkennst, wann es gefährlich wird.', 'Dieselbe Grundlage, dazu mehr Krankheitsbilder und die Wahl der Klinik.'],
'koerper-atmung': ['san', 'Du verstehst, warum Haltung, freier Atemweg und Sauerstoff helfen.', 'Dazu kommen Beatmungsgerät und Kapnografie.'],
'koerper-kreislauf': ['san', 'Du verstehst Puls, Blutdruck und blasse Haut. Die EKG-Teile sind Vertiefung.', 'EKG kleben und Rhythmen erkennen gehören zum Alltag.'],
'koerper-nerven': ['san', 'Wichtig sind Bewusstsein, Zucker und Wärme. Säure-Basen-Haushalt ist Vertiefung.', 'Hilft dir, Medikamente und Krankheitsbilder zu verstehen.'],
'koerper-werte': ['san', 'Atmung, Puls, Blutdruck, Sättigung und oft Blutzucker misst du von Hand. Üben lohnt sich.', 'Dieselben Werte am Monitor, laufend und mit EKG. Von Hand messen musst du trotzdem können.'],

'beurteilen-abcde': ['san', 'Dein wichtigstes Werkzeug, vom ersten Dienst an. Du findest die Gefahr und handelst mit einfachen Mitteln.', 'Dasselbe Schema mit mehr Geräten und mehr Maßnahmen je Buchstabe.'],
'beurteilen-anamnese': ['san', 'Du fragst, während du versorgst. Deine Antworten sparen dem Rettungsdienst Zeit.', 'Du fragst gezielter nach, weil davon Medikament und Zielklinik abhängen.'],
'beurteilen-gcs': ['san', 'WASB genügt für den Anfang. Die Zahl der GCS hilft bei der Übergabe.', 'Die GCS wird erhoben, dokumentiert und wiederholt.'],
'beurteilen-uebergabe': ['san', 'Du übergibst an den Rettungsdienst. Kurz, geordnet, mit Uhrzeiten.', 'Du nimmst Übergaben an und gibst selbst in der Klinik weiter.'],

'rea-basis': ['san', 'Musst du sicher können. Drücken, beatmen, AED, bis der Rettungsdienst übernimmt.', 'Dieselbe Basis. Sie bleibt auch im großen Team das Wichtigste.'],
'rea-kinder': ['san', 'Selten, aber möglich: Familienfeste, Schwimmbäder, Umzüge. Der Ablauf muss sitzen.', 'Kindernotfälle kommen häufiger vor, oft mit Notarzt oder Baby-Notarzt.'],
'rea-erweitert': ['rd', 'Gehört nicht zu deinen Aufgaben. Gut zu wissen: Wenn das Team übernimmt, drückst du oft weiter.', 'Du arbeitest im Ablauf mit: Defibrillator, Atemweg, Medikamente anreichen.'],

'atmung-weg': ['san', 'Freimachen, absaugen, Seitenlage, Beatmungsbeutel. Tuben nur, wenn du eingewiesen und freigegeben bist.', 'Larynxtubus vorbereiten und bei der Intubation assistieren.'],
'atmung-sauerstoff': ['san', 'Du gibst Sauerstoff nach den Regeln deiner Gliederung und behältst die Flasche im Blick.', 'Größerer Vorrat im Fahrzeug, Beatmungsgerät und gezieltes Steuern nach Werten.'],
'atmung-ursachen': ['san', 'Du erkennst Atemnot, lagerst richtig, hilfst beim eigenen Spray und forderst früh nach.', 'Dazu kommen Vernebler, CPAP und Medikamente, je nach Team.'],
'kreislauf-acs': ['san', 'Verdacht reicht: Notruf, Ruhe, Oberkörper hoch, AED bereit. Du musst nichts beweisen.', '12-Kanal-EKG, Zugang vorbereiten, Klinik mit Herzkatheter ansteuern.'],
'kreislauf-schock': ['san', 'Früh erkennen, Blutung stillen, lagern, wärmen, nachfordern.', 'Infusion, Medikamente und schneller Transport kommen dazu.'],
'kreislauf-anaphylaxie': ['san', 'Notruf, lagern, beim eigenen Notfallset helfen.', 'Adrenalin aufziehen und anreichen, geben darf es, wer dafür befugt ist.'],
'neuro-schlaganfall': ['san', 'Erkennen, Uhrzeit festhalten, sofort Notruf. Mehr Zeit gewinnst du nirgends.', 'Rascher Transport in eine Stroke Unit mit Voranmeldung.'],
'neuro-krampf': ['san', 'Vor Verletzungen schützen, Zeit stoppen, danach Atemweg sichern.', 'Medikamente zum Beenden des Anfalls vorbereiten.'],
'neuro-zucker': ['san', 'Messen, falls du eingewiesen bist. Wer wach ist und schlucken kann, bekommt Zucker.', 'Glukose in die Vene vorbereiten, wenn Schlucken nicht mehr geht.'],
'neuro-gift': ['san', 'Seltener als gedacht, aber heikel. „Nur betrunken“ ist erst eine Diagnose, wenn anderes ausgeschlossen ist.', 'Mehr Mischvergiftungen in Wohnungen, Gegenmittel über Notarzt oder Notfallsanitäter.'],
'trauma-blutung': ['san', 'Druckverband und Tourniquet musst du beherrschen.', 'Dazu Beckenschlinge, Medikamente und Schockraum.'],
'trauma-kopf': ['san', 'Prellung oder Notfall? Diese Entscheidung triffst du oft. Im Zweifel nachfordern.', 'Ruhigstellung für den Transport und Wahl einer Klinik mit Neurochirurgie.'],
'trauma-knochen': ['san', 'Umgeknickt, geprellt, geschnitten: Alltag. Kühlen, schienen, DMS prüfen.', 'Schmerztherapie vor dem Bewegen und Transport.'],
'trauma-ruhe': ['san', 'Du hilfst mit und hältst zum Beispiel den Kopf. Helmabnahme musst du können.', 'Du leitest die Schritte mit an, weil danach transportiert wird.'],
'trauma-brand': ['san', 'Kleine Verbrennungen kühlen und abdecken, große nur warm halten und nachfordern.', 'Schmerztherapie, Infusion und die Frage nach dem Verbrennungszentrum.'],
'spezial-umwelt': ['san', 'Hitze ist auf Sommerfesten und Läufen dein Hauptthema.', 'Mehr Unterkühlung und Ertrinken, dazu Kühlung während der Fahrt.'],
'spezial-bauch': ['san', 'Warnzeichen erkennen und nachfordern. Eine Geburt ist sehr selten.', 'Gehört zum Alltag, auch mit Transport in die passende Klinik.'],
'spezial-kinder': ['san', 'Beruhigen, Eltern einbeziehen, Warnzeichen erkennen.', 'Dosierung und Material nach Größe vorbereiten.'],
'spezial-psyche': ['san', 'Raum geben, zuhören, nicht allein lassen. Panik kommt auf Veranstaltungen oft vor.', 'Häufiger schwere Krisen und Todesfälle zu Hause, mit Angehörigen im Raum.'],

'san-ablauf': ['san', 'Genau dein Dienst.', 'Hier heißt es Schicht auf der Wache, die Einsätze kommen über die Leitstelle.'],
'san-haeufig': ['san', 'Dein Alltag: viele kleine Fälle und dazwischen selten ein großer.', 'Andere Menschen, andere Probleme. Dafür gibt es eine eigene Lektion im Modul Rettungsdienst.'],
'san-klein': ['san', 'Der größte Teil deiner Arbeit. Du entscheidest mit, wer weiterfeiern kann.', 'Wer 112 gewählt hat, wird häufiger in eine Klinik gebracht.'],
'betreuung-funk': ['san', 'Du funkst mit deiner Einsatzleitung, nicht mit jedem im Netz.', 'Gespräche mit der Leitstelle und Statusmeldungen vom Fahrzeug.'],

'rd-system': ['rd', 'Es reicht zu wissen, wer nach der Nachforderung kommt. Sonderrechte brauchst du nicht.', 'Dein Arbeitsplatz: Fahrzeuge, Besatzung und Fahren mit Blaulicht.'],
'rd-geraete': ['san', 'Gilt auch hier: Nutze nur Geräte, in die du eingewiesen bist, und prüfe sie vor dem Dienst.', 'Dasselbe mit mehr Geräten, jede Schicht nach Checkliste.'],
'rd-haeufig': ['rd', 'Zum Vergleich interessant: So sehen die Einsätze aus, wenn du später weitergehst.', 'Das erwartet dich auf dem Rettungswagen.'],
'rd-assistenz': ['rd', 'Gehört in der Regel nicht zu deinen Aufgaben. Lies es aus Neugier.', 'Eine Kernaufgabe als Rettungssanitäter.'],
'rd-transport': ['san', 'Richtig heben und lagern brauchst du sofort. Fahrt und Zielklinik übernimmt der Rettungsdienst.', 'Tragen über Treppen, Sichern im Fahrzeug, Betreuen während der Fahrt.'],

'kats-system': ['kats', 'Für normale Dienste nicht nötig.', 'Das Fundament: wer zuständig ist und wer dich ruft.'],
'kats-einheiten': ['kats', 'Für normale Dienste nicht nötig. Bei sehr großen Veranstaltungen können Einheiten mithelfen.', 'Du hast einen festen Platz in einer Einheit.'],
'kats-fuehrung': ['kats', 'Klare Aufträge und Rückmeldungen helfen dir in jedem Dienst.', 'Führungsstruktur und Zeichen brauchst du in jeder Lage.'],
'manv-sichtung': ['kats', 'Kann dich auch bei einer Veranstaltung treffen. Dann bist du als Erste vor Ort.', 'Vorsichtung ist eine geübte Aufgabe, an Patientenablage und Behandlungsplatz.'],
'manv-raum': ['kats', 'Wichtig ist die erste Meldung und dass du dich nicht an einer Person festbeißt.', 'Du arbeitest an einer Station und kennst den Weg der Verletzten.'],
'betreuung-dienst': ['kats', 'Selten. Verlorene Kinder und aufgelöste Angehörige gibt es aber auf jedem Fest.', 'Der häufigste Auftrag bei Evakuierungen.'],
'betreuung-cbrn': ['kats', 'Eine Regel genügt: Abstand halten, absperren, melden.', 'Grundausbildung und Schutzkleidung kommen dazu.'],
};
