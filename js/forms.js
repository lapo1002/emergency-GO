const form = document.querySelector("form");
// Forms til at virke
//håndter ugyldig indtastning
//håndter sumbit (preventDefault)
form.addEventListener("invalid", handleInvalid, "true");
form.addEventListener("submit", handleSubmit);
console.log(form);
// udskriver data
function handleSubmit(event) {
  console.log("handleSubmit");
  event.preventDefault();
  printdata();
}
function handleInvalid(event) {
  console.log("handleInvalid");

  event.preventDefault();
}

function printdata() {
  const data = new FormData(form);
  document.querySelector("#summary-location").textContent =
    data.get("location");
}
