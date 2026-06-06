function ArticlePage({ article, seo, brand, contact }) {
    if (!article) {
        return (
            <main className="bg-white px-5 py-20 sm:px-6">
                <div className="mx-auto max-w-3xl rounded-md border border-slate-100 bg-surface p-8 text-center">
                    <p className="text-xs font-extrabold uppercase text-primary">Article Not Found</p>
                    <h1 className="mt-3 text-3xl font-extrabold text-dark">This article is not available.</h1>
                    <a href="#blog" className="mt-6 inline-flex min-h-11 items-center rounded-md bg-primary px-6 text-sm font-extrabold text-white">Back to Articles</a>
                </div>
            </main>
        );
    }

    return (
        <main className="bg-white">
            <article className="px-5 pb-16 pt-10 sm:px-6 lg:pb-20">
                <div className="mx-auto max-w-4xl">
                    <a href="#blog" className="inline-flex text-sm font-extrabold text-primary">-&lt; Back to Articles</a>
                    <div className="mt-8">
                        <p className="text-xs font-extrabold uppercase text-primary">{brand.name} Insights</p>
                        <h1 className="mt-3 text-4xl font-extrabold leading-tight text-dark sm:text-5xl">{article.title}</h1>
                        <p className="mt-5 max-w-3xl text-base leading-8 text-muted">{article.excerpt}</p>
                        <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold text-muted">
                            <span>{article.date}</span>
                            <span>/</span>
                            <span>{article.author}</span>
                            <span>/</span>
                            <span>{article.readTime}</span>
                        </div>
                    </div>

                    <div className="mt-10 overflow-hidden rounded-md bg-slate-100 shadow-[0_22px_65px_rgba(15,23,42,0.08)]">
                        <img loading="lazy" className="aspect-[16/8] w-full object-cover" src={article.image} alt={article.imageAlt} />
                    </div>

                    <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_280px]">
                        <div className="space-y-8">
                            {article.content.map((section) => (
                                <section key={section.heading}>
                                    <h2 className="text-2xl font-extrabold text-dark">{section.heading}</h2>
                                    <p className="mt-3 text-base leading-8 text-muted">{section.body}</p>
                                </section>
                            ))}
                        </div>

                        <aside className="h-fit rounded-md border border-slate-100 bg-surface p-6">
                            <p className="text-xs font-extrabold uppercase text-primary">Need help?</p>
                            <h2 className="mt-3 text-xl font-extrabold text-dark">Build your next project with {brand.name}.</h2>
                            <p className="mt-3 text-sm leading-6 text-muted">{seo.description}</p>
                            <a href={contact.action.href} className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-5 text-sm font-extrabold text-white transition hover:bg-primaryDark">
                                {contact.action.label} <span className="ml-2">-&gt;</span>
                            </a>
                        </aside>
                    </div>
                </div>
            </article>
        </main>
    );
}

export default ArticlePage;
