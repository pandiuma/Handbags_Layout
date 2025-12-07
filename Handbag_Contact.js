document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value,
    };

    console.log("Form Submitted:", data);
    alert("Message sent successfully!");
});