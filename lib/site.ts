export const SITE = {
  name: "Lubrishop",
  fullName: "Lubricentro Lubrishop",
  phoneDisplay: "011 5945-9330",
  phoneTel: "+541159459330",
  whatsappNumber: "541159459330",
  whatsappMessage: "Hola! Quiero consultar por el cambio de aceite",
  address: "Pres. Juan Domingo Perón 1201",
  city: "San Justo, Buenos Aires",
  instagram: "https://www.instagram.com/lubrishop_sanjusto/",
  facebook: "https://www.facebook.com/lubrishop.com.ar/",
} as const

export const waHref = (msg = SITE.whatsappMessage) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`

export const telHref = `tel:${SITE.phoneTel}`
