import { slugify } from "@/lib/seo/content";

export const blogCategories = [
  "Strategy & Direction",
  "Marketing & Growth",
  "Operations & Systems",
  "Technology & Automation",
  "People & Training",
  "Case Studies",
] as const;

export type BlogCategory = (typeof blogCategories)[number];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  summary?: string;
  content: string;
  category: BlogCategory;
  tags: string[];
  readTime: string;
  publishedAt: string;
  updatedAt?: string;
  featured?: boolean;
  outcome?: string;
  takeaways?: string[];
  author?: {
    name: string;
    role: string;
  };
  image?: string;
  hero?: string;
  locale?: "en" | "ar";
  translations?: Partial<
    Record<
      "en" | "ar",
      {
        title?: string;
        excerpt?: string;
        outcome?: string;
        content?: string;
        readTime?: string;
      }
    >
  >;
};

const markdown = (parts: TemplateStringsArray, ...values: string[]) =>
  parts.reduce((acc, part, idx) => acc + part + (values[idx] ?? ""), "");

export const posts: Post[] = [
  {
    slug: "automation-safety-net",
    title: "An automation safety net that Ops will sign off on",
    excerpt:
      "Introduce automation with observability, rollback paths, and bilingual runbooks so teams stay confident when processes change.",
    summary:
      "Introduce automation with observability, rollback paths, and bilingual runbooks so teams stay confident when processes change.",
    content: markdown`
<p>Automation should remove friction without putting finance or customer teams at risk. This article shows how to deploy new workflows with the right controls so every stakeholder has confidence.</p>

<h2>Start with visibility</h2>
<p>Instrument each automation with clear logs, run identifiers, and a simple status view that operations and finance can read. Pair this with service level indicators tied to customer experience.</p>
<ul>
  <li>Expose retries, failures, and human overrides.</li>
  <li>Alert on exceptions that impact revenue or compliance.</li>
  <li>Keep copies of payloads for audit and training.</li>
  <li>Create bilingual runbooks so every shift can respond.</li>
</ul>

<h2>Design rollback before shipping</h2>
<p>Every automation should have a manual fallback and a timed rollback. This protects your teams during peak periods.</p>
<blockquote>Plan the escape hatch before you enable the feature flag.</blockquote>
<p>Test rollback paths during dry-runs with operations, finance, and customer success present. Keep rollback steps short and visible.</p>

<h2>Anchor to business outcomes</h2>
<p>Track leading indicators that business owners care about: billing accuracy, case resolution speed, and cycle time. Use a weekly cadence to review incidents and incrementally expand coverage.</p>

<h3>When to call a partner</h3>
<p>If your team lacks observability or bilingual documentation, bring in a partner to stabilize the environment before scaling automation.</p>
`,
    category: "Technology & Automation",
    tags: ["Automation", "Controls", "Runbooks"],
    readTime: "6 min read",
    publishedAt: "2025-02-18T08:45:00Z",
    updatedAt: "2025-02-18T08:45:00Z",
    featured: true,
    outcome: "Ship automation without risking customer or finance accuracy.",
    takeaways: [
      "Instrument automations so finance and ops can see and trust them.",
      "Design rollback and bilingual runbooks before launch.",
      "Review incidents weekly and expand coverage gradually.",
    ],
    author: { name: "Layla Al-Harbi", role: "Principal Architect" },
    image: "/images/blog/automation-safety-net.jpg",
    locale: "en",
    translations: {
      ar: {
        title: "شبكة أمان للأتمتة يوافق عليها فريق العمليات",
        excerpt:
          "أدخل الأتمتة مع المراقبة والتراجع المسبق وكتيبات تشغيل ثنائية اللغة حتى يبقى الجميع واثقين أثناء التغيير.",
        outcome: "إطلاق الأتمتة دون المخاطرة بدقة العملاء أو المالية.",
        content: markdown`
<p>يجب أن تقلل الأتمتة الاحتكاك دون تعريض المالية أو خدمة العملاء للخطر. يوضح هذا المقال كيفية إطلاق تدفقات جديدة مع ضوابط تجعل أصحاب المصلحة واثقين.</p>

<h2>ابدأ بالشفافية</h2>
<p>قم بتتبع كل أتمتة بسجلات واضحة وهوية تشغيلية وعرض حالة بسيط يفهمه فريق العمليات والمالية.</p>

<h2>خطط للتراجع قبل الإطلاق</h2>
<p>وفّر مساراً يدوياً وتراجعاً زمنياً لكل أتمتة، واختبره مع الفرق قبل التشغيل الكامل.</p>

<h2>اربط بالنتائج</h2>
<p>تتبع مؤشرات الجودة والسرعة ودقة الفوترة. راجع الحوادث أسبوعياً ووسّع التغطية تدريجياً.</p>
`,
      },
    },
  },
  {
    slug: "board-ready-growth-briefings",
    title: "Board-ready growth briefings without the noise",
    excerpt:
      "Translate board asks into a 90-day execution map that keeps marketing, systems, and training accountable.",
    summary:
      "Translate board asks into a 90-day execution map that keeps marketing, systems, and training accountable.",
    content: markdown`
<p>Boards want a clear line from investment to progress. Leaders need a briefing format that surfaces risk and keeps execution real.</p>

<h2>Frame the ask</h2>
<p>Convert board directives into 2–3 strategic outcomes with measurable signals. Map each outcome to owners across marketing, systems, and people.</p>

<h2>Build the 90-day map</h2>
<ul>
  <li>Define 3 milestones with observable proof, not vanity metrics.</li>
  <li>Align enablement: training sessions, playbooks, and dashboards.</li>
  <li>Plan dependency checks with technology and data owners.</li>
</ul>

<h3>Keep communication calm</h3>
<p>Use one briefing pack that shows: progress vs plan, blockers, and decisions needed. Avoid rehashing the plan in every channel—centralize updates and keep to a weekly rhythm.</p>

<p>When you lack time or cross-functional bandwidth, bring in a partner to assemble the map and facilitate alignment.</p>
`,
    category: "Strategy & Direction",
    tags: ["Strategy", "Roadmap", "Executive Communication"],
    readTime: "7 min read",
    publishedAt: "2025-02-14T08:00:00Z",
    updatedAt: "2025-02-14T08:00:00Z",
    featured: true,
    outcome: "Sequence growth moves leaders can track weekly.",
    takeaways: [
      "Translate board directives into 2–3 measurable outcomes.",
      "Use a 90-day map with milestones and shared owners.",
      "Communicate progress with one calm, weekly briefing.",
    ],
    author: { name: "Rami Al-Faraj", role: "Strategy Lead" },
    image: "/images/blog/board-briefings.jpg",
    locale: "en",
    translations: {
      ar: {
        title: "موجزات نمو جاهزة لمجلس الإدارة بدون ضوضاء",
        excerpt:
          "ترجمة طلبات المجلس إلى خارطة تنفيذ 90 يوماً تبقي التسويق والأنظمة والتدريب تحت المساءلة.",
        outcome: "تسلسل خطوات النمو التي يمكن متابعتها أسبوعياً.",
        content: markdown`
<p>يحتاج المجلس إلى خط واضح بين الاستثمار والتقدم. يقدم هذا المقال نموذج موجز يبرز المخاطر ويبقي التنفيذ واقعياً.</p>

<h2>صياغة الطلب</h2>
<p>حوّل توجيهات المجلس إلى 2-3 نتائج استراتيجية قابلة للقياس مع ملاك واضحين.</p>

<h2>خارطة 90 يوماً</h2>
<p>حدد معالم قابلة للإثبات، درّب الفرق، وافحص الاعتماديات التقنية والبيانية.</p>

<h2>حافظ على هدوء التواصل</h2>
<p>استخدم ملفاً واحداً للتقدم والعوائق والقرارات المطلوبة، مع إيقاع أسبوعي هادئ.</p>
`,
      },
    },
  },
  {
    slug: "frontline-copilots",
    title: "Frontline copilots that actually land",
    excerpt:
      "Pair AI helpers with checklists, data quality gates, and training blocks so adoption sticks on the floor.",
    summary:
      "Pair AI helpers with checklists, data quality gates, and training blocks so adoption sticks on the floor.",
    content: markdown`
<p>AI copilots only add value when data is stable and teams trust the output. Start with guardrails before you scale.</p>

<h2>Stabilize the foundation</h2>
<ul>
  <li>Clean the source data and enforce validation at entry.</li>
  <li>Align prompts to SOPs and ensure outputs cite sources.</li>
  <li>Limit initial scope to one workflow with measurable ROI.</li>
</ul>

<h2>Train and reinforce</h2>
<p>Run short training blocks with paired practice. Capture common failure patterns and update prompts weekly. Track adoption through completion rates and time saved.</p>

<h3>Measure what matters</h3>
<p>Look at handle time, error reduction, and employee confidence. If results stall, simplify the workflow rather than adding features.</p>
`,
    category: "Technology & Automation",
    tags: ["AI", "Change Management", "Enablement"],
    readTime: "7 min read",
    publishedAt: "2025-02-10T10:30:00Z",
    updatedAt: "2025-02-10T10:30:00Z",
    outcome: "Make AI assistance measurable in day-to-day work.",
    takeaways: [
      "Stabilize data and SOPs before deploying a copilot.",
      "Scope to one workflow and adjust weekly from feedback.",
      "Measure handle time, errors, and team confidence.",
    ],
    author: { name: "Sara Al-Qahtani", role: "Product Lead" },
    image: "/images/blog/frontline-copilots.jpg",
    locale: "en",
    translations: {
      ar: {
        title: "مساعدات أمامية تهبط بنجاح فعلي",
        excerpt:
          "اربط المساعدات الذكية بقوائم التحقق وضوابط جودة البيانات والتدريب حتى يثبت التبني في الميدان.",
        outcome: "جعل المساعدة الذكية قابلة للقياس في العمل اليومي.",
        content: markdown`
<p>لا تضيف المساعدات الذكية قيمة إلا عند استقرار البيانات وثقة الفريق بالمخرجات. ابدأ بالحواجز قبل التوسّع.</p>
<h2>ثبّت الأساس</h2>
<p>نظّف البيانات، اضبط التعليمات بما يطابق الإجراءات، وابدأ بتدفق واحد قابل للقياس.</p>
<h2>درّب وعزّز</h2>
<p>قدّم جلسات قصيرة مع ممارسة حية، وحدث التعليمات أسبوعياً من التغذية الراجعة.</p>
<h2>قِس ما يهم</h2>
<p>راقب زمن الإنجاز والأخطاء وثقة الفريق. إذا تعثرت النتائج، بَسّط التدفق بدلاً من إضافة ميزات.</p>
`,
      },
    },
  },
  {
    slug: "revenue-rooms-not-campaigns",
    title: "Build revenue rooms, not campaigns",
    excerpt:
      "Create cross-functional pods that own pipeline quality and channel learning instead of running disconnected campaigns.",
    summary:
      "Create cross-functional pods that own pipeline quality and channel learning instead of running disconnected campaigns.",
    content: markdown`
<p>Campaigns often deliver activity without accountable learning. A revenue room aligns marketing, sales, and ops around one shared pulse.</p>

<h2>Design the room</h2>
<ul>
  <li>One weekly cadence with a common dashboard.</li>
  <li>Shared backlog of experiments and enablement needs.</li>
  <li>Clear rules for handoffs, MQL acceptance, and SLAs.</li>
</ul>

<h2>Run high-quality reviews</h2>
<p>Discuss wins, losses, and lessons—not vanity metrics. Capture decisions, owners, and deadlines. Rotate facilitators to keep engagement high.</p>

<h3>Protect the signal</h3>
<p>Limit the dashboard to leading indicators: pipeline velocity, conversion quality, and cycle time. Remove metrics that don't inform action.</p>
`,
    category: "Marketing & Growth",
    tags: ["Marketing", "Revenue Operations", "GTM"],
    readTime: "8 min read",
    publishedAt: "2025-02-05T07:30:00Z",
    updatedAt: "2025-02-05T07:30:00Z",
    outcome: "Give sales and marketing one shared pulse.",
    takeaways: [
      "Create a cross-functional revenue room with one cadence.",
      "Run reviews that focus on decisions, not vanity metrics.",
      "Protect the dashboard signal to keep teams aligned.",
    ],
    author: { name: "Hassan Al-Mutairi", role: "Growth Lead" },
    image: "/images/blog/revenue-rooms.jpg",
    locale: "en",
    translations: {
      ar: {
        title: "ابنِ غرف إيرادات، لا حملات متفرقة",
        excerpt:
          "كوّن فرقاً مشتركة تملك جودة المسار التعريفي والتعلّم من القنوات بدلاً من حملات معزولة.",
        outcome: "إعطاء المبيعات والتسويق نبضاً مشتركاً واحداً.",
        content: markdown`
<p>غالباً تنتج الحملات نشاطاً دون تعلم مسؤول. غرفة الإيرادات توحّد التسويق والمبيعات والعمليات حول إيقاع واحد.</p>
<h2>صمّم الغرفة</h2>
<p>اجتماع أسبوعي ولوحة مشتركة وتجارب وتمكين واضح.</p>
<h2>أدر مراجعات عالية الجودة</h2>
<p>ناقش القرارات والتجارب لا المقاييس الزائفة. وثّق الملاك والمواعيد.</p>
<h2>احمِ الإشارة</h2>
<p>قلّل المؤشرات لسرعة المسار وجودة التحويل والزمن الدوري.</p>
`,
      },
    },
  },
  {
    slug: "data-governance-sprint",
    title: "Run a 14-day data governance sprint",
    excerpt:
      "Stabilize your metrics by cleaning sources, defining owners, and baking checks into daily workflows.",
    summary:
      "Stabilize your metrics by cleaning sources, defining owners, and baking checks into daily workflows.",
    content: markdown`
<p>Reliable dashboards start with reliable inputs. A focused 14-day sprint can remove data doubt and restore trust.</p>

<h2>Fix the inputs</h2>
<ul>
  <li>Identify top 10 fields driving financial and customer decisions.</li>
  <li>Add validation and ownership at the point of capture.</li>
  <li>Close the loop with daily exception handling.</li>
</ul>

<h2>Codify and train</h2>
<p>Document in both English and Arabic. Run micro-trainings for frontlines. Show how corrections affect executive dashboards.</p>

<h3>Operationalize checks</h3>
<p>Automate freshness checks and reconcile sources weekly. Publish a “source of truth” page and keep it current.</p>
`,
    category: "Operations & Systems",
    tags: ["Data", "Governance", "Operations"],
    readTime: "5 min read",
    publishedAt: "2025-02-02T09:00:00Z",
    updatedAt: "2025-02-02T09:00:00Z",
    outcome: "Give leadership a trusted weekly dashboard.",
    takeaways: [
      "Lock field validation and ownership at the source.",
      "Train teams with bilingual micro-guides.",
      "Automate checks and publish one source of truth.",
    ],
    author: { name: "Noor Al-Sabah", role: "Data Lead" },
    image: "/images/blog/data-governance.jpg",
    locale: "en",
    translations: {
      ar: {
        title: "نفّذ سباق حوكمة بيانات خلال 14 يوماً",
        excerpt:
          "ثبّت مؤشراتك بتنظيف المصادر وتحديد الملاك ودمج الفحوص في العمل اليومي.",
        outcome: "منح القيادة لوحة موثوقة أسبوعية.",
        content: markdown`
<p>المؤشرات الموثوقة تبدأ من مدخلات موثوقة. سباق مركّز 14 يوماً يستعيد الثقة.</p>
<h2>أصلح المدخلات</h2>
<p>حدد أهم الحقول، أضف التحقق والملكية، وأغلق الاستثناءات يومياً.</p>
<h2>دوّن ودرب</h2>
<p>وثّق بالعربية والإنجليزية وقدّم تدريبات قصيرة، وبيّن أثر التصحيحات.</p>
<h2>شغّل الفحوص</h2>
<p>أتمت فحوص التحديث والتوافق وانشر “مصدر الحقيقة” وابقه محدثاً.</p>
`,
      },
    },
  },
  {
    slug: "bilingual-demand-engine",
    title: "A bilingual demand engine that respects context",
    excerpt:
      "Design campaigns, nurture paths, and sales assets in Arabic and English without doubling effort or diluting message.",
    summary:
      "Design campaigns, nurture paths, and sales assets in Arabic and English without doubling effort or diluting message.",
    content: markdown`
<p>Serving bilingual audiences does not mean duplicating every asset. Build a core narrative and localize selectively where it moves outcomes.</p>

<h2>Align the core story</h2>
<p>Anchor messaging to pains, outcomes, and proof. Translate intent, not just words, and keep examples regionally relevant.</p>

<h2>Architect the engine</h2>
<ul>
  <li>Create modular assets and reusable blocks.</li>
  <li>Segment nurture by role and buying stage, not just language.</li>
  <li>Enable sales with bilingual talk tracks and objection handling.</li>
</ul>

<h3>Measure learning velocity</h3>
<p>Track lift across both languages. Review lead quality weekly and sunset assets that do not move pipeline quality.</p>
`,
    category: "Marketing & Growth",
    tags: ["Localization", "Demand Gen", "Content Systems"],
    readTime: "6 min read",
    publishedAt: "2025-01-30T08:30:00Z",
    updatedAt: "2025-01-30T08:30:00Z",
    outcome: "Keep one funnel while speaking to every buyer group.",
    takeaways: [
      "Translate intent and outcomes, not just language.",
      "Use modular assets to avoid duplication across locales.",
      "Review lead quality weekly to retire weak assets.",
    ],
    author: { name: "Mira Al-Rashid", role: "Content Lead" },
    image: "/images/blog/bilingual-demand.jpg",
    locale: "en",
    translations: {
      ar: {
        title: "محرك طلب ثنائي اللغة يحترم السياق",
        excerpt:
          "صمّم الحملات ومسارات التنشئة وأصول المبيعات بالعربية والإنجليزية دون مضاعفة الجهد أو إضعاف الرسالة.",
        outcome: "حافظ على مسار واحد يخاطب كل شريحة مشتري.",
        content: markdown`
<p>خدمة جمهور ثنائي اللغة لا تعني مضاعفة كل أصل. ابنِ قصة أساسية وخصّص حيث يؤثر على النتائج.</p>
<h2>وحّد القصة</h2>
<p>ركّز الرسائل على الألم والنتيجة والدليل مع أمثلة محلية.</p>
<h2>صمّم المحرك</h2>
<p>استخدم أصولاً معيارية ومسارات حسب الدور والمرحلة، ومكّن المبيعات بنصوص ثنائية.</p>
<h2>قِس سرعة التعلّم</h2>
<p>راقب الرفع في كلا اللغتين، وراجع الجودة أسبوعياً وأوقف الأصول الضعيفة.</p>
`,
      },
    },
  },
  {
    slug: "service-blueprints-with-finance",
    title: "Service blueprints that finance can trust",
    excerpt:
      "Connect front-office promises with back-office controls so approvals, billing, and reporting move faster.",
    summary:
      "Connect front-office promises with back-office controls so approvals, billing, and reporting move faster.",
    content: markdown`
<p>Blueprints fail when finance and operations do not see their controls represented. Bring them in early to avoid rework.</p>

<h2>Expose the real flow</h2>
<ul>
  <li>Map promises, data capture, approvals, and billing triggers.</li>
  <li>Highlight failure modes and ownership at each step.</li>
  <li>Document in a language finance and ops both use.</li>
</ul>

<h2>Design the controls</h2>
<p>Add verification steps where risk is highest. Automate alerts and require acknowledgements before releasing sensitive actions.</p>

<h3>Prove it with pilots</h3>
<p>Run a 2-week pilot with shadow billing. Compare against current baselines and adjust before scaling.</p>
`,
    category: "Operations & Systems",
    tags: ["Operations", "Process", "Governance"],
    readTime: "9 min read",
    publishedAt: "2025-01-28T09:15:00Z",
    updatedAt: "2025-01-28T09:15:00Z",
    outcome: "Cut rework at handoffs and shorten billing cycles.",
    takeaways: [
      "Include finance and ops in the blueprinting room.",
      "Add controls where risk is highest and automate alerts.",
      "Pilot with shadow billing before scaling.",
    ],
    author: { name: "Omar Al-Saleh", role: "Experience Lead" },
    image: "/images/blog/service-blueprints.jpg",
    locale: "en",
    translations: {
      ar: {
        title: "مخططات خدمة يثق بها فريق المالية",
        excerpt:
          "صل حتميات الواجهة الأمامية بضوابط الواجهة الخلفية لتسريع الموافقات والفوترة والتقارير.",
        outcome: "تقليل إعادة العمل وتسريع دورة الفوترة.",
        content: markdown`
<p>تفشل المخططات عندما لا يرى الماليون والعمليات ضوابطهم. أشركهم مبكراً لتجنب إعادة العمل.</p>
<h2>اكشف التدفق الحقيقي</h2>
<p>ارسم الوعود والبيانات والموافقات ومحفزات الفوترة مع فشل المسؤوليات.</p>
<h2>صمّم الضوابط</h2>
<p>أضف التحقق حيث الخطر أعلى، وأتمت التنبيهات وطلبات الإقرار.</p>
<h2>أثبت بالطيار</h2>
<p>شغّل تجربة أسبوعين مع فوترة ظل، ثم قارن واضبط قبل التوسعة.</p>
`,
      },
    },
  },
  {
    slug: "capability-to-performance",
    title: "Turn training into performance, not just certificates",
    excerpt:
      "Build capability academies with scorecards, simulations, and on-the-job coaching tied to operating KPIs.",
    summary:
      "Build capability academies with scorecards, simulations, and on-the-job coaching tied to operating KPIs.",
    content: markdown`
<p>Training only matters when it moves a metric. Tie capability building to the operating scorecard and coach in the flow of work.</p>

<h2>Define the outcomes</h2>
<ul>
  <li>Select 3 KPIs and map behaviors that move them.</li>
  <li>Design simulations that mirror the real environment.</li>
  <li>Use scorecards to give immediate, specific feedback.</li>
</ul>

<h2>Coach in the flow</h2>
<p>Pair short learning blocks with live coaching sessions. Celebrate behavior change, not completion badges.</p>

<h3>Prove performance</h3>
<p>Track KPI shifts over 30, 60, and 90 days. If the numbers do not move, adjust the behaviors you are coaching, not just the content.</p>
`,
    category: "People & Training",
    tags: ["Learning", "Enablement", "KPIs"],
    readTime: "8 min read",
    publishedAt: "2025-01-20T12:00:00Z",
    updatedAt: "2025-01-20T12:00:00Z",
    outcome: "Show how training moves a metric in 30 days.",
    takeaways: [
      "Link every training block to specific KPIs and behaviors.",
      "Coach in the flow of work with live feedback.",
      "Measure performance shifts at 30/60/90 days.",
    ],
    author: { name: "Reem Al-Yousef", role: "People Development Lead" },
    image: "/images/blog/training-performance.jpg",
    locale: "en",
    translations: {
      ar: {
        title: "حوّل التدريب إلى أداء وليس شهادات",
        excerpt:
          "ابنِ أكاديميات قدرات ببطاقات نتائج ومحاكاة وتدريب أثناء العمل مرتبطة بمؤشرات التشغيل.",
        outcome: "أظهر كيف يحرّك التدريب مؤشراً خلال 30 يوماً.",
        content: markdown`
<p>التدريب لا يهم إلا إذا حرّك مؤشراً. اربط بناء القدرات بلوحة التشغيل ودرّب في سياق العمل.</p>
<h2>حدد النتائج</h2>
<p>اختر 3 مؤشرات واربطها بالسلوكيات المؤثرة، وصمم محاكاة واقعية.</p>
<h2>درّب في التدفق</h2>
<p>اقرن وحدات قصيرة بتدريب مباشر واحتفل بتغير السلوك لا إكمال الدورة.</p>
<h2>أثبت الأداء</h2>
<p>قِس تغير المؤشرات بعد 30/60/90 يوماً واضبط السلوكيات المركزة.</p>
`,
      },
    },
  },
  {
    slug: "qbr-that-drive-ops",
    title: "Quarterly business reviews that drive change",
    excerpt:
      "Structure QBRs to expose friction, commit to fixes, and align budgets across marketing, systems, and people.",
    summary:
      "Structure QBRs to expose friction, commit to fixes, and align budgets across marketing, systems, and people.",
    content: markdown`
<p>QBRs should be decision forums, not status theater. Set them up to create accountability and budget clarity.</p>

<h2>Prep for decisions</h2>
<ul>
  <li>Pre-read with friction points, data slices, and proposed actions.</li>
  <li>Assign decision owners before the meeting starts.</li>
  <li>Limit the live session to decisions and trade-offs.</li>
</ul>

<h2>Convert to execution</h2>
<p>Capture commitments, owners, and dates in the room. Publish to a shared tracker and revisit at the next weekly cadence.</p>

<h3>Protect the tone</h3>
<p>Keep the room calm and constructive. Celebrate fixes and remove blame—focus on systems, not individuals.</p>
`,
    category: "Strategy & Direction",
    tags: ["QBR", "Leadership", "Execution"],
    readTime: "5 min read",
    publishedAt: "2025-01-15T11:00:00Z",
    updatedAt: "2025-01-15T11:00:00Z",
    outcome: "Leave each QBR with accountable owners and dates.",
    takeaways: [
      "Use QBRs for decisions, not status updates.",
      "Assign owners and dates in the room.",
      "Maintain a calm tone focused on systems.",
    ],
    author: { name: "Dina Al-Fadel", role: "Operations Director" },
    image: "/images/blog/qbr.jpg",
    locale: "en",
    translations: {
      ar: {
        title: "مراجعات ربع سنوية تدفع التغيير",
        excerpt:
          "هيكل مراجعات ربع سنوية تكشف الاحتكاك وتحدد الإصلاحات وتنسق الميزانيات عبر التسويق والأنظمة والأفراد.",
        outcome: "كل جلسة تخرج بمالكين ومواعيد واضحة.",
        content: markdown`
<p>يجب أن تكون مراجعات الربع منتدى قرارات لا استعراض حالة. اضبطها لتصنع التزاماً ووضوح ميزانيات.</p>
<h2>استعد للقرارات</h2>
<p>أرسل قراءات مسبقة عن نقاط الاحتكاك والبيانات والاقتراحات، وعيّن ملاك القرارات مسبقاً.</p>
<h2>حوّل إلى تنفيذ</h2>
<p>وثّق الالتزامات والمواعيد في الجلسة وانشرها للمتابعة الأسبوعية.</p>
<h2>حافظ على النبرة</h2>
<p>ابقِ الحوار هادئاً وبناءً وركز على الأنظمة لا الأشخاص.</p>
`,
      },
    },
  },
  {
    slug: "case-study-onboarding-cut",
    title: "Case study: Cutting onboarding time by 40%",
    excerpt:
      "How a services team rebuilt onboarding with shared dashboards, playbooks, and automation that removed duplicate entry.",
    summary:
      "How a services team rebuilt onboarding with shared dashboards, playbooks, and automation that removed duplicate entry.",
    content: markdown`
<p>A regional services team needed to shorten onboarding without sacrificing control. We rebuilt the flow and cut time-to-first-value by 40%.</p>

<h2>The starting point</h2>
<p>Five systems, duplicate data entry, and no shared view of readiness. Clients waited weeks for access.</p>

<h2>The rebuild</h2>
<ul>
  <li>One bilingual dashboard showing readiness, owners, and blockers.</li>
  <li>Automation removed duplicate entry and added validation.</li>
  <li>Playbooks with clear SLAs and escalation paths.</li>
</ul>

<h3>The result</h3>
<p>Onboarding time dropped by 40% and finance gained confidence in billing accuracy. Teams finally trusted the data they were seeing.</p>
`,
    category: "Case Studies",
    tags: ["Case Study", "Onboarding", "Automation"],
    readTime: "11 min read",
    publishedAt: "2025-01-12T14:00:00Z",
    updatedAt: "2025-01-12T14:00:00Z",
    featured: true,
    outcome: "Shorten time-to-first-value for new accounts.",
    takeaways: [
      "Consolidate visibility with one bilingual dashboard.",
      "Automate duplicate entry with validation.",
      "Publish playbooks with SLAs and escalation paths.",
    ],
    author: { name: "Yousef Al-Nasser", role: "Delivery Lead" },
    image: "/images/blog/onboarding-case-study.jpg",
    locale: "en",
    translations: {
      ar: {
        title: "دراسة حالة: خفض وقت الإعداد بنسبة 40٪",
        excerpt:
          "كيف أعاد فريق خدمات بناء الإعداد بلوحات مشتركة وكتيبات عمل وأتمتة أزالت الإدخال المكرر.",
        outcome: "تقصير وقت الوصول للقيمة الأولى للعملاء الجدد.",
        content: markdown`
<p>فريق خدمات إقليمي احتاج لتقصير الإعداد دون فقد السيطرة. أعدنا التدفق وخفضنا وقت الوصول للقيمة الأولى بنسبة 40٪.</p>
<h2>الوضع السابق</h2>
<p>خمسة أنظمة وإدخال بيانات مكرر ولا رؤية مشتركة للجاهزية.</p>
<h2>إعادة البناء</h2>
<p>لوحة ثنائية اللغة، وأتمتة لإزالة التكرار مع التحقق، وكتيبات بوضوح التزامات ومسارات تصعيد.</p>
<h2>النتيجة</h2>
<p>انخفض وقت الإعداد 40٪ واكتسبت المالية ثقة بدقة الفوترة.</p>
`,
      },
    },
  },
];

export const getPostBySlug = (slug: string) =>
  posts.find((post) => post.slug === slug) ??
  posts.find((post) => slugify(post.title) === slug);

export const getPostSummaries = () =>
  posts.map((post) => ({
    ...post,
    summary: post.summary || post.excerpt,
  }));

export const localizePost = (post: Post, locale: "en" | "ar"): Post => {
  const translation = post.translations?.[locale];
  if (!translation) return { ...post, locale };
  return {
    ...post,
    locale,
    title: translation.title ?? post.title,
    excerpt: translation.excerpt ?? post.excerpt,
    outcome: translation.outcome ?? post.outcome,
    content: translation.content ?? post.content,
    readTime: translation.readTime ?? post.readTime,
  };
};
