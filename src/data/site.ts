/**
 * Website control surface for W Digital.
 *
 * Muse, WorkBuddy, Grok Bot, and other agents should edit this file first
 * when updating brand, copy, navigation, services, contact details, or SEO.
 */

export const site = {
  brand: {
    name: 'W Digital',
    legalName: 'W Digital Agency',
    shortName: 'W Digital',
    tagline: '香港中小企 AI Agent 顧問',
    locale: 'zh-HK',
    ogLocale: 'zh_HK',
    twitter: '@wdigital_hk',
    instagram: 'https://www.instagram.com/w.digital.agency/',
    themeColor: '#B48C28',
    favicon: 'https://wdigital.s3.ap-southeast-1.amazonaws.com/images/W-Digital-favicon-6464.png',
    logo: 'https://wdigital.s3.ap-southeast-1.amazonaws.com/images/W-Digital-logo.png',
    ogImage: 'https://wdigital.s3.ap-southeast-1.amazonaws.com/images/W-Digital-og-image.png',
    siteUrl: 'https://www.wdigital.tech',
    publicUrl: 'https://www.wdigitalagency.com/',
  },

  contact: {
    email: 'info@wdigitalagency.com',
    location: '香港',
    country: 'HK',
    formAction: 'https://formspree.io/f/mvgpjneq',
  },

  social: {
    linkedin: 'https://www.linkedin.com/company/wdigital-hk',
    facebook: 'https://www.facebook.com/wdigital.hk',
    instagram: 'https://www.instagram.com/w.digital.agency/',
  },

  nav: [
    { href: '/about', label: '關於我們' },
    { href: '/#services', label: '服務' },
    { href: '/#fde', label: 'FDE 顧問' },
    { href: '/#tools', label: '工具' },
  ],

  cta: {
    nav: { href: '/#contact', label: '預約諮詢' },
    heroPrimary: { href: '#contact', label: '預約免費諮詢' },
    heroSecondary: { href: '#services', label: '睇四個常用場景' },
    formSubmit: '送出諮詢',
  },

  seo: {
    defaultDescription:
      'W Digital 為香港中小企提供 AI Agent FDE 顧問服務，協助把 WhatsApp 客服、電商、搵客同社交媒體內容交畀合適的 AI 助手處理。',
    defaultKeywords:
      '香港中小企 AI, AI Agent, FDE 顧問, WhatsApp 客服, 電商自動化, 香港 AI 顧問',
    organizationDescription:
      'W Digital 是香港中小企的 AI Agent 顧問，以外聘 FDE 方式協助企業把 AI 助手落地到日常營運。',
    serviceTypes: [
      'AI Agent 顧問',
      'FDE 外聘服務',
      'WhatsApp 客服自動化',
      '電商 AI 管理',
      '客戶搜尋',
      '社交媒體內容',
    ],
  },

  home: {
    title: 'W Digital｜香港中小企 AI Agent FDE 顧問',
    description:
      '專為香港中小企而設。W Digital 以外聘 FDE 顧問角色，協助你把 AI Agent 用到 WhatsApp 客服、電商網站、搵客同社交媒體內容。',
    keywords:
      '香港中小企 AI Agent, FDE 顧問, WhatsApp AI 客服, 電商 AI, AI 搵客, 社交媒體 AI',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'W Digital',
      description:
        '香港中小企 AI Agent FDE 顧問，協助企業把 AI 助手落地到客服、電商、搵客同內容營運。',
      url: 'https://www.wdigital.tech',
      email: 'info@wdigitalagency.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: '香港',
        addressCountry: 'HK',
      },
      areaServed: {
        '@type': 'Place',
        name: '香港',
      },
    },
    hero: {
      eyebrow: '香港中小企 AI Agent 顧問',
      title: '把 AI Agent',
      titleAccent: '用進你盤生意。',
      subtitle:
        'W Digital 以外聘顧問角色，幫香港中小企揀工具、執資料、把 AI 助手放進日常營運。AI 做跟進，人做決定。',
      image: {
        src: '/images/hk-street.jpg',
        alt: '香港維港夜景',
      },
    },
    statement: {
      title: 'AI 顧問應該做的，',
      titleAccent: '不只是賣工具。',
      actions: [
        {
          title: '睇四個場景',
          detail: '由 WhatsApp 客服、電商、搵客同社交媒體內容開始，對準香港中小企最常見的工作。',
          href: '#services',
          cta: '睇場景',
        },
        {
          title: '外聘 FDE 顧問',
          detail: '自己請企業級 FDE 成本通常好高。我們按你公司實際流程逐步落地，收費會相宜好多。',
          href: '#fde',
          cta: '了解比較',
        },
        {
          title: '預約諮詢',
          detail: '先講你而家點做生意。資料未準備好，都可以先由顧問開始。',
          href: '#contact',
          cta: '開始傾',
        },
      ],
    },
    services: {
      eyebrow: '香港最常見的四個場景',
      title: '先了解你公司每日',
      titleAccent: '真正在做的工作。',
      subtitle:
        '多數中小企唔係欠缺工具，而係未有人幫你把 AI Agent 接入每日真正在做的工作。揀一個場景，就可以開始。',
      cta: '睇呢個場景',
    },
    fde: {
      eyebrow: '外聘 FDE 顧問',
      title: '大企業先請得起的 AI 落地，中小企都可以用',
      storyTitle: '我們的工作，',
      storyTitleAccent: '唔會停喺裝好工具。',
      subtitle:
        '自己請一位企業級 FDE，成本通常好高。W Digital 做外聘顧問，按你公司實際流程逐步落地，收費會相宜好多。',
      columns: [
        {
          title: '自己請 FDE',
          points: [
            '要長期養一個專責團隊',
            '招聘、管理同工具成本都高',
            '好多中小企未有完整資料基礎',
          ],
        },
        {
          title: 'W Digital 外聘顧問',
          points: [
            '按場景起步，唔使一次過大改',
            '先整理資料同流程，再放入 AI Agent',
            '你保留決定權，AI 負責跟進',
          ],
        },
      ],
      image: {
        src: '/images/consult.jpg',
        alt: '團隊圍住枱面一齊睇流程同資料',
      },
    },
    tools: {
      eyebrow: '工具唔使一次過買晒',
      title: '按你公司情況，',
      titleAccent: '揀合適的 AI Agent',
      subtitle:
        '諮詢過程中，我們會慢慢把合適的企業化工具放進你公司內部。以下是我們會一齊評估的方向。',
      image: {
        src: '/images/hero-shop.jpg',
        alt: '小店日常營運的真實工作場面',
      },
      items: [
        { name: 'Grok', detail: '策略、行政同日常跟進' },
        { name: 'Muse', detail: '社交媒體內容同跨平台跟進' },
        { name: 'Manus', detail: '較完整的代理工作流' },
        { name: 'RAG', detail: '用你自己的公司資料回答同跟進' },
        { name: 'Cot', detail: '按步驟拆解同執行工作' },
        { name: '豆包工作', detail: '中文場景同企業日常協作' },
      ],
    },
    partners: {
      eyebrow: '可以再深入的合作網絡',
      title: '需要時，可以連到更深的落地支援',
      subtitle:
        '視乎項目需要，我們可以透過 WorkBuddy、阿里巴巴、字節跳動同 Manus 相關網絡，尋找更合適的工作夥伴。呢度唔代表官方授權。',
      items: ['WorkBuddy', '阿里巴巴', '字節跳動', 'Manus'],
    },
    principle: {
      quote: 'AI 做跟進，人做決定。',
      label: 'W Digital 的做法',
      detail: '重要回覆、報價同對外內容，仍然由你批核。',
      image: {
        src: '/images/hero-shop.jpg',
        alt: '小店同事在櫃位處理日常生意',
      },
    },
    readiness: {
      eyebrow: '資料準備',
      title: '好多中小企未有完整的',
      titleAccent: '企業級 AI Agent',
      subtitle:
        '內部資料往往好瑣碎：WhatsApp 對話、Excel、舊客名單、產品資料分開存放。我們先做顧問，幫你執好資料同流程，再決定放入邊個 AI Agent。',
      steps: [
        { title: '睇清楚而家點做', detail: '先了解客服、電商、搵客同內容的真實流程。' },
        { title: '執好可用的資料', detail: '把分散資料整理成 AI 用得著的格式。' },
        { title: '揀工具同落地', detail: '按場景放入合適 Agent，並保留人工批核。' },
      ],
      image: {
        src: '/images/desk-papers.jpg',
        alt: '同事在文件上整理公司資料',
      },
    },
    contact: {
      eyebrow: '傾吓你公司而家點做',
      title: '想知邊個場景可以先開始？',
      subtitle: '留低你的情況，我們會按你公司實際流程，建議第一步可以點樣用 AI Agent。',
      connectTitle: '聯絡我們',
      reasonsTitle: '你可以預期',
      reasons: [
        '先了解流程，再建議工具',
        'AI 做跟進，人做決定',
        '由一個場景開始，再慢慢擴展',
        '資料未準備好，都可以先由顧問開始',
      ],
      formTitle: '預約免費諮詢',
      form: {
        name: '姓名',
        namePlaceholder: '你的姓名',
        email: '電郵',
        emailPlaceholder: '你的電郵',
        company: '公司',
        companyPlaceholder: '公司名稱',
        service: '想先了解的場景',
        servicePlaceholder: '請選擇',
        message: '想講的情況',
        messagePlaceholder: '例如：而家用 WhatsApp 覆客、網店、搵客或者出帖的做法',
      },
    },
  },

  about: {
    title: '關於我們｜W Digital 香港中小企 AI Agent 顧問',
    description:
      'W Digital 為香港中小企提供外聘 FDE 顧問服務，協助企業整理資料、揀選 AI Agent，並把助手落地到日常營運。',
    keywords: 'W Digital, 香港 AI 顧問, 中小企 FDE, AI Agent 落地',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: '關於 W Digital',
      description: 'W Digital 是香港中小企的 AI Agent FDE 顧問。',
      mainEntity: {
        '@type': 'Organization',
        name: 'W Digital',
        knowsAbout: ['AI Agent', 'FDE 顧問', '中小企 AI 落地', '資料準備'],
      },
    },
    hero: {
      eyebrow: '香港 · 中小企',
      title: '做你公司的',
      titleAccent: '外聘 AI 顧問',
      subtitle: 'W Digital 幫香港中小企',
      subtitleAccent: '把 AI Agent 用進真實生意流程。',
      image: {
        src: '/images/hk-street.jpg',
        alt: '香港城市景觀',
      },
    },
    mission: {
      title: '我們做的事',
      body: '好多中小企已經聽過 AI，但未有完整的企業級 Agent，內部資料亦未準備好。我們的角色是顧問同外聘 FDE：先睇流程，再執資料，然後把合適工具放進公司。',
      points: ['AI 做跟進，人做決定', '由一個場景開始', '工具按公司情況選擇'],
      image: {
        src: '/images/consult.jpg',
        alt: '團隊圍住枱面一齊睇流程同資料',
      },
    },
    statsIntro: {
      title: '點解用外聘顧問',
      subtitle: '中小企需要的是可落地的協助，而唔係一次過買齊所有工具。',
    },
    stats: [
      { value: '01', label: '先顧問', detail: '了解你而家點做生意', tone: 'gold' },
      { value: '02', label: '再執資料', detail: '把瑣碎資料整理到可用', tone: 'gold' },
      { value: '03', label: '後落地', detail: '把 AI Agent 放入日常流程', tone: 'gold' },
      { value: '04', label: '人做決定', detail: '重要決定仍然由你批核', tone: 'gold' },
    ],
    partnersIntro: {
      title: '工具與合作網絡',
      subtitle: '我們會按項目需要評估工具，並在合適時連到更深的工作夥伴。',
      techTitle: '會一齊評估的方向',
      localTitle: '香港網絡',
      localNote: '我們立足香港，服務對象主要是本地中小企。',
    },
    techPartners: [
      { name: 'Grok', description: '策略、行政同日常跟進。' },
      { name: 'Muse', description: '社交媒體內容同跨平台跟進。' },
      { name: 'Manus', description: '較完整的代理工作流。' },
      { name: 'WorkBuddy', description: '中文市場同企業內部協作。' },
      { name: '豆包工作', description: '中文場景同企業日常工作。' },
      { name: 'RAG', description: '用公司自己的資料回答同跟進。' },
    ],
    localPartners: [
      { name: '香港中小企', tone: 'bg-gold' },
      { name: 'WhatsApp 客服場景', tone: 'bg-gold' },
      { name: '電商營運', tone: 'bg-gold' },
    ],
  },

  services: [
    {
      id: 'whatsapp-cs',
      title: 'WhatsApp 同即時通訊客服',
      description:
        '把 WhatsApp 同其他即時通訊接入 AI Agent，協助處理常見查詢、跟進同分流。重要個案仍然交返同事決定。',
      icon: 'chat',
      image: {
        src: '/images/service-whatsapp.jpg',
        alt: '手機放在枱面，準備處理客人訊息',
      },
    },
    {
      id: 'ecommerce-agent',
      title: 'AI Agent 管理電商網站',
      description:
        '協助網店處理產品資料、訂單跟進、客服同日常營運，減少重複人手工作。',
      icon: 'cart',
      image: {
        src: '/images/service-ecommerce.jpg',
        alt: '店員在小店櫃位處理付款',
      },
    },
    {
      id: 'lead-search',
      title: 'AI Agent 搜尋客戶',
      description:
        '用 AI Agent 協助整理潛在客戶資料、跟進名單同下一步行動，方便你決定先接觸邊個。',
      icon: 'search',
      image: {
        src: '/images/service-leads.jpg',
        alt: '同事在枱面整理客戶名單同筆記',
      },
    },
    {
      id: 'social-content',
      title: '社交媒體內容製作與管理',
      description:
        '用 AI Agent 協助起草、整理同管理不同平台的內容。發布前仍然由你批核。',
      icon: 'content',
      image: {
        src: '/images/service-social.jpg',
        alt: '同事用手機整理社交媒體內容',
      },
    },
  ],

  formServices: [
    { value: 'whatsapp-cs', label: 'WhatsApp 同即時通訊客服' },
    { value: 'ecommerce-agent', label: 'AI Agent 管理電商網站' },
    { value: 'lead-search', label: 'AI Agent 搜尋客戶' },
    { value: 'social-content', label: '社交媒體內容製作與管理' },
    { value: 'multiple', label: '多項服務' },
    { value: 'other', label: '其他' },
  ],
} as const;

export type Site = typeof site;
