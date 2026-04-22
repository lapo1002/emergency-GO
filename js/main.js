let active_part;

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
  active_part = "røde";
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
  active_part = "orange";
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
  active_part = "gule";
}

// funktionalitet til knapperne på forsiden

const button_røde = document.querySelector("#button_røde");
const button_orange = document.querySelector("#button_orange");
const button_gule = document.querySelector("#button_gule");

button_røde.addEventListener("click", inforøde);
button_orange.addEventListener("click", infoorange);
button_gule.addEventListener("click", infogule);

button_røde?.addEventListener("mouseover", highligtrøde);
button_orange?.addEventListener("mouseover", highligtorange);
button_gule?.addEventListener("mouseover", highligtgule);

button_røde?.addEventListener("mouseout", de_light);
button_orange?.addEventListener("mouseout", de_light);
button_gule?.addEventListener("mouseout", de_light);

function highligtrøde() {
  røde.style.filter = "brightness(1.1)";
}
function highligtorange() {
  orange.style.filter = "brightness(1.1)";
}
function highligtgule() {
  gule.style.filter = "brightness(1.1)";
}

function de_light() {
  console.log("de_light");
  console.log(active_part);
  if (active_part !== "røde") røde.style.filter = "";

  if (active_part !== "orange") orange.style.filter = "";

  if (active_part !== "gule") gule.style.filter = "";
}
