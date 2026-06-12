export type Lang = 'zh' | 'fr' | 'en'

type LocalizedString = Record<Lang, string>

export const translations = {
  navProducts: { zh: '产品', fr: 'Produit', en: 'Product' },
  navStory: { zh: '工坊', fr: 'Atelier', en: 'Atelier' },
  navContact: { zh: '联系', fr: 'Contact', en: 'Contact' },
  navCta: { zh: '预约试用', fr: 'Demander un essai', en: 'Request a demo' },

  heroEyebrow: {
    zh: '巴黎硬件工作室 · 首批开放预约',
    fr: 'Studio hardware parisien · premiere serie sur invitation',
    en: 'Paris hardware studio · first batch by invitation',
  },
  heroTitle: { zh: 'Atlas One', fr: 'Atlas One', en: 'Atlas One' },
  heroSub: {
    zh: '一台为现场工作、私人记录和跨语言沟通设计的随身终端。结构可拆，系统克制，做给每天真正要用的人。',
    fr: "Un terminal de poche pour le terrain, les notes privees et les echanges multilingues. Demontable, sobre, pense pour servir tous les jours.",
    en: 'A pocket terminal for field work, private notes, and multilingual handoff. Repairable hardware, restrained software, built for daily use.',
  },
  heroCta1: { zh: '看设计细节', fr: 'Voir les details', en: 'View details' },
  heroCta2: { zh: '走进工坊', fr: "Voir l'atelier", en: 'Visit the atelier' },
  heroProofLabel: { zh: '批次状态', fr: 'Statut de serie', en: 'Batch status' },
  heroProofValue: { zh: 'Batch 01 正在排产', fr: 'Batch 01 en preparation', en: 'Batch 01 in preparation' },
  heroMeta1Label: { zh: '语言', fr: 'Langues', en: 'Languages' },
  heroMeta1Value: { zh: '中文 / 法语 / 英语', fr: 'FR / EN / ZH', en: 'EN / FR / ZH' },
  heroMeta2Label: { zh: '维修', fr: 'Reparation', en: 'Repair' },
  heroMeta2Value: { zh: '电池无胶拆装', fr: 'Batterie sans colle', en: 'Glue-free battery path' },
  heroMeta3Label: { zh: '测试', fr: 'Test', en: 'Test' },
  heroMeta3Value: { zh: '48 小时老化', fr: '48 h de rodage', en: '48-hour burn-in' },

  aboutEyebrow: { zh: '工作方式', fr: 'Methode', en: 'Method' },
  aboutTitle1: { zh: '小批量生产，', fr: 'Petites series,', en: 'Small batches,' },
  aboutTitle2: { zh: '认真留下维修余地。', fr: 'vraies marges de reparation.', en: 'built with room to repair.' },
  aboutP1: {
    zh: 'Atlas One 不是一次性的黑盒子。外壳用螺丝固定，电池路径不打胶，常用接口留出检修空间。我们宁愿多花几毫米，也不把日常损耗变成整机报废。',
    fr: "Atlas One n'est pas une boite noire jetable. Le boitier se demonte par vis, la batterie reste accessible sans colle, les ports gardent assez d'espace pour etre inspectes. Quelques millimetres de plus valent mieux qu'un appareil impossible a reparer.",
    en: 'Atlas One is not a disposable black box. The enclosure uses screws, the battery path stays glue-free, and common ports keep service clearance. A few extra millimeters are better than turning wear into landfill.',
  },
  aboutP2: {
    zh: '团队在巴黎做结构、电子和界面验证，和法国及欧盟供应商打样。每个批次都会留下装配记录、测试记录和维修记录，方便用户多年后还能查得到。',
    fr: "La conception mecanique, electronique et logicielle est verifiee a Paris avec des fournisseurs francais et europeens. Chaque serie conserve ses notes d'assemblage, de test et de service pour rester lisible dans le temps.",
    en: 'Mechanical, electronic, and interface checks happen in Paris with French and EU suppliers. Each batch keeps assembly notes, test logs, and service records so the product remains understandable years later.',
  },
  aboutStat1Label: { zh: '连续老化测试', fr: 'rodage continu', en: 'continuous burn-in' },
  aboutStat2Label: { zh: '可拆螺丝', fr: 'vis accessibles', en: 'accessible screws' },
  aboutStat3Label: { zh: '维修窗口', fr: 'fenetre de service', en: 'service window' },
  aboutLocation: { zh: '真实工台照片 · 非生成图', fr: 'Photo de banc reelle · non generee', en: 'Real bench photography · not generated' },

  featuresEyebrow: { zh: '产品原则', fr: 'Principes produit', en: 'Product principles' },
  featuresTitle1: { zh: '看得见的取舍，', fr: 'Des choix visibles,', en: 'Visible choices,' },
  featuresTitle2: { zh: '比口号更重要。', fr: 'pas des slogans.', en: 'not slogans.' },
  feat1Title: { zh: '可维修结构', fr: 'Architecture reparable', en: 'Repairable architecture' },
  feat1Desc: {
    zh: '电池、屏幕和接口板按维修路径排布。常见损耗件能拆能换，不用热风枪和蛮力赌运气。',
    fr: "Batterie, ecran et carte d'interface suivent une vraie logique de service. Les pieces d'usure se remplacent sans pistolet a air chaud ni force aveugle.",
    en: 'Battery, display, and interface board follow a real service path. Wear parts can be replaced without heat guns or guesswork.',
  },
  feat2Title: { zh: '克制的材料', fr: 'Materiaux honnetes', en: 'Honest materials' },
  feat2Desc: {
    zh: '喷砂铝、细纹聚碳酸酯和哑光玻璃，不靠廉价炫光。拿起时稳，放在桌上也安静。',
    fr: 'Aluminium microbille, polycarbonate texture et verre mat. Pas de brillance gratuite, juste une prise stable et une presence calme sur le bureau.',
    en: 'Bead-blasted aluminum, textured polycarbonate, and matte glass. No cheap glare, just a steady grip and a quiet presence on the desk.',
  },
  feat3Title: { zh: '批次级测试', fr: 'Tests par serie', en: 'Batch-level testing' },
  feat3Desc: {
    zh: '每台机都经过充放电、按键、跌落和无线连接检查。问题会回写到下一版结构和固件里。',
    fr: 'Chaque unite passe par des cycles batterie, touches, chute controlee et connectivite. Les defauts nourrissent la revision mecanique et le firmware suivants.',
    en: 'Every unit goes through battery cycling, buttons, controlled drops, and wireless checks. Findings feed the next mechanical and firmware revision.',
  },

  specsEyebrow: { zh: '参数', fr: 'Fiche technique', en: 'Specs' },
  specsTitle1: { zh: '先把关键参数', fr: 'Les donnees utiles,', en: 'The useful numbers,' },
  specsTitle2: { zh: '写清楚。', fr: 'sans theatre.', en: 'without theatre.' },

  contactEyebrow: { zh: '预约与合作', fr: 'Essais et partenariats', en: 'Demos and partnerships' },
  contactTitle1: { zh: '想试用首批机器？', fr: 'Vous voulez tester la premiere serie ?', en: 'Want to test the first batch?' },
  contactTitle2: { zh: '留下邮箱。', fr: 'Laissez votre email.', en: 'Leave your email.' },
  contactDesc: {
    zh: '我们只发送批次进度、试用名额和维修说明。不会群发营销邮件，也不会把名单交给第三方。',
    fr: "Nous envoyons uniquement les nouvelles de serie, les invitations d'essai et les notes de service. Pas de mailing agressif, pas de revente de liste.",
    en: 'We only send batch updates, demo slots, and service notes. No aggressive marketing, no list sharing.',
  },
  contactPlaceholder: { zh: '你的邮箱地址', fr: 'vous@email.fr', en: 'you@email.com' },
  contactButton: { zh: '加入名单', fr: 'Rejoindre la liste', en: 'Join the list' },
  contactError: {
    zh: '邮箱格式不对，请再检查一次。',
    fr: 'Cette adresse email ne semble pas valide.',
    en: 'That email does not look valid.',
  },
  contactSuccess: {
    zh: '已收到。下一次批次更新会发到这个邮箱。',
    fr: 'C est note. La prochaine mise a jour arrivera dans votre boite.',
    en: 'Received. The next batch update will land in your inbox.',
  },

  footerBrand: {
    zh: 'ATLAS 是 NEOVORA 的硬件项目，专注可维修、可长期使用的多语言随身终端。',
    fr: 'ATLAS est un projet hardware de NEOVORA, dedie aux terminaux de poche multilingues, reparables et durables.',
    en: 'ATLAS is a NEOVORA hardware project for repairable, durable, multilingual pocket terminals.',
  },
  footerParentBrand: { zh: 'NEOVORA 硬件项目', fr: 'Projet hardware NEOVORA', en: 'A NEOVORA hardware project' },
  footerCol1: { zh: '产品', fr: 'Produit', en: 'Product' },
  footerCol2: { zh: '公司', fr: 'Studio', en: 'Studio' },
  footerCol3: { zh: '信息', fr: 'Infos', en: 'Info' },
  footerLegalLine: {
    zh: 'NEOVORA SARL, Paris。公开销售前，法律声明、保修条款和隐私政策需完成最终审核。',
    fr: 'NEOVORA SARL, Paris. Mentions legales, garantie et confidentialite a finaliser avant vente publique.',
    en: 'NEOVORA SARL, Paris. Legal notice, warranty terms, and privacy policy to be finalized before public sale.',
  },
  footerCopyright: { zh: '保留所有权利。', fr: 'Tous droits reserves.', en: 'All rights reserved.' },
  footerBottom: { zh: '巴黎设计，可维修优先', fr: 'Dessine a Paris, pense pour reparer', en: 'Designed in Paris, built for repair' },

  socialMessage: { zh: '发送消息', fr: 'Message', en: 'Message' },
  socialWeb: { zh: '网站', fr: 'Site web', en: 'Website' },
  socialPress: { zh: '媒体资料', fr: 'Presse', en: 'Press' },
  socialStudio: { zh: '工作室', fr: 'Studio', en: 'Studio' },
  menuLabel: { zh: '菜单', fr: 'Menu', en: 'Menu' },
  scrollLabel: { zh: '滚动到工坊', fr: "Aller a l'atelier", en: 'Scroll to atelier' },

  langZh: { zh: '中文', fr: '中文', en: '中文' },
  langFr: { zh: 'Français', fr: 'Français', en: 'Français' },
  langEn: { zh: 'English', fr: 'English', en: 'English' },
} as const satisfies Record<string, LocalizedString>

export type TranslationKey = keyof typeof translations

export function t(key: TranslationKey, lang: Lang): string {
  return translations[key][lang]
}

export const specRows = [
  {
    label: { zh: '型号', fr: 'Modele', en: 'Model' },
    value: { zh: 'Atlas One, Batch 01', fr: 'Atlas One, Batch 01', en: 'Atlas One, Batch 01' },
  },
  {
    label: { zh: '处理器', fr: 'Processeur', en: 'Processor' },
    value: { zh: 'ARM 协处理器 + 安全芯片', fr: 'Coprocesseur ARM + element securise', en: 'ARM co-processor + secure element' },
  },
  {
    label: { zh: '内存', fr: 'Memoire', en: 'Memory' },
    value: { zh: '8 GB LPDDR5', fr: '8 GB LPDDR5', en: '8 GB LPDDR5' },
  },
  {
    label: { zh: '存储', fr: 'Stockage', en: 'Storage' },
    value: { zh: '256 GB 加密 NVMe', fr: '256 GB NVMe chiffre', en: '256 GB encrypted NVMe' },
  },
  {
    label: { zh: '屏幕', fr: 'Ecran', en: 'Display' },
    value: { zh: '5.8 英寸 OLED, 90 Hz', fr: 'OLED 5,8 pouces, 90 Hz', en: '5.8 in OLED, 90 Hz' },
  },
  {
    label: { zh: '电池', fr: 'Batterie', en: 'Battery' },
    value: { zh: '4,200 mAh, 可更换模块', fr: '4 200 mAh, module remplacable', en: '4,200 mAh, replaceable module' },
  },
  {
    label: { zh: '机身', fr: 'Boitier', en: 'Body' },
    value: { zh: '喷砂铝、哑光玻璃、再生聚碳酸酯', fr: 'Aluminium microbille, verre mat, polycarbonate recycle', en: 'Bead-blasted aluminum, matte glass, recycled polycarbonate' },
  },
  {
    label: { zh: '维修', fr: 'Service', en: 'Service' },
    value: { zh: 'Torx 螺丝，电池路径不打胶', fr: 'Vis Torx, batterie sans colle', en: 'Torx fasteners, glue-free battery path' },
  },
  {
    label: { zh: '连接', fr: 'Connectivite', en: 'Connectivity' },
    value: { zh: 'Wi-Fi 6E, Bluetooth 5.4, USB-C', fr: 'Wi-Fi 6E, Bluetooth 5.4, USB-C', en: 'Wi-Fi 6E, Bluetooth 5.4, USB-C' },
  },
  {
    label: { zh: '界面语言', fr: 'Langues interface', en: 'Interface languages' },
    value: { zh: '中文、法语、英语', fr: 'Francais, anglais, chinois', en: 'English, French, Chinese' },
  },
] as const satisfies readonly { label: LocalizedString; value: LocalizedString }[]

export const footerLinks = {
  products: [
    { zh: 'Atlas One', fr: 'Atlas One', en: 'Atlas One' },
    { zh: '规格', fr: 'Specifications', en: 'Specifications' },
    { zh: '维修计划', fr: 'Programme service', en: 'Service program' },
    { zh: '批次更新', fr: 'Notes de serie', en: 'Batch notes' },
  ],
  studio: [
    { zh: '工坊', fr: 'Atelier', en: 'Atelier' },
    { zh: '供应链', fr: 'Fournisseurs', en: 'Suppliers' },
    { zh: '媒体资料', fr: 'Presse', en: 'Press kit' },
    { zh: '联系', fr: 'Contact', en: 'Contact' },
  ],
  info: [
    { zh: '法律声明', fr: 'Mentions legales', en: 'Legal notice' },
    { zh: '隐私政策', fr: 'Confidentialite', en: 'Privacy' },
    { zh: '保修条款', fr: 'Garantie', en: 'Warranty' },
    { zh: 'Cookie 设置', fr: 'Cookies', en: 'Cookie settings' },
  ],
} as const satisfies Record<string, readonly LocalizedString[]>
