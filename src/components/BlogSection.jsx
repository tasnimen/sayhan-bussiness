function BlogSection({ section, articles }) {
    return (
        <section id="blog" className="bg-white px-5 py-14 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-7xl space-y-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-xs font-extrabold uppercase text-primary">{section.eyebrow}</p>
                        <h2 className="mt-3 text-3xl font-extrabold text-dark sm:text-4xl">{section.title}</h2>
                    </div>
                    <a href={section.action.href} className="inline-flex min-h-10 items-center self-start rounded-md border border-slate-300 bg-white px-5 text-sm font-extrabold text-dark transition hover:border-primary hover:text-primary sm:self-auto">{section.action.label} <span className="ml-2">-&gt;</span></a>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {articles.map((item) => (
                        <article key={item.title} className="grid gap-5 rounded-md border border-slate-100 bg-white p-5 shadow-[0_18px_45px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_24px_60px_rgba(15,23,42,0.1)] sm:grid-cols-[0.9fr_1.1fr] md:grid-cols-1 xl:grid-cols-[0.95fr_1.05fr]">
                            <a href={item.href} className="h-32 overflow-hidden rounded-md bg-slate-200">
                                <img loading="lazy" className="h-full w-full object-cover" src={item.image} alt={item.imageAlt} />
                            </a>
                            <div>
                                <p className="text-xs text-muted">{item.date} / {item.readTime}</p>
                                <a href={item.href}>
                                    <h3 className="mt-2 text-base font-extrabold leading-tight text-dark transition hover:text-primary">{item.title}</h3>
                                </a>
                                <p className="mt-2 text-sm leading-6 text-muted">{item.excerpt}</p>
                                <a href={item.href} className="mt-4 inline-flex text-sm font-extrabold text-primary">{section.readMoreLabel} <span className="ml-2">-&gt;</span></a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default BlogSection;
