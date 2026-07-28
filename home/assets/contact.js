(() => {
  "use strict";

  const form = document.getElementById("contact-form");
  if (!form) return;

  const button = form.querySelector("button[type='submit']");
  const buttonLabel = button.querySelector(".button-label");
  const status = document.getElementById("form-status");
  let isSubmitting = false;

  const messages = {
    "contact-name": "Por favor, ingresá tu nombre y apellido.",
    "contact-email": "Por favor, ingresá un correo electrónico válido.",
    "contact-message": "Por favor, contanos brevemente qué necesitás.",
    "contact-privacy": "Necesitamos tu consentimiento para poder responder la consulta.",
  };

  form.addEventListener("invalid", (event) => {
    const field = event.target;
    if (messages[field.id]) field.setCustomValidity(messages[field.id]);
  }, true);

  form.querySelectorAll("input, textarea").forEach((field) => {
    const clearMessage = () => field.setCustomValidity("");
    field.addEventListener("input", clearMessage);
    field.addEventListener("change", clearMessage);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    form.querySelectorAll("input, textarea").forEach((field) => field.setCustomValidity(""));
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    isSubmitting = true;
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    buttonLabel.textContent = "Enviando...";
    status.className = "form-status";
    status.textContent = "";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error("Formspree rejected the request");

      form.reset();
      status.className = "form-status success";
      status.innerHTML = "<strong>¡Gracias por escribirnos!</strong><br>Recibimos tu consulta y nos pondremos en contacto a la brevedad.";
    } catch (error) {
      status.className = "form-status error";
      status.innerHTML = "<strong>No pudimos enviar el mensaje.</strong><br>Por favor, intentá nuevamente o escribinos a <a href='mailto:info@sehconfirma.com.ar'>info@sehconfirma.com.ar</a>.";
    } finally {
      isSubmitting = false;
      button.disabled = false;
      button.removeAttribute("aria-busy");
      buttonLabel.textContent = "Enviar mensaje";
    }
  });
})();
