import type { Article } from "../news";

const article: Article = {
  "slug": "cyber-resilience-act-meldepflicht",
  "published": "2026-12-14",
  "category": "Cyber Resilience Act",
  "format": "Fachartikel",
  "topic": "Produktsicherheit",
  "title": "Cyber Resilience Act – was Hersteller wann melden müssen",
  "summary": "Seit dem 11. September 2026 müssen Hersteller bestimmte Sicherheitsprobleme ihrer Produkte in der EU melden. Für die ersten beiden Meldungen zählen Stunden. Beim Abschlussbericht entscheidet die Art des Falls darüber, wann die Frist beginnt.",
  "bullets": [
    "Prüfen Sie zwei Auslöser getrennt. Gibt es verlässliche Belege für eine aktive Ausnutzung? Liegt ein schwerwiegender Vorfall vor, der die Produktsicherheit betrifft?",
    "Für die Frühwarnung bleiben höchstens 24 Stunden, für die ausführlichere Meldung höchstens 72 Stunden. Beide Fristen beginnen mit Kenntnis des jeweiligen Sachverhalts.",
    "Eine verfügbare Maßnahme zur Risikominderung kann die 14 Tage für den Abschlussbericht schon vor dem endgültigen Softwareupdate auslösen.",
    "Die Meldung über die europäische Plattform und die Information der betroffenen Nutzer sind zwei eigene Aufgaben. Bestimmen Sie für beide eine verantwortliche Person."
  ],
  "headers": [
    "Meldeschritt",
    "Aktiv ausgenutzte Schwachstelle",
    "Schwerwiegender Sicherheitsvorfall"
  ],
  "rows": [
    [
      "Frühwarnung",
      "Unverzüglich, spätestens nach 24 Stunden. Bekannte EU-Vertriebsländer angeben.",
      "Unverzüglich, spätestens nach 24 Stunden. Verdacht auf rechtswidriges oder böswilliges Handeln angeben, gegebenenfalls auch die Vertriebsländer."
    ],
    [
      "Weitere Meldung",
      "Unverzüglich, spätestens nach 72 Stunden. Produkt, Schwachstelle, Art der Ausnutzung und Gegenmaßnahmen beschreiben.",
      "Unverzüglich, spätestens nach 72 Stunden. Art des Vorfalls, erste Bewertung und Gegenmaßnahmen angeben."
    ],
    [
      "Abschlussfrist",
      "Spätestens 14 Tage ab Verfügbarkeit einer Korrektur oder einer Maßnahme zur Risikominderung.",
      "Innerhalb eines Monats ab Übermittlung der ausführlicheren Vorfallmeldung."
    ],
    [
      "Inhalt des Abschlussberichts",
      "Schwere, Auswirkungen, verfügbare Angaben zum Angreifer und bereitgestellte Abhilfe.",
      "Hergang, Schwere, Auswirkungen, wahrscheinliche Ursache oder Bedrohung sowie abgeschlossene und laufende Maßnahmen."
    ]
  ],
  "sections": [
    [
      "Fällt unser Produkt unter den Cyber Resilience Act?",
      "Der Cyber Resilience Act (CRA) regelt die Cybersicherheit von Hard- und Software auf dem EU-Markt. Prüfen Sie nach Artikel 2 zuerst, ob das Produkt bei bestimmungsgemäßer oder vernünftigerweise vorhersehbarer Nutzung direkt oder indirekt mit einem Gerät oder Netzwerk verbunden wird. Ein Messgerät, das Daten über einen angeschlossenen Rechner austauscht, kann diese Voraussetzung auch ohne eigenen Internetzugang erfüllen. Anschließend sind die gesetzlichen Ausnahmen für bestimmte Produktgruppen zu prüfen.\n\nAuch einzeln vermarktete Komponenten können erfasst sein. Für die Herstellerrolle stellt Artikel 3 unter anderem darauf ab, wer ein Produkt unter eigenem Namen oder eigener Marke vermarktet. Lassen Sie die Software extern entwickeln und vertreiben das Ergebnis unter Ihrer Marke, sollten Sie die Zuständigkeit vor dem ersten Vorfall klären. Der Vertrag mit dem Entwickler sollte regeln, wer Ihnen auch außerhalb der Geschäftszeiten belastbare Informationen zu betroffenen Versionen liefert."
    ],
    [
      "Wann gilt eine Schwachstelle als aktiv ausgenutzt?",
      "Artikel 3 Nummer 42 verlangt verlässliche Nachweise dafür, dass ein böswilliger Akteur die Schwachstelle ohne Zustimmung des Systemeigners ausgenutzt hat. Ein Bericht über einen autorisierten Sicherheitstest belegt zunächst, dass ein Fehler besteht. Auch eine hohe Bewertung des technischen Risikos allein sagt noch nichts darüber aus, ob jemand diesen Fehler bereits missbraucht hat.\n\nFür eine erste Entscheidung helfen zwei getrennte Fragen. Enthält die ausgelieferte Produktversion die betreffende Schwachstelle? Welche belastbaren Informationen liegen zur tatsächlichen Ausnutzung vor? Halten Sie für jede Antwort die Quelle und den Zeitpunkt fest. Bei einem Hinweis zu einer zugekauften Komponente braucht die Produktleitung dafür eine Zuordnung von Komponentenständen zu ausgelieferten Modellen."
    ],
    [
      "Wann ist ein Vorfall schwerwiegend?",
      "Artikel 14 Absatz 5 erfasst unter anderem Vorfälle, die den Schutz wichtiger oder sensibler Daten oder Funktionen beeinträchtigen können. Dazu gehört etwa die Fähigkeit des Produkts, unbefugte Änderungen zu verhindern. Ein weiterer Fall liegt vor, wenn ein Vorfall dazu führt oder führen kann, dass Schadcode in ein Produkt oder in das System eines Nutzers gelangt oder dort ausgeführt wird.\n\nDenken Sie an einen Hersteller, der die Vertrauenswürdigkeit bereits verteilter Softwareupdates nach einem Vorfall überprüfen muss. Die erste Frage der Leitung sollte lauten, welche ausgelieferten Produkte betroffen sein könnten. Auf eine Schadensmeldung des ersten Kunden zu warten, kann hier zu spät sein. Lassen Sie die Kriterien für den Vorfall unabhängig von der Frage nach einer aktiv ausgenutzten Schwachstelle beurteilen."
    ],
    [
      "Wer erhält die Meldung über die europäische Plattform?",
      "Hersteller nutzen die Single Reporting Platform (SRP) der EU-Cybersicherheitsagentur ENISA. Über diese Plattform erreichen sie die ENISA und das zuständige nationale Team für die Reaktion auf IT-Sicherheitsvorfälle, kurz CSIRT. Für Unternehmen mit Hauptniederlassung in der EU kommt es nach Artikel 14 Absatz 7 darauf an, in welchem Mitgliedstaat sie überwiegend über die Cybersicherheit ihrer Produkte entscheiden. Bei international aufgestellten Unternehmen kann dieser Ort vom Sitz des Vertriebs abweichen.\n\nDer Meldeweg sollte vorab feststehen. Lassen Sie die Vertretung in einer Übung den Zugang prüfen und die nötigen Angaben anhand eines fiktiven Falls zusammentragen. Verzichten Sie dabei auf eine echte Testmeldung. Trennen Sie im Entwurf bestätigte Tatsachen von offenen Fragen. Die Tabelle fasst Artikel 14 Absätze 2 und 4 zusammen. Die weiteren Meldungen und Abschlussberichte sind erforderlich, soweit die jeweiligen Informationen noch ausstehen."
    ],
    [
      "Praxisbeispiel – wie verändern zwei Tage den Abgabetermin?",
      "Ein fiktiver Anbieter von Messsoftware erfährt am Montag, dem 5. Oktober 2026, um 9 Uhr von einer nachweislich aktiv ausgenutzten Schwachstelle in einer ausgelieferten Version. Er muss unverzüglich handeln. Die äußeren Grenzen für Frühwarnung und weitere Meldung liegen bei Dienstag, 6. Oktober, um 9 Uhr und Donnerstag, 8. Oktober, um 9 Uhr. Die erste Übermittlung verschiebt den zweiten Termin nicht.\n\nAm Mittwoch, dem 7. Oktober, stellt der Anbieter eine wirksame Zwischenlösung zur Risikominderung bereit. Das dauerhafte Update folgt am Freitag, dem 9. Oktober. Für den Abschlussbericht ist in diesem Beispiel der 7. Oktober maßgeblich. Das Team plant die Abgabe spätestens für den 21. Oktober ein. Hätte es nur den Veröffentlichungstag des Updates erfasst, wäre sein Termin zwei Tage zu spät angesetzt.\n\nZum Vergleich ein eigenständiger schwerwiegender Vorfall. Übermittelt der Hersteller die ausführliche Vorfallmeldung am 8. Oktober, beginnt damit die Monatsfrist. Die Bereitstellung eines späteren Updates ändert diesen Ausgangspunkt nicht. Im Protokoll braucht das Team deshalb sowohl den Versandzeitpunkt als auch das Datum der ersten verfügbaren Abhilfe."
    ],
    [
      "Was müssen Kunden und Nutzer erfahren?",
      "Nach Artikel 14 Absatz 8 informiert der Hersteller nach Kenntnis die betroffenen Nutzer und gegebenenfalls alle Nutzer. Wo erforderlich, gehört dazu auch, was diese selbst zur Risikominderung oder Korrektur unternehmen können. Der Kundendienst sollte erklären können, welche Version betroffen ist, wo Nutzer die Versionsangabe finden und welche freigegebene Handlungsempfehlung für sie gilt.\n\nVerkaufen Sie über Händler, prüfen Sie, wer die tatsächlichen Anwender erreicht. Im Beispiel der Messsoftware kennt der Hersteller möglicherweise nur den Vertriebspartner. Vereinbaren Sie vorab, wer die Nachricht weiterleitet und wie Rückfragen aus dem Betrieb zur Produktverantwortlichen gelangen. So kann der Support auch dann Auskunft geben, wenn ein Kunde die Zwischenlösung bereits nutzt und wissen möchte, ob er das spätere Update noch benötigt."
    ]
  ],
  "steps": [
    "Erstellen Sie je Produktlinie eine Übersicht über Modelle, ausgelieferte Versionen, enthaltene Komponenten und EU-Vertriebsländer.",
    "Legen Sie fest, wer Hinweise entgegennimmt, beide Meldeauslöser beurteilt und bei Abwesenheit die Entscheidung übernimmt.",
    "Prüfen Sie den zuständigen nationalen Meldeweg und den Plattformzugang der benannten Personen.",
    "Erfassen Sie Kenntniszeitpunkt, Versandbelege und die erste verfügbare Risikominderung in getrennten Feldern.",
    "Bereiten Sie für Nutzer eine kurze Mitteilung mit Versionsangabe, Handlungsempfehlung und Rückfragemöglichkeit vor.",
    "Prüfen Sie in der Nachbesprechung, welche Information am längsten fehlte. Weisen Sie die Verbesserung einer Person mit Termin zu."
  ],
  "faq": [
    [
      "Gilt die Meldepflicht auch für ältere Produkte?",
      "Ja. Artikel 69 Absatz 3 bezieht Produkte im Anwendungsbereich ein, die bereits vor dem 11. Dezember 2027 in Verkehr gebracht wurden. Berücksichtigen Sie deshalb bei Ihrer Bestandsaufnahme auch ältere Baureihen."
    ],
    [
      "Warum gibt es zwei Starttermine für den CRA?",
      "Die Verordnung gilt im Wesentlichen ab dem 11. Dezember 2027. Artikel 71 zieht die Meldepflichten der Hersteller aus Artikel 14 auf den 11. September 2026 vor."
    ],
    [
      "Müssen wir in jedem EU-Vertriebsland separat melden?",
      "Für die Meldung nach Artikel 14 nutzen Sie die gemeinsame Plattform. Die Angabe der bekannten Vertriebsländer hilft den beteiligten Stellen, die Information den betroffenen Staaten zuzuordnen."
    ],
    [
      "Dürfen wir die vollständige Ursachenanalyse abwarten?",
      "Die Frühwarnung ist unverzüglich fällig. Geben Sie die vorgeschriebenen ersten Informationen an und ergänzen Sie die Bewertung im weiteren Verfahren. Dokumentieren Sie, welche Fragen Ihre Fachleute noch prüfen."
    ],
    [
      "Kann die zuständige Stelle einen Zwischenbericht verlangen?",
      "Ja. Das zunächst befasste koordinierende CSIRT kann nach Artikel 14 Absatz 6 bei Bedarf aktuelle Angaben anfordern. Stellen Sie sicher, dass auch die Vertretung auf den aktuellen Bearbeitungsstand zugreifen kann."
    ],
    [
      "Was passiert, wenn eine Korrektur länger dauert?",
      "Die ersten beiden Fristen laufen unabhängig von einer fertigen Korrektur. Prüfen Sie bei einer aktiv ausgenutzten Schwachstelle laufend, ob bereits eine Maßnahme zur Risikominderung verfügbar ist. Halten Sie den Zeitpunkt nachvollziehbar fest."
    ]
  ],
  "product": "Mit AuthenticTrust von Opny können Sie den internen Meldeablauf als versioniertes Dokument pflegen, Zuständigkeiten festhalten und Maßnahmen aus einer Übung mit Frist und Status verfolgen. Die fachliche Einstufung übernimmt Ihr Team. Für die gesetzliche Meldung nutzen Sie die Plattform der ENISA.",
  "sources": [
    [
      "EUR-Lex – Verordnung (EU) 2024/2847, insbesondere Artikel 2, 3, 14, 16, 69 und 71",
      "https://eur-lex.europa.eu/eli/reg/2024/2847/oj/deu"
    ],
    [
      "EU-Kommission – Meldepflichten und Fristen",
      "https://digital-strategy.ec.europa.eu/en/policies/cra-reporting"
    ],
    [
      "EU-Kommission – Fragen zur Anwendung des CRA",
      "https://digital-strategy.ec.europa.eu/en/library/cyber-resilience-act-implementation-frequently-asked-questions"
    ],
    [
      "ENISA – Registrierung für die Meldeplattform",
      "https://www.enisa.europa.eu/topics/product-security/single-reporting-platform-srp/cra-srp-guidance-ar-user-registration"
    ],
    [
      "ENISA – Zugang zur Single Reporting Platform",
      "https://portal.cra-srp.enisa.europa.eu/"
    ]
  ],
  "related": [
    "Nachweise für das Audit dokumentieren",
    "/wissen/dokumentenlenkung-audit"
  ],
  "readNext": "nis2-meldepflicht"
};

export default article;
