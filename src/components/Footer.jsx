import Icon from './Icon';

const socialIcons = {
    f: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
            <path d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.1 8.5 9.9v-7h-2.5v-2.9H10.5V9.6c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6v1.8h2.9l-.5 2.9h-2.4v7C18.3 21.1 22 17 22 12z" />
        </svg>
    ),
    in: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
            <path d="M4.98 3.5C4.98 4.88 3.9 6 2.5 6S0 4.88 0 3.5 1.08 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V23h-4V8zm7.5 0h3.8v2.1h.1c.5-.9 1.8-1.8 3.8-1.8 4.1 0 4.8 2.7 4.8 6.2V23h-4V14.7c0-2.0 0-4.6-2.8-4.6-2.8 0-3.2 2.2-3.2 4.5V23h-4V8z" />
        </svg>
    ),
    ig: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
    ),
    x: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
            <path d="M23 3.1c-.8.4-1.7.6-2.6.8a4.5 4.5 0 001.9-2.5 8.8 8.8 0 01-2.8 1.1 4.4 4.4 0 00-7.5 4.0 12.5 12.5 0 01-9.1-4.6 4.4 4.4 0 001.4 5.9 4.4 4.4 0 01-2.0-.6v.1a4.4 4.4 0 003.5 4.3 4.4 4.4 0 01-2.0.1 4.4 4.4 0 004.1 3 8.8 8.8 0 01-5.5 1.9A8.9 8.9 0 010 19.5a12.4 12.4 0 006.8 2c8.2 0 12.7-6.8 12.7-12.7 0-.2 0-.4 0-.6A9.0 9.0 0 0023 3.1z" />
        </svg>
    )
};

function Footer({ brand, navLinks, services, footer }) {
    return (
        <footer className="bg-dark px-5 pt-12 text-slate-300 sm:px-6">
            <div className="mx-auto grid max-w-7xl gap-10 pb-10 md:grid-cols-[1.3fr_0.8fr_1fr_1fr]">
                <div className="space-y-5">
                    <div className="flex items-center gap-3 text-white">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-white/80 font-black">{brand.initial}</div>
                        <div>
                            <p className="text-lg font-extrabold leading-none">{brand.name}</p>
                            <p className="mt-1 text-xs text-slate-400">{brand.tagline}</p>
                        </div>
                    </div>
                    <p className="max-w-sm text-sm leading-6 text-slate-400">{brand.description}</p>
                    <div className="flex gap-3">
                        {footer.socialLinks.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`Visit our ${item.label === 'f' ? 'Facebook' : item.label === 'in' ? 'LinkedIn' : item.label === 'ig' ? 'Instagram' : 'Twitter'} profile`}
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white transition hover:bg-primary"
                            >
                                {socialIcons[item.label] || item.label}
                            </a>
                        ))}
                    </div>
                </div>
                <div>
                    <h3 className="text-base font-extrabold text-white">{footer.quickLinksTitle}</h3>
                    <ul className="mt-5 space-y-2 text-sm text-slate-400">
                        {navLinks.map((item) => (
                            <li key={item.href}><a href={item.href} className="transition hover:text-white">{item.label}</a></li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="text-base font-extrabold text-white">{footer.servicesTitle}</h3>
                    <ul className="mt-5 space-y-2 text-sm text-slate-400">
                        {services.map((item) => (
                            <li key={item.title}>{item.title}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="text-base font-extrabold text-white">{footer.contactTitle}</h3>
                    <div className="mt-5 space-y-4 text-sm text-slate-400">
                        {footer.contactItems.map((item) => (
                            <p key={item.text} className="flex gap-3"><Icon name={item.icon} className="h-6 w-6 rounded bg-primary/15 text-primary" /> {item.text}</p>
                        ))}
                    </div>
                </div>
            </div>
            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>{footer.copyright}</p>
                    <div className="flex gap-8">
                        {footer.legalLinks.map((item) => (
                            <a key={item.label} href={item.href}>{item.label}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
