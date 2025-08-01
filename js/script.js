// Greet user
document.addEventListener("DOMContentLoaded", () => {
  const user = prompt("What is your name?");
  if (user) {
    document.getElementById("userName").textContent = user;
  }
});

// Form handling
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const dob = document.getElementById("dob").value;
  const genderEls = document.getElementsByName("gender");
  const message = document.getElementById("message").value;

  let gender = "";
  for (let g of genderEls) {
    if (g.checked) gender = g.value;
  }

  if (!name || !dob || !gender || !message) {
    alert("Please fill in all fields.");
    return;
  }

  const now = new Date().toUTCString();
  const result = `
Current time: ${now}

Nama: ${name}
Tanggal Lahir: ${dob}
Jenis Kelamin: ${gender}
Pesan: ${message}
  `;

  document.getElementById("formOutput").textContent = result;
});
