// Contact Form Validation & Message

document.getElementById("contactForm").addEventListener("submit", function(event) {

  event.preventDefault(); // Stop page refresh

  // Get form values

  let name = document.getElementById("name").value.trim();

  let email = document.getElementById("email").value.trim();

  let message = document.getElementById("message").value.trim();

  let output = document.getElementById("formMessage");

  // Simple validation

  if (name === "" || email === "" || message === "") {

    output.style.color = "red";

    output.textContent = "⚠️ Please fill in all fields!";

    return;

  }

  // Email validation

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (!email.match(emailPattern)) {

    output.style.color = "red";

    output.textContent = "⚠️ Please enter a valid email address!";

    return;

  }

  // Success Message

  output.style.color = "green";

  output.textContent = "✅ Thank you, " + name + "! Your message has been sent successfully.";

  // Reset form

  document.getElementById("contactForm").reset();

});