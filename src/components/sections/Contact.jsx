import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import EnquiryForm from '../contact/EnquiryForm.jsx';
import Button from '../common/Button.jsx';
import { siteConfig } from '../../config/site.js';
import { buildWhatsAppLink } from '../../utils/whatsapp.js';

export default function Contact({ enquiry }) {
  const { address } = siteConfig;

  const channels = [
    {
      icon: Phone,
      label: 'Call us',
      value: siteConfig.phoneDisplay,
      href: `tel:${siteConfig.phoneLink}`,
    },
    {
      icon: Mail,
      label: 'Email',
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      icon: MapPin,
      label: 'Visit',
      value: `${address.line1}, ${address.line2}, ${address.city} ${address.postcode}, ${address.country}`,
    },
    {
      icon: Clock,
      label: 'Opening hours',
      value: siteConfig.openingHours,
    },
  ];

  return (
    <section id="contact" className="relative bg-charcoal/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title="Tell us what you need. We will do the rest."
          intro="Send a detailed enquiry, call the team or start a WhatsApp chat. Quotes are typically returned within one working day."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
          {/* Contact details */}
          <div className="flex flex-col gap-5">
            {channels.map(({ icon: Icon, label, value, href }, i) => (
              <Reveal key={label} delay={i * 80}>
                <div className="glass group flex items-start gap-4 rounded-xl p-5 transition-colors duration-300 hover:border-fire/40">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-fire/10 text-fire transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold tracking-[0.18em] text-silver/50 uppercase">{label}</p>
                    {href ? (
                      <a href={href} className="mt-1 block break-words text-white transition-colors hover:text-fire">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 leading-relaxed text-white">{value}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={320}>
              <div className="rounded-xl border border-[#25D366]/30 bg-[#25D366]/5 p-6">
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-6 w-6 text-[#25D366]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold tracking-wide text-white uppercase">WhatsApp</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-silver/70">
                  Prefer a quick chat? Message our sales desk directly and send photos or drawings if you have them.
                </p>
                <Button href={buildWhatsAppLink()} variant="whatsapp" icon={MessageCircle} className="mt-5 w-full sm:w-auto">
                  Chat on WhatsApp
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Enquiry form */}
          <Reveal delay={120}>
            <div className="glass rounded-2xl p-6 sm:p-10">
              <h3 className="font-display text-2xl font-bold tracking-wide text-white uppercase">Send an enquiry</h3>
              <p className="mt-2 mb-8 text-sm text-silver/65">
                Include the product, size, grade and quantity where you can. We will reply by email.
              </p>
              <EnquiryForm selectedProduct={enquiry?.product} key={enquiry?.nonce ?? 'default'} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
