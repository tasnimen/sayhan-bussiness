import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

function TestimonialsSection({ section, testimonials }) {
    const sliderRef = useRef(null);
    const [active, setActive] = useState(0);

    const scrollToReview = (index) => {
        const nextIndex = (index + testimonials.length) % testimonials.length;
        const slider = sliderRef.current;
        const target = slider?.children[nextIndex];

        if (slider && target) {
            slider.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
        }

        setActive(nextIndex);
    };

    useEffect(() => {
        const timer = window.setInterval(() => {
            scrollToReview(active + 1);
        }, 3500);

        return () => window.clearInterval(timer);
    }, [active, testimonials.length]);

    return (
        <section className="bg-surface px-5 py-14 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-7xl space-y-8">
                <div>
                    <p className="text-xs font-extrabold uppercase text-primary">{section.eyebrow}</p>
                    <h2 className="mt-3 text-3xl font-extrabold text-dark sm:text-4xl">{section.title}</h2>
                </div>
                <div className="relative">
                    <button
                        aria-label="Previous review"
                        className="absolute -left-5 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 rounded-full bg-white font-bold text-dark shadow-lg transition hover:bg-primary hover:text-white lg:block"
                        onClick={() => scrollToReview(active - 1)}
                    >
                        &lt;
                    </button>
                    <div
                        ref={sliderRef}
                        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2"
                    >
                        {testimonials.map((item, idx) => (
                            <article
                                key={item.name}
                                className="min-w-full snap-start rounded-md border border-slate-100 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.05)] sm:min-w-[calc(50%_-_12px)] lg:min-w-[calc(33.333%_-_16px)]"
                            >
                                <div className="flex items-center gap-4">
                                    {item.avatar ? (
                                        <img loading="lazy" src={item.avatar} alt={`${item.name} avatar`} className="h-12 w-12 rounded-full border-2 border-white object-cover shadow-sm" />
                                    ) : (
                                        <div className="h-12 w-12 rounded-full border-2 border-white shadow-sm bg-[linear-gradient(135deg,var(--g1),var(--g2))]" style={{ ['--g1']: idx % 2 ? '#16a34a' : '#475569', ['--g2']: '#e2e8f0' }} />
                                    )}
                                    <div>
                                        <p className="font-extrabold text-dark">{item.name}</p>
                                        <p className="text-xs text-muted">{item.title}</p>
                                    </div>
                                </div>
                                <p className="mt-5 min-h-20 text-sm leading-6 text-muted">{item.quote}</p>
                                <div className="mt-4 flex gap-1 text-amber-400">
                                    {Array.from({ length: 5 }).map((_, starIdx) => (
                                        <span key={starIdx}>*</span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                    <button
                        aria-label="Next review"
                        className="absolute -right-5 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 rounded-full bg-white font-bold text-dark shadow-lg transition hover:bg-primary hover:text-white lg:block"
                        onClick={() => scrollToReview(active + 1)}
                    >
                        &gt;
                    </button>
                </div>
                <div className="flex justify-center gap-2">
                    {testimonials.map((item, idx) => (
                        <button
                            key={item.name}
                            aria-label={`Go to review ${idx + 1}`}
                            className={`h-2 rounded-full transition-all ${active === idx ? 'w-8 bg-primary' : 'w-2 bg-slate-300'}`}
                            onClick={() => scrollToReview(idx)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default TestimonialsSection;

TestimonialsSection.propTypes = {
    section: PropTypes.object.isRequired,
    testimonials: PropTypes.array.isRequired
};
