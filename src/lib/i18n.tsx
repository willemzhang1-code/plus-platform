"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Locale = "zh" | "en";

const translations = {
  // ========== Common ==========
  "common.plus": "Plus",
  "common.poweredBy": { zh: "Powered by Aplus Japan", en: "Powered by Aplus Japan" },
  "common.save": { zh: "保存", en: "Save" },
  "common.export": { zh: "导出 CSV", en: "Export CSV" },
  "common.search": { zh: "搜索...", en: "Search..." },
  "common.allStatus": { zh: "全部状态", en: "All Status" },
  "common.status": { zh: "状态", en: "Status" },
  "common.actions": { zh: "操作", en: "Actions" },
  "common.period": { zh: "周期", en: "Period" },
  "common.date": { zh: "日期", en: "Date" },
  "common.language": { zh: "语言", en: "Language" },
  "common.chinese": { zh: "中文", en: "Chinese" },
  "common.english": { zh: "English", en: "English" },

  // ========== Marketing ==========
  "marketing.nav.home": { zh: "首页", en: "Home" },
  "marketing.nav.pricing": { zh: "定价", en: "Pricing" },
  "marketing.nav.about": { zh: "关于我们", en: "About" },
  "marketing.nav.contact": { zh: "联系我们", en: "Contact" },
  "marketing.nav.login": { zh: "登录", en: "Login" },
  "marketing.nav.requestDemo": { zh: "预约演示", en: "Request Demo" },
  "marketing.hero.title": { zh: "让海外KOC不只是播你的游戏\n更直接帮你卖你的游戏", en: "Western KOCs don't just stream your game.\nThey sell it." },
  "marketing.hero.subtitle": {
    zh: "Plus 把 1,000+ 欧美KOC变成你的海外分销渠道——专属推广码追踪每一笔内购，按 CPS 结算。不是品牌曝光，是真金白银的流水。",
    en: "Plus turns 1,000+ Western KOCs into your overseas distribution channel — every in-game purchase tracked through a unique promo code, settled on CPS. Not brand impressions. Real revenue.",
  },
  "marketing.hero.cta": { zh: "预约演示", en: "Request Demo" },
  "marketing.hero.learnMore": { zh: "了解更多", en: "Learn More" },
  "marketing.stats.kocPool": { zh: "自有KOC资源", en: "KOC Creator Pool" },
  "marketing.stats.conversion": { zh: "免费玩家付费转化", en: "Free-to-Paid Conversion" },
  "marketing.stats.retention": { zh: "玩家留存提升", en: "Player Retention" },
  "marketing.stats.reactivation": { zh: "玩家召回率", en: "Player Reactivation" },
  "marketing.stats.performance": { zh: "按效果付费", en: "Performance-Based" },
  "marketing.howItWorks.title": { zh: "如何运作", en: "How It Works" },
  "marketing.howItWorks.subtitle": { zh: "三个简单步骤，解锁创作者驱动的游戏增长", en: "Three simple steps to unlock creator-driven growth for your game" },
  "marketing.howItWorks.step": { zh: "步骤", en: "Step" },
  "marketing.howItWorks.step1.title": { zh: "对接", en: "Connect" },
  "marketing.howItWorks.step1.desc": { zh: "我们为您的游戏匹配最合适的欧美创作者，精准触达目标玩家群体。", en: "We match your game with the right Western creators who resonate with your target audience." },
  "marketing.howItWorks.step2.title": { zh: "推广", en: "Create" },
  "marketing.howItWorks.step2.desc": { zh: "创作者通过专属推广码和原创内容，在社区中真实推广您的游戏。", en: "Creators promote your game with unique promo codes, authentic content, and engaged communities." },
  "marketing.howItWorks.step3.title": { zh: "转化", en: "Convert" },
  "marketing.howItWorks.step3.desc": { zh: "实时追踪销售归因、玩家行为和投资回报率，数据驱动优化。", en: "Track sales attribution, player behavior, and ROI in real-time through our comprehensive dashboard." },
  "marketing.features.title": { zh: "核心功能", en: "Key Features" },
  "marketing.features.subtitle": { zh: "运营成功的创作者营销活动所需的一切", en: "Everything you need to run successful creator marketing campaigns" },
  "marketing.features.performance.title": { zh: "按效果付费", en: "Performance-Based Marketing" },
  "marketing.features.performance.desc": { zh: "只为实际转化付费。KOC带来的每一笔销售都可追踪归因。", en: "Only pay for results. Every sale driven by KOCs is tracked and attributed." },
  "marketing.features.matching.title": { zh: "KOC智能匹配", en: "Creator Matching" },
  "marketing.features.matching.desc": { zh: "根据游戏品类和目标受众，智能匹配最合适的欧美创作者。", en: "AI-powered KOC matching finds the perfect creators for your game genre and target demographic." },
  "marketing.features.analytics.title": { zh: "实时数据分析", en: "Real-Time Analytics" },
  "marketing.features.analytics.desc": { zh: "追踪ROAS、LTV、转化率和玩家行为，全方位数据看板。", en: "Track ROAS, LTV, conversion rates, and player behavior with our comprehensive analytics suite." },
  "marketing.features.campaign.title": { zh: "活动管理", en: "Campaign Management" },
  "marketing.features.campaign.desc": { zh: "轻松运营季节性活动、限时促销和创作者联动推广。", en: "Run seasonal promotions, limited-time events, and coordinated creator campaigns with ease." },
  "marketing.features.payment.title": { zh: "全球支付", en: "Global Payments" },
  "marketing.features.payment.desc": { zh: "我们处理全球创作者的佣金结算，支持多币种和多平台。", en: "Handle creator payouts worldwide. We manage payment logistics across currencies and platforms." },
  "marketing.features.bilingual.title": { zh: "双语支持", en: "Bilingual Support" },
  "marketing.features.bilingual.desc": { zh: "中英双语客服团队，确保您的团队与欧美创作者无缝沟通。", en: "Chinese + English support ensures seamless communication between your team and Western creators." },
  "marketing.trusted": { zh: "合作伙伴", en: "Trusted Partners" },
  "marketing.cta.title": { zh: "准备好提升您的游戏收入了吗？", en: "Ready to Grow Your Game Revenue?" },
  "marketing.cta.subtitle": { zh: "加入字节跳动、万代南梦宫等领先厂商，利用1,000+欧美KOC创作者触达数百万玩家。", en: "Join ByteDance, Bandai Namco and other leading publishers using our 1,000+ Western KOC creators to reach millions of players." },
  "marketing.footer.product": { zh: "产品", en: "Product" },
  "marketing.footer.company": { zh: "公司", en: "Company" },
  "marketing.footer.legal": { zh: "法律", en: "Legal" },
  "marketing.footer.desc": { zh: "面向游戏厂商的创作者驱动营销平台，助力游戏出海。", en: "Creator-driven marketing platform for game publishers expanding to Western markets." },
  "marketing.footer.privacy": { zh: "隐私政策", en: "Privacy Policy" },
  "marketing.footer.terms": { zh: "服务条款", en: "Terms of Service" },
  "marketing.footer.copyright": { zh: "Plus Platform. 版权所有。", en: "Plus Platform. All rights reserved." },
  "marketing.footer.about": { zh: "关于我们", en: "About Us" },
  "marketing.footer.contact": { zh: "联系我们", en: "Contact Us" },

  // ========== About ==========
  "about.hero.title": { zh: "关于 Aplus Japan", en: "About Aplus Japan" },
  "about.hero.subtitle": { zh: "连接世界，分享快乐——我们是全球游戏发行与创作者营销的桥梁。", en: "Bridging the world, connecting players, sharing joy — your partner in global game publishing and creator marketing." },
  "about.company.title": { zh: "公司简介", en: "Company Overview" },
  "about.company.desc": {
    zh: "A PLUS JAPAN（Aplus Japan）成立于2019年，总部位于东京，是一家专注于游戏全球发行与IP运营的公司。我们的业务涵盖游戏策划与开发、全球发行运营、动漫IP授权与衍生品企划等领域。通过在东京、上海和新加坡的多地团队，我们致力于为亚洲优质游戏内容搭建通向全球市场的桥梁。",
    en: "A PLUS JAPAN was founded in 2019 and headquartered in Tokyo. We specialize in global game publishing, IP licensing, and content operations. Our business spans game planning & development, worldwide distribution, anime program licensing, and character goods production. With teams across Tokyo, Shanghai, and Singapore, we bridge Asian game content to global markets.",
  },
  "about.why.title": { zh: "为什么选择 Plus 平台", en: "Why Plus Platform" },
  "about.why.desc": {
    zh: "基于Aplus Japan多年的全球游戏发行经验，Plus平台整合了我们在内容资源、用户获取和变现方面的核心能力，为中国游戏出海厂商提供一站式KOC创作者营销解决方案。",
    en: "Built on Aplus Japan's years of global game publishing expertise, Plus Platform integrates our core capabilities in content resources, user acquisition, and monetization to provide Chinese game publishers with a one-stop KOC creator marketing solution.",
  },
  "about.stats.founded": { zh: "成立于", en: "Founded" },
  "about.stats.offices": { zh: "全球办公室", en: "Global Offices" },
  "about.stats.kocs": { zh: "KOC创作者资源", en: "KOC Creators" },
  "about.stats.games": { zh: "已发行游戏", en: "Games Published" },
  "about.offices.title": { zh: "全球布局", en: "Global Presence" },
  "about.offices.tokyo": { zh: "东京（总部）", en: "Tokyo (HQ)" },
  "about.offices.tokyoAddr": { zh: "港区虎之门1-23-1 虎之门之丘森大厦 8F", en: "Toranomon Hills Mori Tower 8F, 1-23-1 Toranomon, Minato-ku" },
  "about.offices.shanghai": { zh: "上海", en: "Shanghai" },
  "about.offices.shanghaiAddr": { zh: "静安区南京西路688号", en: "No. 688 West Nanjing Road, Jing'an District" },
  "about.offices.singapore": { zh: "新加坡", en: "Singapore" },
  "about.offices.singaporeAddr": { zh: "东南亚业务运营中心", en: "Southeast Asia Operations Hub" },
  "about.games.title": { zh: "发行作品", en: "Published Titles" },
  "about.partners.title": { zh: "合作伙伴", en: "Partners" },

  // ========== Pricing ==========
  "pricing.hero.title": { zh: "简单透明的合作模式", en: "Simple, Transparent Partnership" },
  "pricing.hero.subtitle": { zh: "按效果付费，为实际成果投资。没有隐藏费用，没有长期合约。", en: "Pay for results and invest in actual outcomes. No hidden fees, no long-term contracts." },
  "pricing.koc.label": { zh: "KOC驱动付费", en: "KOC-Driven Monetization" },
  "pricing.koc.title": { zh: "提振游戏内购", en: "Boost In-Game Purchases" },
  "pricing.koc.subtitle": { zh: "通过KOC推广码驱动玩家付费转化", en: "Drive player spending through KOC promo codes" },
  "pricing.koc.items": {
    zh: ["KOC通过专属推广码为游戏带来真实付费玩家", "每一笔销售都可追踪归因至具体创作者", "免费玩家转付费、流失玩家召回双重效果", "创作者真实推荐，转化率远超传统广告", "零风险模式：没有销售就没有费用", "实时销售数据看板，随时掌握效果"],
    en: ["KOCs drive real paying players through unique promo codes", "Every sale is tracked and attributed to specific creators", "Convert free players and reactivate lapsed ones", "Authentic creator recommendations outperform traditional ads", "Zero risk: no sales, no fees", "Real-time sales dashboard for instant visibility"],
  },
  "pricing.cps.label": { zh: "销售佣金分成", en: "Sales Commission" },
  "pricing.cps.title": { zh: "CPS 佣金模式", en: "CPS Commission Model" },
  "pricing.cps.subtitle": { zh: "基于KOC带来的实际销售额按比例分成", en: "Revenue share based on actual creator-attributed sales" },
  "pricing.cps.items": {
    zh: ["只为KOC带来的真实销售付费", "通过推广码精准归因每笔交易", "实时追踪与数据报表", "透明的转化数据", "无最低消费要求", "按月结算"],
    en: ["Only pay for actual creator-driven sales", "Precise attribution via unique promo codes", "Real-time tracking and reporting", "Transparent conversion data", "No minimum spend required", "Monthly settlement cycle"],
  },
  "pricing.compare.title": { zh: "Plus 对比其他方案", en: "How Plus Compares" },
  "pricing.compare.subtitle": { zh: "了解为什么按效果付费的KOC营销优于传统方案", en: "See why performance-based KOC marketing outperforms traditional approaches" },
  "pricing.compare.feature": { zh: "对比项", en: "Feature" },
  "pricing.compare.plus": "Plus",
  "pricing.compare.traditional": { zh: "传统KOL投放", en: "Traditional Influencer" },
  "pricing.compare.diy": { zh: "自建团队", en: "DIY" },
  "pricing.faq.title": { zh: "常见问题", en: "Frequently Asked Questions" },
  "pricing.cta.title": { zh: "准备开始了吗？", en: "Ready to Get Started?" },
  "pricing.cta.subtitle": { zh: "预约演示，了解Plus如何为您的游戏驱动增长。", en: "Schedule a demo to see how Plus can drive growth for your game." },

  // ========== Dashboard ==========
  "dashboard.title": { zh: "控制台", en: "Dashboard" },
  "dashboard.subtitle": { zh: "创作者营销效果概览", en: "Overview of your creator marketing performance" },
  "dashboard.nav.overview": { zh: "概览", en: "Overview" },
  "dashboard.nav.analytics": { zh: "数据分析", en: "Analytics" },
  "dashboard.nav.sales": { zh: "销售数据", en: "Sales" },
  "dashboard.nav.content": { zh: "内容洞察", en: "Content" },
  "dashboard.nav.creators": { zh: "创作者", en: "Creators" },
  "dashboard.nav.creatorList": { zh: "创作者列表", en: "Creator List" },
  "dashboard.nav.programs": { zh: "推广项目", en: "Programs" },
  "dashboard.nav.campaigns": { zh: "营销活动", en: "Campaigns" },
  "dashboard.nav.payments": { zh: "支付账单", en: "Payments" },
  "dashboard.nav.settings": { zh: "设置", en: "Settings" },
  "dashboard.metrics.revenue": { zh: "总收入", en: "Total Revenue" },
  "dashboard.metrics.creators": { zh: "活跃创作者", en: "Active Creators" },
  "dashboard.metrics.conversion": { zh: "免费玩家转化", en: "Free Player Conversion" },
  "dashboard.metrics.reactivation": { zh: "玩家召回", en: "Player Reactivation" },
  "dashboard.metrics.lifetime": { zh: "累计总收入", en: "Lifetime gross revenue" },
  "dashboard.metrics.allPrograms": { zh: "全部项目", en: "Across all programs" },
  "dashboard.metrics.conversions": { zh: "次转化", en: "total conversions" },
  "dashboard.metrics.reactivated": { zh: "名召回玩家", en: "reactivated players" },
  "dashboard.chart.revenue30d": { zh: "收入（近30天）", en: "Revenue (Last 30 Days)" },
  "dashboard.chart.grossRevenue": { zh: "总收入", en: "Gross Revenue" },
  "dashboard.chart.netRevenue": { zh: "净收入", en: "Net Revenue" },
  "dashboard.topCreators": { zh: "Top 5 创作者", en: "Top 5 Creators" },
  "dashboard.recentSales": { zh: "近期销售摘要", en: "Recent Sales Summary" },
  "dashboard.table.rank": { zh: "排名", en: "Rank" },
  "dashboard.table.creator": { zh: "创作者", en: "Creator" },
  "dashboard.table.sales": { zh: "销售额", en: "Sales" },
  "dashboard.table.earnings": { zh: "收益", en: "Earnings" },
  "dashboard.table.sku": { zh: "商品", en: "SKU" },
  "dashboard.table.units": { zh: "数量", en: "Units" },
  "dashboard.table.gross": { zh: "总收入", en: "Gross" },
  "dashboard.noData": { zh: "暂无数据", en: "No data yet" },
  "dashboard.noDataDesc": { zh: "当您的推广项目开始运行后，数据将在此显示。", en: "Data will appear here once your programs are active." },

  // ========== Sales Analytics ==========
  "sales.title": { zh: "销售分析", en: "Sales Analytics" },
  "sales.subtitle": { zh: "追踪收入、绩效指标和创作者收益", en: "Track revenue, performance metrics, and creator earnings" },
  "sales.snapshot": { zh: "收益概览", en: "Earnings Snapshot" },
  "sales.last24h": { zh: "最近24小时", en: "Last 24 Hours" },
  "sales.last7d": { zh: "最近7天", en: "Last 7 Days" },
  "sales.last30d": { zh: "最近30天", en: "Last 30 Days" },
  "sales.last90d": { zh: "最近90天", en: "Last 90 Days" },
  "sales.sinceLastPayment": { zh: "上次结算后", en: "Since Last Payment" },
  "sales.lifetime": { zh: "累计", en: "Lifetime" },
  "sales.allTime": { zh: "全部", en: "All Time" },
  "sales.net": { zh: "净收入", en: "Net" },
  "sales.performance": { zh: "绩效指标", en: "Performance Metrics" },
  "sales.freeConversion": { zh: "免费玩家转化率", en: "Free Player Conversion" },
  "sales.playerReactivation": { zh: "玩家召回率", en: "Player Reactivation" },
  "sales.roas": "ROAS",
  "sales.avgLTV": { zh: "平均LTV", en: "Avg LTV" },
  "sales.payingRate": { zh: "付费率", en: "Paying Rate" },
  "sales.topCreators": { zh: "Top 创作者", en: "Top Creators" },
  "sales.history": { zh: "销售记录", en: "Sales History" },
  "sales.platforms": { zh: "平台", en: "Platforms" },
  "sales.unitsSold": { zh: "售出数量", en: "Units Sold" },
  "sales.grossRevenue": { zh: "总收入", en: "Gross Revenue" },
  "sales.netRevenue": { zh: "净收入", en: "Net Revenue" },

  // ========== Content ==========
  "content.title": { zh: "内容洞察", en: "Content Insights" },
  "content.subtitle": { zh: "追踪创作者在各平台的内容表现", en: "Track creator content performance across platforms" },
  "content.totalVideos": { zh: "总视频数", en: "Total Videos" },
  "content.totalViews": { zh: "总播放量", en: "Total Views" },
  "content.totalLikes": { zh: "总点赞", en: "Total Likes" },
  "content.linkedRevenue": { zh: "关联收入", en: "Linked Revenue" },
  "content.allPlatforms": { zh: "全部平台", en: "All Platforms" },
  "content.searchContent": { zh: "搜索内容...", en: "Search content..." },
  "content.table.creator": { zh: "创作者", en: "Creator" },
  "content.table.platform": { zh: "平台", en: "Platform" },
  "content.table.title": { zh: "标题", en: "Title" },
  "content.table.views": { zh: "播放量", en: "Views" },
  "content.table.likes": { zh: "点赞", en: "Likes" },
  "content.table.comments": { zh: "评论", en: "Comments" },
  "content.table.revenue": { zh: "关联收入", en: "Revenue" },
  "content.table.published": { zh: "发布时间", en: "Published" },

  // ========== Creators ==========
  "creators.title": { zh: "创作者管理", en: "Creator Management" },
  "creators.subtitle": { zh: "管理KOC创作者及其表现", en: "Manage your KOC creators and their performance" },
  "creators.invite": { zh: "邀请创作者", en: "Invite Creator" },
  "creators.search": { zh: "搜索创作者...", en: "Search creators..." },
  "creators.table.name": { zh: "创作者", en: "Creator" },
  "creators.table.platforms": { zh: "平台", en: "Platforms" },
  "creators.table.followers": { zh: "粉丝数", en: "Followers" },
  "creators.table.region": { zh: "地区", en: "Region" },
  "creators.table.language": { zh: "语言", en: "Language" },
  "creators.table.earnings": { zh: "收益", en: "Earnings" },
  "creators.approved": { zh: "已通过", en: "Approved" },
  "creators.pending": { zh: "待审核", en: "Pending" },
  "creators.rejected": { zh: "已拒绝", en: "Rejected" },

  // ========== Programs ==========
  "programs.title": { zh: "推广项目", en: "Creator Programs" },
  "programs.subtitle": { zh: "管理各游戏的创作者推广项目", en: "Manage creator programs for each game" },
  "programs.add": { zh: "新增推广项目", en: "Add Creator Program" },
  "programs.table.game": { zh: "游戏", en: "Game" },
  "programs.table.commission": { zh: "佣金比例", en: "Commission Rate" },
  "programs.table.creators": { zh: "活跃创作者", en: "Active Creators" },
  "programs.table.totalSales": { zh: "总销售额", en: "Total Sales" },
  "programs.table.created": { zh: "创建时间", en: "Created" },

  // ========== Campaigns ==========
  "campaigns.title": { zh: "营销活动", en: "Campaigns" },
  "campaigns.subtitle": { zh: "管理推广活动和季节性营销事件", en: "Manage promotional campaigns and seasonal events" },
  "campaigns.new": { zh: "新建活动", en: "New Campaign" },
  "campaigns.all": { zh: "全部活动", en: "All Campaigns" },
  "campaigns.table.campaign": { zh: "活动", en: "Campaign" },
  "campaigns.table.game": { zh: "游戏", en: "Game" },
  "campaigns.table.period": { zh: "活动周期", en: "Period" },
  "campaigns.table.bonus": { zh: "额外佣金", en: "Bonus Rate" },
  "campaigns.table.creators": { zh: "创作者", en: "Creators" },
  "campaigns.table.sales": { zh: "销售额", en: "Sales" },
  "campaigns.active": { zh: "进行中", en: "Active" },
  "campaigns.draft": { zh: "草稿", en: "Draft" },
  "campaigns.ended": { zh: "已结束", en: "Ended" },

  // ========== Payments ==========
  "payments.title": { zh: "支付与账单", en: "Payments & Billing" },
  "payments.subtitle": { zh: "服务费与CPS佣金账单", en: "Service fees and CPS commission billing" },
  "payments.totalPaid": { zh: "已支付总额", en: "Total Paid" },
  "payments.outstanding": { zh: "待支付", en: "Outstanding" },
  "payments.feeStructure": { zh: "费用模式", en: "Fee Structure" },
  "payments.serviceCPS": { zh: "服务费 + CPS佣金", en: "Service Fee + CPS" },
  "payments.history": { zh: "账单记录", en: "Billing History" },
  "payments.table.creatorPayouts": { zh: "创作者佣金", en: "Creator Payouts" },
  "payments.table.serviceFee": { zh: "服务费", en: "Service Fee" },
  "payments.table.cps": { zh: "CPS佣金", en: "CPS" },
  "payments.table.total": { zh: "合计", en: "Total Billed" },

  // ========== Settings ==========
  "settings.title": { zh: "设置", en: "Settings" },
  "settings.subtitle": { zh: "管理账户和项目设置", en: "Manage your account and program settings" },
  "settings.general": { zh: "通用", en: "General" },
  "settings.apiKeys": { zh: "API密钥", en: "API Keys" },
  "settings.team": { zh: "团队", en: "Team" },
  "settings.company": { zh: "公司", en: "Company" },
  "settings.notifications": { zh: "通知偏好", en: "Notification Preferences" },
  "settings.generateKey": { zh: "生成密钥", en: "Generate" },
  "settings.existingKeys": { zh: "已有密钥", en: "Existing Keys" },
  "settings.teamMembers": { zh: "团队成员", en: "Team Members" },
  "settings.inviteMember": { zh: "邀请成员", en: "Invite Member" },
  "settings.companyInfo": { zh: "公司信息", en: "Company Information" },
  "settings.companyName": { zh: "公司名称", en: "Company Name" },
  "settings.website": { zh: "官网", en: "Website" },
  "settings.contactPerson": { zh: "联系人", en: "Contact Person" },
  "settings.industry": { zh: "行业", en: "Industry" },
  "settings.saveChanges": { zh: "保存修改", en: "Save Changes" },

  // ========== Creator Portal ==========
  "creator.hub": "Creator Hub",
  "creator.nav.dashboard": { zh: "控制台", en: "Dashboard" },
  "creator.nav.earnings": { zh: "我的收益", en: "My Earnings" },
  "creator.nav.codes": { zh: "推广码", en: "Promo Codes" },
  "creator.nav.programs": { zh: "浏览项目", en: "Browse Programs" },
  "creator.nav.content": { zh: "内容管理", en: "Content" },
  "creator.nav.payouts": { zh: "提现记录", en: "Payouts" },
  "creator.nav.settings": { zh: "设置", en: "Settings" },
  "creator.welcome": { zh: "欢迎回来！", en: "Welcome back!" },
  "creator.welcomeDesc": { zh: "以下是您的推广码表现概览。", en: "Here's how your creator codes are performing." },
  "creator.totalEarnings": { zh: "总收益", en: "Total Earnings" },
  "creator.thisMonth": { zh: "本月收益", en: "This Month" },
  "creator.pendingEarnings": { zh: "待结算", en: "Pending Earnings" },
  "creator.activeCodes": { zh: "活跃推广码", en: "Active Codes" },
  "creator.earningsTrend": { zh: "收益趋势（近14天）", en: "Earnings Trend (Last 14 Days)" },
  "creator.recentEarnings": { zh: "最近收益", en: "Recent Earnings" },
  "creator.viewAll": { zh: "查看全部", en: "View All" },
  "creator.quickActions": { zh: "快捷操作", en: "Quick Actions" },
  "creator.viewCodes": { zh: "查看推广码", en: "View My Codes" },
  "creator.viewCodesDesc": { zh: "管理和分享您的推广码", en: "Manage and share your promo codes" },
  "creator.browsePrograms": { zh: "浏览项目", en: "Browse Programs" },
  "creator.browseProgramsDesc": { zh: "发现更多可推广的游戏", en: "Discover new games to promote" },

  // ========== Auth ==========
  "auth.welcomeBack": { zh: "欢迎回来", en: "Welcome Back" },
  "auth.signIn": { zh: "登录", en: "Sign In" },
  "auth.signInDesc": { zh: "登录您的账户", en: "Sign in to your account" },
  "auth.publisher": { zh: "厂商", en: "Publisher" },
  "auth.creator": { zh: "创作者", en: "Creator" },
  "auth.email": { zh: "邮箱", en: "Email" },
  "auth.password": { zh: "密码", en: "Password" },
  "auth.createPublisher": { zh: "创建厂商账户", en: "Create Publisher Account" },
  "auth.joinCreator": { zh: "注册为创作者", en: "Join as Creator" },
  "auth.hasAccount": { zh: "已有账户？登录", en: "Already have an account? Sign in" },
  "auth.registerPublisher": { zh: "创建厂商账户", en: "Create Publisher Account" },
  "auth.registerPublisherDesc": { zh: "开始用创作者营销驱动游戏增长", en: "Start growing your game with creator marketing" },
  "auth.companyName": { zh: "公司名称", en: "Company Name" },
  "auth.yourName": { zh: "您的姓名", en: "Your Name" },
  "auth.registerCreator": { zh: "注册为创作者", en: "Join as Creator" },
  "auth.registerCreatorDesc": { zh: "推广游戏并赚取佣金", en: "Promote games and earn commissions" },
  "auth.displayName": { zh: "展示名称", en: "Display Name" },
  "auth.platform": { zh: "主要平台", en: "Primary Platform" },
  "auth.channelUrl": { zh: "频道链接", en: "Channel URL" },
  "auth.language": { zh: "语言", en: "Language" },
  "auth.region": { zh: "地区", en: "Region" },
  "auth.bio": { zh: "简介", en: "Bio" },
  "auth.isCreator": { zh: "我是创作者？在这里注册", en: "Are you a creator? Register here" },
  "auth.isPublisher": { zh: "我是厂商？在这里注册", en: "Register as a Publisher instead" },
  "auth.checkEmail": { zh: "注册成功！请查看邮箱确认账户后登录。", en: "Registration successful! Please check your email to confirm your account." },
  "auth.logout": { zh: "退出登录", en: "Sign Out" },
  "auth.googleSignIn": { zh: "使用 Google 登录", en: "Sign in with Google" },
  "auth.googleSignUp": { zh: "使用 Google 注册", en: "Sign up with Google" },
  "auth.or": { zh: "或", en: "OR" },

  // ========== Contact ==========
  "contact.title": { zh: "联系我们", en: "Get in Touch" },
  "contact.subtitle": { zh: "预约演示，了解Plus如何帮助您的游戏在欧美市场实现增长。", en: "Schedule a demo to see how Plus can help grow your game in Western markets." },
  "contact.form.title": { zh: "预约演示", en: "Request a Demo" },
  "contact.form.company": { zh: "公司名称", en: "Company Name" },
  "contact.form.person": { zh: "联系人", en: "Contact Person" },
  "contact.form.email": { zh: "邮箱", en: "Email" },
  "contact.form.game": { zh: "游戏名称", en: "Game Title" },
  "contact.form.budget": { zh: "预计月度预算", en: "Expected Monthly Budget" },
  "contact.form.message": { zh: "留言", en: "Message" },
  "contact.form.submit": { zh: "提交申请", en: "Submit Request" },
  "contact.expect.title": { zh: "提交后", en: "What to Expect" },
  "contact.expect.1": { zh: "我们将在24小时内回复", en: "We'll respond within 24 hours" },
  "contact.expect.2": { zh: "30分钟初步沟通了解您的需求", en: "30-minute intro call to understand your needs" },
  "contact.expect.3": { zh: "根据您的游戏定制方案", en: "Customized proposal based on your game" },
  "contact.direct": { zh: "直接联系我们", en: "Contact Us Directly" },
  "contact.budget.<5k": { zh: "5,000 美元以下", en: "Under $5,000" },
  "contact.budget.5k-10k": { zh: "$5,000 - $10,000", en: "$5,000 - $10,000" },
  "contact.budget.10k-25k": { zh: "$10,000 - $25,000", en: "$10,000 - $25,000" },
  "contact.budget.25k+": { zh: "$25,000 以上", en: "$25,000+" },
  "contact.office.title": { zh: "办公地点", en: "Office Locations" },
  "contact.office.tokyo": { zh: "东京总部", en: "Tokyo HQ" },
  "contact.office.tokyoAddr": { zh: "港区虎之门1-23-1\n虎之门之丘森大厦 8F", en: "Toranomon Hills Mori Tower 8F\n1-23-1 Toranomon, Minato-ku, Tokyo" },
  "contact.office.shanghai": { zh: "上海办公室", en: "Shanghai Office" },
  "contact.office.shanghaiAddr": { zh: "静安区南京西路688号", en: "No. 688 West Nanjing Road, Jing'an District" },

  // ========== Admin ==========
  "admin.title": { zh: "管理后台", en: "Admin Dashboard" },
  "admin.subtitle": { zh: "平台全局概览", en: "Platform-wide overview" },
  "admin.nav.dashboard": { zh: "控制台", en: "Dashboard" },
  "admin.nav.clients": { zh: "客户", en: "Clients" },
  "admin.nav.creators": { zh: "创作者", en: "Creators" },
  "admin.nav.billing": { zh: "账单", en: "Billing" },
  "admin.exit": { zh: "退出管理", en: "Exit Admin" },
  "admin.totalClients": { zh: "总客户数", en: "Total Clients" },
  "admin.activeClients": { zh: "活跃客户", en: "Active Clients" },
  "admin.totalCreators": { zh: "总创作者", en: "Total Creators" },
  "admin.pendingReview": { zh: "待审核", en: "pending review" },
  "admin.approvedCreators": { zh: "已通过创作者", en: "Approved Creators" },
  "admin.rejected": { zh: "已拒绝", en: "rejected" },
  "admin.monthlyRevenue": { zh: "本月收入", en: "Monthly Revenue" },
  "admin.totalServiceFees": { zh: "累计服务费", en: "Total Service Fees" },
  "admin.totalCPS": { zh: "累计CPS收入", en: "Total CPS Earned" },
  "admin.clients.title": { zh: "客户管理", en: "Client Management" },
  "admin.clients.subtitle": { zh: "管理平台上的所有厂商客户", en: "Manage all publisher clients on the platform" },
  "admin.creators.title": { zh: "创作者管理", en: "Creator Management" },
  "admin.creators.subtitle": { zh: "审核和管理所有创作者", en: "Review and manage all creators on the platform" },
  "admin.billing.title": { zh: "账单管理", en: "Billing Management" },
  "admin.billing.subtitle": { zh: "服务费与CPS佣金追踪", en: "Service fees and CPS commission tracking" },
  "admin.approve": { zh: "通过", en: "Approve" },
  "admin.reject": { zh: "拒绝", en: "Reject" },
} as const;

type TranslationKey = keyof typeof translations;
type TranslationValue = string | { zh: string; en: string } | { zh: readonly string[]; en: readonly string[] };

interface I18nContextType {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
  tArray: (key: string) => string[];
}

const I18nContext = createContext<I18nContextType>({
  locale: "zh",
  setLocale: () => {},
  t: (key: string) => key,
  tArray: (key: string) => [],
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("zh");

  const t = (key: string): string => {
    const val = (translations as Record<string, TranslationValue>)[key];
    if (!val) return key;
    if (typeof val === "string") return val;
    if (Array.isArray((val as Record<string, unknown>)[locale])) return "";
    return (val as Record<string, string>)[locale] || key;
  };

  const tArray = (key: string): string[] => {
    const val = (translations as Record<string, TranslationValue>)[key];
    if (!val) return [];
    if (typeof val === "string") return [val];
    const localeVal = (val as Record<string, unknown>)[locale];
    if (Array.isArray(localeVal)) return localeVal as string[];
    return [];
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t, tArray }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, t } = useI18n();
  return (
    <select
      value={locale}
      onChange={(e) => setLocale(e.target.value as Locale)}
      className={`text-xs border rounded px-2 py-1 bg-transparent cursor-pointer ${className || ""}`}
    >
      <option value="zh">中文</option>
      <option value="en">EN</option>
    </select>
  );
}
