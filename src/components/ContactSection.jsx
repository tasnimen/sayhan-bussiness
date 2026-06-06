import Icon from './Icon';

function ContactSection({ contact }) {
    return (
        <section id="contact" className="bg-white px-5 pb-0 pt-8 sm:px-6">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-md bg-surface p-7 shadow-[0_18px_45px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center sm:justify-between sm:p-10">
                <div className="flex items-center gap-5">
                    <Icon name={contact.icon} className="h-16 w-16 shrink-0 rounded-full bg-primary/10 text-primary text-xl shadow-sm shadow-primary/10" />
                    <div>
                        <h2 className="text-2xl font-extrabold text-dark sm:text-3xl">{contact.title}</h2>
                        <p className="mt-2 text-sm text-muted">{contact.description}</p>
                    </div>
                </div>
                <a href={contact.action.href} className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-7 text-sm font-extrabold text-white shadow-lg shadow-primary/20 transition hover:bg-primaryDark">
                    {contact.action.label} <span className="ml-3">-&gt;</span>
                </a>
            </div>
        </section>
    );
}

export default ContactSection;
