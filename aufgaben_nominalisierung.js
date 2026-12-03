(() => {
  // Bei einer Auswahlaufgabe klicken die Lernenden eine Antwort an.
  function auswahl(frage, optionen, loesung) {
    return { typ: "auswahl", frage, optionen, loesungen: [loesung] };
  }

  // Bei einer Texteingabe kann es mehrere zulässige Antworten geben.
  function eingabe(frage, ...loesungen) {
    return { typ: "eingabe", frage, loesungen };
  }

  // Bei dieser Aufgabe lassen sich mehrere Wörter gleichzeitig markieren.
  function woerter(frage, optionen, loesungen) {
    return { typ: "woerter", frage, optionen, loesungen };
  }

  const aufgaben = {
    wortbildung: [
      {
        text: "Die Vorlesung fällt heute aus.",
        felder: [
          woerter(
            "Welche beiden Wörter gehören zum trennbaren Verb?",
            ["Die", "Vorlesung", "fällt", "heute", "aus"],
            ["fällt", "aus"]
          )
        ],
        tipp: "Der erste Teil des Verbs ist konjugiert. Der zweite steht am Satzende.",
        erklaerung: "„fällt … aus“ gehört zusammen. Der Infinitiv lautet „ausfallen“."
      },
      {
        text: "ausfallen → ?",
        felder: [
          eingabe(
            "Bilden Sie das Nomen. Schreiben Sie auch den bestimmten Artikel.",
            "der Ausfall"
          )
        ],
        tipp: "Das Nomen ist maskulin und beginnt mit „Aus-“.",
        erklaerung: "Aus „ausfallen“ wird „der Ausfall“."
      },
      {
        text: "Die Vorlesung fällt aus. → Der Ausfall ___ überrascht die Studierenden.",
        felder: [
          eingabe("Was fällt aus? Ergänzen Sie „die Vorlesung“ im Genitiv.", "der Vorlesung")
        ],
        tipp: "Der bestimmte Artikel eines femininen Nomens lautet im Genitiv „der“.",
        erklaerung: "Aus dem Subjekt „die Vorlesung“ wird das Genitivattribut „der Vorlesung“."
      },
      {
        text: "Wegen ___ der Vorlesung geht Lea früher nach Hause.",
        felder: [
          eingabe("Setzen Sie „der Ausfall“ im Genitiv ein.", "des Ausfalls", "des Ausfalles")
        ],
        tipp: "Achten Sie auf den Artikel und auf die Genitivendung des maskulinen Nomens.",
        erklaerung: "Wegen des Ausfalls der Vorlesung geht Lea früher nach Hause."
      },
      {
        text: "Das Team sagt das Konzert ab. → Die ___ des Konzerts enttäuscht die Gäste.",
        felder: [
          eingabe("Welches Nomen zu „absagen“ passt in die Lücke?", "Absage")
        ],
        tipp: "Gesucht ist ein feminines Nomen mit der Endung „-e“.",
        erklaerung: "absagen → die Absage → die Absage des Konzerts"
      },
      {
        text: "Lea meldet sich für den Workshop an. → Nach ___ erhält sie eine Bestätigung.",
        felder: [
          eingabe("Bilden Sie das Nomen. Schreiben Sie den bestimmten Artikel und achten Sie auf die Verwendung des richtigen Falls.", "der Anmeldung")
        ],
        tipp: "„nach“ verlangt den Dativ. Das Nomen zu „sich anmelden“ ist feminin.",
        erklaerung: "sich anmelden → die Anmeldung → nach der Anmeldung"
      }
    ],

    "beim-durch": [
      {
        text: "Während Lea ihre Präsentation probt, klingelt ihr Handy.",
        felder: [
          auswahl(
            "Welche Frage beantwortet der Nebensatz mit „während“?",
            ["Wann klingelt das Handy?", "Wie klingelt das Handy?"],
            "Wann klingelt das Handy?"
          ),
          auswahl(
            "Welche Formulierung gibt dieselbe Bedeutung wieder?",
            ["Durch das Proben", "Beim Proben"],
            "Beim Proben"
          )
        ],
        tipp: "Das Handy klingelt in dem Moment, in dem Lea probt.",
        erklaerung: "Beim Proben klingelt Leas Handy. Beide Handlungen finden gleichzeitig statt."
      },
      {
        text: "Indem Lea ihre Präsentation mehrmals probt, wird sie sicherer.",
        felder: [
          auswahl(
            "Welche Frage beantwortet der Nebensatz mit „indem“?",
            ["Wann beginnt die Präsentation?", "Wie wird Lea sicherer?"],
            "Wie wird Lea sicherer?"
          ),
          auswahl(
            "Welche Formulierung bezeichnet ausdrücklich das Mittel?",
            ["Beim mehrmaligen Proben", "Durch mehrmaliges Proben"],
            "Durch mehrmaliges Proben"
          )
        ],
        tipp: "Gesucht ist das Mittel, mit dem Lea ihr Ziel erreicht.",
        erklaerung: "Durch mehrmaliges Proben wird Lea sicherer. „Beim Proben“ würde vor allem angeben, wann sie sicherer wird."
      },
      {
        text: "Während Amir den Bericht liest, entdeckt er einen Tippfehler.",
        felder: [
          eingabe(
            "Formulieren Sie den Satzanfang mit „beim“ und dem substantivierten Verb: ___ des Berichts entdeckt Amir einen Tippfehler.",
            "Beim Lesen"
          )
        ],
        tipp: "Nach „beim“ wird der Infinitiv als Nomen großgeschrieben.",
        erklaerung: "Beim Lesen des Berichts entdeckt Amir einen Tippfehler."
      },
      {
        text: "Amir verbessert seine Aussprache, indem er regelmäßig übt.",
        felder: [
          eingabe(
            "Ergänzen Sie den Satzanfang mit „durch“: ___ verbessert Amir seine Aussprache.",
            "Durch regelmäßiges Üben", "Durch das regelmäßige Üben"
          )
        ],
        tipp: "Verwenden Sie „regelmäßig“ als Adjektiv vor dem Nomen „Üben“.",
        erklaerung: "Durch regelmäßiges Üben verbessert Amir seine Aussprache."
      }
    ],

        stromrechnung: [
      {
        text: "Auf dem Küchentisch liegen zwei Jahresabrechnungen. Der Preis pro Kilowattstunde ist gleich geblieben. Beim Verbrauch stehen diesmal 2.700 kWh, im Vorjahr waren es 2.100 kWh.",
        felder: [
          auswahl(
            "Welche Präposition passt? ___ der beiden Rechnungen stellt die WG fest, dass sie mehr Strom verbraucht hat.",
            ["Mangels", "Anhand", "Trotz"],
            "Anhand"
          )
        ],
        tipp: "Die Rechnungen enthalten die Zahlen, auf die sich die Aussage der WG stützt.",
        erklaerung: "Anhand der beiden Rechnungen erkennt die WG, dass sie 600 kWh mehr verbraucht hat als im Vorjahr. Jetzt will sie wissen, welches Gerät dafür verantwortlich sein könnte."
      },

      {
        text: "Die WG leiht sich ein Strommessgerät. Sie steckt es zwischen die Steckdose und den Stecker des Geräts, das sie prüfen möchte.",
        felder: [
          eingabe(
            "Setzen Sie „ein Strommessgerät“ in der passenden Form ein: Mit ___ prüft die WG mehrere Geräte.",
            "einem Strommessgerät"
          )
        ],
        tipp: "„mit“ verlangt den Dativ. Das Nomen „Strommessgerät“ ist neutral.",
        erklaerung: "Mit einem Strommessgerät prüft die WG mehrere Geräte. Beim alten Gefrierschrank im Keller fällt ihr etwas auf. Mal zeigt das Messgerät einen hohen Wert an, mal fast null."
      },

      {
        text: "Eine einzelne Messung reicht beim Gefrierschrank also kaum aus. Die WG misst deshalb 24 Stunden lang, wie viel Strom er verbraucht.",
        felder: [
          eingabe(
            "Bilden Sie aus „messen“ ein Nomen auf „-ung“ und ergänzen Sie den unbestimmten Artikel: Mittels ___ über 24 Stunden bestimmt die WG den Tagesverbrauch.",
            "einer Messung"
          )
        ],
        tipp: "Das Nomen zu „messen“ ist feminin. Nach „mittels“ steht hier der Genitiv.",
        erklaerung: "Mittels einer Messung über 24 Stunden bestimmt die WG den Tagesverbrauch. Nach genau einem Tag zeigt das Messgerät 1,6 kWh an."
      },

      {
        text: "Lea trägt den gemessenen Tagesverbrauch in eine Tabelle ein. Die Tabelle berechnet daraus einen Schätzwert für das ganze Jahr.",
        felder: [
          auswahl(
            "Welche Präposition bezeichnet die Tabelle als Hilfsmittel? ___ einer Tabelle schätzt Lea den Jahresverbrauch des Gefrierschranks.",
            ["Wegen", "Trotz", "Mithilfe"],
            "Mithilfe"
          )
        ],
        tipp: "Lea nutzt die Tabelle, um den Verbrauch auf ein Jahr hochzurechnen.",
        erklaerung: "Mithilfe einer Tabelle schätzt Lea den Jahresverbrauch. Bei durchschnittlich 1,6 kWh pro Tag wären das 584 kWh im Jahr. Zum Vergleich: Der Mehrverbrauch der WG beträgt 600 kWh."
      },

      {
        text: "Indem die WG die beiden Werte vergleicht, findet sie eine mögliche Erklärung für den höheren Verbrauch.",
        felder: [
          eingabe(
            "Formulieren Sie den ganzen Nebensatz mit „durch“ und dem Nomen „Vergleich“ um. Ergänzen Sie den Satzanfang: ___ findet die WG eine mögliche Erklärung für den höheren Verbrauch.",
            "Durch den Vergleich der beiden Werte",
            "Durch den Vergleich beider Werte"
          )
        ],
        tipp: "Beginnen Sie mit „Durch den Vergleich“. Ergänzen Sie dann im Genitiv, was die WG vergleicht.",
        erklaerung: "Durch den Vergleich der beiden Werte findet die WG eine mögliche Erklärung. Der Gefrierschrank steht seit rund einem Jahr im Keller. Sein geschätzter Jahresverbrauch von 584 kWh entspricht fast dem gesamten Mehrverbrauch der WG."
      }
    ],

    campusticker: [
      {
        text: "Orga-Chat: „Zum Glück sind drei Leute eingesprungen! Jetzt können wir den Stand doch öffnen.“",
        felder: [
          auswahl(
            "___ der spontanen Unterstützung kann der Stand öffnen.",
            ["Mangels", "Dank", "Trotz"],
            "Dank"
          )
        ],
        tipp: "„Zum Glück“ zeigt, dass das Team die Unterstützung positiv bewertet.",
        erklaerung: "Dank der spontanen Unterstützung kann der Stand öffnen."
      },
      {
        text: "Orga-Chat: „Für das Quiz hat sich leider niemand angemeldet. Wir müssen es absagen.“",
        felder: [
          auswahl(
            "Welche Meldung gibt den Grund richtig wieder?",
            [
              "Wegen der vielen Anmeldungen fällt das Quiz aus.",
              "Trotz zahlreicher Anmeldungen fällt das Quiz aus.",
              "Mangels Anmeldungen fällt das Quiz aus."
            ],
            "Mangels Anmeldungen fällt das Quiz aus."
          )
        ],
        tipp: "Welcher Ausdruck bedeutet, dass etwas fehlt?",
        erklaerung: "„Mangels Anmeldungen“ bedeutet hier, dass das Quiz ausfällt, weil sich niemand angemeldet hat."
      },
      {
        text: "Orga-Chat: „Der Hörsaal wird renoviert. Der Vortrag findet deshalb über Zoom statt.“",
        felder: [
          eingabe(
            "Nominalisieren Sie „renovieren“: Wegen ___ des Hörsaals findet der Vortrag über Zoom statt.",
            "der Renovierung", "der Renovation"
          )
        ],
        tipp: "Gesucht sind der Genitivartikel und das Nomen zu „renovieren“.",
        erklaerung: "Wegen der Renovierung des Hörsaals findet der Vortrag in der Aula statt."
      },
      {
        text: "Orga-Chat: „Ich wollte auf keinen Fall einen Fehler machen. Deshalb habe ich lieber geschwiegen.“",
        felder: [
          auswahl(
            "Welcher Ausdruck bezeichnet das Motiv der Moderatorin?",
            ["Vor Freude über", "Aus Angst vor"],
            "Aus Angst vor"
          ),
          eingabe(
            "Ergänzen Sie „ein Fehler“: Aus Angst vor ___ schwieg die Moderatorin.",
            "einem Fehler"
          )
        ],
        tipp: "Man hat Angst vor etwas. Nach „Angst vor“ steht hier der Dativ.",
        erklaerung: "Aus Angst vor einem Fehler schwieg die Moderatorin. Die Angst erklärt ihre Entscheidung."
      },
      {
        text: "Orga-Chat: „Wir haben gewonnen! Ich musste einfach jubeln!“",
        felder: [
          auswahl(
            "Welcher Ausdruck passt zur spontanen Reaktion?",
            ["Vor Freude über", "Aus Angst vor"],
            "Vor Freude über"
          ),
          eingabe(
            "Ergänzen Sie „der Sieg“: Vor Freude über ___ jubelte die Kapitänin.",
            "den Sieg"
          )
        ],
        tipp: "Man freut sich über etwas. Nach „Freude über“ steht hier der Akkusativ.",
        erklaerung: "Vor Freude über den Sieg jubelte die Kapitänin. Der Sieg löst die Freude aus."
      }
    ],

    pannenkette: [
      {
        text: "Am Eisstand fällt der Strom aus, sodass die Kühlung ausfällt.",
        felder: [
          auswahl(
            "Welches Ereignis ist die Ursache?",
            ["Die Kühlung fällt aus.", "Der Strom fällt aus."],
            "Der Strom fällt aus."
          ),
          auswahl(
            "Welches Ereignis steht im sodass-Satz?",
            ["Der Strom fällt aus.", "Die Kühlung fällt aus."],
            "Die Kühlung fällt aus."
          )
        ],
        tipp: "Überlegen Sie, welches Ereignis das andere auslöst.",
        erklaerung: "Der Stromausfall ist die Ursache. Der sodass-Satz nennt die Folge: Die Kühlung fällt aus."
      },
      {
        text: "Der Strom fällt aus, sodass die Kühlung ausfällt.",
        felder: [
          eingabe(
            "Formulieren Sie die Ursache mit dem Nomen „Stromausfall“ und bestimmtem Artikel: Infolge ___ fällt die Kühlung aus.",
            "des Stromausfalls", "des Stromausfalles"
          )
        ],
        tipp: "Nach „infolge“ steht hier der Genitiv.",
        erklaerung: "Infolge des Stromausfalls fällt die Kühlung aus."
      },
      {
        text: "Jetzt fällt die Kühlung aus, sodass das Eis schmilzt.",
        felder: [
          auswahl(
            "Welche Rolle spielt der Ausfall der Kühlung in diesem Satz?",
            ["Er ist die Ursache.", "Er ist die Folge."],
            "Er ist die Ursache."
          )
        ],
        tipp: "Was bringt das Eis zum Schmelzen?",
        erklaerung: "Im ersten Satz war der Ausfall der Kühlung die Folge. Jetzt löst er die nächste Panne aus."
      },
      {
        text: "Die Kühlung fällt aus, sodass das Eis schmilzt.",
        felder: [
          eingabe(
            "Bilden Sie aus „Die Kühlung fällt aus“ eine Nominalgruppe mit „Ausfall“: Infolge ___ schmilzt das Eis.",
            "des Ausfalls der Kühlung", "des Ausfalles der Kühlung"
          )
        ],
        tipp: "Beginnen Sie mit „des Ausfalls“. Ergänzen Sie dann, was ausfällt.",
        erklaerung: "Infolge des Ausfalls der Kühlung schmilzt das Eis. Damit haben Sie die ganze Pannenkette rekonstruiert."
      }
    ]
  };
  function vereinheitlicheLeerzeichen(text) {
    return text.normalize("NFC").trim().replace(/\s+/g, " ");
  }

  function erstelleFeld(feld, name) {
    const gruppe = document.createElement("fieldset");
    const beschriftung = document.createElement("legend");
    beschriftung.textContent = feld.frage;
    gruppe.append(beschriftung);

    if (feld.typ === "eingabe") {
      const eingabe = document.createElement("input");
      eingabe.type = "text";
      eingabe.name = name;
      eingabe.size = 28;
      eingabe.style.maxWidth = "100%";
      eingabe.style.boxSizing = "border-box";
      eingabe.setAttribute("aria-label", feld.frage);
      gruppe.append(eingabe);
      return gruppe;
    }

    for (const option of feld.optionen) {
      const label = document.createElement("label");
      const auswahlfeld = document.createElement("input");

      auswahlfeld.type = feld.typ === "woerter" ? "checkbox" : "radio";
      auswahlfeld.name = name;
      auswahlfeld.value = option;

      label.append(auswahlfeld, ` ${option}`);
      gruppe.append(label);

      if (feld.typ === "woerter") {
        gruppe.append(" ");
      } else {
        gruppe.append(document.createElement("br"));
      }
    }

    return gruppe;
  }

  function pruefeFeld(gruppe, feld) {
    if (feld.typ === "eingabe") {
      const antwort = vereinheitlicheLeerzeichen(
        gruppe.querySelector("input").value
      );

      return feld.loesungen.some(
        loesung => antwort === vereinheitlicheLeerzeichen(loesung)
      );
    }

    const markiert = Array.from(
      gruppe.querySelectorAll("input:checked"),
      element => element.value
    );

    return markiert.length === feld.loesungen.length
      && feld.loesungen.every(loesung => markiert.includes(loesung));
  }

  function starteAufgabe(karte) {
    const schritte = aufgaben[karte.dataset.nominalaufgabe];
    const bereich = karte.querySelector("[data-uebungsbereich]");
    let schrittIndex = 0;

    function zeigeSchritt(fokusSetzen = false) {
      const schritt = schritte[schrittIndex];

      const formular = document.createElement("form");
      const stand = document.createElement("h3");
      stand.textContent = `Schritt ${schrittIndex + 1} von ${schritte.length}`;
      stand.tabIndex = -1;

      const ausgangssatz = document.createElement("p");
      ausgangssatz.className = "beispielsatz";
      ausgangssatz.textContent = schritt.text;

      formular.append(stand, ausgangssatz);

      const gruppen = schritt.felder.map((feld, index) => {
        const name = `${karte.dataset.nominalaufgabe}-${schrittIndex}-${index}`;
        const gruppe = erstelleFeld(feld, name);
        formular.append(gruppe);
        return gruppe;
      });

      const pruefen = document.createElement("button");
      pruefen.type = "submit";
      pruefen.className = "linkbutton";
      pruefen.textContent = "Antwort prüfen";

      const rueckmeldung = document.createElement("p");
      rueckmeldung.setAttribute("role", "status");

      const weiter = document.createElement("button");
      weiter.type = "button";
      weiter.className = "linkbutton";
      weiter.hidden = true;

      formular.append(pruefen, rueckmeldung, weiter);
      bereich.replaceChildren(formular);

      if (fokusSetzen) {
        stand.focus();
      }

      formular.addEventListener("submit", ereignis => {
        ereignis.preventDefault();

        if (pruefen.disabled) return;

        const fehlerIndexe = [];

        schritt.felder.forEach((feld, index) => {
          if (!pruefeFeld(gruppen[index], feld)) {
            fehlerIndexe.push(index);
          }
        });

        if (fehlerIndexe.length > 0) {
          const nummern = fehlerIndexe.map(index => index + 1).join(", ");
          const hinweis = gruppen.length === 1
            ? "Versuchen Sie es noch einmal."
            : `Prüfen Sie Teil ${nummern} noch einmal.`;

          rueckmeldung.textContent = `${hinweis} Tipp: ${schritt.tipp}`;
          gruppen[fehlerIndexe[0]].querySelector("input").focus();
          return;
        }

        for (const gruppe of gruppen) {
          gruppe.disabled = true;
        }

        pruefen.disabled = true;
        pruefen.hidden = true;

        const istLetzterSchritt = schrittIndex === schritte.length - 1;

        rueckmeldung.textContent = istLetzterSchritt
          ? `Richtig! ${schritt.erklaerung} Aufgabe abgeschlossen.`
          : `Richtig! ${schritt.erklaerung}`;

        weiter.textContent = istLetzterSchritt
          ? "Aufgabe noch einmal üben"
          : "Nächster Schritt";

        weiter.hidden = false;
        weiter.focus();
      });

      weiter.addEventListener("click", () => {
        const istLetzterSchritt = schrittIndex === schritte.length - 1;
        schrittIndex = istLetzterSchritt ? 0 : schrittIndex + 1;
        zeigeSchritt(true);
      });
    }

    zeigeSchritt();
  }

  document.querySelectorAll("[data-nominalaufgabe]").forEach(starteAufgabe);
})();