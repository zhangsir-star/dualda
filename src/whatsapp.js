export const WHATSAPP_NUMBER = '16067401956'

const presetMessages = {
  en: 'Hello, I would like to learn more.',
  it: 'Buongiorno, vorrei saperne di più.',
  es: 'Hola, me gustaría obtener más información.',
  fr: 'Bonjour, j’aimerais en savoir plus.',
  de: 'Hallo, ich würde gerne mehr erfahren.',
}

export function getWhatsAppMessage(language = 'en') {
  return presetMessages[language] || presetMessages.en
}

export function getWhatsAppUrl(language = 'en') {
  const message = getWhatsAppMessage(language)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
