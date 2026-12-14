export const newsPath = "/produkte/authentictrust/news";
export const trail = [
  { label: "Startseite", href: "/" },
  { label: "AuthenticTrust", href: "/produkte/authentictrust" },
  { label: "News", href: newsPath },
];

type Article = {
  slug: string;
  published: string;
  updated?: string;
  topic: string;
  title: string;
  summary: string;
  sections: [string, string][];
  steps: string[];
  sources: [string, string][];
  related: [string, string];
};

export const articles: Article[] = [
  {
    slug: "tisax-isa-2027",
    published: "2026-12-14",
    topic: "Automobilindustrie",
    title: "TISAX 2027 – welcher Prüfkatalog gilt für Ihren Auftrag?",
    summary: "Für neue TISAX-Aufträge ab 2027 sieht ENX den Fragenkatalog ISA 2027 vor. Wer noch mit ISA 6 plant, sollte die Übergangsregel vor der Beauftragung klären.",
    sections: [
      ["Was ändert sich zum Jahreswechsel?", "Bei TISAX lassen Unternehmen ihre Informationssicherheit nach gemeinsamen Regeln der Automobilindustrie prüfen. Der Fragenkatalog ISA legt fest, was geprüft wird. ENX ordnet neue Aufträge ab 2027 grundsätzlich der jeweiligen Jahresversion zu. Für die Eröffnung einer Erstprüfung nach ISA 6 nennt ENX März 2027 als letzten möglichen Monat."],
      ["Reicht ein reservierter Termin im Februar?", "Ein Zulieferer hat für Februar ein Auftaktgespräch vereinbart und seine Selbsteinschätzung mit ISA 6 abgeschlossen. Aus dem Gesprächstermin allein lässt sich die gültige Ausgabe noch nicht ableiten. Entscheidend für die Planung ist, welche Version der Prüfdienstleister für den konkreten Auftrag bestätigt und wann er die Erstprüfung eröffnet."],
      ["Welche Unterlagen lassen sich weiterverwenden?", "ENX veröffentlicht einen Änderungsvergleich zwischen ISA 6.0.1 und ISA 2027. Gehen Sie zuerst die geänderten Fragen durch. Prüfen Sie etwa bei einem Berechtigungsnachweis, ob er alle geforderten Standorte umfasst. Für die Selbsteinschätzung verwenden Sie anschließend den offiziellen Katalog der vereinbarten Ausgabe."],
    ],
    steps: ["Vom Kunden geforderte Prüfziele, Standorte und Liefertermin zusammentragen.", "Katalogversion und Eröffnungsdatum schriftlich mit dem Prüfdienstleister abstimmen.", "Jede geänderte Frage einer Person zuordnen und fehlende Belege vor dem Prüfungstermin anfordern."],
    sources: [["ENX – Versionsregeln für den ISA", "https://www.enx.com/de-DE/TISAX/ISA/"], ["ENX – Katalog und Änderungsvergleich", "https://portal.enx.com/en-US/TISAX/downloads/"]],
    related: ["TISAX-Prüfung vorbereiten", "/tisax-software"],
  },
  {
    slug: "iso-9001-2026",
    published: "2026-12-14",
    topic: "Qualitätsmanagement",
    title: "ISO 9001:2026 – was die neue Ausgabe für die Leitung ändert",
    summary: "Die deutsche Ausgabe DIN EN ISO 9001:2026-11 liegt vor. Sie betont Qualitätskultur und ethisches Verhalten und trennt Risiken und Chancen deutlicher.",
    sections: [
      ["Womit sollte die Geschäftsführung anfangen?", "ISO hat die überarbeitete Norm für Qualitätsmanagement im September 2026 veröffentlicht. DIN hebt die Verantwortung der Führung hervor. Ein guter Einstieg in die Umstellung ist die letzte Entscheidung, bei der ein Liefertermin und die zugesagte Qualität miteinander in Konflikt standen."],
      ["Wie wird Qualitätskultur im Betrieb sichtbar?", "Ein Beispiel aus der Fertigung. Kurz vor dem Versand weicht ein Messwert von der Kundenvorgabe ab. Darf die Schichtleitung die Auslieferung stoppen? Wer entscheidet über die Freigabe und wie erfährt der Kunde von der Abweichung? Vergleichen Sie die Antworten aus Produktion und Vertrieb mit dem tatsächlich dokumentierten Vorgang. Widersprüche zeigen, wo die Leitung eine Entscheidung treffen muss."],
      ["Wie lassen sich Risiken und Chancen getrennt bewerten?", "Beim selben Auftrag ist eine fehlerhafte Lieferung das Risiko. Eine frühere Messung im Prozess bietet die Chance, Ausschuss zu reduzieren. Bestimmen Sie für beides ein eigenes Prüfkriterium, etwa die Zahl der Reklamationen und den Materialverbrauch je Gutteil. Das ist ein Praxisbeispiel für die Bewertung, keine vorgeschriebene Kennzahl."],
    ],
    steps: ["Den bisherigen Ablauf mit der neuen Normausgabe vergleichen.", "Einen echten Freigabefall in der nächsten Leitungsrunde besprechen und die Entscheidung festhalten.", "Mit der Zertifizierungsstelle klären, nach welcher Ausgabe das nächste Audit stattfindet und welcher Umstellungstermin gilt."],
    sources: [["DIN – Änderungen der ISO 9001", "https://www.din.de/de/din-und-seine-partner/presse/mitteilungen/iso-9001-neue-ausgabe-1290976"], ["ISO – Veröffentlichung vom 16. September 2026", "https://www.iso.org/news/2026/09/ISO9001-2026"]],
    related: ["Qualitätsmanagement nach ISO 9001", "/iso-9001-software"],
  },
  {
    slug: "nis2-registrierung",
    published: "2026-12-14",
    topic: "Geschäftsführung",
    title: "NIS2-Registrierung – wann beginnen die drei Monate?",
    summary: "Wer in Deutschland neu unter § 33 BSI-Gesetz fällt, muss den Fristbeginn anhand der eigenen Einstufung bestimmen. Die Registrierung erfolgt über das BSI-Portal.",
    sections: [
      ["Für wen läuft die Frist?", "Die deutschen NIS2-Regeln gelten seit dem 6. Dezember 2025. § 33 Absatz 1 erfasst besonders wichtige und wichtige Einrichtungen sowie Anbieter von Domain-Name-Registry-Diensten. Die reguläre Dreimonatsfrist knüpft daran an, wann die Voraussetzungen erstmals oder erneut vorliegen. Eine spätere interne Prüfung setzt die Frist nicht neu in Gang."],
      ["Wann lohnt sich eine erneute Prüfung?", "Übernimmt ein Maschinenbauer einen weiteren Betrieb, können sich Größe und Tätigkeit ändern. Prüfen Sie für die betroffene Rechtseinheit die Einrichtungsart anhand der gesetzlichen Anlagen, die Größenkriterien und die Sonderfälle in § 28. Die Zahl der Beschäftigten allein reicht für eine verlässliche Einordnung nicht aus. Halten Sie auch bei einem negativen Ergebnis fest, welche Daten ausschlaggebend waren."],
      ["Was bleibt Aufgabe der Leitung?", "Die Registrierung ist nur ein Teil der Pflichten. § 38 verlangt von den Geschäftsleitungen wichtiger und besonders wichtiger Einrichtungen, die vorgeschriebenen Risikomanagementmaßnahmen umzusetzen und ihre Umsetzung zu überwachen. Hinzu kommen regelmäßige Schulungen. Lassen Sie sich für die nächste Sitzung eine offene Maßnahme mit Risiko, Entscheidung und Termin vorlegen."],
    ],
    steps: ["Einstufung und maßgebliches Datum dokumentieren. Unklare oder bereits verstrichene Fristen sofort fachlich prüfen lassen.", "Registerdaten, Kontaktstelle und weitere Angaben nach § 33 mit den Fachbereichen abgleichen.", "Übermittlung über das BSI-Portal belegen und eine Vertretung für Änderungen bestimmen."],
    sources: [["BSI – Zugang zur Registrierung", "https://mip2.bsi.bund.de/de/info-nis2-registrierung/"], ["§ 28 BSIG – Einstufung", "https://www.gesetze-im-internet.de/bsig_2025/__28.html"], ["§ 33 BSIG – Registrierung", "https://www.gesetze-im-internet.de/bsig_2025/__33.html"], ["§ 38 BSIG – Geschäftsleitung", "https://www.gesetze-im-internet.de/bsig_2025/__38.html"]],
    related: ["NIS2-Anforderungen organisieren", "/nis2-software"],
  },
  {
    slug: "nis2-meldepflicht",
    published: "2026-12-14",
    topic: "Informationssicherheit",
    title: "NIS2-Meldepflicht – was nach 24 und 72 Stunden vorliegen muss",
    summary: "Bei erheblichen Sicherheitsvorfällen müssen betroffene Einrichtungen in Deutschland unverzüglich handeln. Die ersten beiden Höchstfristen laufen ab Kenntnis parallel.",
    sections: [
      ["Wann startet die Uhr?", "Für wichtige und besonders wichtige Einrichtungen ist nach § 32 BSI-Gesetz die Kenntnis von einem erheblichen Sicherheitsvorfall maßgeblich. Dokumentieren Sie, wann welche Auswirkungen bekannt wurden und wer die Erheblichkeit bewertet hat. Für die frühe Erstmeldung bleiben höchstens 24 Stunden. Sie soll unter anderem einen Verdacht auf böswilliges Handeln oder mögliche grenzüberschreitende Auswirkungen benennen."],
      ["Wie viel Zeit bleibt für die zweite Meldung?", "Erhält die Einrichtung am Freitag um 15 Uhr Kenntnis vom erheblichen Vorfall, liegen die äußersten Zeitpunkte im Regelfall bei Samstag 15 Uhr und Montag 15 Uhr. Beide Meldungen sind unverzüglich abzugeben. Die zweite bestätigt oder aktualisiert die Angaben und enthält eine erste Einschätzung von Schwere und Auswirkungen sowie gegebenenfalls technische Hinweise auf den Angriff."],
      ["Wann endet die Berichtspflicht?", "Die Abschlussmeldung ist grundsätzlich spätestens einen Monat nach Übermittlung der zweiten Meldung fällig. Dauert der Vorfall an, sieht § 32 Absatz 2 einen Fortschrittsbericht und eine spätere Abschlussmeldung vor. Prüfen Sie zusätzlich Sonderregeln für Ihre Einrichtung und mögliche weitere Meldepflichten, etwa bei betroffenen personenbezogenen Daten."],
    ],
    steps: ["Erreichbarkeit und Meldeberechtigung am Wochenende in einer Übung testen.", "Kenntniszeitpunkt, betroffene Dienste und bisher bekannte Folgen in einem gemeinsamen Protokoll festhalten.", "Für jede Meldung Versandzeit und Empfangsbeleg sichern und die nächste Frist eintragen."],
    sources: [["§ 32 BSIG – Meldepflichten", "https://www.gesetze-im-internet.de/bsig_2025/__32.html"], ["BSI – Meldewege", "https://mip2.bsi.bund.de/de/info-nis2-registrierung/"]],
    related: ["NIS2-Anforderungen organisieren", "/nis2-software"],
  },
  {
    slug: "cyber-resilience-act-meldepflicht",
    published: "2026-12-14",
    topic: "Produktsicherheit",
    title: "Cyber Resilience Act – welche Fälle Hersteller melden müssen",
    summary: "Seit dem 11. September 2026 gelten EU-Meldepflichten für Hersteller betroffener Produkte mit digitalen Elementen. Für den Abschlussbericht kommt es auf die Art des Falls an.",
    sections: [
      ["Welche Fälle unterscheidet die EU?", "Der Cyber Resilience Act regelt die Cybersicherheit von Produkten mit digitalen Elementen. Für Hersteller im Anwendungsbereich sind zwei Auslöser wichtig. Der erste ist eine aktiv ausgenutzte Schwachstelle im Produkt. Der zweite ist ein schwerwiegender Vorfall mit Auswirkungen auf die Sicherheit des Produkts. Ein neu veröffentlichter Fehler allein belegt noch keine aktive Ausnutzung."],
      ["Wohin geht die Meldung?", "Die europäische Agentur für Cybersicherheit ENISA betreibt dafür eine gemeinsame Meldeplattform. Nach Kenntnis sind die Frühwarnung innerhalb von 24 Stunden und die ausführlichere Meldung innerhalb von 72 Stunden abzugeben. Klären Sie vorab, wer bei einem Kundenhinweis die Produktversion zuordnet und wer die Meldung veranlasst."],
      ["Welche Frist gilt für den Abschluss?", "Bei einer aktiv ausgenutzten Schwachstelle beginnt die Frist von höchstens 14 Tagen mit der Verfügbarkeit einer Korrekturmaßnahme. Bei einem schwerwiegenden Vorfall gilt ein Monat ab der ausführlicheren Meldung. Wer beide Fälle in derselben Liste führt, braucht deshalb getrennte Felder für die Bereitstellung der Korrektur und den Versand der Meldung."],
    ],
    steps: ["Produktverantwortliche und Vertretung je Produktlinie benennen.", "An einem fiktiven Kundenhinweis die Einstufung und den Zugang zur Meldeplattform prüfen.", "Betroffene Versionen, Zeitpunkte und die Kommunikation mit Nutzern nachvollziehbar dokumentieren."],
    sources: [["EU-Kommission – Meldepflichten und Plattform", "https://digital-strategy.ec.europa.eu/en/policies/cra-reporting"]],
    related: ["Nachweise für das Audit dokumentieren", "/wissen/dokumentenlenkung-audit"],
  },
  {
    slug: "iso-27000-2026-iso-27001",
    published: "2026-12-14",
    topic: "Informationssicherheit",
    title: "ISO 27000:2026 – was bedeutet sie für die ISO 27001?",
    summary: "Die im Juli 2026 erschienene ISO/IEC 27000 erklärt die Normenfamilie. Für die Anforderungen an ein Managementsystem für Informationssicherheit bleibt ISO/IEC 27001 maßgeblich.",
    sections: [
      ["Muss das Unternehmen sein Audit umstellen?", "Aus der Veröffentlichung der neuen Übersicht allein folgt kein Wechsel der Zertifizierungsgrundlage. ISO/IEC 27000 beschreibt die Grundideen eines Managementsystems für Informationssicherheit, kurz ISMS. Sie erklärt, wie die einzelnen Normen zusammenhängen. Für die Auditplanung zählt, welche Anforderungsnorm und welche Ausgabe mit der Zertifizierungsstelle vereinbart sind."],
      ["Was bedeutet das für eine Kundenanfrage?", "Schreibt der Einkauf eines Kunden nur „Nachweis nach ISO 27000“, fragen Sie nach dem erwarteten Beleg. Benötigt der Kunde ein Zertifikat nach ISO/IEC 27001 für einen bestimmten Standort oder eine Beschreibung der Sicherheitsprozesse für einen konkreten Dienst? Ein Zertifikat für den Hauptsitz beantwortet die Frage nach dem ausgelagerten Betrieb nur, wenn der Geltungsbereich ihn tatsächlich umfasst."],
      ["Wo hilft die neue Übersicht?", "Nutzen Sie sie bei der Einarbeitung von Fachbereichen. Lassen Sie Einkauf und IT an einem Lieferantenbeispiel gemeinsam klären, welches Risiko besteht, welche Maßnahme es begrenzt und welcher Beleg die Umsetzung zeigt. So wird sichtbar, ob die Beteiligten unter denselben Begriffen dasselbe verstehen."],
    ],
    steps: ["Normnummer und Ausgabe in Kundenanforderungen separat erfassen.", "Standorte und Dienste mit dem dokumentierten Geltungsbereich abgleichen.", "Unklare Formulierungen vor Abgabe des Angebots schriftlich klären."],
    sources: [["ISO – ISO/IEC 27000:2026 und ihre Rolle", "https://www.iso.org/standard/27000"]],
    related: ["ISO 27001 im Unternehmen umsetzen", "/iso-27001-software"],
  },
];

export const newsModified = articles.map(a => a.updated ?? a.published).sort().at(-1)!;
export function displayDate(date: string) {
  return new Date(date).toLocaleDateString("de-DE", { dateStyle: "long", timeZone: "UTC" });
}
