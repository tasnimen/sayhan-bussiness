import Icon from './Icon';

function ProcessSection({ section, steps }) {
    return (
        <section className="bg-white px-5 py-14 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-7xl space-y-10">
                <div>
                    <p className="text-xs font-extrabold uppercase text-primary">{section.eyebrow}</p>
                    <h2 className="mt-2 text-3xl font-extrabold text-dark sm:text-4xl">{section.title}</h2>
                </div>
                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
                    {steps.map((item, idx) => (
                        <article key={item.step} className="relative flex items-center gap-5">
                            <Icon name={item.icon} className="h-16 w-16 shrink-0 rounded-full bg-primary/10 text-2xl text-primary ring-8 ring-primary/5" />
                            <div>
                                <p className="text-base font-black text-dark">{item.step}</p>
                                <h3 className="mt-1 text-xl font-extrabold text-dark">{item.title}</h3>
                                <p className="mt-1 text-sm leading-6 text-muted">{item.text}</p>
                            </div>
                            {idx < steps.length - 1 && <span className="absolute -right-5 top-9 hidden text-3xl font-light text-slate-300 xl:block">-&gt;</span>}
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ProcessSection;
