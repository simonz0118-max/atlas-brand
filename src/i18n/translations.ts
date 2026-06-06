export type Lang = 'zh' | 'fr' | 'en'

export const translations = {
  navProducts:  { zh: '产品',     fr: 'Produits',       en: 'Products' },
  navStory:    { zh: '我们的故事', fr: 'Notre histoire',  en: 'Our story' },
  navContact:  { zh: '联系',     fr: 'Contact',         en: 'Contact' },
  navCta:      { zh: '聊聊',     fr: 'Nous écrire',     en: 'Say hello' },

  heroEyebrow: { zh: '巴黎 · 设计与工程', fr: 'Design & Ingénierie · Paris', en: 'Design & Engineering · Paris' },
  heroTitle:   { zh: '科技，法式表达',     fr: "L'élégance de la technologie française", en: 'Technology, the French way' },
  heroSub: {
    zh: '好用的东西凭什么不能好看。我们在巴黎做硬件，把工程师的偏执和设计师的直觉揉到一起。',
    fr: "On fait de l'électronique à Paris. Avec l'exigence d'un ingénieur et l'œil d'un designer. Rien de moins.",
    en: 'Why should useful things be ugly? We make hardware in Paris, blending an engineer’s obsession with a designer’s eye.',
  },
  heroCta1: { zh: '看看产品',    fr: 'Découvrir',       en: 'See what we make' },
  heroCta2: { zh: '我们的故事',  fr: 'Notre histoire',  en: 'Our story' },

  aboutEyebrow: { zh: '我们怎么想的', fr: 'Ce qu\'on croit', en: 'What we believe' },
  aboutTitle1:  { zh: '像做家具一样', fr: 'La rigueur',       en: 'Think like a carpenter,' },
  aboutTitle2:  { zh: '做电子产品。', fr: 'et l\'instinct.',  en: 'build like an engineer.' },
  aboutP1: {
    zh: '一块塑料壳子套几颗芯片——市面上大多数电子产品就长这样。我们不接受。ATLAS 的每件东西，你放在桌上、拿在手上、搁在床头，都该是好看的。跟挑一把椅子或一盏灯一样，你得愿意让它待在你生活里。',
    fr: 'Un boîtier en plastique autour de quelques puces : voilà à quoi ressemble la plupart des appareils qu\'on vous vend. On trouve ça triste. Chez ATLAS, chaque objet est dessiné pour habiter votre quotidien — sur un bureau, dans une main, sur une table de nuit. Comme un meuble qu\'on choisit, pas un gadget qu\'on subit.',
    en: 'Most electronics today are a plastic shell wrapped around a few chips. We think that\'s lazy. Everything ATLAS makes is designed to earn its place in your life — on your desk, in your hand, by your bed. The way you\'d choose a chair or a lamp, not something you tolerate because there\'s no better option.',
  },
  aboutP2: {
    zh: '我们窝在巴黎一区圣奥诺雷街的一间老房子里。团队一半是法国工程师学院泡出来的硬件极客，另一半是巴黎装饰艺术学院出来的设计师。这两拨人凑在一起只有一个共识：市面上好看的电子产品太少了。',
    fr: 'Notre atelier est planqué rue Saint-Honoré, dans le 1er. D\'un côté, des ingénieurs sortis des grandes écoles françaises. De l\'autre, des designers passés par les Arts Décoratifs. Le seul truc sur lequel tout le monde est d\'accord : il n\'y a pas assez de beaux objets électroniques.',
    en: 'We work out of an old building on rue Saint-Honoré in the 1st arrondissement. Half the team are hardware obsessives from France\'s top engineering schools. The other half trained at Les Arts Décoratifs in Paris. The one thing everyone agrees on: there aren\'t nearly enough beautiful electronics in the world.',
  },
  aboutStat1Label: { zh: '年经验',   fr: 'ans d\'expérience', en: 'years of work' },
  aboutStat2Label: { zh: '设计奖',   fr: 'prix design',       en: 'design awards' },
  aboutStat3Label: { zh: '用户',     fr: 'utilisateurs',      en: 'users' },
  aboutLocation:   { zh: '巴黎一区 · 圣奥诺雷街', fr: 'Paris 1er · rue Saint-Honoré', en: 'Paris 1st · Rue Saint-Honoré' },

  featuresEyebrow: { zh: '怎么做产品',  fr: 'Comment on travaille', en: 'How we work' },
  featuresTitle1:  { zh: '就三条规矩，', fr: 'Trois règles,',        en: 'Three rules,' },
  featuresTitle2:  { zh: '没别的了。',   fr: 'c\'est tout.',         en: 'that\'s it.' },
  feat1Title: { zh: '自己画电路',    fr: 'Circuits maison',    en: 'We design our own boards' },
  feat1Desc: {
    zh: '不买现成的公版方案。每块电路板都是自己在巴黎画出来的，元件一颗一颗挑。麻烦，但值。',
    fr: 'Pas de schémas tout faits. On dessine chaque circuit ici, à Paris, et on choisit les composants un par un. C\'est plus long, mais ça se sent.',
    en: 'No off-the-shelf reference designs. Every board is laid out in-house in Paris, every component hand-picked. It takes longer. It\'s worth it.',
  },
  feat2Title: { zh: '能看很久的设计', fr: 'Fait pour durer',    en: 'Built to be looked at' },
  feat2Desc: {
    zh: '不追潮流。干净的线、好材料、哑光表面——几年后你回头看，它还是好看的。',
    fr: 'Pas de tendances. Des lignes nettes, de vrais matériaux, des finitions mates. Dans cinq ans, vous le regarderez toujours avec le même plaisir.',
    en: 'We skip the trends. Clean lines, honest materials, matte surfaces. Five years from now it\'ll still look right.',
  },
  feat3Title: { zh: '保五年',      fr: 'Garanti 5 ans',      en: 'Five-year warranty' },
  feat3Desc: {
    zh: '每一台都做全检。从一米五往下摔、冷热循环、按键按到烂——然后修好它。出厂的东西我们保五年，好产品不该是快消品。',
    fr: 'Chaque appareil passe un contrôle complet. On le fait tomber, on le chauffe, on le refroidit, on appuie sur les boutons jusqu\'à la panne — puis on corrige. Tout ce qui sort est garanti cinq ans. Un bel objet ne devrait pas être jetable.',
    en: 'Every unit goes through a full quality check. We drop it, bake it, freeze it, press every button to failure — then fix whatever broke. Everything ships with a five-year warranty. Good things shouldn\'t be disposable.',
  },

  specsEyebrow: { zh: '参数',     fr: 'Fiche technique', en: 'Specs' },
  specsTitle1:  { zh: '数字',     fr: 'La précision',   en: 'The numbers' },
  specsTitle2:  { zh: '自己看。', fr: 'en chiffres.',   en: 'speak for themselves.' },
  specLabels: [
    { zh: '芯片',     fr: 'Processeur',                  en: 'Processor' },
    { zh: '内存',     fr: 'Mémoire',                     en: 'Memory' },
    { zh: '存储',     fr: 'Stockage',                    en: 'Storage' },
    { zh: '屏幕',     fr: 'Affichage',                   en: 'Display' },
    { zh: '电池',     fr: 'Batterie',                    en: 'Battery' },
    { zh: '重量',     fr: 'Poids',                       en: 'Weight' },
    { zh: '材质',     fr: 'Matériaux',                   en: 'Materials' },
    { zh: '无线连接', fr: 'Connectivité',                en: 'Connectivity' },
  ],

  contactEyebrow:  { zh: '保持联系',    fr: 'Restez informé',         en: 'Stay in the loop' },
  contactTitle1:   { zh: '比别人先知道', fr: 'Les prochaines sorties,', en: 'New drops,' },
  contactTitle2:   { zh: '我们的新东西。', fr: 'avant tout le monde.',  en: 'before everyone else.' },
  contactDesc: {
    zh: '新品发布、快闪店、限量预售。不发垃圾邮件，每个月最多一封，觉得没意思随时退。',
    fr: 'Nouveaux produits, boutiques éphémères, ventes privées. Pas de spam. Une fois par mois maximum, désabonnement en un clic.',
    en: 'Product launches, pop-up shops, early access. No spam. At most one email a month, unsubscribe whenever.',
  },
  contactPlaceholder: { zh: '你的邮箱地址', fr: 'votre@email.fr', en: 'you@email.com' },
  contactButton:      { zh: '订阅',         fr: 'S\'inscrire',    en: 'Subscribe' },
  contactError:       { zh: '邮箱地址不对，再看一眼？', fr: 'Cette adresse email ne semble pas valide.', en: 'That email doesn\'t look right — check again?' },
  contactSuccess:     { zh: '收到了。有新消息第一个告诉你。', fr: 'C\'est noté. Vous serez les premiers prévenus.', en: 'Got it. You\'ll hear from us first.' },

  footerBrand: {
    zh: 'ATLAS 是 NEOVORA 旗下的硬件品牌。我们在巴黎做给不想将就的人用的电子产品。',
    fr: 'ATLAS est une marque de NEOVORA. On fabrique des objets électroniques à Paris, pour ceux qui refusent le compromis.',
    en: 'ATLAS is a NEOVORA brand. We make electronics in Paris for people who refuse to settle.',
  },
  footerCol1: { zh: '产品', fr: 'Produits', en: 'Products' },
  footerCol2: { zh: '公司', fr: 'Entreprise', en: 'Company' },
  footerCol3: { zh: '信息', fr: 'Infos', en: 'Info' },
  footerLinkProducts: [
    { zh: 'Atlas One', fr: 'Atlas One', en: 'Atlas One' },
    { zh: 'Atlas Pro', fr: 'Atlas Pro', en: 'Atlas Pro' },
    { zh: '配件',      fr: 'Accessoires', en: 'Accessories' },
    { zh: '对比',      fr: 'Comparer',     en: 'Compare' },
  ],
  footerLinkCompany: [
    { zh: '关于我们', fr: 'À propos', en: 'About' },
    { zh: '加入我们', fr: 'Carrières', en: 'Careers' },
    { zh: '媒体报道', fr: 'Presse',    en: 'Press' },
    { zh: '联系我们', fr: 'Contact',   en: 'Contact' },
  ],
  footerLinkLegal: [
    { zh: '法律声明',   fr: 'Mentions légales',       en: 'Legal notice' },
    { zh: '隐私政策',   fr: 'Confidentialité',          en: 'Privacy' },
    { zh: 'Cookie 设置', fr: 'Cookies',                 en: 'Cookie settings' },
    { zh: '使用条款',   fr: 'Conditions d\'utilisation', en: 'Terms of use' },
  ],
  footerBottom: { zh: '法国制造 🇫🇷', fr: 'Fabriqué en France 🇫🇷', en: 'Made in France 🇫🇷' },

  langZh: { zh: '中文', fr: '中文', en: '中文' },
  langFr: { zh: 'Français', fr: 'Français', en: 'Français' },
  langEn: { zh: 'English', fr: 'English', en: 'English' },
} as const

export function t(key: keyof typeof translations, lang: Lang): string {
  return translations[key][lang]
}

export const specValues = [
  'Borealis B1 — 3.2 GHz',
  '16 Go LPDDR5X',
  '512 Go NVMe',
  'OLED 6.7" — 120 Hz',
  '4 800 mAh — 36 h',
  '187 g',
  'Aluminium anodisé, verre saphir',
  'Wi-Fi 7, Bluetooth 5.4, UWB',
]
