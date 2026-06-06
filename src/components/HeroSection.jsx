import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

function ArrowIcon({ className = 'h-5 w-5' }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    );
}

function PhoneIcon({ className = 'h-5 w-5' }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.3 19.3 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
        </svg>
    );
}

function LogoMark() {
    return (
        <div className="flex items-center gap-2">
            <svg className="h-8 w-8 text-primary" viewBox="0 0 58 58" fill="none" aria-hidden="true">
                <path d="M29 3.5 52 16.7v26.6L29 56 6 43.3V16.7L29 3.5Z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
                <path d="M19 40V17l20 14V8" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M39 18v23L19 27" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div>
                <p className="text-sm font-extrabold leading-none text-[#111827]">NEXORA</p>
                <p className="mt-1 text-[10px] sm:text-[11px] font-semibold leading-none text-[#596273]">Build. Brand. Grow.</p>
            </div>
        </div>
    );
}

function LaptopScreen({ hero }) {
    return (
        <div className="absolute left-[50%] top-[8%] w-[92%] -translate-x-1/2 sm:left-[50%] sm:w-[86%] sm:-translate-x-1/2 lg:left-[16%] lg:top-[8%] lg:w-[70%] lg:-translate-x-0">
            <div className="rounded-t-[18px] border-[5px] border-[#111827] bg-[#111827] shadow-[0_28px_70px_rgba(15,23,42,0.22)]">
                <div className="relative overflow-hidden rounded-t-[12px] bg-white px-7 py-6">
                    <span className="absolute left-1/2 top-2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#263142]" />
                    <div className="flex items-start justify-between border-b border-slate-100 pb-5">
                        <LogoMark />
                        <div className="hidden grid-cols-5 gap-3 sm:grid">
                            {Array.from({ length: 25 }).map((_, index) => (
                                <span key={index} className="h-1 w-1 rounded-full bg-[#111827]" />
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-[1fr_0.95fr] gap-8">
                        <div>
                            <h2 className="max-w-[290px] text-[24px] font-extrabold leading-[1.35] text-[#111827] lg:text-[28px]">
                                Building Digital Experiences That Drive <span className="text-primary">Results.</span>
                            </h2>
                            <a href={hero.previewAction} className="mt-7 inline-flex min-h-10 items-center rounded-[7px] bg-primary px-5 text-sm font-extrabold text-white">
                                {hero.previewButton}
                            </a>
                        </div>

                        <div>
                            <div className="grid aspect-[1.55] place-items-center rounded-[8px] bg-[#eef3f8]">
                                <svg className="h-[74%] w-[84%] text-[#cbd5e1]" viewBox="0 0 220 130" fill="none" aria-hidden="true">
                                    <circle cx="82" cy="31" r="15" fill="currentColor" />
                                    <path d="m13 103 46-48 32 34 34-48 78 88H13Z" fill="#94a3b8" opacity=".55" />
                                    <path d="m0 117 64-64 42 45 22-26 88 58H0Z" fill="#64748b" opacity=".35" />
                                </svg>
                            </div>
                            <div className="mt-4 h-3 rounded-full bg-slate-100" />
                            <div className="mt-3 h-3 w-4/5 rounded-full bg-slate-100" />
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-3 gap-5">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <div key={index} className="space-y-3">
                                <div className="h-7 rounded bg-slate-100" />
                                <div className="h-2.5 rounded bg-slate-100" />
                                <div className="h-2.5 w-4/5 rounded bg-slate-100" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="mx-auto h-8 w-[86%] rounded-b-[18px] bg-[linear-gradient(180deg,#e9ecef,#cfd3d8)] shadow-[0_18px_36px_rgba(15,23,42,0.18)]" />
            <div className="mx-auto h-3 w-[44%] rounded-b-xl bg-[#bcc2c9]" />
        </div>
    );
}

function PhoneMockup({ hero }) {
    return (
        <div className="absolute bottom-[4%]  right-[4%] w-[28%] min-w-[128px] max-w-[170px] rounded-[28px] border-[5px] border-[#111827] bg-[#111827] shadow-[0_22px_50px_rgba(15,23,42,0.23)] sm:right-[5%] md:bottom-[8%] md:w-[18%] lg:right-[4%]">
            <div className="overflow-hidden rounded-[22px] bg-white p-4">
                <svg className="h-6 w-6 text-[#111827]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 6h15l-2 8H8z" />
                    <path d="M6 6 5 3H2" />
                    <circle cx="9" cy="20" r="1.5" />
                    <circle cx="18" cy="20" r="1.5" />
                </svg>
                <div className="mt-5 grid aspect-[0.92] place-items-center rounded-[8px] bg-[#f3f4f6]">
                    <div className="flex items-end gap-2">
                        <div className="h-16 w-9 rounded-t-[18px] bg-[#d1d5db]" />
                        <div className="h-20 w-10 rounded-t-[20px] bg-[#e5e7eb]" />
                    </div>
                </div>
                <p className="mt-4 text-xs font-bold text-[#111827]">{hero.productCard.title}</p>
                <p className="mt-2 text-sm font-extrabold text-[#111827]">{hero.productCard.price}</p>
                <a href={hero.productCard.href} className="mt-4 inline-flex min-h-9 w-full items-center justify-center rounded-[7px] bg-[#111827] text-xs sm:text-sm font-extrabold text-white">
                    {hero.productCard.button}
                </a>
            </div>
        </div>
    );
}

function VisualMockup({ hero }) {
    return (
        <div className="relative mx-auto aspect-[1.42] w-full max-w-[900px] lg:translate-x-4 sm:aspect-[1.25] sm:max-w-[720px]">
            <LaptopScreen hero={hero} />

            <div className="absolute bottom-[25%] left-[1%] hidden md:block w-[22%] min-w-[150px] rounded-[8px] border border-slate-100 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.12)]">
                <p className="text-sm font-semibold text-[#596273]">{hero.growthCard.label}</p>
                <p className="mt-4 text-[28px] font-extrabold leading-none text-primary">{hero.growthCard.stat}</p>
                <p className="mt-3 text-sm font-semibold text-[#596273]">{hero.growthCard.text}</p>
                <svg className="mt-4 h-12 w-full text-primary" viewBox="0 0 160 56" fill="none" aria-hidden="true">
                    <path d="M0 46c18-25 28-2 42-10 15-9 16-29 36-14 18 14 19 25 38 5 15-16 19-8 29-4 10 5 14-13 15-15" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>

            <div className="absolute bottom-[13%] left-[37%] hidden md:flex min-h-[88px] w-[28%] min-w-[210px] items-center gap-4 rounded-[8px] border border-slate-100 bg-white px-5 shadow-[0_18px_48px_rgba(15,23,42,0.12)]">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 7h12v14H6z" />
                        <path d="M9 7a3 3 0 0 1 6 0" />
                        <path d="m9 14 2 2 4-5" />
                    </svg>
                </div>
                <div>
                    <p className="text-sm font-semibold text-[#596273]">{hero.completedCard.label}</p>
                    <p className="mt-2 text-[28px] font-extrabold leading-none text-[#111827]">{hero.completedCard.stat}</p>
                </div>
            </div>

            <PhoneMockup hero={hero} />
        </div>
    );
}

function HeroBackground() {
    return (
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(108deg,#f5faf7_0%,#ffffff_32%,#f8fbfa_58%,#eef7f1_100%)]" />
            <div className="absolute inset-x-0 top-0 h-36 bg-[linear-gradient(180deg,#f3f6f7_0%,rgba(255,255,255,0)_100%)]" />
            <div className="absolute left-[39%] top-[-90px] h-[650px] w-[520px] rounded-full bg-white/58 blur-3xl" />
            <div className="absolute right-[11%] top-[52px] h-[430px] w-[360px] rounded-full bg-white/48 shadow-[inset_0_0_90px_rgba(255,255,255,0.66)] backdrop-blur-2xl" />
            <div className="absolute right-[-70px] top-[-22px] hidden h-[560px] w-[315px] overflow-hidden rounded-l-[150px] border border-white/35 bg-white/20 shadow-[inset_0_1px_28px_rgba(255,255,255,0.75),0_28px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl lg:block">

                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.78)_0%,rgba(255,255,255,0.34)_38%,rgba(22,163,74,0.08)_100%)]" />
                <div className="absolute inset-0 backdrop-blur-[1.5px]" />
            </div>
            <div className="absolute right-[-18px] top-[42px] hidden h-[500px] w-[220px] rounded-l-[130px] border border-white/45 bg-white/18 shadow-[inset_12px_0_32px_rgba(255,255,255,0.48)] lg:block" />
            <div className="absolute right-[78px] top-[86px] hidden h-[360px] w-[120px] rounded-full bg-primary/10 blur-2xl lg:block" />

            <svg className="absolute bottom-[-80px] left-[-150px] h-[340px] w-[1060px] text-primary/15" viewBox="0 0 1060 340" fill="none" aria-hidden="true">
                <path d="M0 215C162 138 299 251 461 174c165-79 288-116 466-44 59 24 98 31 133 22" stroke="currentColor" strokeWidth="1.2" />
                <path d="M0 240C175 154 316 278 486 195c164-79 292-102 463-35 54 22 86 27 111 18" stroke="currentColor" strokeWidth="1.2" />
                <path d="M0 265C182 172 330 298 506 214c169-80 293-89 454-31 45 16 77 21 100 14" stroke="currentColor" strokeWidth="1.2" />
                <path d="M0 304C205 198 368 329 550 244c151-70 277-68 424-23 37 11 65 13 86 7" stroke="currentColor" strokeWidth="1.2" />
                <path d="M0 282C193 184 351 315 530 230c159-75 286-78 441-25 41 14 69 17 89 10" stroke="currentColor" strokeWidth="1.2" />
                <path d="M0 236C185 150 304 258 474 183c161-72 287-113 453-50 56 21 94 29 133 20V340H0V236Z" fill="currentColor" opacity=".16" />
            </svg>

            <div className="absolute bottom-[-150px] left-[-170px] h-[360px] w-[1040px] rotate-[-5deg] rounded-[50%] border border-primary/10 bg-primary/[0.04]" />
            <div className="absolute bottom-[-105px] left-[-125px] h-[290px] w-[970px] rotate-[-5deg] rounded-[50%] border border-primary/10" />
            <div className="absolute right-[-130px] top-[-20px] hidden h-[520px] w-[250px] bg-[radial-gradient(circle_at_center,rgba(22,163,74,0.16),rgba(22,163,74,0)_68%)] lg:block" />
        </div>
    );
}

function HeroSection({ hero }) {
    const defaultAvatars = [
        ['R', '#1f2937'],
        ['T', '#334155'],
        ['M', '#d97706'],
        ['S', '#0f766e'],
        ['A', '#15803d']
    ];
    const avatars = hero.clientAvatars && hero.clientAvatars.length ? hero.clientAvatars : defaultAvatars;
    const visualRef = useRef(null);
    const [visualVisible, setVisualVisible] = useState(false);

    useEffect(() => {
        if (!visualRef.current) return;
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setVisualVisible(true);
                    obs.disconnect();
                }
            });
        }, { rootMargin: '200px' });

        obs.observe(visualRef.current);
        return () => obs.disconnect();
    }, []);

    return (
        <section id="home" className="relative isolate overflow-hidden bg-white px-5 py-12 sm:px-8 lg:px-16 lg:py-14">
            <HeroBackground />

            <div className="mx-auto grid max-w-[1570px] items-center gap-10 lg:min-h-[625px] lg:grid-cols-[0.43fr_0.57fr]">
                <div className="relative z-10">
                    <div className="inline-flex min-h-[38px] items-center gap-3 rounded-full border border-[#dbe7df] bg-white px-5 text-sm font-extrabold uppercase text-primary shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
                        <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                        {hero.eyebrow}
                    </div>

                    <h1 className="mt-8 text-[42px] font-extrabold leading-[1.16] text-[#111827] sm:text-[58px] xl:text-[69px]">
                        {hero.title} <span className="text-primary">{hero.highlightedTitle}</span>
                        <br />
                        {hero.titleSuffix}
                    </h1>

                    <p className="mt-7 max-w-[635px] text-lg font-medium leading-9 text-[#596273] sm:text-[21px]">
                        {hero.description}
                    </p>

                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-8">
                        <a href={hero.primaryAction.href} className="inline-flex min-h-[58px] w-full items-center justify-center rounded-[8px] bg-primary px-8 text-base font-extrabold text-white shadow-[0_17px_34px_rgba(22,163,74,0.22)] transition hover:bg-primaryDark sm:w-auto">
                            {hero.primaryAction.label}
                            <ArrowIcon className="ml-3 h-5 w-5" />
                        </a>
                        <a href={hero.secondaryAction.href} className="inline-flex min-h-[58px] w-full items-center justify-center rounded-[8px] border border-[#cfd8e3] bg-white px-8 text-base font-extrabold text-[#111827] shadow-[0_12px_26px_rgba(15,23,42,0.03)] transition hover:border-primary hover:text-primary sm:w-auto">
                            {hero.secondaryAction.label}
                            <PhoneIcon className="ml-3 h-5 w-5" />
                        </a>
                    </div>

                    <div className="mt-11 flex flex-wrap items-center gap-5">
                        <div className="flex -space-x-3">
                            {avatars.map((item, idx) => (
                                item && item.src ? (
                                    <img loading="lazy" key={idx} src={item.src} alt={item.alt || `Client ${idx + 1}`} className="h-12 w-12 rounded-full border-[3px] border-white object-cover shadow-sm" />
                                ) : (
                                    <div key={item[0] || idx} className="grid h-12 w-12 place-items-center rounded-full border-[3px] border-white text-sm font-extrabold text-white shadow-sm bg-[var(--avatar-bg)]" style={{ ['--avatar-bg']: item[1] }}>
                                        {item[0]}
                                    </div>
                                )
                            ))}
                        </div>
                        <div>
                            <p className="text-[21px] font-extrabold leading-tight text-[#111827]">{hero.clientCount}</p>
                            <p className="mt-1 text-[15px] font-medium text-[#596273]">{hero.clientText}</p>
                        </div>
                    </div>
                </div>

                {visualVisible ? (
                    <VisualMockup hero={hero} />
                ) : (
                    <div ref={visualRef} className="relative mx-auto aspect-[1.42] w-full max-w-[900px] bg-slate-100 sm:aspect-[1.25] sm:max-w-[720px] rounded-md overflow-hidden">
                        <img loading="lazy" src={hero.image} alt={hero.imageAlt} className="w-full h-full object-cover blur-sm scale-105" />
                    </div>
                )}
            </div>
            <div className="mt-8 grid gap-4 sm:hidden">
                <div className="rounded-[18px] border border-slate-200 bg-white p-4 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{hero.growthCard.label}</p>
                    <p className="mt-3 text-2xl font-extrabold text-primary">{hero.growthCard.stat}</p>
                    <p className="mt-1 text-sm font-medium text-[#596273]">{hero.growthCard.text}</p>
                </div>
                <div className="rounded-[18px] border border-slate-200 bg-white p-4 shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#596273]">{hero.completedCard.label}</p>
                    <p className="mt-3 text-2xl font-extrabold text-[#111827]">{hero.completedCard.stat}</p>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;

HeroSection.propTypes = {
    hero: PropTypes.object.isRequired
};
