export const siteConfig = {
  name: 'Rinchhen Thing',
  region: 'Kathmandu Valley, Nepal',
  base: 'Budhanilkantha',
  radiusKm: 50,
  /** Served from /public. Drop the portrait at this path to show it in the hero. */
  photo: '/images/rinchhen-thing.jpg',
  /**
   * Contact placeholders — replace all three with real details.
   * whatsapp: digits only, country code included, e.g. 9779812345678
   * phone: international format with leading +, e.g. +9779812345678
   * email: full address, e.g. name@example.com
   */
  phone: '9767812750',
  whatsapp: '9779803380560',
  email: 'trinchhen272@gmail.com',
} as const

export const isPlaceholder = (value: string) => /^\[.+\]$/.test(value)

export const contactLinks = {
  whatsappHref: (message?: string) =>
    `https://wa.me/${siteConfig.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`,
  phoneHref: `tel:${siteConfig.phone}`,
  emailHref: `mailto:${siteConfig.email}`,
}
