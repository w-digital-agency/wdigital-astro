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
    siteUrl: 'https://www.wdigitalagency.com',
    publicUrl: 'https://www.wdigitalagency.com',
  },

  contact: {
    email: 'info@wdigitalagency.com',
    location: '香港',
    country: 'HK',
    formAction: 'https://formspree.io/f/mvgpjneq',
  },

  analytics: {
    gaMeasurementId: 'G-F3P521BE2K',
    gtmContainerId: 'GTM-P2LHMBN',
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
    heroSecondary: { href: '#services', label: '查看四個常用場景' },
    formSubmit: '送出諮詢',
  },

  seo: {
    defaultDescription:
      'W Digital 為香港中小企提供外聘 FDE 顧問服務，協助 AI 轉型與把 WhatsApp 客服、電商、客戶搜尋與社交媒體等 AI 應用落地到日常營運。',
    defaultKeywords:
      'FDE, AI 轉型, AI 應用, 香港中小企 AI, AI Agent, FDE 顧問, WhatsApp 客服, 香港 AI 顧問',
    organizationDescription:
      'W Digital 是香港中小企的 AI Agent FDE 顧問，以外聘方式協助企業規劃 AI 轉型，並把 AI 應用落地到日常營運。',
    serviceTypes: [
      'AI Agent 顧問',
      'FDE 外聘服務',
      'AI 轉型顧問',
      'AI 應用落地',
      'WhatsApp 客服自動化',
      '電商 AI 管理',
      '客戶搜尋',
      '社交媒體內容',
    ],
  },

  home: {
    title: 'W Digital｜香港中小企 AI Agent FDE 顧問',
    description:
      '專為香港中小企而設。W Digital 以外聘 FDE 顧問角色，協助 AI 轉型，並把 AI 應用落實於 WhatsApp 客服、電商網站、客戶搜尋與社交媒體內容。',
    keywords:
      'FDE, AI 轉型, AI 應用, 香港中小企 AI Agent, FDE 顧問, WhatsApp AI 客服, 電商 AI',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'W Digital',
      description:
        '香港中小企 AI Agent FDE 顧問，協助 AI 轉型，並把 AI 應用落地到客服、電商、客戶搜尋與內容營運。',
      url: 'https://www.wdigitalagency.com',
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
      titleAccent: '應用於你的業務。',
      subtitle:
        'W Digital 以外聘顧問身份，協助香港中小企在 AI 轉型路上選擇工具、整理資料，並把 AI 助手接入日常營運。',
      subtitleAccent: 'AI 負責跟進，由人作出決定。',
      image: {
        src: '/images/hero-harbour.jpg',
        alt: '香港維港夜景',
      },
      video: {
        src: '/videos/hero-harbour.mp4',
        type: 'video/mp4',
      },
    },
    statement: {
      title: 'AI 顧問應該做的，',
      titleAccent: '不只是銷售工具。',
      actions: [
        {
          title: '查看四個場景',
          detail: '由 WhatsApp 客服、電商、客戶搜尋與社交媒體內容開始，對準香港中小企最常見的工作。',
          href: '#services',
          cta: '查看場景',
        },
        {
          title: '外聘 FDE 顧問',
          detail: '自行聘請企業級 FDE，成本通常偏高。我們按你公司的實際流程逐步落地，收費更為相宜。',
          href: '#fde',
          cta: '了解比較',
        },
        {
          title: '預約諮詢',
          detail: '先說明你目前的營運方式。即使資料尚未準備完成，也可以先由顧問開始。',
          href: '#contact',
          cta: '開始洽談',
        },
      ],
    },
    services: {
      eyebrow: '香港最常見的四個場景',
      title: '先了解你公司每日',
      titleAccent: '真正進行的工作。',
      subtitle:
        '多數中小企並非缺少工具，而是尚未有人協助把合適的 AI 應用與 AI Agent 接入每日真正進行的工作。選擇一個場景，即可開始。',
      cta: '了解這個場景',
      prevLabel: '上一個場景',
      nextLabel: '下一個場景',
    },
    fde: {
      eyebrow: '外聘 FDE 顧問',
      title: '以往只有大型企業才能負擔的 AI 落地，中小企也可以採用',
      storyTitle: '我們的工作，',
      storyTitleAccent: '不會止於安裝工具。',
      subtitle:
        '自行聘請一位企業級 FDE，成本通常偏高。W Digital 作為外聘顧問，按你公司的實際流程逐步落地，收費更為相宜。',
      columns: [
        {
          title: '自行聘請 FDE',
          points: [
            '需要長期維持專責團隊',
            '招聘、管理與工具成本均高',
            '許多中小企尚未具備完整資料基礎',
          ],
        },
        {
          title: 'W Digital 外聘顧問',
          points: [
            '按場景起步，無需一次全面改動',
            '先整理資料與流程，再引入 AI Agent',
            '你保留決定權，由 AI 負責跟進',
          ],
        },
      ],
      image: {
        src: '/images/consult.jpg',
        alt: '團隊圍坐桌前一起檢視流程與資料',
      },
    },
    tools: {
      eyebrow: '工具無需一次購齊',
      title: '按你公司情況，',
      titleAccent: '選擇合適的 AI Agent',
      subtitle:
        '在諮詢過程中，我們會逐步把合適的企業化工具引入你公司內部。以下是我們會一同評估的方向。',
      items: [
        {
          name: 'Grok Bot',
          detail: '策略、行政與日常跟進',
          icon: { src: '/images/agents/grok.svg', alt: 'Grok Bot 圖示' },
        },
        {
          name: 'Muse',
          detail: '社交媒體內容與跨平台跟進',
          icon: { src: '/images/agents/muse.svg', alt: 'Muse 圖示' },
        },
        {
          name: 'Manus',
          detail: '較完整的代理工作流',
          icon: { src: '/images/agents/manus.svg', alt: 'Manus 圖示' },
        },
        {
          name: '豆包工作',
          detail: '中文場景與企業日常協作',
          icon: { src: '/images/agents/doubao.png', alt: '豆包工作圖示' },
        },
        {
          name: 'WorkBuddy',
          detail: '使用中國市場場景接合大中華地區',
          icon: { src: '/images/agents/workbuddy.svg', alt: 'WorkBuddy 圖示' },
        },
        {
          name: 'Gemini',
          detail: '使用 Google Gemini 處理日常公司要務',
          icon: { src: '/images/agents/gemini.svg', alt: 'Gemini Agent 圖示' },
        },
      ],
    },
    principle: {
      quote: 'AI 負責跟進，由人作出決定。',
      label: 'W Digital 的做法',
      detail: '重要回覆、報價與對外內容，仍然由你批核。',
      image: {
        src: '/images/hero-shop.jpg',
        alt: '小店同事在櫃位處理日常業務',
      },
    },
    readiness: {
      eyebrow: '資料準備',
      title: '許多中小企尚未具備完整的',
      titleAccent: '企業級 AI Agent',
      subtitle:
        '內部資料往往相當分散：WhatsApp 對話、Excel、舊客名單與產品資料分開存放。我們先擔任顧問，協助整理資料與流程，再決定引入哪一個 AI Agent。',
      steps: [
        { title: '先了解現況', detail: '先掌握客服、電商、客戶搜尋與內容的真實流程。' },
        { title: '整理可用資料', detail: '把分散資料整理成 AI 可以使用的格式。' },
        { title: '選擇工具並落地', detail: '按場景引入合適的 Agent，並保留人工批核。' },
      ],
      image: {
        src: '/images/desk-papers.jpg',
        alt: '同事在文件上整理公司資料',
      },
    },
    contact: {
      eyebrow: '了解你公司目前的營運方式',
      title: '想知道哪個場景可以先開始？',
      subtitle: '留下你的情況，我們會按你公司的實際流程，建議第一步可以如何使用 AI Agent。',
      connectTitle: '聯絡我們',
      reasonsTitle: '你可以預期',
      reasons: [
        '先了解流程，再建議工具',
        'AI 負責跟進，由人作出決定',
        '由一個場景開始，再逐步擴展',
        '即使資料尚未準備完成，也可以先由顧問開始',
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
        message: '想說明的情況',
        messagePlaceholder: '例如：目前以 WhatsApp 回覆客戶、經營網店、搜尋客戶或發佈內容的做法',
      },
    },
  },

  about: {
    title: '關於我們｜W Digital 香港中小企 AI Agent 顧問',
    description:
      'W Digital 為香港中小企提供外聘 FDE 顧問服務，協助 AI 轉型、整理資料與選擇 AI Agent，並把 AI 應用落地到日常營運。',
    keywords: 'FDE, AI 轉型, AI 應用, W Digital, 香港 AI 顧問, 中小企 FDE, AI Agent 落地',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: '關於 W Digital',
      description:
        'W Digital 是香港中小企的 AI Agent FDE 顧問，協助 AI 轉型與 AI 應用落地。',
      mainEntity: {
        '@type': 'Organization',
        name: 'W Digital',
        knowsAbout: ['FDE', 'AI 轉型', 'AI 應用', 'AI Agent', '中小企 AI 落地', '資料準備'],
      },
    },
    hero: {
      eyebrow: '香港 · 中小企',
      title: '成為你公司的',
      titleAccent: '外聘 AI 顧問',
      subtitle: 'W Digital 協助香港中小企',
      subtitleAccent: '把 AI Agent 應用於真實業務流程。',
      image: {
        src: '/images/hk-street.jpg',
        alt: '香港城市景觀',
      },
    },
    mission: {
      title: '我們的工作',
      body: '許多中小企已經聽過 AI，但尚未具備完整的企業級 Agent，內部資料亦未準備完成。我們的角色是顧問與外聘 FDE：協助規劃 AI 轉型，先了解流程，再整理資料，然後把合適的 AI 應用與工具引入公司。',
      points: ['AI 負責跟進，由人作出決定', '由一個場景開始', '按公司情況選擇工具'],
      image: {
        src: '/images/consult.jpg',
        alt: '團隊圍坐桌前一起檢視流程與資料',
      },
    },
    statsIntro: {
      title: '為何採用外聘顧問',
      subtitle: '中小企需要的是可以落地的協助，而非一次購齊所有工具。',
    },
    stats: [
      { value: '01', label: '先作顧問', detail: '了解你目前的營運方式', tone: 'gold' },
      { value: '02', label: '再整理資料', detail: '把分散資料整理至可用', tone: 'gold' },
      { value: '03', label: '其後落地', detail: '把 AI Agent 引入日常流程', tone: 'gold' },
      { value: '04', label: '由人決定', detail: '重要決定仍然由你批核', tone: 'gold' },
    ],
    partnersIntro: {
      title: '評估工具的方向',
      subtitle: '我們會按項目需要評估工具，再決定哪些適合引入公司內部。',
      techTitle: '會一同評估的方向',
      localTitle: '香港網絡',
      localNote: '我們立足香港，服務對象主要是本地中小企。',
    },
    techPartners: [
      { name: 'Grok Bot', description: '策略、行政與日常跟進。', icon: { src: '/images/agents/grok.svg', alt: 'Grok Bot 圖示' } },
      { name: 'Muse', description: '社交媒體內容與跨平台跟進。', icon: { src: '/images/agents/muse.svg', alt: 'Muse 圖示' } },
      { name: 'Manus', description: '較完整的代理工作流。', icon: { src: '/images/agents/manus.svg', alt: 'Manus 圖示' } },
      { name: '豆包工作', description: '中文場景與企業日常協作。', icon: { src: '/images/agents/doubao.png', alt: '豆包工作圖示' } },
      { name: 'WorkBuddy', description: '使用中國市場場景接合大中華地區。', icon: { src: '/images/agents/workbuddy.svg', alt: 'WorkBuddy 圖示' } },
      { name: 'Gemini', description: '使用 Google Gemini 處理日常公司要務。', icon: { src: '/images/agents/gemini.svg', alt: 'Gemini Agent 圖示' } },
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
      title: 'WhatsApp 與即時通訊客服',
      description:
        '把 WhatsApp 與其他即時通訊接入 AI Agent，協助處理常見查詢、跟進與分流。重要個案仍然交回同事決定。',
      icon: 'chat',
      image: {
        src: '/images/service-whatsapp.jpg',
        alt: '手機放在桌面，準備處理客人訊息',
      },
    },
    {
      id: 'ecommerce-agent',
      title: 'AI Agent 管理電商網站',
      description:
        '協助網店處理產品資料、訂單跟進、客服與日常營運，減少重複的人手工作。',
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
        '以 AI Agent 協助整理潛在客戶資料、跟進名單與下一步行動，方便你決定先接觸哪一位。',
      icon: 'search',
      image: {
        src: '/images/service-leads.jpg',
        alt: '同事在桌面整理客戶名單與筆記',
      },
    },
    {
      id: 'social-content',
      title: '社交媒體內容製作與管理',
      description:
        '以 AI Agent 協助起草、整理與管理不同平台的內容。發佈前仍然由你批核。',
      icon: 'content',
      image: {
        src: '/images/service-social.jpg',
        alt: '同事以手機整理社交媒體內容',
      },
    },
  ],

  formServices: [
    { value: 'whatsapp-cs', label: 'WhatsApp 與即時通訊客服' },
    { value: 'ecommerce-agent', label: 'AI Agent 管理電商網站' },
    { value: 'lead-search', label: 'AI Agent 搜尋客戶' },
    { value: 'social-content', label: '社交媒體內容製作與管理' },
    { value: 'multiple', label: '多項服務' },
    { value: 'other', label: '其他' },
  ],
} as const;

export type Site = typeof site;
