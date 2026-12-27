const blockedPreviewActions = "#intakeEmail, #intakeCheckout, #mariaCheckoutButton, a[href^='mailto:'], a[href^='tel:'], #mariaGmailHandoff, #mariaWhatsAppHandoff";

function blockPreviewHandoff(event) {
  if (!event.target.closest(blockedPreviewActions)) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const notice = document.querySelector(".preview-notice");
  notice.textContent = "Staging preview. No payment or message was opened. Use fictional details only.";
}

for (const event of ["click", "auxclick", "contextmenu", "dragstart"]) {
  document.addEventListener(event, blockPreviewHandoff, { capture: true });
}