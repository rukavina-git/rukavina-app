import { useLocale, useTranslations } from 'next-intl'
import { site } from '@/lib/site'

const link = 'tap-target hover:text-ink hover:underline hover:underline-offset-4'

function Dot() {
  return (
    <span aria-hidden="true" className="px-1.5">
      ·
    </span>
  )
}

export default function Footer() {
  const t = useTranslations('Footer')
  const locale = useLocale()

  return (
    <footer className="border-t border-border">
      <div className="px-page mx-auto flex max-w-page flex-col gap-7 pt-7 pb-9 text-small text-muted md:flex-row md:items-start md:justify-between">
        <p>
          {site.name}
          <Dot />
          {t('location')}
          <Dot />
          <a href={`/${locale}/privacy`} className={link}>
            {t('privacy')}
          </a>
        </p>
        <p>
          <a href={`mailto:${site.email}`} className={link}>
            {site.email}
          </a>
          <Dot />
          <a href={site.linkedin} className={link} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <Dot />
          <a href={site.github} className={link} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </p>
      </div>
      {/* reCAPTCHA v3 badge is hidden (globals.css), so Google's notice sits here, on every page. */}
      <p className="px-page mx-auto max-w-page pb-9 -mt-4 text-caption text-muted">
        {t.rich('recaptcha', {
          privacy: (chunks) => (
            <a
              href="https://policies.google.com/privacy"
              className="underline underline-offset-2 hover:text-ink"
              target="_blank"
              rel="noopener noreferrer"
            >
              {chunks}
            </a>
          ),
          terms: (chunks) => (
            <a
              href="https://policies.google.com/terms"
              className="underline underline-offset-2 hover:text-ink"
              target="_blank"
              rel="noopener noreferrer"
            >
              {chunks}
            </a>
          ),
        })}
      </p>
    </footer>
  )
}
