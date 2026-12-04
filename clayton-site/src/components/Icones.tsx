type P = { className?: string }

/** Ícones de traço fino, poucos e coerentes. */
export const IconeWhatsapp = ({ className = 'size-5' }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4.5 19.5l1.1-3.6A8 8 0 1 1 8.4 18.6z" />
    <path d="M9.3 8.6c.3 1.9 1.9 4.5 4.4 5.6l1.3-1.1 2 .9c-.2 1-1 1.8-2 1.8-3.2 0-6.9-3.6-6.9-6.8 0-1 .8-1.8 1.8-2l.9 2z" strokeWidth="1.3" />
  </svg>
)

export const IconeInstagram = ({ className = 'size-5' }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="3.8" />
    <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
  </svg>
)

export const IconeMapa = ({ className = 'size-5' }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.3" />
  </svg>
)
