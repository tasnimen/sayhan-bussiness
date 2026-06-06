import { useEffect, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import PortfolioSection from './components/PortfolioSection';
import ProcessSection from './components/ProcessSection';
import TestimonialsSection from './components/TestimonialsSection';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ArticlePage from './components/ArticlePage';
import AboutPage from './components/AboutPage';
import SEO from './components/SEO';
import { siteContent } from './data/siteData';

function App() {
  const [hash, setHash] = useState(window.location.hash || '#home');
  const articleSlug = hash.startsWith('#article/') ? hash.replace('#article/', '') : '';
  const isAboutPage = hash === '#about-page';
  const article = siteContent.articles.find((item) => item.slug === articleSlug);
  const currentUrl = `${siteContent.seo.baseUrl}/${articleSlug ? `#article/${articleSlug}` : isAboutPage ? '#about-page' : ''}`;
  const pageTitle = article
    ? `${article.title} | ${siteContent.seo.siteName}`
    : isAboutPage
      ? `About Us | ${siteContent.seo.siteName}`
      : siteContent.seo.title;
  const pageDescription = article?.excerpt || (isAboutPage ? siteContent.about.description : siteContent.seo.description);

  useEffect(() => {
    const handleHashChange = () => {
      const nextHash = window.location.hash || '#home';
      setHash(nextHash);

      if (nextHash.startsWith('#article/') || nextHash === '#about-page') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      window.setTimeout(() => {
        const target = document.getElementById(nextHash.replace('#', ''));
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-surface text-dark">
      <SEO
        title={pageTitle}
        description={pageDescription}
        keywords={siteContent.seo.keywords}
        image={article?.image || siteContent.hero.image}
        url={currentUrl}
        type={article ? 'article' : 'website'}
        jsonLd={article ? {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: article.title,
          description: article.excerpt,
          image: article.image,
          datePublished: article.date,
          author: {
            '@type': 'Organization',
            name: article.author
          },
          publisher: {
            '@type': 'Organization',
            name: siteContent.brand.name
          }
        } : {
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          name: siteContent.brand.name,
          description: siteContent.seo.description,
          url: siteContent.seo.baseUrl,
          areaServed: 'Bangladesh',
          serviceType: siteContent.services.map((service) => service.title)
        }}
      />
      <Header brand={siteContent.brand} navLinks={siteContent.navLinks} cta={siteContent.cta} />
      {articleSlug ? (
        <ArticlePage article={article} seo={siteContent.seo} brand={siteContent.brand} contact={siteContent.contact} />
      ) : isAboutPage ? (
        <AboutPage about={siteContent.about} features={siteContent.features} cta={siteContent.cta} />
      ) : (
        <main>
          <HeroSection hero={siteContent.hero} />
          <ServicesSection section={siteContent.servicesSection} services={siteContent.services} />
          <AboutSection about={siteContent.about} features={siteContent.features} />
          <PortfolioSection section={siteContent.portfolio} projects={siteContent.projects} />
          <ProcessSection section={siteContent.process} steps={siteContent.processSteps} />
          <TestimonialsSection section={siteContent.testimonialsSection} testimonials={siteContent.testimonials} />
          <BlogSection section={siteContent.blog} articles={siteContent.articles} />
          <ContactSection contact={siteContent.contact} />
        </main>
      )}
      <Footer brand={siteContent.brand} navLinks={siteContent.navLinks} services={siteContent.services} footer={siteContent.footer} />
    </div>
  );
}

export default App;
