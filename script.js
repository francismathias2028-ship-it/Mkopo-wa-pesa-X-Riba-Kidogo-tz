// STEP NAVIGATION
function nextStep(step) {
  document.querySelectorAll(".step").forEach(s => s.classList.remove("active"));
  document.getElementById("step" + step).classList.add("active");

  document.querySelectorAll(".steps span").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".steps span")[step - 1].classList.add("active");

  document.getElementById("msg").innerText = "";
}

// VALIDATE STEP 1
function validateStep1() {
  let fields = ["jina","simu","mkoa","wilaya","mtaa","kazi","ndugu","nida"];

  for (let id of fields) {
    let value = document.getElementById(id).value.trim();
    if (value === "") {
      document.getElementById("msg").innerText = "Tafadhali jaza taarifa zote kwanza.";
      return;
    }
  }

  nextStep(2);
}

// VALIDATE STEP 2
function validateStep2() {
  let amount = document.getElementById("amount").value;
  let period = document.getElementById("period").value;

  if (amount === "" || period === "") {
    document.getElementById("msg").innerText = "Chagua kiasi na muda wa mkopo.";
    return;
  }

  calculateLoan();
  nextStep(3);
}

// CALCULATOR
document.getElementById("amount").addEventListener("change", calculateLoan);
document.getElementById("period").addEventListener("change", calculateLoan);

function calculateLoan() {
  let amount = document.getElementById("amount").value;
  let period = document.getElementById("period").value;

  if (!amount || !period) return;

  let interestRate = period == 3 ? 0.06 : 0.08;

  let interest = amount * interestRate;
  let akiba = amount * 0.125;
  let total = parseInt(amount) + interest;

  document.getElementById("interest").innerText = interest.toLocaleString();
  document.getElementById("akiba").innerText = akiba.toLocaleString();
  document.getElementById("total").innerText = total.toLocaleString();
}

// WHATSAPP SEND
function sendToWhatsApp() {
  let number = "254107787848";

  let message = `MAOMBI YA MKOPO PESA-X%0A
Jina: ${document.getElementById("jina").value}%0A
Simu: ${document.getElementById("simu").value}%0A
Kiasi: ${document.getElementById("amount").value}%0A
Muda: ${document.getElementById("period").value} miezi`;

  let url = `https://wa.me/${number}?text=${message}`;

  document.getElementById("msg").style.color = "green";
  document.getElementById("msg").innerText =
    "Imetumwa kikamilifu! Tafadhali subiri tunaposhughulikia mkopo wako.";

  window.open(url, "_blank");
}