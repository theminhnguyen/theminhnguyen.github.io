// Schreibweise der Lektionstexte: siehe text.js (## Überschrift, - Liste, | Tabelle |, !! Merke, ?? Frage :: Antwort, @@ Abbildung)
// Fragen: [Frage, [richtige Antworten], [falsche Antworten], Erklärung]   Karten: [Vorderseite, Rückseite]
export default [
{
  id: 'malteser', titel: 'Die Malteser', kurz: 'Wer sie sind, wie du reinkommst und wohin die Ausbildung führt',
  lektionen: [
  {
    id: 'malteser-wer', titel: 'Wer die Malteser sind', min: 5,
    text: `
Der Malteser Hilfsdienst ist eine katholische Hilfsorganisation. Gegründet wurde er 1953 vom Malteserorden und dem Deutschen Caritasverband. Die Wurzeln des Ordens reichen ins 11. Jahrhundert zurück, zu einem Pilgerhospital in Jerusalem. Der Leitsatz „Tuitio fidei et obsequium pauperum“ wird meist übersetzt mit „Bezeugung des Glaubens und Hilfe den Bedürftigen“.

## Zwei Welten unter einem Zeichen
- **Malteser Hilfsdienst e. V.** ist der Verein. Hier findet das Ehrenamt statt: Sanitätsdienst, Katastrophenschutz, Besuchsdienste, Hospizarbeit, Jugend, Ausbildung.
- **Die gemeinnützigen Gesellschaften** beschäftigen Hauptamtliche, etwa im Rettungsdienst, im Hausnotruf oder in der Pflege.

Deshalb kann es sein, dass auf dem Rettungswagen eine Hauptamtliche und ein Ehrenamtlicher nebeneinander sitzen, die formal zu verschiedenen Teilen gehören.

## Wo die Malteser im System stehen
Die Malteser sind eine von mehreren anerkannten Hilfsorganisationen, neben Rotem Kreuz, Johannitern, Arbeiter-Samariter-Bund und DLRG. Dazu kommen Feuerwehr und Technisches Hilfswerk (THW). Wer in deiner Stadt was macht, ist historisch gewachsen und vertraglich geregelt.

| Bereich | Wer beauftragt | Typische Aufgabe |
| Sanitätsdienst | Veranstalter | Konzert, Karneval, Sportfest absichern |
| Rettungsdienst | Stadt oder Kreis | Notfallrettung und Krankentransport, rund um die Uhr |
| Katastrophenschutz | Land, Kreis, Bund | Große Schadenslagen, Evakuierungen, Betreuung |

## Muss ich katholisch sein?
Nein. Die Malteser nehmen Menschen unabhängig von der Religion auf. Erwartet wird, dass du das christliche Profil respektierst. Wie stark es im Alltag spürbar ist, zum Beispiel durch eine Andacht oder die Romwallfahrt, unterscheidet sich je nach Gliederung. Frag beim Kennenlernen einfach danach.

!! Sanitätsdienst, Rettungsdienst und Katastrophenschutz sind drei verschiedene Systeme mit eigenen Auftraggebern, Regeln und Qualifikationen. Im Ehrenamt startest du meistens im Sanitätsdienst oder Katastrophenschutz, nicht direkt auf dem Rettungswagen.`,
    fragen: [
      ['Wer beauftragt den Sanitätsdienst bei einem Stadtfest?', ['Der Veranstalter'], ['Das Bundesamt für Bevölkerungsschutz', 'Die Krankenkassen', 'Die Polizei'], 'Sanitätsdienst wird vom Veranstalter bestellt, oft weil die Stadt ihn in der Genehmigung verlangt. Der Rettungsdienst ist dagegen eine öffentliche Aufgabe von Stadt oder Kreis.'],
      ['Welche Aussagen zu den Maltesern stimmen?', ['Der Verein trägt das Ehrenamt', 'Der Hilfsdienst wurde 1953 gegründet'], ['Nur Katholiken dürfen mitmachen', 'Die Malteser sind eine Behörde'], 'Der e. V. trägt das Ehrenamt, gegründet 1953 von Malteserorden und Caritas. Die Religion ist kein Ausschlussgrund.'],
    ],
    karten: [
      ['Drei Einsatzbereiche und ihre Auftraggeber', 'Sanitätsdienst: Veranstalter. Rettungsdienst: Stadt oder Kreis. Katastrophenschutz: Land, Kreis, Bund.'],
      ['Wofür steht „Tuitio fidei et obsequium pauperum“?', 'Bezeugung des Glaubens und Hilfe den Bedürftigen, der Leitsatz der Malteser.'],
    ],
  },
  {
    id: 'malteser-bereiche', titel: 'Sanitätsdienst oder Rettungsdienst?', min: 6,
    text: `
Beides klingt ähnlich, und auf beiden Jacken kann Malteser stehen. Es sind aber zwei verschiedene Aufgaben. Im Ehrenamt fängst du fast immer im **Sanitätsdienst** an.

## Kurz gesagt
- **Sanitätsdienst**: Du bist schon da, bevor etwas passiert. Du sicherst eine Veranstaltung ab, versorgst vor Ort und holst bei Bedarf den Rettungsdienst.
- **Rettungsdienst**: Du wirst gerufen, wenn etwas passiert ist. Du behandelst und bringst Menschen in die Klinik, rund um die Uhr.

## Im Vergleich
| | Sanitätsdienst | Rettungsdienst |
| Auftrag | vom Veranstalter, oft weil die Behörde es verlangt | gesetzliche Aufgabe von Kreis oder kreisfreier Stadt |
| Zeit | geplanter Termin | Schichten, Tag und Nacht |
| Ort | Fest, Konzert, Sport | Wohnung, Straße, Pflegeheim |
| Alarm | Streife, Zuruf, Funk | Leitstelle über 112 |
| Typisch | Blasen, Kreislauf, Schnittwunden, Alkohol | Atemnot, Brustschmerz, Stürze, Krankentransport |
| Ausbildung | Einsatzsanitäter, meist 80 UE und Praktikum | Rettungssanitäter, mindestens 520 Stunden |
| Transport | in der Regel nicht | ja |
| Ende | Übergabe an den Rettungsdienst oder Entlassung vor Ort | Übergabe in der Klinik |

## Derselbe Notfall, zwei Rollen
Auf einem Konzert bekommt ein Mann starke Brustschmerzen.

@@ staffel

1. **Du auf Streife**: erkennst den Verdacht, forderst sofort nach, beruhigst, lagerst, misst Werte, hältst den AED bereit.
2. **Du weist ein**: Jemand holt den Rettungswagen an der Zufahrt ab.
3. **Übergabe**: Was ist passiert, seit wann, welche Werte, was habt ihr getan?
4. **Der Rettungsdienst**: schreibt ein EKG, gibt Medikamente, wählt die Klinik und fährt.
5. **Du**: füllst auf, dokumentierst und bist wieder einsatzbereit.

Dein Teil ist nicht die kleinere Version. Die ersten Minuten hat nur, wer schon da ist.

## Was in beiden gleich ist
xABCDE, Wiederbelebung, Hygiene, Schweigepflicht, Übergabe und Teamarbeit. Alles, was du im Sanitätsdienst lernst, nimmst du mit, falls du später weitergehst.

?? Auf dem Fest stand ein Rettungswagen der Malteser. War das Rettungsdienst? :: Nicht unbedingt. Bei größeren Veranstaltungen gehören Kranken- oder Rettungswagen zum Sanitätsdienst vor Ort. Die Besatzung braucht dann trotzdem eine Ausbildung aus dem Rettungsdienst. Ob und wohin transportiert wird, geschieht in Absprache mit der Leitstelle.

?? Kann ich ehrenamtlich im Rettungsdienst mitfahren? :: Mancherorts ja, etwa zur Verstärkung oder als dritte Person im Praktikum. Für einen festen Platz auf dem Rettungswagen brauchst du in der Regel mindestens den Rettungssanitäter. Ob eine Gliederung das anbietet, ist sehr verschieden. In Dormagen gibt es diese Möglichkeit, mehr dazu in der nächsten Lektion.

?? Warum heißt es im Katastrophenschutz auch Sanitätsdienst? :: Dort ist damit eine Einheit gemeint, die bei vielen Verletzten Behandlungsplätze aufbaut. Die Menschen sind oft dieselben wie bei Veranstaltungen, der Auftrag kommt aber von Kreis, Land oder Bund.

## So hilft dir die App dabei
Unter dem Titel jeder Fachlektion steht, was das Thema im Sanitätsdienst bedeutet und was erst im Rettungsdienst dazukommt. Auf der Startseite wählst du deinen **Lernweg**. Voreingestellt ist der Sanitätsdienst.

!! Sanitätsdienst: da sein, erkennen, erstversorgen, übergeben. Rettungsdienst: anfahren, behandeln, transportieren.`,
    fragen: [
      ['Was ist im Sanitätsdienst in der Regel nicht deine Aufgabe?', ['Patienten in die Klinik fahren'], ['Den Rettungsdienst nachfordern', 'Eine Übergabe machen', 'Vitalwerte messen'], 'Den Transport übernimmt in der Regel der Rettungsdienst. Du versorgst bis zu seinem Eintreffen und übergibst.'],
      ['Wer trägt den Rettungsdienst?', ['Kreise und kreisfreie Städte'], ['Der Veranstalter', 'Die Malteser allein', 'Jede Klinik für sich'], 'Der Rettungsdienst ist eine öffentliche Aufgabe. Organisationen wie die Malteser können damit beauftragt werden.'],
      ['Was stimmt für deinen Einstieg als ehrenamtliche Person?', ['Üblich ist der Sanitätsdienst als Einsatzsanitäter', 'Das Gelernte zählt auch später im Rettungsdienst'], ['Du brauchst zuerst 520 Stunden Ausbildung', 'Du fährst ab dem ersten Tag mit Blaulicht'], 'Die 520 Stunden gelten für den Rettungssanitäter. Für den Sanitätsdienst reicht zunächst der Einsatzsanitäter.'],
    ],
    karten: [
      ['Sanitätsdienst und Rettungsdienst in je vier Worten', 'Sanitätsdienst: da sein, erkennen, erstversorgen, übergeben. Rettungsdienst: gerufen werden, anfahren, behandeln, transportieren.'],
      ['Wer beauftragt Sanitätsdienst und Rettungsdienst?', 'Sanitätsdienst: der Veranstalter. Rettungsdienst: Kreis oder kreisfreie Stadt als gesetzliche Aufgabe.'],
      ['Welche Ausbildung für welchen Bereich?', 'Sanitätsdienst: Einsatzsanitäter, meist 80 UE. Rettungsdienst: Rettungssanitäter, mindestens 520 Stunden.'],
    ],
  },
  {
    id: 'malteser-vorort', titel: 'Vor Ort: Dormagen und Zons', min: 5,
    text: `
Die Malteser in Dormagen gibt es seit 1968. Ihre Dienststelle liegt seit 1974 in der **Zonser Altstadt**. Die Gruppe hat rund 50 Mitglieder und arbeitet rein ehrenamtlich.

## Was die Gruppe macht
- **Sanitätsdienst** auf Stadtfesten, Kulturveranstaltungen und Sportevents, meist am Wochenende, auch im nahen Umkreis
- **Katastrophenschutz**: Sanitätsdienst, Betreuung, Technik, Verpflegung, Führung
- **Rettungsdienst**: ehrenamtliche Unterstützung der Stadt am Wochenende
- **Erste-Hilfe-Kurse** und Schulsanitätsdienst am Norbert-Gymnasium in Knechtsteden
- **Jugendarbeit** und Aufgaben im Hintergrund: Material, Fahrzeuge, Funk, Verwaltung, IT

In den regelmäßigen Gruppenstunden geht es um Austausch, Fortbildung und Materialpflege. Die Ausbildung ist nach eigenen Angaben kostenlos.

## Sanitätsdienst und Rettungsdienst in Dormagen
| | Sanitätsdienst | Rettungsdienst |
| Zuständig | der Veranstalter | Stadt mit ihrer Feuerwehr |
| Malteser | eigener Dienst | helfen im Ehrenamt mit |
| Wann | bei Festen und Sport | am Wochenende, auch Silvester und Karneval |
| Wo | direkt am Fest | Wache Kieler Straße |
| Für wen | von Erster Hilfe aufwärts | mit eigener Ausbildung dafür |

Am Wochenende besetzen die Ehrenamtlichen regelmäßig einen **städtischen** Rettungswagen. Bei großen oder langen Einsätzen kommt ihr eigener dazu.

Der Einstieg über den Sanitätsdienst ist hier also keine Sackgasse. Wer sich weiter ausbilden lässt, kann in derselben Gruppe auch im Rettungsdienst mitarbeiten.

?? Wie oft fahren die Ehrenamtlichen den Rettungswagen? :: Die Feuerwehr schreibt: alle zwei Wochen samstags. Die Malteser schreiben: am Wochenende regelmäßig. Frag nach dem aktuellen Plan.

?? In Zons steht auch ein Krankenwagen. Was hat es damit auf sich? :: Die Stadt hat den Krankentransport ab 2026 an die Malteser vergeben. Laut Fachpresse startete der Krankentransportwagen am 2. Januar 2026 in Zons und fährt wochentags von 7 bis 17 Uhr. Das ist Krankentransport im Auftrag der Stadt, kein Sanitätsdienst. Ob auch Ehrenamtliche mitfahren, steht dort nicht.

?? Warum die Kieler Straße und nicht Zons? :: Bis zur Jahrtausendwende rückte der Rettungswagen der Malteser am Wochenende aus der Zonser Altstadt aus. Seitdem arbeiten sie mit der Feuerwehr zusammen und fahren von der Hauptwache.

## Was hier besonders wichtig ist
- **Feste in der Altstadt**: enge Wege, viele Menschen. Kläre Zufahrt und Treffpunkt, bevor es voll wird.
- **Rhein und Badeseen**: Strömung und kaltes Wasser. Rettung aus dem Wasser macht die DLRG, du bleibst am Ufer.
- **Chemiestandort**: Abstand, Windrichtung und GAMS-Regel lohnen sich hier besonders.

## So erreichst du sie
Malteser Hilfsdienst Dormagen, Rheinstraße 20a, 41541 Dormagen
Telefon 02133 44304
E-Mail info.dormagen@malteser.org

Tag und Uhrzeit der Gruppenstunde stehen nicht auf den gelesenen Webseiten. Frag danach und ob du einmal zuschauen darfst.

!! In Dormagen kannst du mit dem Sanitätsdienst anfangen und später in derselben Gruppe in den Rettungsdienst hineinwachsen.`,
    fragen: [
      ['Wer führt den Rettungsdienst in Dormagen durch?', ['Die Stadt mit ihrer Feuerwehr'], ['Die Malteser allein', 'Der Veranstalter', 'Die DLRG'], 'Die Malteser unterstützen mit ehrenamtlichen Kräften und besetzen am Wochenende regelmäßig einen städtischen Rettungswagen.'],
      ['Was gehört zu den Aufgaben der Dormagener Malteser?', ['Sanitätsdienst bei Veranstaltungen', 'Katastrophenschutz'], ['Brandbekämpfung', 'Wasserrettung am Straberger See'], 'Für Brände ist die Feuerwehr da, für die Wasserrettung die DLRG.'],
    ],
    karten: [
      ['Wo sitzt die Dienststelle der Malteser Dormagen?', 'In der Zonser Altstadt, Rheinstraße 20a.'],
      ['Wo fahren die Malteser in Dormagen ehrenamtlich Rettungswagen?', 'Am Wochenende auf einem städtischen Rettungswagen, von der Feuer- und Rettungswache Kieler Straße.'],
    ],
  },
  {
    id: 'malteser-weg', titel: 'Der Ausbildungsweg', min: 7,
    text: `
Die Ausbildung ist gestuft. Du kannst auf jeder Stufe bleiben, und jede ist für sich nützlich. Eine Unterrichtseinheit (UE) dauert 45 Minuten.

@@ weg

## Stufe 1: Malteser Grundausbildung
Vier Module, die alle Aktiven machen:
- Willkommen bei den Maltesern (6 UE)
- Erste Hilfe (9 UE)
- Als Malteser helfen (6 UE)
- Unterstützen in Notlagen (4 UE)

## Stufe 2: Grundausbildung Katastrophenschutz
Etwa 16 UE: Aufbau des Bevölkerungsschutzes, Verhalten im Einsatz, Organisation, Sicherheit. Die CBRN-Grundausbildung (chemische, biologische, radiologische, nukleare Gefahren) ist ein weiterer Teil. Pflicht ist sie für Helfende auf Bundesfahrzeugen und für Führungskräfte ab der Gruppenführung.

## Stufe 3: Einsatzsanitäter
Die erste echte notfallmedizinische Qualifikation bei den Maltesern. Die meisten Standorte nennen **80 UE** Theorie und Praxis plus Praktikum, einzelne deutlich mehr. Je nach Standort musst du 17 oder 18 sein, einen aktuellen Erste-Hilfe-Kurs haben und ein Führungszeugnis vorlegen. Am Ende steht eine Prüfung.

## Stufe 4: Rettungshelfer und Rettungssanitäter
| | Rettungshelfer NRW | Rettungssanitäter |
| Gesamt | 160 Stunden | mindestens 520 Stunden |
| Schule | 80 UE | 240 UE (in NRW) |
| Klinik | keine | 80 Stunden (in NRW) |
| Rettungswache | 80 Stunden | 160 Stunden |
| Abschluss | Prüfung | Abschlusslehrgang 40 UE und staatliche Prüfung |

Die 520 Stunden gelten bundesweit als Empfehlung. Wie sie verteilt sind, regelt jedes Land selbst. Manche Länder rechnen mit je 160 Stunden für Schule, Klinik und Wache.

?? Wo steht der Notfallsanitäter? :: Das ist ein eigener Beruf mit dreijähriger Vollzeitausbildung und Staatsexamen. Notfallsanitäterinnen und Notfallsanitäter führen auf dem Rettungswagen das Team und dürfen unter bestimmten Bedingungen auch invasive Maßnahmen eigenverantwortlich durchführen (§ 2a NotSanG). Im Ehrenamt ist diese Qualifikation selten der Einstieg.

## Danach
Neben der Medizin gibt es weitere Wege: Betreuungsdienst, Technik und Sicherheit, Sprechfunk, psychosoziale Notfallversorgung, Führung (Trupp, Gruppe, Zug) und die Ausbildung anderer. Einmal gelernt reicht nicht: Regelmäßige Fortbildung ist Pflicht. Im Rettungsdienst in NRW sind es mindestens 30 Stunden pro Jahr.

## Was du für den Rettungssanitäter in NRW vorlegst
- Ausweis und ärztliches Attest, höchstens drei Monate alt
- Hauptschulabschluss, gleichwertige Schulbildung oder abgeschlossene Berufsausbildung
- Führungszeugnis oder eidesstattliche Versicherung
- Deutsch mindestens B2, falls der Abschluss aus dem Ausland stammt

Bis zu 30 Prozent der Theorie dürfen als Live-Unterricht online stattfinden.

!! Verordnungen ändern sich. Die Angaben hier entsprechen der Fassung für NRW, die seit dem 2. Dezember 2026 gilt. Andere Länder haben eigene Regeln.`,
    fragen: [
      ['Wie viele Stunden umfasst die Ausbildung zum Rettungssanitäter mindestens?', ['520'], ['80', '160', '4600'], '520 Stunden sind der bundesweit übliche Mindestumfang. 80 UE hat typischerweise der Einsatzsanitäter, 160 Stunden der Rettungshelfer NRW.'],
      ['Was ist bei den Maltesern die erste notfallmedizinische Qualifikation nach der Ersten Hilfe?', ['Einsatzsanitäter'], ['Notfallsanitäter', 'Gruppenführer', 'Rettungssanitäter'], 'Der Einsatzsanitäter baut direkt auf der Ersten Hilfe auf. Rettungshelfer und Rettungssanitäter sind die nächsten Stufen.'],
      ['Für wen ist die CBRN-Grundausbildung verpflichtend?', ['Helfende auf Bundesfahrzeugen', 'Führungskräfte ab Gruppenführung'], ['Alle im Sanitätsdienst', 'Nur Ärztinnen und Ärzte'], 'Empfohlen wird sie allen, Pflicht ist sie nur für diese beiden Gruppen.'],
    ],
    karten: [
      ['Aufteilung der 520 Stunden beim Rettungssanitäter (NRW)', '240 UE Schule, 80 Stunden Klinik, 160 Stunden Rettungswache, 40 UE Abschlusslehrgang mit Prüfung.'],
      ['Umfang Einsatzsanitäter', 'Meist 80 UE plus Praktikum und Prüfung.'],
      ['Umfang Rettungshelfer NRW', '160 Stunden: 80 UE Schule und 80 Stunden Rettungswache.'],
    ],
  },
  {
    id: 'malteser-alltag', titel: 'Wie sich das Ehrenamt anfühlt', min: 5,
    text: `
Filme zeigen Blaulicht. Der Alltag besteht zu einem großen Teil aus Warten, Aufbauen, Aufräumen, Üben und Reden. Wer das weiß, wird seltener enttäuscht.

## Ein typischer Monat
- Ein bis vier **Gruppenabende** mit Fortbildung, Materialpflege und Organisation
- Ein oder zwei **Dienste** am Wochenende, je nach Saison, oft sechs bis zwölf Stunden
- Gelegentlich eine **Übung** oder ein Lehrgang über ein ganzes Wochenende
- Im Katastrophenschutz: selten, aber dann unangekündigt, ein **Alarm**

## Was du wirklich siehst
Im Sanitätsdienst sind Blasen, Kreislaufschwäche, Schnittwunden, Alkohol und verstauchte Knöchel die Regel. Ein Kreislaufstillstand kommt vor, aber selten. Gerade deshalb wird er so oft geübt: Er muss sitzen, ohne dass du Routine darin hast.

Im Katastrophenschutz sind Evakuierungen bei Bombenentschärfungen, Stromausfälle, Hochwasser und die Betreuung vieler Menschen typischer als eingestürzte Häuser.

## Was belastend sein kann
- Leid, Tod, Gerüche, hilflose Angehörige
- Aggression, meist im Zusammenhang mit Alkohol
- Das Gefühl, nicht genug getan zu haben
- Zeitkonflikte mit Familie und Beruf

Dafür gibt es Einsatznachsorge. Sich Unterstützung zu holen ist professionell und wird erwartet.

## Was es dir geben kann
Handlungssicherheit, ein Team, das sich aufeinander verlässt, Einblick in Welten außerhalb deines Berufs und die Erfahrung, in chaotischen Momenten ruhig zu bleiben.

?? Bekomme ich für Einsätze frei? :: Für Einsätze im Katastrophenschutz sehen die Landesgesetze eine Freistellung vor, wenn du offiziell angefordert wirst. Der Arbeitgeber zahlt weiter und kann sich das Geld erstatten lassen. In NRW steht das im BHKG. Für normale Sanitätsdienste gilt das nicht: Sie laufen in deiner Freizeit.

!! Achte beim Lernen darauf, was dich neugierig macht und was dich eher abstößt. Am Ende jeder Lektion kannst du das festhalten. Daraus entsteht unter „Für mich“ dein persönliches Lagebild.`,
    fragen: [
      ['Was ist im Sanitätsdienst am häufigsten?', ['Kleinere Verletzungen, Kreislaufprobleme und Alkohol'], ['Kreislaufstillstände', 'Schwere Verkehrsunfälle', 'Vergiftungen durch Chemikalien'], 'Der Alltag ist meist undramatisch. Der seltene schwere Notfall muss trotzdem sicher beherrscht werden.'],
      ['Wann gilt typischerweise eine gesetzliche Freistellung vom Arbeitgeber?', ['Bei einer offiziellen Anforderung im Katastrophenschutz'], ['Bei jedem Sanitätsdienst', 'Bei jedem Gruppenabend', 'Nie'], 'Die Landesgesetze regeln die Freistellung für angeforderte Einsätze im Katastrophenschutz, nicht für reguläre Sanitätsdienste.'],
    ],
    karten: [['Warum wird die Reanimation so oft geübt, obwohl sie selten ist?', 'Weil sie ohne Einsatzroutine sofort und fehlerfrei funktionieren muss.']],
  },
  ],
},
{
  id: 'recht', titel: 'Recht und Eigenschutz', kurz: 'Was du darfst, was du musst und wie du gesund bleibst',
  lektionen: [
  {
    id: 'recht-duerfen', titel: 'Was du darfst und was du musst', min: 7,
    text: `
Fast jede Behandlung greift rechtlich in die körperliche Unversehrtheit ein. Erlaubt ist sie, weil die betroffene Person einwilligt.

## Einwilligung
- **Ausdrücklich**: „Ja, bitte helfen Sie mir.“
- **Schlüssig**: Die Person hält dir den Arm zum Blutdruckmessen hin.
- **Mutmaßlich**: Eine bewusstlose Person kann nicht antworten. Du darfst tun, was sie vermutlich wollen würde, also vor allem lebensrettende Maßnahmen.

Wirksam ist eine Einwilligung nur, wenn die Person versteht, worum es geht. Dazu gehört eine kurze Aufklärung: Was machst du, warum, welche Risiken gibt es?

## Wenn jemand Hilfe ablehnt
Wer einwilligungsfähig ist, darf auch unvernünftig entscheiden. Dein Vorgehen:
1. Einwilligungsfähigkeit prüfen: orientiert, nicht erheblich berauscht, versteht die Folgen?
2. Klar aufklären, auch über das schlimmste realistische Risiko
3. Alternativen anbieten (Hausarzt, Begleitperson, jederzeit 112)
4. Mit Zeugen dokumentieren und möglichst unterschreiben lassen

Bestehen Zweifel an der Einwilligungsfähigkeit, holst du den Rettungsdienst, bei Eigen- oder Fremdgefährdung auch die Polizei.

## Die wichtigsten Paragrafen
| Vorschrift | Worum es geht |
| § 323c StGB | Unterlassene Hilfeleistung: Jeder muss helfen, soweit erforderlich und zumutbar |
| § 13 StGB | Garantenstellung: Im Dienst hast du eine besondere Pflicht zu handeln |
| § 34 StGB | Rechtfertigender Notstand: Ein geringeres Rechtsgut kann verletzt werden, um ein höheres zu retten |
| § 203 StGB | Verletzung von Privatgeheimnissen, also die Schweigepflicht |
| § 630a ff. BGB | Behandlungsvertrag, Aufklärung, Dokumentation |

?? Was bedeutet Garantenstellung für mich? :: Sobald du im Dienst bist, erwarten Menschen zu Recht, dass du hilfst. Unterlässt du es pflichtwidrig, wirst du rechtlich so behandelt, als hättest du den Schaden aktiv verursacht. Gemessen wirst du an dem, was man mit deiner Ausbildung können muss, nicht am Niveau einer Notärztin.

## Kompetenzgrenzen
Du machst, was du gelernt hast, was du beherrschst und was dir übertragen wurde. Spritzen, Zugänge und Medikamente sind grundsätzlich ärztliche Maßnahmen. Notfallsanitäter haben eigene Befugnisse. Als Einsatzsanitäter oder Rettungssanitäter bereitest du vor und assistierst, soweit deine Ärztliche Leitung nichts anderes geregelt hat.

!! Übernahmeverschulden: Wer etwas übernimmt, das er erkennbar nicht beherrscht, handelt fahrlässig. „Das kann ich nicht, hol bitte Hilfe“ ist ein vollständig richtiger Satz.`,
    fragen: [
      ['Auf welcher Grundlage darfst du eine bewusstlose Person behandeln?', ['Mutmaßliche Einwilligung'], ['Schriftliche Einwilligung', 'Schlüssige Einwilligung', 'Gar nicht, bis Angehörige zustimmen'], 'Bei Bewusstlosen wird vermutet, dass sie lebensrettende Hilfe wollen, sofern nichts Gegenteiliges bekannt ist.'],
      ['Ein nüchterner, orientierter Mann mit Brustschmerz lehnt jede Hilfe ab. Was tust du?', ['Über Risiken aufklären, Alternativen anbieten, dokumentieren'], ['Ihn festhalten, bis der Rettungswagen kommt', 'Kommentarlos gehen', 'Heimlich weiterbehandeln'], 'Einwilligungsfähige dürfen ablehnen. Gute Aufklärung überzeugt oft doch noch, und die Dokumentation schützt beide Seiten.'],
      ['Was beschreibt Übernahmeverschulden?', ['Jemand führt eine Maßnahme durch, die er nicht beherrscht'], ['Jemand übernimmt den Dienst zu spät', 'Eine Übergabe bleibt undokumentiert', 'Der Veranstalter haftet für das Team'], 'Schon die Übernahme einer Aufgabe, der man nicht gewachsen ist, kann fahrlässig sein.'],
    ],
    karten: [
      ['§ 323c StGB', 'Unterlassene Hilfeleistung. Gilt für alle, soweit Hilfe erforderlich und zumutbar ist.'],
      ['Drei Formen der Einwilligung', 'Ausdrücklich, schlüssig (konkludent), mutmaßlich.'],
      ['§ 203 StGB', 'Schweigepflicht: Verletzung von Privatgeheimnissen ist strafbar.'],
      ['§ 34 StGB', 'Rechtfertigender Notstand: Eingriff in ein geringeres Rechtsgut zum Schutz eines wesentlich überwiegenden.'],
    ],
  },
  {
    id: 'recht-schweigen', titel: 'Schweigepflicht und Dokumentation', min: 5,
    text: `
## Schweigepflicht
Alles, was du im Dienst über eine Person erfährst, bleibt vertraulich. Dazu gehört bereits, **dass** sie bei euch war. Die Pflicht gilt gegenüber Freunden, Familie, Presse und Kollegen, die nicht an der Behandlung beteiligt sind, und sie endet nicht mit dem Tod der Person.

Weitergeben darfst du Informationen:
- an alle, die mitbehandeln, zum Beispiel bei der Übergabe an den Rettungsdienst
- wenn die Person zustimmt
- wenn ein Gesetz dich verpflichtet
- bei rechtfertigendem Notstand, etwa um eine schwere Gefahr für andere abzuwenden

Die Polizei bekommt nicht automatisch Auskunft über Diagnosen. Verweise auf die Einsatzleitung.

?? Und ein Foto ohne Gesicht in der Gruppe? :: Auch nicht. Ort, Zeit, Kleidung oder Fahrzeug machen Menschen schnell erkennbar. Dazu kommt § 201a StGB: Aufnahmen, die eine hilflose Person zur Schau stellen, sind strafbar. Fotos für die medizinische Übergabe, etwa vom Unfallfahrzeug, nur mit dienstlichem Gerät und nach den Regeln deiner Gliederung.

## Warum dokumentieren?
Das Protokoll dient der Weiterbehandlung, der Qualitätssicherung und dem Nachweis. Vor Gericht gilt häufig: Was nicht dokumentiert ist, wurde nicht gemacht.

Ein gutes Protokoll enthält:
- Personalien, Ort, Zeiten
- Beschwerden **in den Worten der Person**
- Befunde nach ABCDE mit Uhrzeit
- Vitalwerte mindestens zweimal, damit ein Verlauf erkennbar ist
- Maßnahmen, Wirkung, Übergabe an wen und wann

Schreibe Beobachtungen statt Wertungen. „Riecht nach Alkohol, Gang unsicher, Sprache verwaschen“ ist ein Befund. „War betrunken“ ist eine Diagnose, und möglicherweise eine falsche: Unterzuckerung, Schlaganfall und Kopfverletzung sehen ähnlich aus.

!! Beobachten, messen, aufschreiben. Diagnosen stellen andere. Deine Arbeitshypothese darfst du als Verdacht kennzeichnen.`,
    fragen: [
      ['Eine Freundin fragt, ob ihr Nachbar gestern bei euch im Zelt war. Was gilt?', ['Schon diese Information fällt unter die Schweigepflicht'], ['Nur Diagnosen sind geheim', 'Freunde des Patienten dürfen es wissen', 'Nach 24 Stunden darfst du darüber sprechen'], 'Geschützt ist auch die Tatsache, dass jemand überhaupt behandelt wurde.'],
      ['Welche Formulierung gehört ins Protokoll?', ['Alkoholgeruch, unsicherer Gang, verwaschene Sprache'], ['Patient war betrunken', 'Patient hat übertrieben', 'Übliches Partyopfer'], 'Beschreibe Beobachtungen. Hinter dem Bild der Trunkenheit kann ein Schlaganfall oder eine Unterzuckerung stecken.'],
    ],
    karten: [
      ['Endet die Schweigepflicht mit dem Tod?', 'Nein. Sie gilt über den Tod hinaus.'],
      ['Wie oft Vitalwerte dokumentieren?', 'Mindestens zweimal mit Uhrzeit, damit ein Verlauf sichtbar wird. Bei kritischen Personen etwa alle fünf Minuten.'],
    ],
  },
  {
    id: 'recht-gefahren', titel: 'Gefahren an der Einsatzstelle', min: 6,
    text: `
Eigenschutz kommt vor Hilfe. Wer selbst verletzt wird, hilft niemandem und bindet zusätzliche Kräfte.

## Die vier S zum Einstieg
- **Scene**: Was ist hier passiert? Was sagt das Bild?
- **Safety**: Welche Gefahren drohen mir, der Person, anderen?
- **Situation**: Wie viele Betroffene gibt es? Welcher Mechanismus?
- **Support**: Was brauche ich zusätzlich, und zwar jetzt?

## Das Gefahrenschema
Feuerwehr und Katastrophenschutz merken sich Gefahren mit **4A 1C 4E**:

| Gefahr | Beispiel |
| Atemgifte | Brandrauch, Kohlenmonoxid in der Wohnung |
| Angstreaktion | Gedränge, Flucht |
| Ausbreitung | Feuer oder Stoffe breiten sich aus |
| Atomare Strahlung | Transportunfall, Labor |
| Chemische Stoffe | Reinigungsmittel, Gefahrgut |
| Erkrankung, Verletzung | Infektion, Nadelstich, Absturz |
| Explosion | Gas, Druckbehälter |
| Elektrizität | Hausstrom, Oberleitung |
| Einsturz | Beschädigte Gebäude, Gerüste |

## Verkehr
Warnweste an, Warnblinklicht an, Fahrzeug als Schutz absichern. Auf Autobahnen hinter die Schutzplanke. Verkehr ist eine der größten realen Gefahren im Einsatz.

## Strom
Bei Hochspannung (ab 1000 Volt), also Bahnstrom und Freileitungen: mindestens **20 Meter Abstand**, bis Fachleute freigeschaltet und geerdet haben. Bei Hausstrom zuerst Sicherung raus oder Stecker ziehen.

?? Warum ist Kohlenmonoxid so tückisch? :: Es ist unsichtbar, geruchlos und bindet über 200-mal stärker an Hämoglobin als Sauerstoff. Ein normales Pulsoxymeter erkennt den Unterschied nicht und zeigt beruhigende Werte. Mehrere Personen mit Kopfschmerzen und Übelkeit im selben Raum: sofort raus, Feuerwehr rufen. Viele Teams tragen deshalb CO-Warner am Rucksack.

## Aggression
Halte Abstand von mindestens einer Armlänge, bleib seitlich versetzt, sprich ruhig und in kurzen Sätzen, halte dir den Fluchtweg offen. Kippt die Lage, ziehst du dich zurück und rufst die Polizei. Mehr dazu in der nächsten Lektion.

!! Erst schauen, dann laufen. Zehn Sekunden Überblick sind keine verlorene Zeit.`,
    fragen: [
      ['Welcher Mindestabstand gilt bei Hochspannung, bis freigeschaltet ist?', ['20 Meter'], ['1 Meter', '5 Meter', 'Kein Abstand mit Gummihandschuhen'], 'Bei Hochspannung ab 1000 Volt kann der Strom durch Luft und Boden übertreten. Deshalb 20 Meter.'],
      ['Drei Personen in einer Wohnung haben Kopfschmerzen und Übelkeit, die Sättigung zeigt 99 %. Woran denkst du zuerst?', ['Kohlenmonoxid'], ['Hyperventilation', 'Migräne', 'Unterzuckerung'], 'Gleiche Beschwerden bei mehreren im selben Raum sind ein Alarmzeichen. Das Pulsoxymeter kann CO nicht von Sauerstoff unterscheiden.'],
      ['Wofür steht das zweite S der vier S?', ['Safety'], ['Sampler', 'Shock', 'Security-Dienst'], 'Scene, Safety, Situation, Support.'],
    ],
    karten: [
      ['Gefahrenschema 4A 1C 4E', 'Atemgifte, Angstreaktion, Ausbreitung, Atomare Strahlung. Chemische Stoffe. Erkrankung/Verletzung, Explosion, Elektrizität, Einsturz.'],
      ['Die vier S', 'Scene, Safety, Situation, Support.'],
      ['Warum täuscht das Pulsoxymeter bei CO?', 'Es kann CO-Hämoglobin nicht von sauerstoffbeladenem Hämoglobin unterscheiden und zeigt zu hohe Werte.'],
    ],
  },
  {
    id: 'recht-gewalt', titel: 'Aggression und Gewalt', min: 7,
    text: `
Die meisten Menschen sind dankbar. Trotzdem werden Einsatzkräfte beschimpft, bedroht und angegriffen. Beleidigungen erleben viele, körperliche Angriffe deutlich weniger, und fast immer gibt es vorher Anzeichen.

## Woher Aggression kommt
| Auslöser | Was dahintersteckt |
| Angst, Schmerz, Hilflosigkeit | Es geht nicht um dich, sondern um Kontrollverlust |
| Alkohol und Drogen | Hemmungen fallen weg, Stimmung kippt schnell |
| Krankheit | Unterzuckerung, Sauerstoffmangel, Kopfverletzung, Delir, Psychose, nach einem Krampf |
| Situation | Warten, Zuschauer, Enge, Gefühl der Ungerechtigkeit |
| Absicht | Gezielte Gewalt, auch gegen Uniform |

!! Aggression ist auch ein Symptom. Wer plötzlich wütend wird, braucht eine Messung von Blutzucker und Sättigung, sobald das sicher möglich ist.

## Frühe Warnzeichen
Auf und ab gehen, geballte Fäuste, starrer Blick, lauter und schneller werdende Sprache, Distanz wird kleiner. Oder das Gegenteil: plötzlich ganz still. Auch die Umgebung zählt: Gruppen, Flaschen, Messer in Reichweite, Hunde.

## Schon vor der Tür
- Informationen der Leitstelle lesen, bei Hinweis auf Gewalt auf die Polizei warten
- Nie allein hineingehen
- Fahrzeug in Fluchtrichtung stellen
- Beim Klingeln seitlich neben der Tür stehen
- Rückweg merken, niemand schließt hinter euch ab

## Deeskalieren
1. **Eine Person spricht**, die andere sichert und beobachtet
2. Abstand: mindestens eine, besser zwei Armlängen, leicht seitlich stehen, Hände sichtbar und offen
3. Leise und langsam sprechen, kurze Sätze, siezen
4. Gefühl benennen: „Ich sehe, dass Sie wütend sind. Ich möchte Ihnen helfen.“
5. Wahl lassen: „Hier drinnen oder lieber draußen?“
6. Grenze klar sagen: „Ich helfe Ihnen gern. Wenn Sie mich anfassen, gehen wir.“

Vermeide: „Beruhigen Sie sich“, Belehrungen, Diskussionen darüber, wer recht hat, Anfassen ohne Ankündigung, vor Publikum bloßstellen.

## Rückzug ist richtig
Bei Waffen, Drohung oder schlechtem Gefühl geht ihr. Vereinbart vorher ein **Codewort**, das für alle bedeutet: sofort raus. Dann Polizei, Leitstelle, Abstand. Material bleibt liegen.

?? Mache ich mich strafbar, wenn ich mich zurückziehe? :: Hilfe muss zumutbar sein. Niemand verlangt, dass du dich in erhebliche eigene Gefahr begibst. Du hilfst weiter, soweit es geht: Notruf, Polizei nachfordern, Lage beobachten, zurückkehren, sobald es sicher ist. Dokumentiere, warum und wann du dich zurückgezogen hast.

## Danach
- Verletzungen versorgen lassen und als Unfall melden
- Einsatzleitung informieren, Gedächtnisprotokoll schreiben
- Anzeige: Nicht verschweigen. Wer Hilfeleistende von Feuerwehr, Katastrophenschutz oder Rettungsdienst angreift, macht sich nach § 115 StGB besonders strafbar. Ein Gesetzentwurf von 2026 sieht noch höhere Strafen vor
- Mit dem Team sprechen, Nachsorge annehmen

## Festhalten?
Nur in Notwehr oder bei akuter Lebensgefahr, so kurz und so schonend wie möglich. **Niemals in Bauchlage** und niemals mit Druck auf Hals, Brust oder Rücken: Dabei können Menschen ersticken. Fixieren ist Sache von Polizei und Rettungsdienst.`,
    fragen: [
      ['Welche Sätze helfen eher, eine angespannte Lage zu beruhigen?', ['„Ich sehe, dass Sie wütend sind.“', '„Möchten Sie hier sitzen oder lieber draußen?“'], ['„Jetzt beruhigen Sie sich mal!“', '„Sie haben doch angefangen.“'], 'Gefühl benennen und eine echte Wahl geben. Befehle und Schuldfragen heizen an.'],
      ['Ein bekannter Diabetiker wird plötzlich aggressiv. Was musst du mitdenken?', ['Unterzuckerung'], ['Nur schlechte Erziehung', 'Dass er gesund sein muss, weil er stark ist', 'Eine Erkältung'], 'Aggression kann ein Zeichen für Zuckermangel im Gehirn sein. Messen, sobald es sicher ist.'],
      ['Jemand zieht ein Messer. Was ist richtig?', ['Sofort zurückziehen und Polizei rufen'], ['Das Messer wegnehmen', 'Den Rucksack einpacken und dann gehen', 'Weiterbehandeln und ignorieren'], 'Material ist ersetzbar. Erst Abstand, dann Notruf.'],
    ],
    karten: [
      ['Deeskalation: Abstand und Haltung', 'Mindestens eine, besser zwei Armlängen, leicht seitlich, Hände offen und sichtbar.'],
      ['Körperliche Ursachen für Aggression', 'Unterzuckerung, Sauerstoffmangel, Kopfverletzung, Delir, Vergiftung, nach einem Krampfanfall.'],
      ['Warum nie in Bauchlage festhalten?', 'Druck auf Rücken und Brustkorb behindert die Atmung, es droht Ersticken.'],
      ['Wozu ein Codewort im Team?', 'Es bedeutet für alle ohne Diskussion: sofort zurückziehen.'],
    ],
  },
  {
    id: 'recht-hygiene', titel: 'Hygiene und Infektionsschutz', min: 6,
    text: `
## Übertragungswege
| Weg | Beispiele | Schutz |
| Kontakt | Noroviren, MRSA, Krätze | Handschuhe, Kittel, Händehygiene |
| Tröpfchen | Influenza, Meningokokken | Mund-Nasen-Schutz, Abstand |
| Aerogen | Tuberkulose, Masern, Windpocken | FFP2 oder FFP3, Lüften |
| Blut | Hepatitis B und C, HIV | Handschuhe, sichere Nadelentsorgung, Schutzbrille |

## Händedesinfektion
Die wichtigste Einzelmaßnahme überhaupt. Mindestens 30 Sekunden mit ausreichend Mittel, Daumen und Fingerkuppen nicht vergessen:
1. vor Kontakt mit der Person
2. vor einer sauberen (aseptischen) Tätigkeit
3. nach Kontakt mit Körperflüssigkeiten
4. nach Kontakt mit der Person
5. nach Kontakt mit ihrer Umgebung

Bei Noroviren brauchst du ein **viruzides** Mittel. Bei Sporenbildnern wie Clostridioides difficile wirkt Alkohol nicht: Handschuhe tragen und danach die Hände zusätzlich waschen.

?? Handschuhe an, also Desinfektion gespart? :: Nein. Handschuhe haben unsichtbare Löcher und verschmutzen beim Ausziehen die Hände. Nach dem Ausziehen wird immer desinfiziert. Und wer mit Handschuhen Funkgerät, Türgriff und Kugelschreiber anfasst, verteilt alles weiter.

## Nadelstich: was jetzt?
Risiko nach Stich an einer infektiösen, unbehandelten Quelle, grob nach der Dreierregel:
- Hepatitis B rund 30 % (ohne Impfschutz)
- Hepatitis C rund 3 %, neuere Daten eher darunter
- HIV rund 0,3 %

Vorgehen:
1. Blutung zulassen, nicht quetschen
2. Mit Hautantiseptikum gründlich desinfizieren
3. Sofort melden und dokumentieren
4. Möglichst schnell zur Unfallambulanz: Eine HIV-Prophylaxe wirkt am besten innerhalb weniger Stunden

!! Kanülen niemals in die Schutzkappe zurückstecken. Abwurfbehälter steht griffbereit, bevor die Nadel ausgepackt wird.

## Impfungen
Sinnvoll und meist erwartet: Hepatitis B, Tetanus, Diphtherie, Pertussis, Polio, Masern, Mumps, Röteln, Windpocken, Influenza, oft Hepatitis A.`,
    fragen: [
      ['Welche Reihenfolge ist nach einem Nadelstich richtig?', ['Bluten lassen, desinfizieren, melden, ärztlich vorstellen'], ['Kräftig quetschen, Pflaster, Dienst beenden', 'Abwarten und nach vier Wochen testen', 'Verband anlegen, am nächsten Tag melden'], 'Quetschen kann Erreger ins Gewebe drücken. Die Zeit bis zu einer möglichen Prophylaxe zählt.'],
      ['Wann desinfizierst du die Hände?', ['Vor dem Kontakt mit der Person', 'Nach dem Ausziehen der Handschuhe'], ['Nur bei sichtbarem Schmutz', 'Nur wenn keine Handschuhe verfügbar sind'], 'Handschuhe ersetzen die Händedesinfektion nicht.'],
    ],
    karten: [
      ['Dreierregel beim Nadelstich', 'Hepatitis B 30 %, Hepatitis C 3 %, HIV 0,3 % (grobe Übertragungswahrscheinlichkeit ohne Schutz).'],
      ['Wie lange Hände desinfizieren?', 'Mindestens 30 Sekunden, alle Flächen einschließlich Daumen und Fingerkuppen.'],
      ['Schutz bei aerogener Übertragung (z. B. Tuberkulose)', 'FFP2- oder FFP3-Maske.'],
    ],
  },
  ],
},
];
