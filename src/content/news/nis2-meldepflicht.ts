import type { Article } from "../news";

const article: Article = {
  "slug": "nis2-meldepflicht",
  "published": "2026-12-14",
  "category": "NIS2",
  "format": "Fachartikel",
  "topic": "Informationssicherheit",
  "title": "NIS2-Meldepflicht – was innerhalb von 24 und 72 Stunden zählt",
  "summary": "Bei einem erheblichen Sicherheitsvorfall laufen beide Fristen ab Kenntnis parallel. Wichtige und besonders wichtige Einrichtungen in Deutschland müssen im Regelfall unverzüglich handeln. Ein Freitagsbeispiel zeigt, welche Angaben wann vorliegen müssen.",
  "bullets": [
    "Auch mögliche schwere Folgen zählen bei der Beurteilung. Warten Sie mit der Prüfung nicht auf eine endgültige Schadenssumme.",
    "Für die frühe Erstmeldung gilt eine Höchstfrist von 24 Stunden. Für die ausführlichere Meldung bleiben ab demselben Ausgangspunkt höchstens 72 Stunden.",
    "Die Monatsfrist für den Abschlussbericht beginnt mit der tatsächlichen Übermittlung der ausführlicheren Meldung.",
    "Dauert der Vorfall am Ende dieser Frist an, ist zunächst eine Fortschrittsmeldung erforderlich. Eine Zwischenmeldung auf Anfrage des BSI ist ein eigener Vorgang."
  ],
  "headers": [
    "Meldung nach § 32 BSIG",
    "Zeitpunkt im Regelfall",
    "Welche Angaben gehören hinein?"
  ],
  "rows": [
    [
      "Frühe Erstmeldung",
      "Unverzüglich, spätestens 24 Stunden ab Kenntnis",
      "Verdacht auf rechtswidriges oder böswilliges Handeln und mögliche Auswirkungen über Landesgrenzen hinweg"
    ],
    [
      "Vorfallmeldung",
      "Unverzüglich, spätestens 72 Stunden ab Kenntnis",
      "Bestätigte oder korrigierte Erstangaben, erste Einschätzung von Schwere und Folgen sowie gegebenenfalls technische Hinweise auf eine Kompromittierung"
    ],
    [
      "Zwischenmeldung",
      "Auf Ersuchen des Bundesamts für Sicherheit in der Informationstechnik (BSI)",
      "Wesentliche Veränderungen seit der letzten Meldung"
    ],
    [
      "Abschlussmeldung",
      "Spätestens einen Monat nach Versand der Vorfallmeldung",
      "Ablauf, Schwere, Auswirkungen, wahrscheinliche Ursache, getroffene und laufende Maßnahmen sowie gegebenenfalls Folgen in anderen Ländern"
    ],
    [
      "Fortschrittsmeldung",
      "Falls der Vorfall zum Abschlusstermin noch andauert",
      "Aktueller Bearbeitungsstand. Nach abschließender Bearbeitung folgt die Abschlussmeldung."
    ]
  ],
  "sections": [
    [
      "Wann ist ein Sicherheitsvorfall erheblich?",
      "§ 2 Nummer 11 des BSI-Gesetzes (BSIG) lenkt den Blick auf die Folgen eines Sicherheitsvorfalls. Hat er den Betrieb der Dienste schwerwiegend gestört oder kann er das noch tun? Hat die Einrichtung finanzielle Verluste erlitten oder können solche Verluste entstehen? Können anderen Personen oder Unternehmen erhebliche materielle oder immaterielle Schäden entstehen oder sind diese bereits eingetreten?\n\nHolen Sie dafür die Einschätzung der betroffenen Fachabteilung ein. Die IT kann beispielsweise sagen, dass die Auftragsdatenbank ausgefallen ist. Der Versand weiß, ob er auf aktuelle Ersatzlisten zurückgreifen kann, wie lange sie ausreichen und welche Lieferungen auszufallen drohen. Erst diese Informationen machen die Tragweite für die Geschäftsleitung greifbar.\n\nFür bestimmte digitale Dienste, darunter Cloud- und Rechenzentrumsdienste, konkretisiert die EU-Durchführungsverordnung 2024/2690 die Erheblichkeit. Prüfen Sie vorab, welche Kriterien für Ihren Dienst gelten. Auch § 28 Absätze 5 bis 7 BSIG enthält Ausnahmen von der Meldepflicht, etwa für bestimmte Finanzunternehmen."
    ],
    [
      "Praxisfall – am Freitag fällt die Auftragsabwicklung aus",
      "Eine als wichtig eingestufte Einrichtung erfährt im Beispiel am Freitag, dem 11. Dezember 2026, um 15 Uhr von einem erheblichen Sicherheitsvorfall. Aufträge an zwei Standorten können nicht mehr bearbeitet werden. Eine Lieferung an einen Kunden in Österreich ist gefährdet. Der Grund für den Ausfall ist noch offen.\n\nDie verantwortliche Person hält den Kenntniszeitpunkt und die Auswirkungen fest und veranlasst die Erstmeldung unverzüglich. Die äußerste Marke liegt am Samstag, dem 12. Dezember, um 15 Uhr. In der Meldung unterscheidet sie die bestätigte Betriebsstörung von den möglichen Folgen in Österreich. Zum Verdacht auf böswilliges Handeln gibt sie den aktuellen Ermittlungsstand an.\n\nAm Sonntag kann der Betrieb an einem Standort wieder anlaufen. Die zweite Meldung geht noch am selben Tag, dem 13. Dezember, mit einer ersten Bewertung ein. Die 72 Stunden wären am Montag, dem 14. Dezember, um 15 Uhr verstrichen. Für die Monatsfrist zählt der tatsächliche Versand am Sonntag. Die Einrichtung plant die Abschlussmeldung deshalb spätestens für den 13. Januar 2027 ein."
    ],
    [
      "Wie gelingt die Übergabe an die nächste Schicht?",
      "Halten Sie vier Angaben zusammen fest. Wann wurde welche Tatsache bekannt? Wer hat sie bestätigt? Was wurde der Behörde bereits mitgeteilt? Wer übernimmt die nächste Meldung und bis wann? Geben Sie der Vertretung außerdem die Vorgangsnummer und den letzten übermittelten Stand mit.\n\nIm Beispiel meldet der Vertrieb am Montag, dass die Lieferung nach Österreich doch pünktlich eingetroffen ist. Die neue Schicht kann nun die frühere Prognose mit dem tatsächlichen Ergebnis abgleichen. So bleibt nachvollziehbar, warum die erste Warnung berechtigt war und welche Folgen sich am Ende vermeiden ließen."
    ],
    [
      "Wann ist der Fall abgeschlossen?",
      "Prüfen Sie vor dem Abschlusstermin, ob der Vorfall selbst noch andauert. Ein verbliebener Verbesserungsauftrag allein sagt darüber wenig aus. Lassen Sie den verantwortlichen Fachbereich den Betriebszustand und die IT den Bearbeitungsstand bestätigen. Begründen Sie im Vorgang, warum Sie eine Abschluss- oder eine Fortschrittsmeldung abgeben. Bei fortdauerndem Vorfall halten Sie zusätzlich fest, wer die spätere Abschlussmeldung übernimmt."
    ]
  ],
  "steps": [
    "Die Kriterien für den eigenen Dienst und mögliche Sonderregeln im Bereitschaftsplan hinterlegen.",
    "Kenntniszeitpunkt, Bewertung und vorhandene Belege erfassen. Beide Stundenfristen sofort eintragen.",
    "Erstmeldung und Vorfallmeldung unverzüglich über den einschlägigen Meldeweg abgeben und Versandnachweise sichern.",
    "Datenschutz und weitere zuständige Stellen parallel einbeziehen, soweit der Sachverhalt dies erfordert.",
    "Ab dem tatsächlichen Versand der Vorfallmeldung den Abschlusstermin berechnen und eine Vertretung einplanen."
  ],
  "faq": [
    [
      "Zählt das Wochenende bei der NIS2-Meldepflicht mit?",
      "Ja. § 32 BSIG bemisst die beiden ersten Höchstfristen in Stunden. Stellen Sie sicher, dass auch außerhalb der Bürozeiten jemand Zugang zum Meldeweg hat."
    ],
    [
      "Beginnen die 72 Stunden erst nach der Erstmeldung?",
      "Nein. Beide Fristen beginnen mit Kenntnis vom erheblichen Sicherheitsvorfall. Eine späte Erstmeldung verschiebt die zweite Frist nicht."
    ],
    [
      "Dürfen wir die Ursachenanalyse abwarten?",
      "Eine vollständige Analyse ist für die frühe Erstmeldung nicht erforderlich. Kennzeichnen Sie offene Punkte und aktualisieren Sie Ihre Angaben mit den neuen Erkenntnissen."
    ],
    [
      "Wo melden wir den Vorfall?",
      "Das BSI stellt sein BSI-Portal zur Verfügung. Für Betreiber kritischer Anlagen und Bundesbehörden verweist es übergangsweise vorrangig auf das bisherige Meldeportal MIP. Beachten Sie die aktuellen BSI-Hinweise für Ihre Einrichtung."
    ],
    [
      "Welche Zusatzangaben brauchen Betreiber kritischer Anlagen?",
      "Kann eine kritische Anlage betroffen sein, verlangt § 32 Absatz 3 zusätzliche Angaben zur Art der Anlage, zur kritischen Dienstleistung und zu den Folgen für diese Leistung."
    ],
    [
      "Ersetzt die BSI-Meldung eine Datenschutzmeldung?",
      "Nein. Bei einer Verletzung des Schutzes personenbezogener Daten prüfen Verantwortliche Artikel 33 DSGVO gesondert. Besteht voraussichtlich ein Risiko für die Rechte und Freiheiten natürlicher Personen, ist die zuständige Datenschutzaufsicht unverzüglich und möglichst binnen 72 Stunden ab Kenntnis der Datenschutzverletzung zu informieren."
    ]
  ],
  "product": "AuthenticTrust von Opny kann bei der Nachbereitung helfen. Ordnen Sie etwa einer ausgewählten NIS2-Anforderung den PDF-Nachweis einer Bereitschaftsübung zu. Wenn die Vertretung in der Übung keinen Portalzugang hatte, können Sie eine Maßnahme mit Verantwortlichem, Frist und Status festhalten. Die eigentliche Vorfallmeldung geben Sie über den vorgesehenen behördlichen Meldeweg ab.",
  "sources": [
    [
      "§ 32 BSIG – Meldestufen und Fristen",
      "https://www.gesetze-im-internet.de/bsig_2025/__32.html"
    ],
    [
      "§ 2 Nummer 11 BSIG – erheblicher Sicherheitsvorfall",
      "https://www.gesetze-im-internet.de/bsig_2025/__2.html"
    ],
    [
      "§ 28 BSIG – Anwendungsbereich und Ausnahmen",
      "https://www.gesetze-im-internet.de/bsig_2025/__28.html"
    ],
    [
      "BSI – Meldewege und Übergangsregelung",
      "https://mip2.bsi.bund.de/de/info-nis2-registrierung/"
    ],
    [
      "EU-Verordnung 2024/2690 – Kriterien für digitale Dienste",
      "https://eur-lex.europa.eu/eli/reg_impl/2024/2690/oj?locale=de"
    ],
    [
      "Artikel 33 DSGVO – Datenschutzverletzungen",
      "https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu"
    ]
  ],
  "related": [
    "NIS2-Anforderungen organisieren",
    "/nis2-software"
  ],
  "readNext": "cyber-resilience-act-meldepflicht"
};

export default article;
