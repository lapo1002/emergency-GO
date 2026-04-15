document.querySelector("#røde").addEventListener("click", inforøde);
document.querySelector("#orange").addEventListener("click", infoorange);
document.querySelector("#gule").addEventListener("click", infogule);

function inforøde() {
  document.querySelector(".info-text > h2").textContent = "RØD ZONE";
  document.querySelector(".placeholder").textContent =
    "Ekstrem risiko. Livstruende temperaturer og høj risiko for tørke, brande og mangel på vand.";

  document.querySelector("#efficiency").textContent = "Temperatur: +50°C";
  document.querySelector("#requirement").textContent =
    "Handling: Evakuering anbefales";

  document.querySelectorAll(".info-box").forEach((box) => {
    box.style.backgroundColor = "#e53600";
    box.style.color = "#000000";
  });
}

function infoorange() {
  document.querySelector(".info-text > h2").textContent = "ORANGE ZONE";
  document.querySelector(".placeholder").textContent =
    "Høj risiko. Store klimaforandringer påvirker leveforhold og sundhed.";

  document.querySelector("#efficiency").textContent = "Temperatur: +40°C";
  document.querySelector("#requirement").textContent =
    "Handling: Begræns aktivitet";

  document.querySelectorAll(".info-box").forEach((box) => {
    box.style.backgroundColor = "#ff9711";
    box.style.color = "#000000";
  });
}

function infogule() {
  document.querySelector(".info-text > h2").textContent = "GUL ZONE";
  document.querySelector(".placeholder").textContent =
    "Lav risiko. Klimaet er stadig stabilt, men påvirkninger mærkes.";

  document.querySelector("#efficiency").textContent = "Temperatur: +30°C";
  document.querySelector("#requirement").textContent =
    "Handling: Vær opmærksom";

  document.querySelectorAll(".info-box").forEach((box) => {
    box.style.backgroundColor = "#ffd055";
    box.style.color = "#000000";
  });
}
