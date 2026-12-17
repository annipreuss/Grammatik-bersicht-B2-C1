scormStarten();

const urlZiel = new URLSearchParams(window.location.search).get("sco");
const gestarteteKarte = urlZiel || (scormAktiv
  ? scormAPI.GetValue("cmi.launch_data")
  : "");

const startIndex = aufgabenKarten.findIndex(
  karte => karte.dataset.nominalaufgabe === gestarteteKarte
);

if (startIndex >= 0) {
  aktuelleAufgabe = startIndex;
  aufgabeAnzeigen();

  if (scormAktiv) {
    scormAbschliessen();
  }
}

function normalisieren(text) {
  return text
    .normalize("NFC")
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase("de");
}

function auswerten(felder) {
  let ausgefuellt = 0;
  let richtig = 0;

  for (const feld of felder) {
	const eingabe = normalisieren(feld.value);

	const loesungen = feld.dataset.loesung
	  .split("|")
	  .map(normalisieren);

	const passt = loesungen.includes(eingabe);

    if (eingabe) ausgefuellt++;
    if (passt) richtig++;

    feld.classList.toggle("luecke-richtig", passt);
    feld.classList.toggle("luecke-falsch", !passt);
    feld.setAttribute("aria-invalid", String(!passt));
  }

  return { ausgefuellt, richtig };
}

function eingabenLaden(felder) {
  const gespeichert = scormAPI.GetValue("cmi.suspend_data");
  if (!gespeichert) return;

  try {
    const werte = JSON.parse(gespeichert);
    if (!Array.isArray(werte)) return;

    felder.forEach((feld, index) => {
      if (typeof werte[index] === "string") {
        feld.value = werte[index];
      }
    });
  } catch {
    console.warn("Die gespeicherten Eingaben konnten nicht gelesen werden.");
  }
}

function karteEinrichten(karte) {
  const felder = [...karte.querySelectorAll("input[data-loesung]")];
  if (felder.length === 0) return;

  const istGestarteteKarte =
    scormAktiv && karte.dataset.nominalaufgabe === gestarteteKarte;

  const teilaufgaben = karte.querySelectorAll("[data-teilaufgabe]");

  // Gespeicherte Eingaben der gesamten Aufgabenkarte laden
  if (istGestarteteKarte) {
    eingabenLaden(felder);
  }

  // Teilaufgaben einzeln oder gesamte Karte gemeinsam auswerten
  if (teilaufgaben.length > 0) {
    teilaufgaben.forEach(teilaufgabe => {
      auswertungEinrichten(teilaufgabe, istGestarteteKarte);
    });
  } else {
    auswertungEinrichten(karte, istGestarteteKarte);
  }

  // Eingaben der gesamten Aufgabenkarte speichern
  let speicherTimer;

  karte.addEventListener("input", () => {
    if (!istGestarteteKarte || !scormAktiv) return;

    clearTimeout(speicherTimer);

    const werte = felder.map(feld => feld.value);

    const gesetzt = scormWertSetzen(
      "cmi.suspend_data",
      JSON.stringify(werte)
    );

    if (!gesetzt) return;

    speicherTimer = setTimeout(() => {
      if (scormAktiv) scormSpeichern();
    }, 700);
  });
}

function auswertungEinrichten(bereich, istGestarteteKarte) {
  const felder = [...bereich.querySelectorAll("input[data-loesung]")];
  if (felder.length === 0) return;

  const titel = bereich.querySelector("h2").textContent;

  felder.forEach((feld, index) => {
    feld.setAttribute("aria-label", `${titel}, Lücke ${index + 1}`);
    feld.autocomplete = "off";

    const ersteLoesung = feld.dataset.loesung.split("|")[0];

    feld.size = Math.min(65, Math.max(14, ersteLoesung.length + 2));
    feld.style.maxWidth = "100%";
    feld.style.boxSizing = "border-box";
  });

  // Prüfbutton erstellen
  const pruefen = document.createElement("button");
  pruefen.type = "button";
  pruefen.className = "linkbutton";
  pruefen.textContent = "Antworten prüfen";
  pruefen.setAttribute("data-enter-bestaetigen", "");

  // Rückmeldung erstellen
  const rueckmeldung = document.createElement("p");
  rueckmeldung.setAttribute("role", "status");

  // Beispiellösungen erstellen
  const beispielloesungen = document.createElement("div");
  beispielloesungen.hidden = true;

  const loesungstitel = document.createElement("p");
  loesungstitel.textContent = "Beispiellösungen";

  const loesungsliste = document.createElement("ol");

  for (const feld of felder) {
    const eintrag = document.createElement("li");
    eintrag.textContent = feld.dataset.loesung.split("|").join(" / ");
    loesungsliste.append(eintrag);
  }

  beispielloesungen.append(loesungstitel, loesungsliste);

  bereich.append(pruefen, rueckmeldung, beispielloesungen);

  // Rückmeldung bei einer neuen Eingabe zurücksetzen
  bereich.addEventListener("input", () => {
    for (const feld of felder) {
      feld.classList.remove("luecke-richtig", "luecke-falsch");
      feld.removeAttribute("aria-invalid");
    }

    rueckmeldung.textContent = "";
    beispielloesungen.hidden = true;
  });

  // Antworten prüfen
  pruefen.addEventListener("click", () => {
    const { ausgefuellt, richtig } = auswerten(felder);

    const ergebnis = `${richtig} von ${felder.length} Lücken richtig.`;

    if (ausgefuellt < felder.length) {
      const offen = felder.length - ausgefuellt;

      const hinweis = offen === 1
        ? "Eine Lücke ist noch offen."
        : `${offen} Lücken sind noch offen.`;

      rueckmeldung.textContent = `${ergebnis} ${hinweis}`;
      beispielloesungen.hidden = true;
      return;
    }

    rueckmeldung.textContent = ergebnis;
    beispielloesungen.hidden = false;

    if (istGestarteteKarte && scormAktiv) {
      scormAbschliessen();
    }
  });
}

aufgabenKarten.forEach(karteEinrichten);

// Lokal blättert dein Karussell wie bisher.
// In ILIAS startet derselbe Pfeil den SCORM-Eintrag der Zielkarte.
aufgabenKarussell.addEventListener("click", event => {
  const pfeil = event.target.closest("[data-aufgabenrichtung]");
  if (!pfeil || !scormAktiv) return;

  // Der ursprüngliche Pfeil-Klick soll nicht zusätzlich lokal weiterblättern.
  event.preventDefault();
  event.stopPropagation();

  const richtung = Number(pfeil.dataset.aufgabenrichtung);
  const zielIndex =
    (aktuelleAufgabe + richtung + aufgabenKarten.length) % aufgabenKarten.length;

  scormZielOeffnen(aufgabenKarten[zielIndex].dataset.nominalaufgabe);
}, true);

// Aufgabe Robotik im Einsatz

document.addEventListener("click", function (event) {
  const button = event.target.closest(".konnektor-option");

  if (!button) {
    return;
  }

  const aufgabe = button.closest(".kakokoad1");

  // Vorheriges Feedback in dieser Aufgabe entfernen
  aufgabe.querySelectorAll(".konnektor-option").forEach(function (option) {
    option.classList.remove("is-richtig", "is-falsch");
  });

  // Geklickte Option farblich markieren
  const istRichtig = button.dataset.richtig === "true";
  button.classList.add(istRichtig ? "is-richtig" : "is-falsch");

  // Zusätzliches Textfeedback setzen
  const rueckmeldung = aufgabe.querySelector(".rueckmeldung");
  rueckmeldung.textContent = istRichtig ? "Richtig!" : "Leider falsch.";
});

for (const multiplechoice of document.querySelectorAll(
  '[data-nominalaufgabe="kakokoad"], [data-nominalaufgabe="mokodi"]'
)) {
  const saetze = multiplechoice.querySelectorAll("[multiplechoicesatz]");
  const zurueckButton = multiplechoice.querySelector("[multiplechoice-zurueck]");
  const weiterButton = multiplechoice.querySelector("[multiplechoice-weiter]");
  let aktuellerSatz = 0;

  function zeigeSatz(index) {
    saetze[aktuellerSatz].hidden = true;
    aktuellerSatz = index;
    saetze[aktuellerSatz].hidden = false;

    zurueckButton.hidden = aktuellerSatz === 0;
    weiterButton.hidden = aktuellerSatz === saetze.length - 1;

    saetze[aktuellerSatz].querySelector(".konnektor-option").focus();
  }

  zurueckButton.addEventListener("click", () => {
    zeigeSatz(aktuellerSatz - 1);
  });

  weiterButton.addEventListener("click", () => {
    zeigeSatz(aktuellerSatz + 1);
  });
}