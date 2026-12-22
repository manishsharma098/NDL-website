/** Public contact details used on every marketing page. Add the WhatsApp number with country code, e.g. 9198XXXXXXXX. */
export const contact = {
  email: "manish.cloveode@gmail.com",
  phone: "",
  message: "Hi NDL Logistics, I need help with a goods movement.",
};

export function mailHref() {
  return `mailto:${contact.email}?subject=${encodeURIComponent("NDL Logistics enquiry")}&body=${encodeURIComponent(contact.message)}`;
}

export function whatsappHref() {
  if (!contact.phone) return "";
  return `https://wa.me/${contact.phone}?text=${encodeURIComponent(contact.message)}`;
}

export function callHref() {
  if (!contact.phone) return "";
  return `tel:+${contact.phone}`;
}

export function contactActions() {
  const actions = [
    contact.phone
      ? { name: "whatsapp", label: "WhatsApp", href: whatsappHref(), hint: "Chat on WhatsApp" }
      : null,
    contact.phone ? { name: "phone", label: "Call", href: callHref(), hint: "Call now" } : null,
    { name: "mail", label: "Email", href: mailHref(), hint: contact.email },
  ];
  return actions.filter((item): item is NonNullable<typeof item> => Boolean(item));
}
