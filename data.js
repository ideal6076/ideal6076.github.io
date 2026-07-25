/* ============================================================
 *  曹效喜 个人主页 · 内容数据文件
 *  ------------------------------------------------------------
 *  ★ 修改个人信息只需编辑本文件，无需改动 index.html / script.js
 *  ★ 添加一篇新论文：在 publicationsPublished（已发表）
 *    或 publicationsWorking（工作论文）数组里，复制一个 { } 对象即可
 *  ★ 徽章类型 type 取值：ssci | sci | cssci | abs
 * ============================================================ */

const SITE = {
  /* ---------- 头部 / 个人简介 ---------- */
  profile: {
    name: "曹效喜",
    enName: "Xiaoxi Cao",
    role: "产业经济学 · 讲师",
    affiliation: "天津工业大学",
    bio: "主要关注人工智能与数字经济对产业升级、企业战略与环境可持续发展的影响，运用因果推断、机器学习与空间计量方法开展实证研究。已在 Regional Studies、Technology in Society、Research Policy 等 SSCI/SCI/CSSCI 期刊发表论文多篇，Google Scholar 与 CNKI 累计被引 400+ 次。",
    email: "2831789607@qq.com",
    phone: "131-3215-5672",
    photo: "assets/photo.jpg",
    stats: [
      { num: "20+", lab: "发表 / 工作论文" },
      { num: "400+", lab: "累计被引" },
      { num: "7", lab: "国家级课题" }
    ]
  },

  /* ---------- 基本信息（键值对） ---------- */
  info: [
    { k: "姓名", v: "曹效喜" },
    { k: "性别", v: "男" },
    { k: "籍贯", v: "安徽 · 淮南" },
    { k: "出生年月", v: "1995.01" },
    { k: "政治面貌", v: "中共预备党员" },
    { k: "电子邮箱", v: "2831789607@qq.com" },
    { k: "联系电话", v: "131-3215-5672" }
  ],

  /* ---------- 学术服务与社会兼职 ---------- */
  service: [
    "长期担任 Regional Studies、Cities、Financial Innovation、Energy、Urban Climate 等期刊匿名审稿人",
    "Google Scholar 与 CNKI 累计引用次数超过 400 次",
    "熟练掌握 Stata、R、ArcGIS 与 LaTeX 等科研工具",
    "熟练掌握因果推断、机器学习与自然语言处理等研究方法",
    "第六届香樟青苗计划学员"
  ],

  /* ---------- 教育背景 / 工作经历（时间线，按时间倒序） ---------- */
  education: [
    {
      date: "2026.07 – 至今",
      school: "天津工业大学",
      degree: "讲师",
      note: "经济与管理学院 · 产业经济学教学与科研"
    },
    {
      date: "2022.09 – 2026.06",
      school: "南开大学 · 产业经济学",
      degree: "经济学博士",
      note: "导师：杜传忠 教授"
    },
    {
      date: "2019.09 – 2022.06",
      school: "天津工业大学 · 应用经济学",
      degree: "经济学硕士",
      note: "导师：赵宏 教授、马涛 教授"
    },
    {
      date: "2015.06 – 2019.09",
      school: "天津工业大学 · 经济类拔尖创新人才班",
      degree: "经济学学士",
      note: ""
    }
  ],

  /* ---------- 研究方向 ---------- */
  research: [
    {
      icon: "🤖",
      title: "AI 驱动的产业升级",
      desc: "人工智能驱动的产业升级与经济增长，聚焦新技术革命下制造业与服务业融合、新型工业化建设。"
    },
    {
      icon: "🏢",
      title: "AI 与产业组织",
      desc: "人工智能对产业组织与企业战略的影响，探讨企业数字化转型、市场竞争优势与高新技术企业竞争力。"
    },
    {
      icon: "🌿",
      title: "数字经济与可持续发展",
      desc: "数字经济、人工智能与环境可持续发展，研究数据要素市场化、绿色创新与区域绿色低碳转型。"
    }
  ],

  /* ---------- 一、已发表论文 ---------- */
  publicationsPublished: [
    {
      title: "Development zone policy and high-quality economic growth: quasi-natural experimental evidence from China.",
      journal: "Regional Studies",
      year: "2023",
      badges: [["SSCI Q1", "ssci"], ["ABS 4*", "abs"]],
      meta: "IF=4.67 · 被引 61 · 导师一作，本人二作"
    },
    {
      title: "Digital industrial agglomeration and breakthrough technological innovation: Evidence from business registration data.",
      journal: "Technology in Society",
      year: "2026",
      badges: [["SSCI Q1", "ssci"], ["ABS 2*", "abs"]],
      meta: "IF=12 · 共同一作，通讯作者"
    },
    {
      title: "A spatial econometric empirical research on the impact of industrial agglomeration on haze pollution in China.",
      journal: "Air Quality, Atmosphere and Health",
      year: "2020",
      badges: [["SCI Q2", "sci"]],
      meta: "IF=3.76 · 被引 55 · 导师一作，本人二作"
    },
    {
      title: "Environmental regulation, foreign investment, and green innovation: A case study from China.",
      journal: "Environmental Science and Pollution Research",
      year: "2023",
      badges: [["SCI Q2", "sci"]],
      meta: "IF=5.19 · 被引 19 · 本人一作"
    },
    {
      title: "FDI, technological progress, and green total factor energy productivity: evidence from 281 prefecture cities in China.",
      journal: "Environment, Development and Sustainability",
      year: "2022",
      badges: [["SCI Q2", "sci"]],
      meta: "IF=3.22 · 被引 26 · 导师一作，本人二作"
    },
    {
      title: "The effect of the industrial structure and haze pollution: spatial evidence for China.",
      journal: "Environmental Science and Pollution Research",
      year: "2022",
      badges: [["SCI Q2", "sci"]],
      meta: "IF=5.19 · 被引 28 · 导师一作，本人二作"
    },
    {
      title: "How data market drives regional energy efficiency? — Quasi-natural experimental evidence from China.",
      journal: "Sustainable Futures",
      year: "2025",
      badges: [["SCI Q2", "sci"]],
      meta: "IF=4.9 · 第一作者"
    },
    {
      title: "数字产业集聚对县域数字技术创新的影响研究——来自工商注册数据的证据.",
      journal: "科研管理",
      year: "2026",
      badges: [["CSSCI", "cssci"]],
      meta: "国家自然科学基金委认定 A 类期刊 · 本人一作"
    },
    {
      title: "新型工业化建设与县域产业结构转型：理论机制与政策效应.",
      journal: "中国人口·资源与环境",
      year: "2025",
      badges: [["CSSCI", "cssci"]],
      meta: "国家自然科学基金委认定 B 类期刊 · 导师一作，本人二作"
    },
    {
      title: "数据要素市场化与地区绿色低碳发展——来自数据交易平台建设的准自然实验.",
      journal: "经济与管理研究",
      year: "2025",
      badges: [["CSSCI", "cssci"]],
      meta: "被引 16 · 导师一作，本人二作 · 人大复印资料全文转载"
    },
    {
      title: "人工智能影响我国全要素生产率的机制与效应研究.",
      journal: "南开经济研究",
      year: "2024",
      badges: [["CSSCI", "cssci"]],
      meta: "被引 96 · 导师一作，本人二作"
    },
    {
      title: "企业数字化转型能否促进绿色创新——来自中国上市公司的证据.",
      journal: "中国地质大学学报（社会科学版）",
      year: "2023",
      badges: [["CSSCI", "cssci"]],
      meta: "被引 112 · 第二作者"
    },
    {
      title: "人工智能与高新技术企业竞争力：机制与效应.",
      journal: "商业经济与管理",
      year: "2024",
      badges: [["CSSCI", "cssci"]],
      meta: "被引 2 · 导师一作，本人二作"
    },
    {
      title: "城市技术转移网络地位、要素流动与企业创新质量.",
      journal: "云南财经大学学报",
      year: "2026",
      badges: [["CSSCI", "cssci"]],
      meta: "第二作者"
    },
    {
      title: "智能制造对企业市场竞争优势的影响研究——基于成本加成的视角.",
      journal: "商业经济与管理",
      year: "2026",
      badges: [["CSSCI", "cssci"]],
      meta: "本人一作"
    },
    {
      title: "信息化与工业化深度融合驱动城市绿色创新研究——基于“两化融合”试验区的证据.",
      journal: "经济问题探索",
      year: "2026",
      badges: [["CSSCI", "cssci"]],
      meta: "第三作者"
    },
    {
      title: "咨政报告《发达国家产业智能化对我国比较优势的挑战与应对策略》.",
      journal: "教育部信息刊物",
      year: "",
      badges: [],
      meta: "被教育部信息刊物采用",
      report: true
    }
  ],

  /* ---------- 二、工作论文 ---------- */
  publicationsWorking: [
    {
      title: "New-industrialization construction and firm entry.",
      journal: "Empirical Economics",
      year: "",
      badges: [["SSCI Q2", "ssci"], ["ABS 2*", "abs"]],
      meta: "IF=2.9 · 大修（R&R）· 本人一作"
    },
    {
      title: "The Institutional filter: Geographic proximity and AI innovation in segmented markets.",
      journal: "Research Policy",
      year: "",
      badges: [["SSCI Q1", "ssci"], ["ABS 4* · FT50", "abs"]],
      meta: "IF=7.5 · 外审中 · 独作"
    },
    {
      title: "From green policy to digital growth: How green place-based policy fosters digital technological innovation.",
      journal: "Urban Climate",
      year: "",
      badges: [["SSCI Q1", "ssci"]],
      meta: "IF=6.9 · 投稿中 · 独作"
    },
    {
      title: "From Linkage to Synergy: The Causal Effect of New Air Routes on Regional Technological Complementarity.",
      journal: "Transportation Research Part D",
      year: "",
      badges: [["SSCI Q1", "ssci"], ["ABS 3", "abs"]],
      meta: "投稿中 · 独作"
    },
    {
      title: "税收营商环境优化与人工智能创业.",
      journal: "经济问题探索",
      year: "",
      badges: [["CSSCI", "cssci"]],
      meta: "外审中 · 独作"
    },
    {
      title: "人工智能企业赋能、全国统一大市场建设与制造业数绿技术融合发展.",
      journal: "经济学动态",
      year: "",
      badges: [["CSSCI", "cssci"]],
      meta: "投稿中 · 导师一作"
    },
    {
      title: "民营企业培育发展新质生产力的路径与对策研究.",
      journal: "经济纵横",
      year: "",
      badges: [["CSSCI", "cssci"]],
      meta: "投稿中 · 第二作者"
    }
  ],

  /* ---------- 参与的科研项目 ---------- */
  projects: [
    { tag: "重大项目", text: "国家社科基金重大项目《新一代人工智能对中国经济高质量发展的影响、趋向及应对战略研究》(20&ZD067) · 结题" },
    { tag: "重点项目", text: "国家社科基金重点项目《中国制造业关键技术缺失、成因及创新突破路径研究》(19AZD015) · 结题" },
    { tag: "重点项目", text: "国家社科基金重点项目《工业化后期与新产业革命交汇下的我国制造业与服务业融合研究》(19AJY012) · 结题" },
    { tag: "艺术学", text: "国家社科基金艺术学项目《纺织类非物质文化遗产价值评估及分类保护路径研究》(17BG135) · 结题" },
    { tag: "天津社科", text: "天津哲学社会科学研究规划资助项目《纺织类非物质文化遗产集聚与产业化研究》(TJYY2020-004) · 结题" },
    { tag: "委托", text: "中国纺织工业联合会委托课题《纺织行业产业转移与区域合作研究》· 结题" },
    { tag: "天津教委", text: "天津市教委教育工作重点调研项目《发达地区国际教育政策比较研究及对天津的启示》· 结题" }
  ],

  /* ---------- 主要荣誉 ---------- */
  honors: [
    { year: "2025", text: "公能奖学金二等" },
    { year: "2023", text: "第十七届上海青年经济学者优秀成果奖" },
    { year: "2023", text: "中国工业经济学会优秀论文" },
    { year: "2021", text: "研究生国家奖学金" },
    { year: "2021", text: "研究生一等奖学金" },
    { year: "2020", text: "校级优秀学生干部" }
  ],

  /* ---------- 调研与助教经历 ---------- */
  experience: [
    "参与教育部产学研项目《纺织类非物质文化遗产保护与开发》，协助课程资料收集、课件制作与讲义编写；所参与建设的课程获评 天津市课程思政精品课程。",
    "参与我国纺织类非物质文化遗产项目田野调查，调研成果形成专著《东北三省经典纺织类非物质文化遗产》与《内蒙古经典纺织类非物质文化遗产》。"
  ],

  /* ---------- 联系方式 ---------- */
  contact: {
    email: "2831789607@qq.com",
    phone: "131-3215-5672",
    unit: "天津工业大学 经济与管理学院"
  }
};
