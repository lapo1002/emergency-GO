document.querySelector("#røde").addEventListener("click", inforøde);
document.querySelector("#orange").addEventListener("click", infoonrange);
document.querySelector("#gule").addEventListener("click", infogule);

function inforøde() {
  console.log("inforøde");
  document.querySelector(".info-text > h2").textContent = "RØD";
}

function infoonrange() {
  console.log("infoorange");
  document.querySelector(".info-text > h2").textContent = "ORANGE";
}

function infogule() {
  console.log("infoorange");
  document.querySelector(".info-text > h2").textContent = "GUL";
}
