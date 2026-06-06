import { useEffect } from 'react';

function setMeta(name, content, attribute = 'name') {
    if (!content) return;

    let tag = document.head.querySelector(`meta[${attribute}="${name}"]`);

    if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attribute, name);
        document.head.appendChild(tag);
    }

    tag.setAttribute('content', content);
}

function SEO({ title, description, keywords, image, url, type = 'website', jsonLd }) {
    useEffect(() => {
        document.title = title;

        setMeta('description', description);
        setMeta('keywords', keywords);
        setMeta('og:title', title, 'property');
        setMeta('og:description', description, 'property');
        setMeta('og:type', type, 'property');
        setMeta('og:url', url, 'property');
        setMeta('og:image', image, 'property');
        setMeta('twitter:card', 'summary_large_image');
        setMeta('twitter:title', title);
        setMeta('twitter:description', description);
        setMeta('twitter:image', image);

        let canonical = document.head.querySelector('link[rel="canonical"]');

        if (!canonical) {
            canonical = document.createElement('link');
            canonical.setAttribute('rel', 'canonical');
            document.head.appendChild(canonical);
        }

        canonical.setAttribute('href', url);

        let script = document.head.querySelector('#page-json-ld');

        if (!script) {
            script = document.createElement('script');
            script.setAttribute('id', 'page-json-ld');
            script.setAttribute('type', 'application/ld+json');
            document.head.appendChild(script);
        }

        script.textContent = JSON.stringify(jsonLd || {});
    }, [description, image, jsonLd, keywords, title, type, url]);

    return null;
}

export default SEO;
