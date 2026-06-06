import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

function Header({ brand, navLinks, cta }) {
    const [activeLink, setActiveLink] = useState(navLinks[0]?.href || '#home');
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const sectionIds = navLinks
            .map((link) => link.href.replace('#', ''))
            .filter(Boolean);

        const updateActiveLink = () => {
            const scrollPosition = window.scrollY + 120;
            const currentSection = sectionIds
                .map((id) => document.getElementById(id))
                .filter(Boolean)
                .reverse()
                .find((section) => section.offsetTop <= scrollPosition);

            if (currentSection) {
                setActiveLink(`#${currentSection.id}`);
            }
        };

        updateActiveLink();
        window.addEventListener('scroll', updateActiveLink, { passive: true });

        return () => window.removeEventListener('scroll', updateActiveLink);
    }, [navLinks]);

    const scrollToSection = (href) => {
        const sectionId = href.replace('#', '');
        const section = document.getElementById(sectionId);

        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            window.history.pushState(null, '', href);
            setActiveLink(href);
        }
    };

    const handleNavClick = (event, link) => {
        const sectionId = link.href.replace('#', '');
        const section = document.getElementById(sectionId);

        if (section) {
            event.preventDefault();
            scrollToSection(link.href);
        }

        setMobileOpen(false);
        setActiveLink(link.href);
    };

    const getLinkClass = (href) => {
        const baseClass = 'relative pb-1 transition hover:text-primary after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-primary after:transition-all';
        const activeClass = 'text-primary after:w-full';
        const inactiveClass = 'after:w-0 hover:after:w-full';

        return `${baseClass} ${activeLink === href ? activeClass : inactiveClass}`;
    };

    return (
        <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-5 sm:px-6">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-dark shadow-sm transition hover:bg-slate-50 lg:hidden"
                        aria-expanded={mobileOpen}
                        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                        onClick={() => setMobileOpen((open) => !open)}
                    >
                        <span className="sr-only">Toggle menu</span>
                        {mobileOpen ? (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                                <path d="M6 6l12 12" />
                                <path d="M18 6L6 18" />
                            </svg>
                        ) : (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                                <path d="M4 7h16" />
                                <path d="M4 12h16" />
                                <path d="M4 17h16" />
                            </svg>
                        )}
                    </button>
                    <a href="#home" className="flex shrink-0 items-center gap-3 font-semibold text-xl text-dark">
                        <div className="hidden sm:flex h-10 w-10 items-center justify-center rounded-lg border-2 border-primary text-primary">{brand.initial}</div>
                        <div>
                            <p className="text-lg font-extrabold leading-none tracking-wide text-dark">{brand.name}</p>
                            <p className="mt-1 text-xs font-medium text-muted">{brand.tagline}</p>
                        </div>
                    </a>
                </div>
                <nav className="hidden items-center gap-8 text-sm font-semibold text-dark lg:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            className={getLinkClass(link.href)}
                            href={link.href}
                            onClick={(event) => handleNavClick(event, link)}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
                <a href={cta.href} className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition hover:bg-primaryDark">
                    <span className="hidden sm:inline">{cta.label}</span>
                    <span className="sm:hidden">{cta.mobileLabel}</span>
                    <span className="ml-3">-&gt;</span>
                </a>
            </div>

            <div className={`${mobileOpen ? 'block' : 'hidden'} absolute top-full left-2 border-t border-slate-100 bg-white/95 shadow-lg lg:hidden rounded-b-lg`}>
                <nav className="max-w-64 space-y-2 px-5 py-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            className={`${getLinkClass(link.href)} block rounded-md px-3 py-2 text-sm font-semibold text-dark`}
                            href={link.href}
                            onClick={(event) => handleNavClick(event, link)}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
            </div>
        </header>
    );
}

export default Header;

Header.propTypes = {
    brand: PropTypes.object.isRequired,
    navLinks: PropTypes.array.isRequired,
    cta: PropTypes.object.isRequired
};
