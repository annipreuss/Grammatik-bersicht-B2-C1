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
  const regel = seite.querySelector("#regelfrage");
  const regelfeedback = seite.querySelector("#regelfeedback");
  const erneut = seite.querySelector("#erneut");

  const woerter = [...seite.querySelectorAll("[data-ziel]")];
  const regelAntworten = regel.querySelectorAll("[data-regel]");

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
        regel.hidden = false;
        regelAntworten[0].focus();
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

  for (const antwort of regelAntworten) {
    antwort.addEventListener("click", () => {
      if (antwort.dataset.regel === "verb") {
        regelfeedback.textContent =
          "Lesen Sie die zweite Meldung erneut. Welches Wort wird durch das Adjektiv beschrieben?";
        return;
      }

      regelfeedback.textContent =
        "Genau. Im Nebensatz beschreibt das Adjektiv als Adverb das Verb." +
        "Vor dem Nomen bekommt das Adjektiv eine Endung." ;

      for (const wahl of regelAntworten) {
        wahl.disabled = true;
      }

      erneut.hidden = false;
      erneut.focus();
    });
  }

  erneut.addEventListener("click", () => {
    nummer = 0;

    for (const wort of seite.querySelectorAll(".gefunden")) {
      wort.classList.remove("gefunden");
    }

    for (const antwort of regelAntworten) {
      antwort.disabled = false;
    }

    regel.hidden = true;
    regelfeedback.textContent = "";
    erneut.hidden = true;

    zeigeFrage();
    woerter[0].focus();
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