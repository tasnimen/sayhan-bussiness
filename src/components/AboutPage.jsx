import Icon from './Icon';
import PropTypes from 'prop-types';

function AboutPage({ about, features, cta }) {
    return (
        <main className="bg-white text-dark">
            <article className="px-5 pb-16 pt-10 sm:px-6 lg:pb-20">
                <div className="mx-auto max-w-4xl">
                    <a href="#home" className="inline-flex text-sm font-extrabold text-primary">-&lt; Back to Home</a>

                    <div className="mt-8">
                        <p className="text-xs font-extrabold uppercase text-primary">{about.eyebrow}</p>
                        <h1 className="mt-3 text-4xl font-extrabold leading-tight text-dark sm:text-5xl">{about.title}</h1>
                        <p className="mt-5 max-w-3xl text-base leading-8 text-muted">{about.description}</p>
                    </div>

                    <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_300px]">
                        <div className="space-y-10">
                            <section>
                                <h2 className="text-2xl font-extrabold text-dark">Our Mission</h2>
                                <p className="mt-4 text-base leading-8 text-muted">
                                    We help ambitious businesses build stronger brands, better websites, and smarter online experiences. Our focus is on measurable growth, reliable delivery, and digital solutions that work for real customers.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-extrabold text-dark">What We Do</h2>
                                <p className="mt-4 text-base leading-8 text-muted">
                                    From strategy and branding to website development and conversion design, we create systems that make it easier for your business to attract, convert and retain clients. Every project is tailored around your goals, audience, and long-term growth.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-extrabold text-dark">Why Clients Choose Us</h2>
                                <p className="mt-4 text-base leading-8 text-muted">
                                    We combine deep industry experience with clear communication and practical execution. That means fewer meetings, faster delivery, and results you can measure — not just visuals that look nice.
                                </p>

                                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                    {about.bullets.map((item) => (
                                        <div key={item} className="rounded-md border border-slate-100 bg-surface p-5">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                    <Icon name="check" className="h-5 w-5" />
                                                </div>
                                                <p className="text-sm font-semibold text-dark">{item}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <h2 className="text-2xl font-extrabold text-dark">Our Process</h2>
                                <p className="mt-4 text-base leading-8 text-muted">
                                    We begin with a discovery phase, then design and develop with a clear roadmap. Every step includes feedback loops, quality assurance, and launch planning so your new site looks great and performs well from day one.
                                </p>
                            </section>
                        </div>

                        <aside className="h-fit rounded-md border border-slate-100 bg-surface p-6">
                            <p className="text-xs font-extrabold uppercase text-primary">Need help?</p>
                            <h2 className="mt-3 text-xl font-extrabold text-dark">Start your next digital project with our expert team</h2>
                            <p className="mt-3 text-sm leading-6 text-muted">Whether you need a full brand refresh, a conversion-focused website, or digital marketing support, we make it simple to move from idea to launch.</p>
                            <a href={cta?.href || '#contact'} className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-5 text-sm font-extrabold text-white transition hover:bg-primaryDark">
                                {cta?.label || 'Get a Free Quote'} <span className="ml-2">-&gt;</span>
                            </a>

                            <div className="mt-8 border-t border-slate-100 pt-6">
                                <p className="text-xs font-extrabold uppercase text-primary">Quick Stats</p>
                                <div className="mt-4 space-y-4">
                                    {features.map((feature) => (
                                        <div key={feature.label} className="flex items-center gap-4">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                <Icon name={feature.icon} className="h-6 w-6" />
                                            </div>
                                            <div>
                                                <p className="text-2xl font-extrabold text-dark">{feature.stat}</p>
                                                <p className="text-sm text-muted">{feature.label}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </article>
        </main>
    );
}

export default AboutPage;

AboutPage.propTypes = {
    about: PropTypes.object.isRequired,
    features: PropTypes.array.isRequired,
    cta: PropTypes.object
};
