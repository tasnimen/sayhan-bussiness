import heroWorkspace from '../assets/hero-workspace.jpg';
import teamConsulting from '../assets/team-consulting.jpg';
import projectEcommerce from '../assets/project-ecommerce.jpg';
import projectBranding from '../assets/project-branding.jpg';
import projectBusiness from '../assets/project-business.jpg';
import projectPrinting from '../assets/project-print.jpg';

export const siteContent = {
    seo: {
        siteName: 'Nexora',
        title: 'Nexora - Web Development, Branding & Business Solutions',
        description: 'Nexora helps businesses build professional websites, strong brands, e-commerce stores and smart growth systems.',
        keywords: 'web development, branding, e-commerce development, business consulting, company setup, digital marketing',
        baseUrl: 'https://nexora.com'
    },
    brand: {
        name: 'NEXORA',
        initial: 'N',
        tagline: 'Build. Brand. Grow.',
        description: 'We provide end-to-end digital solutions to help your business start, grow and scale in the digital world.'
    },
    navLinks: [
        { label: 'Home', href: '#home' },
        { label: 'Services', href: '#services' },
        { label: 'About Us', href: '#about-page' },
        { label: 'Portfolio', href: '#portfolio' },
        { label: 'Blog', href: '#blog' },
        { label: 'Contact', href: '#contact' }
    ],
    cta: {
        label: 'Get a Free Quote',
        mobileLabel: 'Quote',
        href: 'mailto:info@nexora.com'
    },
    hero: {
        eyebrow: 'All-in-one business solutions',
        title: 'We Build.',
        highlightedTitle: 'You Grow.',
        titleSuffix: 'We Handle the Rest.',
        description: 'From powerful websites to strong brands and smart business solutions - we help you start, streamline and scale in the digital world.',
        primaryAction: { label: 'Explore Services', href: '#services' },
        secondaryAction: { label: 'Contact Us', href: '#contact' },
        image: heroWorkspace,
        imageAlt: 'Professional workspace with laptop and planning materials',
        previewTitle: 'Building Digital Experiences That Drive Results.',
        previewButton: 'Get Started',
        previewAction: '#contact',
        clientCount: '100+ Happy Clients',
        clientText: 'Growing together with Nexora',
        clientAvatars: [
            { src: teamConsulting, alt: 'Client - Rashed Hasan' },
            { src: projectBranding, alt: 'Client - Maria Islam' },
            { src: projectBusiness, alt: 'Client - Tanvir Ahmed' },
            { src: projectPrinting, alt: 'Client - Nusrat Jahan' },
            { src: heroWorkspace, alt: 'Client - Aminul Karim' },
            { src: projectEcommerce, alt: 'Client - Farhana Rahman' }
        ],
        clientColors: ['#0f172a', '#475569', '#166534', '#f97316', '#64748b', '#15803d'],
        growthCard: {
            label: 'Growth Overview',
            stat: '+48%',
            text: 'This Month'
        },
        completedCard: {
            label: 'Project Completed',
            stat: '120+'
        },
        productCard: {
            badge: 'C',
            image: heroWorkspace,
            imageAlt: 'Product preview',
            title: 'Modern Chair',
            price: '$120',
            button: 'Add to Cart',
            href: '#contact'
        }
    },
    servicesSection: {
        eyebrow: 'What We Do',
        title: 'Our Services',
        description: 'End-to-end solutions designed to start, grow and scale your business with confidence.',
        itemAction: 'Learn More'
    },
    services: [
        { title: 'Web Development', description: 'Modern, responsive & high-performance websites.', icon: 'screen', href: '#contact' },
        { title: 'Branding & Printing', description: 'Logo, brand identity, business cards, brochures & more.', icon: 'palette', href: '#contact' },
        { title: 'Business Consulting', description: 'Expert advice to improve strategy, operations & business growth.', icon: 'chart', href: '#contact' },
        { title: 'Business Setup', description: 'Company registration, documentation & legal support.', icon: 'briefcase', href: '#contact' },
        { title: 'E-Commerce Development', description: 'Build powerful online stores that sell and scale.', icon: 'cart', href: '#contact' },
        { title: 'And More', description: 'SEO, digital marketing, content creation & other solutions.', icon: 'sparkles', href: '#contact' }
    ],
    about: {
        eyebrow: 'Why Choose Us',
        title: "We're More Than Just a Service Provider",
        description: 'We are your growth partner. We listen, we plan, we create, and we deliver.',
        bullets: ['Experienced & Dedicated Team', 'On-Time Delivery', 'Affordable Pricing', 'Quality & Reliability'],
        action: { label: 'About Us', href: '#about-page' },
        image: teamConsulting,
        imageAlt: 'Business team collaborating around a laptop',
        imageWords: ['IDEAS', 'PLANS', 'RESULTS']
    },
    features: [
        { stat: '5+', label: 'Years of Experience', icon: 'award' },
        { stat: '100+', label: 'Happy Clients', icon: 'users' },
        { stat: '150+', label: 'Projects Completed', icon: 'rocket' }
    ],
    portfolio: {
        eyebrow: 'Our Recent Work',
        title: 'Featured Projects',
        description: 'A quick look at polished digital, brand and business work built for real growth.',
        action: { label: 'Start Your Project', href: '#contact' },
        badge: 'LIVE',
        itemAction: 'Live Site'
    },
    projects: [
        {
            title: 'E-Commerce Website',
            subtitle: 'Fashion Store',
            category: 'Online Store',
            year: '2026',
            summary: 'Premium storefront design with clean product browsing and conversion-focused sections.',
            image: projectEcommerce,
            imageAlt: 'E-Commerce Website project preview',
            liveUrl: 'https://example.com/e-commerce-store'
        },
        {
            title: 'Branding Design',
            subtitle: 'Tech Solution',
            category: 'Brand Identity',
            year: '2026',
            summary: 'Modern identity system for a digital-first company with consistent visual language.',
            image: projectBranding,
            imageAlt: 'Branding Design project preview',
            liveUrl: 'https://example.com/branding-design'
        },
        {
            title: 'Business Website',
            subtitle: 'Consulting Firm',
            category: 'Corporate Site',
            year: '2025',
            summary: 'Professional business website layout built for credibility, clarity and lead generation.',
            image: projectBusiness,
            imageAlt: 'Business Website project preview',
            liveUrl: 'https://example.com/business-website'
        },
        {
            title: 'Printing Design',
            subtitle: 'Brochure Design',
            category: 'Print Design',
            year: '2025',
            summary: 'Sharp brochure and marketing collateral design for client presentations.',
            image: projectPrinting,
            imageAlt: 'Printing Design project preview',
            liveUrl: 'https://example.com/printing-design'
        }
    ],
    process: {
        eyebrow: 'Our Process',
        title: 'Simple 4-Step Process'
    },
    processSteps: [
        { step: '01', title: 'Discover', text: 'We understand your goals, requirements and ideas.', icon: 'search' },
        { step: '02', title: 'Plan & Strategy', text: 'We create the best plan and strategy for success.', icon: 'briefcase' },
        { step: '03', title: 'Design & Develop', text: 'We design, develop and test with perfection.', icon: 'screen' },
        { step: '04', title: 'Deliver & Support', text: 'We deliver on time and provide ongoing support.', icon: 'rocket' }
    ],
    testimonialsSection: {
        eyebrow: 'What Clients Say',
        title: 'Trusted by Businesses Like Yours'
    },
    testimonials: [
        { name: 'Rashed Hasan', title: 'CEO, SoftTech', quote: 'Nexora delivered a fantastic website that helped us grow our business online. Highly recommended.', avatar: teamConsulting },
        { name: 'Maria Islam', title: 'Founder, Dressify', quote: 'Great team, creative solutions and excellent support throughout the project. Very professional!', avatar: projectBranding },
        { name: 'Tanvir Ahmed', title: 'Manager, BizGrow', quote: 'Their business consulting service really helped us to plan and scale our company. Thank you Nexora!', avatar: projectBusiness },
        { name: 'Nusrat Jahan', title: 'Owner, UrbanCart', quote: 'Our online store now looks premium, loads fast, and customers trust it much more than before.', avatar: projectPrinting },
        { name: 'Aminul Karim', title: 'Director, PrintLab', quote: 'The branding and print materials came out sharp, consistent, and ready for client presentation.', avatar: heroWorkspace },
        { name: 'Farhana Rahman', title: 'Founder, GreenDesk', quote: 'They understood our goals quickly and built a clean digital presence that feels professional.', avatar: projectEcommerce }
    ],
    blog: {
        eyebrow: 'Our Latest News',
        title: 'Insights & Articles',
        action: { label: 'View All Articles', href: '#blog' },
        readMoreLabel: 'Read More'
    },
    articles: [
        {
            slug: 'professional-website-for-business',
            title: 'Why Every Business Needs a Professional Website',
            date: 'May 20, 2024',
            author: 'Nexora Editorial Team',
            readTime: '5 min read',
            excerpt: 'A professional website builds trust, explains your services clearly and turns interested visitors into real customers.',
            image: heroWorkspace,
            imageAlt: 'Professional website article',
            href: '#article/professional-website-for-business',
            content: [
                {
                    heading: 'Your website is often the first impression',
                    body: 'Before customers call, message or visit your office, they usually check your website. A clean and fast website helps people understand who you are, what you offer and why they should trust your business.'
                },
                {
                    heading: 'Trust and clarity create more leads',
                    body: 'A professional website gives your brand structure: clear service pages, proof of work, testimonials, contact options and strong calls to action. These details reduce confusion and make it easier for visitors to take the next step.'
                },
                {
                    heading: 'A good website works all day',
                    body: 'Unlike a physical office, your website is available 24/7. It can answer common questions, collect inquiries, showcase projects and support your sales process even when your team is offline.'
                }
            ]
        },
        {
            slug: 'branding-tips-for-business',
            title: 'Branding Tips to Make Your Business Stand Out',
            date: 'May 15, 2024',
            author: 'Nexora Brand Studio',
            readTime: '4 min read',
            excerpt: 'Strong branding makes your business easier to remember, easier to trust and easier to choose.',
            image: projectBranding,
            imageAlt: 'Branding tips article',
            href: '#article/branding-tips-for-business',
            content: [
                {
                    heading: 'Start with a clear position',
                    body: 'Your brand should communicate what you do, who you serve and what makes you different. When your position is clear, your logo, colors, copy and marketing materials become much easier to design.'
                },
                {
                    heading: 'Keep the visual system consistent',
                    body: 'Use the same colors, fonts, logo spacing and tone across your website, social media, business cards, proposals and brochures. Consistency makes a small business feel more established and professional.'
                },
                {
                    heading: 'Design for your target audience',
                    body: 'Branding is not only about looking beautiful. It must feel right for the people you want to attract. A law firm, fashion store and tech company should not speak in the same visual language.'
                }
            ]
        },
        {
            slug: 'ecommerce-growth-for-business',
            title: 'How E-Commerce Can Grow Your Business',
            date: 'May 10, 2024',
            author: 'Nexora Growth Team',
            readTime: '6 min read',
            excerpt: 'An online store helps you sell beyond your local area, automate orders and build a more scalable business.',
            image: projectEcommerce,
            imageAlt: 'E-Commerce growth article',
            href: '#article/ecommerce-growth-for-business',
            content: [
                {
                    heading: 'Sell without location limits',
                    body: 'E-commerce allows customers to browse your products, compare options and place orders from anywhere. This expands your reach beyond walk-in customers and local referrals.'
                },
                {
                    heading: 'Improve the buying experience',
                    body: 'A well-built store gives customers product photos, clear pricing, variations, delivery details and secure checkout. When the buying process feels smooth, customers are more likely to complete the purchase.'
                },
                {
                    heading: 'Use data to scale smarter',
                    body: 'Online stores give you useful data about popular products, abandoned carts, customer behavior and repeat orders. With this insight, you can improve offers, inventory and marketing decisions.'
                }
            ]
        }
    ],
    contact: {
        title: 'Have a project in mind?',
        description: "Let's discuss how we can help your business grow.",
        icon: 'rocket',
        action: {
            label: 'Get a Free Quote',
            href: 'mailto:info@nexora.com'
        }
    },
    footer: {
        quickLinksTitle: 'Quick Links',
        servicesTitle: 'Services',
        contactTitle: 'Contact Us',
        socialLinks: [
            { label: 'f', href: 'https://facebook.com/nexora' },
            { label: 'in', href: 'https://www.linkedin.com/company/nexora' },
            { label: 'ig', href: 'https://www.instagram.com/nexora' },
            { label: 'x', href: 'https://twitter.com/nexora' }
        ],
        contactItems: [
            { icon: 'phone', text: '+880 1234 567890' },
            { icon: 'mail', text: 'info@nexora.com' },
            { icon: 'pin', text: '123, Business Street, Dhaka, Bangladesh' }
        ],
        copyright: '(c) 2024 Nexora. All Rights Reserved.',
        legalLinks: [
            { label: 'Privacy Policy', href: '#home' },
            { label: 'Terms & Conditions', href: '#home' }
        ]
    }
};

export const {
    services,
    projects,
    features,
    testimonials,
    articles,
    processSteps
} = siteContent;
