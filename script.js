function setTip(value) {
  document.getElementById("tip").value = value;
}

function calculateTip() {
  const bill = parseFloat(document.getElementById("bill").value);
  const tip = parseFloat(document.getElementById("tip").value);
  const people = parseInt(document.getElementById("people").value);

  const error = document.getElementById("error");
  const result = document.getElementById("result");

  error.innerText = "";
  result.innerText = "";

  if (isNaN(bill) || bill <= 0) {
    error.innerText = "Please enter a valid bill amount.";
    return;
  }

  if (isNaN(tip) || tip < 0) {
    error.innerText = "Please enter a valid tip percentage.";
    return;
  }

  if (isNaN(people) || people <= 0) {
    error.innerText = "Number of people must be at least 1.";
    return;
  }

  const tipAmount = (tip / 100) * bill;
  const total = bill + tipAmount;
  const perPerson = total / people;

  result.innerText = `Each person pays $${perPerson.toFixed(2)}`;
}
