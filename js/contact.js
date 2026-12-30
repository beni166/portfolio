
// Initialisation EmailJS
(function () {
    emailjs.init({
        publicKey: "DoPwbA9uWtauOXI1q"
    });
})();

// Récupération des éléments
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitBtn = contactForm.querySelector(".btn");

// Envoi du formulaire
contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Désactiver le bouton
    submitBtn.disabled = true;
    submitBtn.value = "Envoi en cours...";

    formStatus.textContent = "Veuillez patienter...";
    formStatus.style.color = "#3498db";

    emailjs.sendForm(
        "service_9rpkvsc",
        "template_8x149gc",
        this
    )
        .then(function () {

            formStatus.textContent =
                "Votre message a été envoyé avec succès !";

            formStatus.style.color = "green";

            contactForm.reset();

        })
        .catch(function (error) {

            console.error("Erreur EmailJS :", error);

            formStatus.textContent =
                "Échec de l'envoi. Veuillez réessayer.";

            formStatus.style.color = "red";

        })
        .finally(function () {

            submitBtn.disabled = false;
            submitBtn.value = "Envoyer votre message";

        });
});
