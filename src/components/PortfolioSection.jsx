import { useRef, useState } from 'react';

function PortfolioSection({ section, projects }) {
    const sliderRef = useRef(null);
    const [active, setActive] = useState(0);

    const scrollToProject = (index) => {
        const nextIndex = (index + projects.length) % projects.length;
        const slider = sliderRef.current;
        const target = slider?.children[nextIndex];

        if (slider && target) {
            slider.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
        }

        setActive(nextIndex);
    };

    const handleScroll = () => {
        const slider = sliderRef.current;

        if (!slider) return;

        const itemWidth = slider.children[0]?.clientWidth || 1;
        const gap = 24;
        const nextIndex = Math.round(slider.scrollLeft / (itemWidth + gap));
        setActive(Math.min(nextIndex, projects.length - 1));
    };

    return (
        <section id="portfolio" className="bg-gradient-to-b from-white to-surface px-5 py-14 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-7xl space-y-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-2xl">
                        <p className="text-xs font-extrabold uppercase text-primary">{section.eyebrow}</p>
                        <h2 className="mt-3 text-3xl font-extrabold text-dark sm:text-4xl">{section.title}</h2>
                        <p className="mt-3 text-sm leading-6 text-muted">{section.description}</p>
                    </div>
                    <a href={section.action.href} className="inline-flex min-h-10 items-center self-start rounded-md border border-slate-300 bg-white px-5 text-sm font-extrabold text-dark shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:text-primary sm:self-auto">
                        {section.action.label} <span className="ml-2">-&gt;</span>
                    </a>
                </div>

                <div className="relative">
                    <button
                        aria-label="Previous project"
                        className="absolute -left-5 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 rounded-full bg-white font-bold text-dark shadow-lg transition hover:bg-primary hover:text-white lg:block"
                        onClick={() => scrollToProject(active - 1)}
                    >
                        &lt;
                    </button>
                    <div
                        ref={sliderRef}
                        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3"
                        onScroll={handleScroll}
                    >
                        {projects.map((item) => (
                            <article key={item.title} className="group min-w-full snap-start sm:min-w-[calc(50%_-_12px)] lg:min-w-[calc(33.333%_-_16px)] xl:min-w-[calc(25%_-_18px)]">
                                <div className="h-full overflow-hidden rounded-md border border-slate-100 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
                                    <a
                                        href={item.liveUrl}
                                        target={item.liveUrl.startsWith('http') ? '_blank' : undefined}
                                        rel={item.liveUrl.startsWith('http') ? 'noreferrer' : undefined}
                                        className="block relative aspect-[4/3] overflow-hidden rounded-t-md bg-slate-200"
                                    >
                                        <img loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={item.image} alt={item.imageAlt} />
                                        <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/10 to-transparent opacity-90" />
                                        <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-3">
                                            <span className="rounded bg-white/95 px-3 py-1 text-xs font-extrabold text-primary">{section.badge}</span>
                                            <span className="rounded bg-dark/75 px-3 py-1 text-xs font-bold text-white">{item.year}</span>
                                        </div>
                                        <div className="absolute bottom-4 left-4 right-4">
                                            <p className="text-xs font-bold uppercase text-white/80">{item.category}</p>
                                            <h3 className="mt-1 text-lg font-extrabold leading-tight text-white">{item.title}</h3>
                                        </div>
                                    </a>
                                    <div className="p-4">
                                        <p className="text-sm font-semibold text-muted">{item.subtitle}</p>
                                        <p className="mt-3 min-h-16 text-sm leading-6 text-muted">{item.summary}</p>
                                        <a
                                            href={item.liveUrl}
                                            target={item.liveUrl.startsWith('http') ? '_blank' : undefined}
                                            rel={item.liveUrl.startsWith('http') ? 'noreferrer' : undefined}
                                            className="mt-4 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-extrabold text-white transition hover:bg-primaryDark"
                                        >
                                            {section.itemAction} <span className="ml-2">-&gt;</span>
                                        </a>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                    <button
                        aria-label="Next project"
                        className="absolute -right-5 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 rounded-full bg-white font-bold text-dark shadow-lg transition hover:bg-primary hover:text-white lg:block"
                        onClick={() => scrollToProject(active + 1)}
                    >
                        &gt;
                    </button>
                </div>

                <div className="flex justify-center gap-2">
                    {projects.map((item, idx) => (
                        <button
                            key={item.title}
                            aria-label={`Go to project ${idx + 1}`}
                            className={`h-2 rounded-full transition-all ${active === idx ? 'w-8 bg-primary' : 'w-2 bg-slate-300'}`}
                            onClick={() => scrollToProject(idx)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default PortfolioSection;
