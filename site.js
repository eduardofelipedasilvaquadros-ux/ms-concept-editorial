// Preencher com o conteúdo confirmado da MS Concept.
const content = {
  whatsapp: "",
  contactDetails: "",
  services: [],
};

if (/^[1-9]\d{9,14}$/.test(content.whatsapp)) {
  const message = encodeURIComponent("Olá! Gostaria de agendar um atendimento na MS Concept.");
  const bookingUrl = `https://wa.me/${content.whatsapp}?text=${message}`;
  document.querySelectorAll("[data-booking]").forEach((link) => {
    link.href = bookingUrl;
    link.textContent = "Agendar pelo WhatsApp";
    link.hidden = false;
  });
  document.querySelector("#contact-info").textContent = "Fale com a equipe pelo WhatsApp para consultar horários.";
}

if (content.contactDetails) {
  document.querySelector("#contact-info").textContent = content.contactDetails;
}

if (content.services.length) {
  const list = document.querySelector("#service-list");
  for (const service of content.services) {
    const details = document.createElement("details");
    const title = document.createElement("summary");
    const description = document.createElement("p");
    title.textContent = service.name;
    description.textContent = service.description;
    details.append(title, description);
    list.append(details);
  }
  list.hidden = false;
  document.querySelector("#service-empty").hidden = true;
}

