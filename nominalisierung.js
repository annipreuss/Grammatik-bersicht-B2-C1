(() => {
  const seite = document.querySelector(".nominalisierung");
  if (!seite) return;

  // GRAMMATIKSEITE: Entsprechungen in den beiden Meldungen finden

  const schritte = [
    {
      ziel: "ereignis",
      frage: "Frage: Welches Wort in der zweiten Meldung entspricht „geschneit hat“?",
      tipp: "Tipp: Suchen Sie das Nomen, das das Wetterereignis bezeichnet.",
      antwort:
        "„Geschneit hat“ und „Schneefalls“ bezeichnen dasselbe Ereignis. " +
        "Die Grundform des Nomens ist „der Schneefall“."
    },
    {
      ziel: "grund",
      frage: "Frage: Welches Wort übernimmt die Funktion von „weil“?",
      tipp: "Tipp: Suchen Sie die Präposition, die den Grund einleitet.",
      antwort:
        "„Weil“ leitet den Nebensatz ein. „Wegen“ leitet die Nominalgruppe ein. " +
        "Beide kennzeichnen den Grund."
    },
    {
      ziel: "art",
      frage: "Frage: Wo finden Sie „stark“ in der zweiten Meldung wieder?",
      tipp: "Tipp: Suchen Sie das Wort, das den Schneefall genauer beschreibt.",
      antwort: "Aus „stark“ wird hier „starken“."
    },


    {
      ziel: "auswertung-verb",
      frage: "Frage: Welches Nomen entspricht „ausgewertet hat“?",
      tipp: "Tipp: Suchen Sie das Nomen für die Tätigkeit der Forschungsgruppe.",
      antwort:
        "Aus dem Verb „auswerten“ wird das Nomen „die Auswertung“. " +
        "Nach „nach“ steht es im Dativ: „nach der Auswertung“."
    },
    {
      ziel: "auswertung-temporal",
      frage: "Frage: Welche Präposition übernimmt die Funktion von „nachdem“?",
      tipp: "Tipp: Welches Wort zeigt, dass die Diskussion erst nach der Auswertung stattfindet?",
      antwort:
        "„Nachdem“ leitet den temporalen Nebensatz ein. „Nach“ leitet die " +
        "Nominalgruppe ein. In beiden Sätzen wertet die Forschungsgruppe " +
        "zuerst die Daten aus und diskutiert anschließend die Ergebnisse."
    },
    {
      ziel: "auswertung-objekt",
      frage: "Frage: Wo finden Sie das Akkusativobjekt „die Daten“ in der Nominalgruppe wieder?",
      tipp: "Tipp: Welche Wortgruppe gibt an, was die Forschungsgruppe auswertet?",
      antwort:
        "Im Nebensatz ist „die Daten“ das Akkusativobjekt zu „auswerten“. " +
        "Beim Nomen „Auswertung“ wird daraus das Genitivattribut „der Daten“."
    },

    {
      ziel: "campuskarte-verb",
      frage: "Frage: Welches Nomen entspricht dem Verb „verlieren“?",
      tipp: "Tipp: Welches Wort bezeichnet das Ereignis, nach dem Sie eine Ersatzkarte brauchen?",
      antwort:
        "Aus dem Verb „verlieren“ wird das Nomen „der Verlust“. " +
        "In der Formulierung „bei Verlust“ steht das Nomen ohne Artikel."
    },
    {
      ziel: "campuskarte-konditional",
      frage: "Frage: Welche Präposition übernimmt die Funktion von „falls“?",
      tipp: "Tipp: Welches Wort leitet die Bedingung für den Antrag auf eine Ersatzkarte ein?",
      antwort:
        "„Falls“ leitet den Konditionalsatz ein. In der Nominalgruppe " +
        "drückt „bei“ dieselbe Bedingung aus: „bei Verlust Ihrer Campuskarte“."
    },
    {
      ziel: "campuskarte-objekt",
      frage: "Frage: Wo finden Sie das Akkusativobjekt „Ihre Campuskarte“ in der Nominalgruppe wieder?",
      tipp: "Tipp: Achten Sie auf die Endung des Possessivartikels „Ihre“.",
      antwort:
        "Im Nebensatz steht „Ihre Campuskarte“ im Akkusativ. " +
        "Beim Nomen „Verlust“ wird daraus das Genitivattribut „Ihrer Campuskarte“. " +
        "Die Veränderung sehen Sie am Possessivartikel: „Ihre“ wird zu „Ihrer“."
    },

    {
      ziel: "wasser-verb",
      frage: "Frage: Welches Nomen entspricht „zu überprüfen“?",
      tipp: "Tipp: Suchen Sie das Nomen für die Tätigkeit, zu der die Laborantin die Proben braucht.",
      antwort:
        "Aus dem Verb „überprüfen“ wird das Nomen „die Überprüfung“. " +
        "Im zweiten Satz heißt es „zur Überprüfung“."
    },
    {
      ziel: "wasser-final",
      frage: "Frage: Welches Wort drückt in der Nominalgruppe den Zweck aus, den „um … zu“ im ersten Satz einleitet?",
      tipp: "Tipp: Welches Wort vor „Überprüfung“ beantwortet zusammen mit dem Nomen die Frage „Wozu?“?",
      antwort:
        "„Um … zu“ leitet den finalen Infinitivsatz ein. In der Nominalgruppe " +
        "drückt die Präposition „zu“ den Zweck aus. „Zu“ und der Dativartikel " +
        "„der“ verschmelzen zu „zur“: „zur Überprüfung der Wasserqualität“."
    },
    {
      ziel: "wasser-objekt",
      frage: "Frage: Wo finden Sie das Akkusativobjekt „die Wasserqualität“ in der Nominalgruppe wieder?",
      tipp: "Tipp: Was möchte die Laborantin überprüfen?",
      antwort:
        "Im Infinitivsatz ist „die Wasserqualität“ das Akkusativobjekt zu " +
        "„überprüfen“. Beim Nomen „Überprüfung“ wird daraus das " +
        "Genitivattribut „der Wasserqualität“."
    },

    {
      ziel: "beamer-verb",
      frage: "Frage: Welches Nomen entspricht „ausgefallen ist“?",
      tipp: "Tipp: Suchen Sie das Nomen für das technische Problem.",
      antwort:
        "Aus dem Verb „ausfallen“ wird das Nomen „der Ausfall“. " +
        "Nach „trotz“ steht es hier im Genitiv: „trotz des Ausfalls“."
    },
    {
      ziel: "beamer-konzessiv",
      frage: "Frage: Welche Präposition übernimmt die Funktion von „obwohl“?",
      tipp: "Tipp: Welches Wort leitet das Hindernis ein, das die Dozentin überwindet?",
      antwort:
        "„Obwohl“ leitet den konzessiven Nebensatz ein. „Trotz“ leitet die " +
        "Nominalgruppe ein. Der Beamer ist ausgefallen und die Dozentin " +
        "setzt ihre Vorlesung trotzdem fort."
    },
    {
      ziel: "beamer-subjekt",
      frage: "Frage: Wo finden Sie das Subjekt „der Beamer“ in der Nominalgruppe wieder?",
      tipp: "Tipp: Welche Wortgruppe gibt an, welches Gerät ausgefallen ist?",
      antwort:
        "Im Nebensatz ist „der Beamer“ das Subjekt zu „ausgefallen ist“. " +
        "Beim Nomen „Ausfall“ wird daraus das Genitivattribut „des Beamers“: " +
        "„der Ausfall des Beamers“."
    },
  ];

  const frage = seite.querySelector("#wortfrage");
  const feedback = seite.querySelector("#wortfeedback");
  const weiter = seite.querySelector("#weiter-vergleichen");
  const erneut = seite.querySelector("#erneut");

  const woerter = [...seite.querySelectorAll("[data-ziel]")];

  let nummer = 0;

  function zeigeFrage() {
    const schritt = schritte[nummer];
    const quelle = seite.querySelector(`[data-quelle="${schritt.ziel}"]`);
	const aktivesBeispiel = quelle.closest("[data-satzbeispiel]");

	for (const beispiel of seite.querySelectorAll("[data-satzbeispiel]")) {
	  beispiel.hidden = beispiel !== aktivesBeispiel;
	}

    frage.textContent = schritt.frage;
    feedback.textContent = "";
    weiter.hidden = true;

    quelle.classList.add("gesucht");

    for (const wort of woerter) {
      wort.disabled = wort.classList.contains("gefunden");
    }
  }

  for (const wort of woerter) {
    wort.addEventListener("click", () => {
      const schritt = schritte[nummer];

      if (wort.dataset.ziel !== schritt.ziel) {
        feedback.textContent = schritt.tipp;
        return;
      }

      const quelle = seite.querySelector(`[data-quelle="${schritt.ziel}"]`);

      quelle.classList.replace("gesucht", "gefunden");
      wort.classList.add("gefunden");
      feedback.textContent = schritt.antwort;

      for (const ziel of woerter) {
        ziel.disabled = true;
      }

      if (nummer === schritte.length - 1) {
        erneut.hidden = false;
        erneut.focus();
      } else {
        weiter.hidden = false;
        weiter.focus();
      }
    });
  }

  weiter.addEventListener("click", () => {
    nummer++;
    zeigeFrage();

  woerter.find(wort => !wort.disabled && !wort.closest("[hidden]"))?.focus();
  });

erneut.addEventListener("click", () => {
  nummer = 0;

  for (const element of seite.querySelectorAll(".gefunden, .gesucht")) {
    element.classList.remove("gefunden", "gesucht");
  }

  erneut.hidden = true;
  zeigeFrage();

  woerter.find(wort => !wort.disabled && !wort.closest("[hidden]"))?.focus();
});
  
 
  zeigeFrage();

  // AUFGABE 1: Dativ und Genitivattribut getrennt prüfen

  const formular = document.querySelector("#schule form");
  if (!formular) return;
  const besuch = formular.elements.namedItem("besuch");
  const schule = formular.elements.namedItem("schule");
  const bauFeedback = formular.querySelector('[role="status"]');

  formular.addEventListener("change", () => {
    bauFeedback.textContent = "";

    for (const feld of [besuch, schule]) {
      feld.removeAttribute("aria-invalid");
    }
  });

  formular.addEventListener("submit", event => {
    event.preventDefault();

    const besuchPasst = besuch.value === "dem Besuch";
    const schulePasst = schule.value === "einer neuen Schule";

    besuch.setAttribute("aria-invalid", String(!besuchPasst));
    schule.setAttribute("aria-invalid", String(!schulePasst));

    const hinweise = [];

    if (!besuchPasst) {
      hinweise.push(
        "Die Präposition „mit“ verlangt den Dativ. " +
        "Prüfen Sie den Artikel vor „Besuch“."
      );
    }

    if (!schulePasst) {
      hinweise.push(
        "„Eine neue Schule“ ist das Objekt von „besucht“. " +
        "Als Ergänzung zum Nomen „Besuch“ steht die Wortgruppe hier im Genitiv."
      );
    }

    if (hinweise.length > 0) {
      bauFeedback.textContent = hinweise.join(" ");
    } else {
      bauFeedback.textContent =
        "Richtig. Nach „mit“ steht der Dativ: mit dem Besuch. " +
        "„Einer neuen Schule“ ist das Genitivattribut zu „Besuch“.";
    }
  });

  // AUFGABE 2: Eigene Formulierung mit einem Beispiel vergleichen

  const preise = document.querySelector("#preise");
  if (!preise) return;
  const feld = preise.querySelector("#nebensatz");
  const muster = preise.querySelector(".muster");
  const vergleichFeedback = preise.querySelector('[role="status"]');
  const vergleichButton = preise.querySelector("[data-enter-bestaetigen]");

  feld.addEventListener("input", () => {
    muster.hidden = true;
    vergleichFeedback.textContent = "";
  });

  vergleichButton.addEventListener("click", () => {
    if (!feld.value.trim()) {
      vergleichFeedback.textContent = "Schreiben Sie zuerst Ihren Nebensatz.";
      feld.focus();
      return;
    }

    muster.hidden = false;
    vergleichFeedback.textContent =
      "Vergleichen Sie Ihren Nebensatz mit der möglichen Formulierung.";
  });
  
})();

/* ========================================
   NOM-O-MAT
   ======================================== */

function initialisiereNomomat() {

    const nomomat = document.querySelector(".nomomat");

    if (!nomomat) return;

	const wortliste = [
		{ adverb: "abends", adjektive: ["abendlich"] },
		{ adverb: "bald", adjektive: ["baldig"] },
		{ adverb: "gestern", adjektive: ["gestrig"] },
		{ adverb: "hier", adjektive: ["hiesig"] },
		{ adverb: "heute", adjektive: ["heutig"] },
		{ adverb: "immer", adjektive: ["ständig", "ewig"] },
		{ adverb: "jeden Tag", adjektive: ["täglich"] },
		{ adverb: "jeden Monat", adjektive: ["monatlich"] },
		{ adverb: "jedes Jahr", adjektive: ["jährlich"] },
		{ adverb: "jetzt", adjektive: ["jetzig", "momentan", "derzeitig", "gegenwärtig"] },
		{ adverb: "leider", adjektive: ["bedauerlich"] },
		{ adverb: "mehrmals", adjektive: ["mehrmalig"] },
		{ adverb: "mehrere Stunden", adjektive: ["mehrstündig"] },
		{ adverb: "morgen", adjektive: ["morgig"] },
		{ adverb: "nachts", adjektive: ["nächtlich"] },
		{ adverb: "oft", adjektive: ["häufig", "wiederholt"] },
		{ adverb: "sehr", adjektive: ["groß", "stark"] },
		{ adverb: "sofort", adjektive: ["sofortig"] },
		{ adverb: "gleich", adjektive: ["gleich"] },
		{ adverb: "umsonst", adjektive: ["vergeblich", "kostenlos"] },
		{ adverb: "vergebens", adjektive: ["vergeblich"] },
		{ adverb: "wenig", adjektive: ["wenig", "gering"] }
	];


    const nachschlagen = nomomat.querySelector("#nomomat-nachschlagen");
    const ueben = nomomat.querySelector("#nomomat-ueben");

    const nachschlagebereich = nomomat.querySelector("#nomomat-nachschlagebereich");
    const uebungsbereich = nomomat.querySelector("#nomomat-uebungsbereich");

    const ausgabe = nomomat.querySelector("#nomomat-ausgabe");
    const beispiele = nomomat.querySelector("#nomomat-beispiele");
	
	const wortfaecher = nomomat.querySelector("#nomomat-wortfaecher");
	const auswahl = nomomat.querySelector("#nomomat-auswahl");
	const start = nomomat.querySelector("#nomomat-start");

	let ausgewaehltesWort = null;
	const fortschritt = nomomat.querySelector("#nomomat-fortschritt");
	const uebungswort = nomomat.querySelector("#nomomat-uebungswort");
	const formular = nomomat.querySelector("#nomomat-uebungsformular");
	const eingabe = nomomat.querySelector("#nomomat-eingabe");
	const rueckmeldung = nomomat.querySelector("#nomomat-rueckmeldung");
	const weiter = nomomat.querySelector("#nomomat-weiter");

	let uebungsreihenfolge = [];
	let aktuellePosition = 0;
	let fehlversuche = 0;
	let richtigeAntworten = 0;

	wortliste.forEach(wort => {

		const button = document.createElement("button");

		button.type = "button";
		button.classList.add("nomomat-wortfach");
		button.textContent = wort.adverb;
		button.setAttribute("aria-pressed", "false");

		wortfaecher.appendChild(button);

		button.addEventListener("click", () => {

			ausgewaehltesWort = wort;

			auswahl.textContent = wort.adverb;
			start.disabled = false;

			wortfaecher.querySelectorAll("button").forEach(fach => {
				fach.setAttribute("aria-pressed", "false");
			});

			button.setAttribute("aria-pressed", "true");

			ausgabe.textContent = "";
			beispiele.hidden = true;

		});

	});
	
	function starteUebung() {

		uebungsreihenfolge = [...wortliste];

		for (let i = uebungsreihenfolge.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));

			[uebungsreihenfolge[i], uebungsreihenfolge[j]] =
			[uebungsreihenfolge[j], uebungsreihenfolge[i]];
		}

		aktuellePosition = 0;
		richtigeAntworten = 0;

		zeigeUebungswort();

	}
	function zeigeUebungswort() {

		fehlversuche = 0;

		ausgabe.textContent = "";
		rueckmeldung.textContent = "";
		delete rueckmeldung.dataset.ergebnis;
		eingabe.value = "";

		beispiele.hidden = true;
		weiter.hidden = true;

		if (aktuellePosition >= uebungsreihenfolge.length) {

			fortschritt.textContent = "Übung abgeschlossen";

			uebungswort.textContent =
				richtigeAntworten + " von " +
				wortliste.length + " Wörtern richtig";

			formular.hidden = true;

			weiter.textContent = "Erneut üben";
			weiter.hidden = false;

			return;
		}

		formular.hidden = false;
		eingabe.disabled = false;

		formular.querySelector("button").disabled = false;

		weiter.textContent = "Nächstes Wort";

		const wort = uebungsreihenfolge[aktuellePosition];

		uebungswort.textContent = wort.adverb;

		fortschritt.textContent =
			"Wort " + (aktuellePosition + 1) +
			" von " + uebungsreihenfolge.length;

		eingabe.focus();

	}
	formular.addEventListener("submit", event => {

		event.preventDefault();

		if (eingabe.disabled) return;

		const wort = uebungsreihenfolge[aktuellePosition];

		if (!wort) return;

		const antwort = eingabe.value.trim().toLocaleLowerCase("de");

		if (!antwort) return;

		if (wort.adjektive.includes(antwort)) {

			richtigeAntworten++;

			rueckmeldung.textContent = "Richtig!";
			rueckmeldung.dataset.ergebnis = "richtig";

			beendeUebungswort();

		} else {

			fehlversuche++;

			rueckmeldung.dataset.ergebnis = "falsch";

			if (fehlversuche >= 3) {

				rueckmeldung.textContent =
					"Die möglichen Lösungen stehen im Ausgabefach.";

				beendeUebungswort();

			} else {

				rueckmeldung.textContent =
					"Leider falsch. Noch " + (3 - fehlversuche) +
					(3 - fehlversuche === 1 ? " Versuch." : " Versuche.");

				eingabe.focus();
				eingabe.select();

			}

		}

	});
	
	function beendeUebungswort() {

		const wort = uebungsreihenfolge[aktuellePosition];

		ausgabe.textContent = wort.adjektive.join(" / ");

		eingabe.disabled = true;

		formular.querySelector("button").disabled = true;

		weiter.hidden = false;
		weiter.focus();

	}
		
	weiter.addEventListener("click", () => {

		if (aktuellePosition >= uebungsreihenfolge.length) {

			starteUebung();

		} else {

			aktuellePosition++;

			zeigeUebungswort();

		}

	});
		
	start.addEventListener("click", () => {

    if (!ausgewaehltesWort) return;

    ausgabe.textContent = ausgewaehltesWort.adjektive.join(" / ");

	});
	
    nachschlagen.addEventListener("click", () => {

        nachschlagebereich.hidden = false;
        uebungsbereich.hidden = true;

        nachschlagen.setAttribute("aria-pressed", "true");
        ueben.setAttribute("aria-pressed", "false");

        ausgabe.textContent = "";
        beispiele.hidden = true;

    });

    ueben.addEventListener("click", () => {

        nachschlagebereich.hidden = true;
        uebungsbereich.hidden = false;

        nachschlagen.setAttribute("aria-pressed", "false");
        ueben.setAttribute("aria-pressed", "true");

        ausgabe.textContent = "";
        beispiele.hidden = true;
	starteUebung();
    });

}

initialisiereNomomat();

/* ========================================
   BAUSATZ NOMINALISIERUNG
   ======================================== */

function initialisiereBausatz() {

    const bausatz = document.querySelector(".nominalbausatz");

    if (!bausatz) return;

    const verbal = bausatz.querySelector("#bausatz-verbal");
    const nominal = bausatz.querySelector("#bausatz-nominal");

    const regeln = bausatz.querySelectorAll(".bausatz-regel");
    const schalter = bausatz.querySelectorAll(".bausatz-schalter");

    const beispieltitel = bausatz.querySelector("#bausatz-beispieltitel");
    const beispielsatz = bausatz.querySelector("#bausatz-beispielsatz");

    /* Beispielsätze */

    const beispiele = {

        gesamt: {
            verbal: "Wir überprüfen regelmäßig die Messwerte.",
            nominal: "Unsere regelmäßige Überprüfung der Messwerte"
        },

        verb: {
            verbal: "Die Studierenden <b>untersuchen</b> die Proben.",
            nominal: "Die <b>Untersuchung</b> der Proben durch die Studierenden"
        },

        kasus: {
            verbal: "Das Labor analysiert <b>die Proben</b>.",
            nominal: "Die Analyse <b>der Proben</b> durch das Labor"
        },

        agens: {
            verbal: "Das Gerät wird <b>von der Technikerin</b> repariert.",
            nominal: "Die Reparatur des Geräts <b>durch die Technikerin</b>"
        },

        adverb: {
            verbal: "Die Messwerte werden <b>regelmäßig</b> überprüft.",
            nominal: "Die <b>regelmäßige</b> Überprüfung der Messwerte"
        },

        pronomen: {
            verbal: "<b>Wir</b> überprüfen die Messwerte.",
            nominal: "<b>Unsere</b> Überprüfung der Messwerte"
        }

    };

    /* Beispielsätze anzeigen */

    function zeigeBeispiel(regel, istNominal) {

        beispieltitel.textContent =
            istNominal ? "Nominalstil" : "Verbalstil";

        beispielsatz.innerHTML =
            istNominal
                ? beispiele[regel].nominal
                : beispiele[regel].verbal;

    }

    /* Alle Schalter gleichzeitig umlegen */

    function setzeAlleSchalter(istNominal) {

        schalter.forEach(einzelnerSchalter => {

            einzelnerSchalter.setAttribute(
                "aria-checked",
                String(istNominal)
            );

        });

        verbal.setAttribute("aria-pressed", String(!istNominal));
        nominal.setAttribute("aria-pressed", String(istNominal));

        zeigeBeispiel("gesamt", istNominal);

    }

    /* Zentrale Modusbuttons */

    verbal.addEventListener("click", () => {

        setzeAlleSchalter(false);

    });

    nominal.addEventListener("click", () => {

        setzeAlleSchalter(true);

    });

    /* Einzelne Schalter */

    regeln.forEach(regel => {

        const einzelnerSchalter =
            regel.querySelector(".bausatz-schalter");

        einzelnerSchalter.addEventListener("click", () => {

            const istNominal =
                einzelnerSchalter.getAttribute("aria-checked") !== "true";

            einzelnerSchalter.setAttribute(
                "aria-checked",
                String(istNominal)
            );

            zeigeBeispiel(regel.dataset.regel, istNominal);

            const alleNominal = [...schalter].every(s =>
                s.getAttribute("aria-checked") === "true"
            );

            const alleVerbal = [...schalter].every(s =>
                s.getAttribute("aria-checked") === "false"
            );

            verbal.setAttribute("aria-pressed", String(alleVerbal));
            nominal.setAttribute("aria-pressed", String(alleNominal));

        });

    });

}

initialisiereBausatz();