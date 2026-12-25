/**
 * Website control surface for W Digital.
 *
 * Cloud agents should edit this file first when updating brand, copy,
 * navigation, services, testimonials, contact details, or SEO.
 * Keep layout and styling in the Astro components unless a rebrand
 * explicitly changes the visual system.
 *
 * 2027 branding and service offering are not approved yet. Do not invent
 * new claims, prices, or visual identity. Record pending decisions in
 * docs/2027-rebrand.md and wait for owner approval before applying them.
 */

export const site = {
  brand: {
    name: 'WDigital',
    legalName: 'WDigital Agency',
    shortName: 'WDigital',
    tagline: 'AI Consultation & Digital Agency',
    locale: 'en',
    ogLocale: 'en_HK',
    twitter: '@wdigital_hk',
    themeColor: '#1E40AF',
    favicon: 'https://wdigital.s3.ap-southeast-1.amazonaws.com/images/W-Digital-favicon-6464.png',
    logo: 'https://wdigital.s3.ap-southeast-1.amazonaws.com/images/W-Digital-logo.png',
    ogImage: 'https://wdigital.s3.ap-southeast-1.amazonaws.com/images/W-Digital-og-image.png',
    siteUrl: 'https://www.wdigital.tech',
    publicUrl: 'https://www.wdigitalagency.com/',
  },

  contact: {
    email: 'info@wdigitalagency.com',
    location: 'Hong Kong',
    country: 'HK',
    formAction: 'https://formspree.io/f/mvgpjneq',
  },

  social: {
    linkedin: 'https://www.linkedin.com/company/wdigital-hk',
    facebook: 'https://www.facebook.com/wdigital.hk',
  },

  nav: [
    { href: '/about', label: 'About' },
    { href: '/#services', label: 'Services' },
    { href: '/#testimonials', label: 'Testimonials' },
    { href: '/course', label: 'AI Course' },
  ],

  cta: {
    nav: { href: '/#contact', label: 'Get Started' },
    heroPrimary: { href: '#contact', label: 'Get Free Consultation' },
    heroSecondary: { href: '#services', label: 'Explore Services' },
    formSubmit: 'Get Free Consultation',
  },

  seo: {
    defaultDescription:
      'Transform your business with AI-powered solutions, automation, and expert digital marketing strategies. Get free consultation today.',
    defaultKeywords:
      'AI digital marketing, performance marketing, business automation, Hong Kong digital agency, marketing solutions',
    organizationDescription:
      'AI-powered digital marketing agency specializing in performance marketing, business automation, and growth strategies in Hong Kong.',
    serviceTypes: [
      'Digital Marketing',
      'AI Consultation',
      'Performance Marketing',
      'Business Automation',
    ],
  },

  home: {
    title: 'WDigital - AI Consultation & Digital Agency | Streamline Your Digital Workflow',
    description:
      'Leading AI-powered digital marketing agency in Hong Kong. We help businesses automate workflows, optimize performance marketing, and accelerate growth with cutting-edge AI solutions.',
    keywords:
      'AI digital marketing Hong Kong, performance marketing agency, business automation, digital transformation, marketing automation, AI consultation',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'WDigital',
      description:
        'AI-powered digital marketing agency specializing in performance marketing and business automation in Hong Kong.',
      url: 'https://www.wdigital.tech',
      telephone: '+852-XXXX-XXXX',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Hong Kong',
        addressCountry: 'HK',
      },
      openingHours: 'Mo-Fr 09:00-18:00',
      priceRange: '$$',
      serviceArea: {
        '@type': 'Place',
        name: 'Hong Kong',
      },
    },
    hero: {
      eyebrow: 'AI-Powered Business Transformation',
      title: 'AI-Powered Growth.',
      titleAccent: '4X Performance.',
      subtitle:
        'Transform your business with intelligent automation and expert digital strategies that deliver measurable results.',
      image: {
        src: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Digital workflow automation',
      },
    },
    services: {
      eyebrow: 'Our Services',
      title: 'Comprehensive Digital Solutions',
      subtitle:
        'End-to-end AI and digital solutions designed to accelerate your business growth and streamline operations.',
    },
    testimonials: {
      eyebrow: 'Client Success Stories',
      title: 'What Our Clients Say',
      subtitle:
        'Real results from businesses that transformed with our AI solutions and digital expertise.',
    },
    contact: {
      eyebrow: 'Get In Touch',
      title: 'Ready to Transform Your Business?',
      subtitle:
        "Get a free consultation and discover how AI can 4X your performance. Let's discuss your specific needs and create a customized solution.",
      connectTitle: "Let's Connect",
      reasonsTitle: 'Why Choose WDigital?',
      reasons: [
        '13+ years of digital marketing experience',
        'Proven AI implementation track record',
        'Customized solutions for your business',
        'Ongoing support and training',
      ],
      formTitle: 'Request Free Consultation',
    },
  },

  about: {
    title: 'About Us - WDigital | AI-Powered Digital Marketing Agency',
    description:
      "Learn about WDigital, Hong Kong's leading AI-powered digital marketing agency. Our mission is to transform businesses through innovative marketing solutions and automation.",
    keywords:
      'digital marketing agency Hong Kong, AI-powered marketing solutions, performance marketing team, marketing automation experts',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About WDigital',
      description:
        'WDigital is a leading AI-powered digital marketing agency in Hong Kong, specializing in performance marketing and business automation.',
      mainEntity: {
        '@type': 'Organization',
        name: 'WDigital',
        foundingDate: '2019',
        numberOfEmployees: '10-50',
        knowsAbout: [
          'Digital Marketing',
          'AI Consultation',
          'Performance Marketing',
          'Business Automation',
        ],
      },
    },
    hero: {
      eyebrow: 'Hong Kong Based • Global Reach',
      title: 'Transforming Businesses with',
      titleAccent: 'AI-Powered Marketing',
      subtitle:
        "We're a leading digital marketing agency specializing in performance-driven solutions that deliver measurable results and accelerate business growth.",
    },
    mission: {
      title: 'Our Mission',
      body: "To enable our clients to achieve their business objectives through world-class digital marketing solutions powered by cutting-edge AI technology. We're focused on delivering results, driving growth, and engaging customers at every touchpoint.",
      points: [
        'Data-driven decision making',
        'AI-powered optimization',
        'Measurable ROI focus',
      ],
      image: {
        src: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Team collaboration',
      },
    },
    statsIntro: {
      title: 'Why Partner with WDigital?',
      subtitle:
        'Our proven track record of successful campaigns and innovative approach sets us apart in the digital marketing landscape.',
    },
    stats: [
      {
        value: '4X',
        label: 'Performance Growth',
        detail: 'Average performance improvement across client campaigns',
        tone: 'blue',
      },
      {
        value: '98%',
        label: 'Client Satisfaction',
        detail: 'Clients who continue working with us year over year',
        tone: 'green',
      },
      {
        value: '50+',
        label: 'Successful Projects',
        detail: 'Completed campaigns across various industries',
        tone: 'purple',
      },
      {
        value: '5+',
        label: 'Years Experience',
        detail: 'In digital marketing and AI-powered solutions',
        tone: 'orange',
      },
    ],
    partnersIntro: {
      title: 'Our Partners & Integrations',
      subtitle:
        'We collaborate with leading technology platforms and strategic partners to deliver comprehensive solutions for our clients.',
      techTitle: 'Technology Partners',
      localTitle: 'Strategic Partners in Hong Kong',
      localNote:
        "Our strategic partnerships across Hong Kong's business landscape enable us to provide comprehensive solutions and deep market insights for our clients.",
    },
    techPartners: [
      {
        name: 'Omnisend',
        logo: 'https://wdigital.s3.ap-southeast-1.amazonaws.com/affiliated-partners/logo%2BPartner.png',
        description:
          'Advanced email marketing automation and multi-channel customer engagement platform.',
      },
      {
        name: 'Shopify',
        logo: 'https://cdn.worldvectorlogo.com/logos/shopify.svg',
        description:
          'Leading e-commerce platform for building and scaling online stores with advanced marketing tools.',
      },
      {
        name: 'Kinsta',
        logo: 'https://wdigital.s3.ap-southeast-1.amazonaws.com/affiliated-partners/Kinsta_Icon_Beige.png',
        description:
          'Kinsta is an extension of your business. Fast, secure and reliable website hosting that makes your work so much easier. Built for WordPress websites worldwide.',
      },
    ],
    localPartners: [
      { name: '香港化妝品同業協會', href: 'https://www.cosmetic.org.hk/', tone: 'bg-blue-500' },
      { name: '香港中小企商會聯席會議 HKSME Forum', tone: 'bg-green-500' },
      { name: 'Leslie Yan Workshop', href: 'https://leslieyan.com/', tone: 'bg-purple-500' },
      { name: '餘英殿', href: 'https://www.minglit.info/', tone: 'bg-orange-500' },
      { name: '程網', href: 'https://www.chingmong.com/', tone: 'bg-cyan-500' },
      { name: 'Fitz.hk', href: 'https://fitz.hk/', tone: 'bg-pink-500' },
    ],
  },

  course: {
    title: 'AI x 數碼營銷實戰攻略：4天解鎖中小企增長引擎！',
  },

  services: [
    {
      id: 'ai-coaching',
      title: 'AI Coaching & Education',
      description:
        'Comprehensive AI training programs and workshops to upskill your team and unlock AI potential in your business.',
      href: '/course',
      linkLabel: 'View AI Course',
      icon: 'book',
      tone: 'blue',
    },
    {
      id: 'ai-consultation',
      title: 'AI Consultation',
      description:
        'Strategic AI implementation consulting to identify opportunities, optimize processes, and drive digital transformation.',
      icon: 'bulb',
      tone: 'green',
    },
    {
      id: 'n8n-automation',
      title: 'N8N Automation',
      description:
        'Custom workflow automation using N8N to connect your tools, eliminate manual tasks, and boost productivity.',
      icon: 'bolt',
      tone: 'purple',
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing with AI',
      description:
        'AI-powered marketing campaigns, content creation, and data-driven strategies to maximize your ROI.',
      icon: 'chart',
      tone: 'orange',
    },
    {
      id: 'digital-advertising',
      title: 'Digital Advertising & Optimisation',
      description:
        'Performance-driven advertising campaigns across platforms with continuous optimization for maximum ROI and conversion rates.',
      icon: 'ads',
      tone: 'pink',
    },
    {
      id: 'ecommerce-automation',
      title: 'E-Commerce Automation',
      description:
        'Complete e-commerce automation solutions including inventory management, customer service, and sales optimization.',
      icon: 'cart',
      tone: 'teal',
    },
  ],

  formServices: [
    { value: 'ai-consultation', label: 'AI Consultation' },
    { value: 'ai-coaching', label: 'AI Coaching & Education' },
    { value: 'n8n-automation', label: 'N8N Automation' },
    { value: 'digital-marketing', label: 'Digital Marketing with AI' },
    { value: 'digital-advertising', label: 'Digital Advertising & Optimisation' },
    { value: 'ecommerce-automation', label: 'E-Commerce Automation' },
    { value: 'multiple', label: 'Multiple Services' },
    { value: 'other', label: 'Other' },
  ],

  testimonials: [
    {
      name: 'Sarah Chen',
      role: 'CEO, TechStart Solutions',
      image:
        'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
      quote:
        "WDigital's AI automation reduced our manual processes by 80%. Our team now focuses on strategic work instead of repetitive tasks. The ROI was evident within the first month.",
    },
    {
      name: 'Michael Wong',
      role: 'Marketing Director, GrowthCo',
      image:
        'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
      quote:
        'The AI marketing strategies implemented by WDigital increased our lead generation by 300%. Their expertise in combining AI with traditional marketing is unmatched.',
    },
    {
      name: 'Lisa Zhang',
      role: 'Founder, E-Shop Plus',
      image:
        'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150',
      quote:
        'Their e-commerce automation solution transformed our business. Order processing time decreased by 90%, and customer satisfaction scores reached an all-time high.',
    },
  ],
} as const;

export type Site = typeof site;
