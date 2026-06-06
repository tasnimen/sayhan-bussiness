import Icon from './Icon';

function ServicesSection({ section, services }) {
    return (
        <section id="services" className="bg-white px-5 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-7xl space-y-10">
                <div className="text-center">
                    <p className="text-xs font-extrabold uppercase text-primary">{section.eyebrow}</p>
                    <h2 className="mt-3 text-3xl font-extrabold text-dark sm:text-4xl">{section.title}</h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">{section.description}</p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                    {services.map((service) => (
                        <article key={service.title} className="group flex min-h-[250px] flex-col rounded-md border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_22px_55px_rgba(15,23,42,0.09)]">
                            <Icon name={service.icon} className="mb-7 h-14 w-14 rounded-full bg-primary/10 text-primary" />
                            <h3 className="text-lg font-extrabold leading-tight text-dark">{service.title}</h3>
                            <p className="mt-3 flex-1 text-sm leading-6 text-muted">{service.description}</p>
                            <a href={service.href} className="mt-6 inline-flex items-center text-sm font-extrabold text-dark transition group-hover:text-primary">
                                {section.itemAction} <span className="ml-2 text-primary">-&gt;</span>
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ServicesSection;
