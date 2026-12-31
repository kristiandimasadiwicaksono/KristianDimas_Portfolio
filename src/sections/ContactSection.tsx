import { useEffect, useRef, useState, type ComponentType, type SVGProps } from 'react';
import { content } from '@/data/content';
import CVButton from '@/components/CVButton';
import Reveal from '@/components/Reveal';
import RevealText from '@/components/RevealText';

const FOCUS =
  'focus-visible:outline-none focus-visible:[box-shadow:0_0_0_2px_var(--bg),0_0_0_4px_var(--accent)]';

/* Ikon utilitas & merek — SVG inline ringan tanpa dependensi eksternal */

function IconMail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function IconCopy(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  );
}

function IconCheck(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

function IconArrowUpRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function IconFileText(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z" />
      <path d="M14 2v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </svg>
  );
}

function IconLinkedIn(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function IconGitHub(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function IconWhatsApp(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.461 3.484 1.336 5L2 22l5.156-1.352a9.923 9.923 0 0 0 4.875 1.281h.004c5.516 0 9.969-4.453 9.969-9.969A9.97 9.97 0 0 0 12.031 2zm5.82 14.121c-.246.691-1.434 1.32-1.977 1.402-.5.074-1.148.105-1.855-.121-.426-.137-.977-.32-1.68-.625-2.957-1.277-4.887-4.262-5.035-4.461-.148-.199-1.203-1.602-1.203-3.055 0-1.453.762-2.168 1.031-2.465.27-.297.59-.371.785-.371.195 0 .395.004.566.012.184.008.43-.07.672.512.246.594.84 2.047.914 2.195.074.148.125.32.023.516-.098.199-.148.32-.297.492-.148.172-.312.387-.445.52-.148.148-.305.309-.133.605.172.297.766 1.262 1.645 2.047 1.129 1.008 2.082 1.32 2.379 1.469.297.148.469.125.641-.074.172-.199.738-.863.938-1.16.199-.297.395-.246.664-.148.27.098 1.723.812 2.02.961.297.148.492.223.566.344.074.125.074.715-.172 1.406z" />
    </svg>
  );
}

interface SocialChannel {
  label: string;
  handle: string;
  actionHint: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  tabular?: boolean;
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const t = content;

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(t.contact.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = t.contact.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2400);
  };

  const channels: SocialChannel[] = [
    {
      label: 'LinkedIn',
      handle: t.contact.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
      actionHint: 'Lihat profil',
      href: t.contact.linkedin,
      icon: IconLinkedIn,
    },
    {
      label: 'GitHub',
      handle: t.contact.github.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
      actionHint: 'Lihat repositori',
      href: t.contact.github,
      icon: IconGitHub,
    },
    ...(t.contact.whatsapp
      ? [
          {
            label: 'WhatsApp',
            handle: t.contact.phone,
            actionHint: 'Chat langsung',
            href: t.contact.whatsapp,
            icon: IconWhatsApp,
            tabular: true,
          },
        ]
      : []),
  ];

  return (
    <section
      id="contact"
      aria-label="Informasi kontak dan saluran komunikasi"
      className="section-y relative scroll-mt-20 bg-[var(--bg)]"
    >
      <div className="container-x">
        <span aria-hidden="true" className="mb-8 block h-px w-full bg-[var(--line)]" />

        {/* Kepala section */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <RevealText as="h2" className="h-contact text-[var(--ink)]">
              Mari bekerja bersama
              <span aria-hidden="true" className="text-[var(--accent)]">
                .
              </span>
            </RevealText>
          </div>

          <div className="space-y-3 lg:col-span-5 lg:justify-self-end lg:pb-1">
            <p className="max-w-md text-base leading-relaxed text-[var(--ink-soft)]">
              Terbuka untuk proyek baru, integrasi sistem, atau kolaborasi teknis.
            </p>
            <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--ink-soft)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
              />
              <span className="font-medium text-[var(--ink)]">{t.availability}</span>
              <span aria-hidden="true" className="text-[var(--line)]">
                ·
              </span>
              <span>{t.location}</span>
            </p>
          </div>
        </div>

        {/* Email — aksi utama */}
        <div className="mt-10 border-t border-[var(--line)] pt-8 md:mt-14 md:pt-10">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-soft)]">
            <IconMail className="h-4 w-4 text-[var(--accent)]" />
            Kirim email
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={`mailto:${t.contact.email}`}
              className={`max-w-full break-all font-display text-[clamp(1.125rem,3.4vw,2.5rem)] font-bold leading-[1.18] tracking-tight text-[var(--ink)] underline decoration-[var(--line)] decoration-1 underline-offset-[0.26em] transition-colors duration-200 hover:text-[var(--accent)] hover:decoration-[var(--accent)] hover:decoration-2 motion-reduce:transition-none sm:break-words ${FOCUS}`}
            >
              {t.contact.email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={
                copied ? 'Alamat email tersalin ke clipboard' : 'Salin alamat email ke clipboard'
              }
              className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold transition-colors duration-200 active:scale-[0.98] motion-reduce:transition-none ${
                copied
                  ? 'border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)]'
                  : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
              } ${FOCUS}`}
            >
              {copied ? <IconCheck className="h-4 w-4" /> : <IconCopy className="h-4 w-4" />}
              {copied ? 'Tersalin' : 'Salin email'}
            </button>
          </div>

          <p aria-live="polite" className="sr-only">
            {copied ? 'Email berhasil disalin ke clipboard.' : ''}
          </p>
        </div>

        {/* Direktori sosial media & panel CV — sejajar optis pada desktop */}
        <Reveal stagger={0.07} y={18}>
          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[var(--line)] pt-10 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12 lg:pt-12">
            {/* Saluran sosial — daftar direktori penuh 7 kolom dengan ikon SVG merek */}
            <div data-reveal className="lg:col-span-7">
              <p className="mb-4 text-sm font-medium text-[var(--ink-soft)]">Saluran lainnya</p>

              <ul
                aria-label="Saluran komunikasi lainnya"
                className="w-full divide-y divide-[var(--line)] border-y border-[var(--line)]"
              >
                {channels.map((ch) => {
                  const Icon = ch.icon;
                  return (
                    <li key={ch.label} className="w-full max-w-none!">
                      <a
                        href={ch.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group flex min-h-[72px] w-full items-center justify-between gap-4 rounded-xl px-2 py-3.5 transition-colors duration-200 hover:bg-[color-mix(in_srgb,var(--surface)_85%,transparent)] motion-reduce:transition-none sm:px-3 ${FOCUS}`}
                      >
                        <span className="flex min-w-0 items-center gap-4">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition-colors duration-200 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] motion-reduce:transition-none">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="min-w-0">
                            <span className="block font-display text-base font-bold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                              {ch.label}
                            </span>
                            <span
                              className={`block truncate text-sm text-[var(--ink-soft)] ${
                                ch.tabular ? 'tabular-nums' : ''
                              }`}
                            >
                              {ch.handle}
                            </span>
                          </span>
                        </span>

                        <span className="flex shrink-0 items-center gap-2 text-xs font-semibold text-[var(--ink-soft)] transition-colors group-hover:text-[var(--accent)]">
                          <span className="hidden sm:inline">{ch.actionHint}</span>
                          <IconArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                          <span className="sr-only">(buka di tab baru)</span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Panel CV — satu permukaan fokus, sejajar dengan garis atas & bawah daftar sosial */}
            <div data-reveal className="lg:col-span-5 lg:pt-9">
              <div className="flex flex-col justify-between rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-7 lg:min-h-[220px]">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
                    Butuh ringkasan lengkap?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                    Unduh CV terbaru dalam format PDF untuk melihat ringkasan pengalaman,
                    pendidikan, dan proyek dalam satu klik.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <CVButton size="md" variant="primary" className="w-full sm:w-auto" />
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-soft)]">
                    <IconFileText className="h-4 w-4 text-[var(--accent)]" />
                    PDF siap cetak
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
