document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const status = document.getElementById("formStatus");

  try {
    const res = await fetch("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message })
    });

    const data = await res.json();

    if (res.ok) {
      status.textContent = "Thank you, " + name + "! Your message has been saved.";
      status.style.color = "green";
      document.getElementById("contactForm").reset();
    } else {
      status.textContent = "Error: " + data.error;
      status.style.color = "red";
    }
  } catch (err) {
    status.textContent = "Could not reach server. Is the Node.js server running?";
    status.style.color = "red";
  }
});
