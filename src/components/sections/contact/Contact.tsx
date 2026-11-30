import { useTranslations } from 'next-intl'
import ContactForm from './ContactForm'

// "Let's talk" (E1: on the warm band, Figma 511:3427). Phones: text first, form below.
export default function Contact() {
  const t = useTranslations('Contact')

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-bg-alt">
      <div className="px-page mx-auto grid max-w-page gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,520px)_minmax(0,620px)] lg:justify-between lg:py-28">
        <div>
          <h2
            id="contact-title"
            className="text-[2rem] leading-[1.1] font-semibold tracking-[-0.02em] text-ink md:text-[2.75rem]"
          >
            {t('title')}
          </h2>
          <p className="mt-5 max-w-[500px] text-body leading-[1.55] text-ink-soft md:text-[1.25rem]">
            {t('intro')}
          </p>
          <p className="mt-8 text-ui text-muted md:mt-11">{t('facts')}</p>
        </div>

        <ContactForm />
      </div>
    </section>
  )
}
