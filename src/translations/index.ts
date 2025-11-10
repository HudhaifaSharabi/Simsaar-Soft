export interface Translations {
  hero: {
    badge: string;
    headline1: string;
    headline2: string;
    subheading: string;
    cta1: string;
    cta2: string;
    stat1: string;
    stat2: string;
    stat3: string;
  };
  problem: {
    title: string;
    subtitle: string;
    problems: {
      title: string;
      description: string;
    }[];
    conclusion: string;
  };
  guide: {
    badge: string;
    title1: string;
    title2: string;
    subtitle: string;
    strengths: string[];
    credentials: {
      label: string;
    }[];
    ceoName: string;
    ceoTitle: string;
    ceoQuote: string;
    trustedBy: string;
    experience: string;
  };
  plan: {
    badge: string;
    title: string;
    subtitle: string;
    steps: {
      title: string;
      description: string;
    }[];
  };
  cta: {
    title: string;
    subtitle: string;
    button: string;
  };
  consequences: {
    title: string;
    subtitle: string;
    consequences: {
      title: string;
      description: string;
      impact: string;
    }[];
    conclusion: string;
  };
  success: {
    badge: string;
    title: string;
    subtitle: string;
    benefits: {
      title: string;
      description: string;
    }[];
  };
  testimonials: {
    title: string;
    subtitle: string;
    testimonials: {
      text: string;
      author: string;
      position: string;
      company: string;
    }[];
  };
  finalCta: {
    title: string;
    subtitle: string;
    button: string;
    guarantee: string;
  };
  footer: {
    company: string;
    tagline: string;
    links: {
      about: string;
      services: string;
      portfolio: string;
      contact: string;
      privacy: string;
      terms: string;
    };
    copyright: string;
  };
}

export const translations: Record<"en" | "ar", Translations> = {
  en: {
    hero: {
      badge: "Limited Partnerships. Unlimited Impact.",
      headline1: "From Idea to Outcome",
      headline2: "Execution That Delivers Impact",
      subheading:
        "We execute with precision and discipline — not promises, but measurable impact that builds market trust.",
      cta1: "Book a Compatibility Call",
      cta2: "See the Execution Model",
      stat1: "97% On-Time Delivery",
      stat2: "500+ Projects Delivered",
      stat3: "Consistent Measurable Growth",
    },
    problem: {
      title: "Why Most Marketing and Systems Don’t Last",
      subtitle:
        "The problem isn’t weak tools or bad ads — it’s execution without ownership. The market sells packages, not results.",
      problems: [
        {
          title: "Short-Term Marketing, No Strategy",
          description:
            "Campaigns and offers repeat every month with no clear roadmap or measurable growth.",
        },
        {
          title: "Systems That Stop After Delivery",
          description:
            "Websites and platforms built to impress, not to evolve. No updates, no analytics, no ongoing improvement.",
        },
        {
          title: "Decisions Without Data",
          description:
            "No real dashboard connects marketing, operations, and sales — leaving decisions to intuition, not evidence.",
        },
        {
          title: "Execution Without Leadership",
          description:
            "Marketing teams and developers move in different directions — effort without integration, motion without progress.",
        },
      ],
      conclusion:
        "Growth doesn’t come from tasks — it comes from a partner who executes with you, not for you.",
    },

    guide: {
      badge: "Your Trusted Development Partner",
      title1: "We've Solved This Problem",
      title2: "200+ Times Before",
      subtitle:
        "For over 8 years, we've been the go-to development team for ambitious startups and scaling businesses. We don't just write code—we build the technology foundation that powers your growth.",
      strengths: [
        "Full-stack expertise from MVP to enterprise scale",
        "Business-focused development that drives ROI",
        "Agile methodology with weekly demos",
        "24/7 support and maintenance included",
      ],
      credentials: [
        { label: "Team Members" },
        { label: "Client Revenue Generated" },
        { label: "Successful Projects" },
      ],
      ceoName: "Sarah Chen",
      ceoTitle: "CEO & Founder",
      ceoQuote:
        "We don't just deliver software—we deliver the competitive advantage your business needs to dominate your market.",
      trustedBy: "Trusted by Industry Leaders",
      experience: "8+ Years Experience",
    },
    plan: {
      badge: "Simple Process",
      title: "Get Your Project Done in 3 Steps",
      subtitle:
        "We've streamlined our process to get you from idea to launch as quickly and efficiently as possible.",
      steps: [
        {
          title: "Discovery Call",
          description:
            "We dive deep into your business goals, technical requirements, and success metrics in a 60-minute strategy session.",
        },
        {
          title: "Build & Iterate",
          description:
            "Our team delivers working software every 2 weeks with your feedback incorporated continuously.",
        },
        {
          title: "Launch & Scale",
          description:
            "We handle the deployment, optimization, and ongoing support so you can focus on growing your business.",
        },
      ],
    },
    cta: {
      title: "Ready to Build Something Amazing?",
      subtitle:
        "Join 200+ successful companies who chose us as their development partner.",
      button: "Start Your Project Today",
    },
    consequences: {
      title: "The Cost of Waiting",
      subtitle:
        "While you're stuck in development hell, here's what's happening to your business:",
      consequences: [
        {
          title: "Market Share Loss",
          description: "Competitors launch similar features first",
          impact: "Revenue Impact: -$500K/year",
        },
        {
          title: "Team Burnout",
          description: "Your team loses confidence in tech initiatives",
          impact: "Productivity Impact: -40%",
        },
        {
          title: "Customer Churn",
          description: "Users leave for better experiences",
          impact: "Retention Impact: -25%",
        },
        {
          title: "Investor Confidence",
          description: "Missed milestones hurt future funding",
          impact: "Valuation Impact: -30%",
        },
      ],
      conclusion:
        "Every month of delay costs you more than our entire engagement.",
    },
    success: {
      badge: "Your Success Story",
      title: "Picture This: 6 Months From Now",
      subtitle:
        "You've launched your platform, users love it, and your business is scaling faster than ever.",
      benefits: [
        {
          title: "Lightning-Fast Development",
          description:
            "Features that used to take months now ship in weeks with our proven development process.",
        },
        {
          title: "Bulletproof Performance",
          description:
            "Your platform handles massive traffic spikes without breaking a sweat or losing a single user.",
        },
        {
          title: "Competitive Edge",
          description:
            "You're first to market with innovations that leave competitors scrambling to catch up.",
        },
        {
          title: "Investor Confidence",
          description:
            "Your technical foundation is so solid that investors see you as the obvious market leader.",
        },
      ],
    },
    testimonials: {
      title: "What Our Clients Say",
      subtitle:
        "Don't just take our word for it. Here's what founders and CTOs say about working with us:",
      testimonials: [
        {
          text: "They delivered our MVP in 8 weeks when our previous team estimated 6 months. The code quality is exceptional.",
          author: "Marcus Rodriguez",
          position: "CTO",
          company: "FinanceFlow",
        },
        {
          text: "Revenue increased 300% after launching the platform they built. ROI was immediate and continues growing.",
          author: "Jennifer Liu",
          position: "Founder",
          company: "MedConnect",
        },
        {
          text: "Finally, a development team that understands business goals, not just technical requirements.",
          author: "Ahmed Hassan",
          position: "Product Manager",
          company: "LogiTrack",
        },
      ],
    },
    finalCta: {
      title: "Transform Your Vision Into Reality",
      subtitle:
        "Join the ranks of successful companies who chose technical excellence. Your competitors won't wait—and neither should you.",
      button: "Book Your Free Strategy Call",
      guarantee: "100% Risk-Free Consultation",
    },
    footer: {
      company: "TechFlow Solutions",
      tagline: "Building the future, one line of code at a time.",
      links: {
        about: "About",
        services: "Services",
        portfolio: "Portfolio",
        contact: "Contact",
        privacy: "Privacy Policy",
        terms: "Terms of Service",
      },
      copyright: "All rights reserved.",
    },
  },
  ar: {
    hero: {
      badge: "شراكات محدودة... بأثر غير محدود",
      headline1: "من الفكرة إلى النتيجة",
      headline2: "تنفيذ يُقاس بالأثر",
      subheading:
        "ننفّذ المشاريع بذكاء وانضباط يضمن النتيجة — لا نبيع وعودًا، بل نسلّم أثرًا يُثبت قيمتك في السوق.",
      cta1: "احجز تقييم الملاءمة",
      cta2: "شاهد نموذج التنفيذ",
      stat1: "97٪ التزام بالمواعيد",
      stat2: "+500 تسليم مُنضبط",
      stat3: "نمو متكرر قابل للقياس",
    },
    problem: {
      title: "لماذا لا يصمد أغلب التسويق أو الأنظمة في السوق؟",
      subtitle:
        "ليست المشكلة في الأدوات أو الإعلانات، بل في التنفيذ الذي يفتقر إلى الشراكة والمتابعة. السوق يبيع باقات جاهزة، لا نتائج حقيقية.",
      problems: [
        {
          title: "تسويق مؤقت بلا استراتيجية",
          description:
            "حملات ومنشورات تتكرر كل شهر دون خريطة واضحة أو هدف تراكمي. الجهد مبذول، لكن لا أثر حقيقي على المبيعات.",
        },
        {
          title: "أنظمة تُسلَّم ثم تُهمَل",
          description:
            "منصّات ومواقع تُبنى لتُعرض لا لتُدار. بعد التسليم لا تحديث، لا تحليل، ولا تطوير مستمر.",
        },
        {
          title: "قرارات بلا بيانات",
          description:
            "غياب لوحة تحكّم تربط بين الأداء، التسويق، والمبيعات يجعل القرار رهين الانطباع الشخصي لا الأرقام.",
        },
        {
          title: "تنفيذ بلا قيادة موحّدة",
          description:
            "فريق التسويق يعمل بمعزل عن الفريق التقني، فيتشتّت الجهد وتضيع الرؤية المشتركة، فلا يتحقق نمو مستدام.",
        },
      ],
      conclusion:
        "الفرق بين حملة مؤقتة ونمو مستمر هو وجود شريك يعمل معك... لا بالنيابة عنك.",
    },

    guide: {
      badge: "شريك التطوير الموثوق",
      title1: "لقد حللنا هذه المشكلة",
      title2: "أكثر من 200 مرة من قبل",
      subtitle:
        "لأكثر من 8 سنوات، كنا فريق التطوير المفضل للشركات الناشئة الطموحة والشركات المتنامية. نحن لا نكتب الكود فقط—نبني الأساس التكنولوجي الذي يدعم نموك.",
      strengths: [
        "خبرة شاملة من النموذج الأولي إلى المؤسسات الكبيرة",
        "تطوير يركز على الأعمال ويحقق العائد على الاستثمار",
        "منهجية رشيقة مع عروض أسبوعية",
        "دعم وصيانة 24/7 متضمنة",
      ],
      credentials: [
        { label: "أعضاء الفريق" },
        { label: "إيرادات العملاء المُحققة" },
        { label: "مشاريع ناجحة" },
      ],
      ceoName: "سارة تشين",
      ceoTitle: "الرئيس التنفيذي والمؤسس",
      ceoQuote:
        "نحن لا نسلم البرمجيات فقط—نسلم الميزة التنافسية التي يحتاجها عملك للهيمنة على السوق.",
      trustedBy: "موثوق من قبل رواد الصناعة",
      experience: "أكثر من 8 سنوات خبرة",
    },
    plan: {
      badge: "عملية بسيطة",
      title: "أنجز مشروعك في 3 خطوات",
      subtitle:
        "لقد قمنا بتبسيط عمليتنا لننقلك من الفكرة إلى الإطلاق بأسرع وأكفأ طريقة ممكنة.",
      steps: [
        {
          title: "مكالمة الاستكشاف",
          description:
            "نتعمق في أهداف عملك، المتطلبات التقنية، ومقاييس النجاح في جلسة استراتيجية مدتها 60 دقيقة.",
        },
        {
          title: "البناء والتحسين",
          description:
            "فريقنا يسلم برمجيات عاملة كل أسبوعين مع دمج ملاحظاتك باستمرار.",
        },
        {
          title: "الإطلاق والتوسع",
          description:
            "نتولى النشر والتحسين والدعم المستمر حتى تتمكن من التركيز على نمو عملك.",
        },
      ],
    },
    cta: {
      title: "مستعد لبناء شيء مدهش؟",
      subtitle: "انضم إلى أكثر من 200 شركة ناجحة اختارتنا كشريك التطوير.",
      button: "ابدأ مشروعك اليوم",
    },
    consequences: {
      title: "تكلفة الانتظار",
      subtitle: "بينما أنت عالق في جحيم التطوير، إليك ما يحدث لعملك:",
      consequences: [
        {
          title: "فقدان حصة السوق",
          description: "المنافسون يطلقون ميزات مشابهة أولاً",
          impact: "تأثير الإيرادات: -500 ألف دولار/السنة",
        },
        {
          title: "إرهاق الفريق",
          description: "فريقك يفقد الثقة في المبادرات التقنية",
          impact: "تأثير الإنتاجية: -40%",
        },
        {
          title: "هجرة العملاء",
          description: "المستخدمون يتركون للحصول على تجارب أفضل",
          impact: "تأثير الاحتفاظ: -25%",
        },
        {
          title: "ثقة المستثمرين",
          description: "الأهداف المفقودة تضر بالتمويل المستقبلي",
          impact: "تأثير التقييم: -30%",
        },
      ],
      conclusion: "كل شهر من التأخير يكلفك أكثر من مشاركتنا الكاملة.",
    },
    success: {
      badge: "قصة نجاحك",
      title: "تخيل هذا: بعد 6 أشهر من الآن",
      subtitle:
        "لقد أطلقت منصتك، المستخدمون يحبونها، وعملك ينمو أسرع من أي وقت مضى.",
      benefits: [
        {
          title: "تطوير سريع البرق",
          description:
            "الميزات التي كانت تستغرق شهوراً تُشحن الآن في أسابيع مع عملية التطوير المثبتة لدينا.",
        },
        {
          title: "أداء مضاد للرصاص",
          description:
            "منصتك تتعامل مع زيادات حركة المرور الهائلة دون كسر أو فقدان مستخدم واحد.",
        },
        {
          title: "ميزة تنافسية",
          description:
            "أنت الأول في السوق بابتكارات تترك المنافسين يتدافعون للحاق بالركب.",
        },
        {
          title: "ثقة المستثمرين",
          description:
            "أساسك التقني قوي جداً لدرجة أن المستثمرين يرونك كقائد السوق الواضح.",
        },
      ],
    },
    testimonials: {
      title: "ما يقوله عملاؤنا",
      subtitle:
        "لا تأخذ كلامنا فقط. إليك ما يقوله المؤسسون والمديرون التقنيون عن العمل معنا:",
      testimonials: [
        {
          text: "سلموا نموذجنا الأولي في 8 أسابيع عندما قدر فريقنا السابق 6 أشهر. جودة الكود استثنائية.",
          author: "ماركوس رودريغيز",
          position: "المدير التقني",
          company: "FinanceFlow",
        },
        {
          text: "زادت الإيرادات 300% بعد إطلاق المنصة التي بنوها. العائد على الاستثمار كان فورياً ويستمر في النمو.",
          author: "جينيفر ليو",
          position: "المؤسس",
          company: "MedConnect",
        },
        {
          text: "أخيراً، فريق تطوير يفهم أهداف الأعمال، وليس فقط المتطلبات التقنية.",
          author: "أحمد حسن",
          position: "مدير المنتج",
          company: "LogiTrack",
        },
      ],
    },
    finalCta: {
      title: "حول رؤيتك إلى واقع",
      subtitle:
        "انضم إلى صفوف الشركات الناجحة التي اختارت التميز التقني. منافسوك لن ينتظروا—وأنت أيضاً لا يجب أن تنتظر.",
      button: "احجز مكالمتك الاستراتيجية المجانية",
      guarantee: "استشارة خالية من المخاطر 100%",
    },
    footer: {
      company: "حلول تك فلو",
      tagline: "نبني المستقبل، سطر كود واحد في كل مرة.",
      links: {
        about: "من نحن",
        services: "الخدمات",
        portfolio: "الأعمال",
        contact: "اتصل بنا",
        privacy: "سياسة الخصوصية",
        terms: "شروط الخدمة",
      },
      copyright: "جميع الحقوق محفوظة.",
    },
  },
};
