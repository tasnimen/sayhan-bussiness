import Icon from './Icon';

function AboutSection({ about, features }) {
    return (
        <section id="about" className="bg-white px-5 pb-12 sm:px-6 sm:pb-16">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.78fr_1fr] lg:items-center">
                <div className="space-y-6">
                    <p className="text-xs font-extrabold uppercase text-primary">{about.eyebrow}</p>
                    <h2 className="text-3xl font-extrabold leading-tight text-dark sm:text-4xl">{about.title}</h2>
                    <p className="max-w-xl text-sm leading-7 text-muted">{about.description}</p>
                    <ul className="space-y-3 text-sm font-semibold text-dark">
                        {about.bullets.map((item) => (
                            <li key={item} className="flex items-center gap-3">
                                <Icon name="check" className="h-5 w-5 rounded-full bg-primary/10 text-primary" />
                                {item}
                            </li>
                        ))}
                    </ul>
                    <a href={about.action.href} className="inline-flex min-h-11 items-center rounded-md border border-slate-300 bg-white px-6 text-sm font-extrabold text-dark transition hover:border-primary hover:text-primary">
                        {about.action.label} <span className="ml-3">-&gt;</span>
                    </a>
                </div>

                <div className="overflow-hidden rounded-md bg-slate-100 shadow-[0_22px_65px_rgba(15,23,42,0.08)]">
                    <div className="relative aspect-[4/4.5]">
                        <img loading="lazy" className="h-full w-full object-cover" src={about.image} alt={about.imageAlt} />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark/45 via-transparent to-transparent" />
                        <div className="absolute bottom-6 left-6 rounded-md bg-white px-6 py-5 shadow-xl">
                            {about.imageWords.map((word) => (
                                <p key={word} className="text-xl font-black leading-snug text-dark">{word}</p>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid gap-5">
                    {features.map((item) => (
                        <article key={item.label} className="flex items-center gap-6 rounded-md border border-slate-100 bg-surface p-7 shadow-[0_18px_45px_rgba(15,23,42,0.05)]">
                            <Icon name={item.icon} className="h-14 w-14 shrink-0 rounded-md bg-primary/10 text-primary" />
                            <div>
                                <p className="text-3xl font-extrabold text-dark">{item.stat}</p>
                                <p className="mt-1 text-sm text-muted">{item.label}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default AboutSection;
