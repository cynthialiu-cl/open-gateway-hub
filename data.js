// GSMA Open Gateway 情报站 - 数据文件
// 数据来源: GSMA 官网、CAMARA/Linux Foundation、5GWorldPro、运营商财报/公告、监管机构等
// 更新方式: GitHub Actions 每日 10:00 (UTC+8) 自动抓取并部署
// 历史新闻保留: 新动态追加到列表顶部，不删除旧数据
var APP_DATA = {
  meta: {
    version: "2027-01-02",
    lastUpdate: "2027-01-02 18:59",
    updateSchedule: "GitHub Actions 每日 10:00 自动抓取",
    newsCount: 99,
    operatorCount: 86,
    apiCount: 36,
    commercialApiCount: 20,
    marketCount: 65,
    channelPartners: 79,
    dataNote: "H1 2026 渠道合作伙伴 77 家，8 月最新 79 家(含 IBM + Codec)；CAMARA 生态 36 个认证 API(含 Beta)，本站追踪 22 个(20 Stable / 2 Beta)，20 个已有商用部署",
    baseline: "GSMA Open Gateway + CAMARA + TM Forum",
    dataSources: {
      gsma: {name:"GSMA 官网",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/"},
      camara: {name:"CAMARA / Linux Foundation",url:"https://github.com/camaraproject/"},
      gsmaMap: {name:"GSMA Open Gateway 全球地图",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/open-gateway-api-launches-around-the-world/"},
      camaraAPIs: {name:"CAMARA API 清单",url:"https://camaraproject.org/"},
      fiveGWorldPro: {name:"5GWorldPro",url:"https://5gworldpro.com/blog/2026/08/14/network-apis-and-camara-why-telecoms-api-monetization-push-is-finally-working-in-2026/"},
      apis: {name:"APIs.io Open Gateway",url:"https://apis.io/providers/open-gateway"},
      pyxis: {name:"Pyxis.tech",url:"https://pyxis.tech/open-gateway-when-the-mobile-network-becomes-a-security-layer"},
      einPresswire: {name:"EIN Presswire",url:"https://www.einpresswire.com/article/933906732/blackdice-joins-gsma-open-gateway-as-channel-partner-sharing-ai-powered-cyber-defence-to-the-global-operator-ecosystem"},
      linkedin: {name:"GSMA LinkedIn",url:"https://www.linkedin.com/posts/matteo-di-battista-75584b15b_networkapis-opengateway-fraudprevention-activity-7491400899257556994-uoZW"},
      briefpedia: {name:"Briefpedia",url:"https://briefpedia.org/articles/spark-new-zealand-the-evolution-from-telecom-to-digital-services"},
      chinaTechWire: {name:"China Tech Wire",url:"https://telbb.com/2026/08/china-telecom-debuts-world-s-first-iot-security-api-on-gsma"},
      cnii: {name:"中国工信新闻网",url:"https://www.cnii.com.cn/rmydb/202608/t20260820_755729.html"},
      baidu: {name:"百度百科",url:"https://baike.baidu.com/item/GSMA Open Gateway/64211582"},
      u2opia: {name:"U2opia",url:"https://www.u2opia.com/blog/what-is-silent-network-authentication"}
    }
  },
  // M1: 行业动态
  news: [

    {date:"2026-12-27",cat:"vendor",catName:"运营商",vendor:"PLDT/Smart",title:"PLDT Enterprise SmartSafe SilentAccess 免 OTP 静默号码验证扩展支持 Wi-Fi 等互联网连接, Smart 的 Number Verification API v2.1.0 获 GSMA Open Gateway 认证",source:"YugaTech",region:"亚洲",url:"https://www.yugatech.com/news/pldt-s-otp-free-login-check-now-works-over-wi-fi-too",sourceUrl:"https://www.yugatech.com/news/pldt-s-otp-free-login-check-now-works-over-wi-fi-too",summary:"PLDT Enterprise 升级 SmartSafe SilentAccess——面向银行/电子钱包/在线卖家的短信 OTP 网络级替代方案: 此前静默号码验证仅能在移动数据下完成, 现扩展支持 Wi-Fi 及其他互联网连接(解决弱信号下收不到验证码的场景); 升级基于符合 GSMA 与 CAMARA 标准的新版 Number Verification API, PLDT 无线子公司 Smart 已为该 API v2.1.0 取得 GSMA Open Gateway 认证(覆盖菲律宾市场); 应用场景聚焦注册登录/高额转账/账户找回, 无需用户切换到短信应用复制六位验证码, 也消除了验证码被诈骗分子截取或诱骗索取的风险; 该功能仅对已集成 API 的应用生效, 用户无法自行开启, SmartSafe 原有全部功能保留。"},
    {date:"2026-12-22",cat:"vendor",catName:"运营商",vendor:"Tune Talk",title:"Tune Talk Number Verification API 在马来西亚商用开放: 经 GSMA Open Gateway 认证, 经诺基亚 Network as Code 平台交付并接入 Bridge Alliance BAEx, 替代短信 OTP",source:"Telecompaper",region:"亚洲",url:"https://www.telecompaper.com/news/tune-talk-makes-number-verification-api-available-to-malaysian-enterprises-following-gsma-certification--1592665",sourceUrl:"https://www.telecompaper.com/news/tune-talk-makes-number-verification-api-available-to-malaysian-enterprises-following-gsma-certification--1592665",summary:"马来西亚运营商 Tune Talk 宣布 Number Verification API 对企业与开发者商用开放, 此前已通过 GSMA Open Gateway 框架认证: 经独立验证符合 GSMA Open Gateway 与 CAMARA 标准(Number Verification API v2.1.0 及 Security and Interoperability Profile r3.3); 面向银行/金融科技公司/电子钱包/数字平台, 经运营商网络侧静默核验用户手机号, 作为短信 OTP 的替代(降低验证码截取与钓鱼攻击风险), 场景为数字账户注册/银行 App 登录/电子钱包交易确认; 技术经诺基亚 Network as Code 平台交付, 并已接入 Bridge Alliance API Exchange(BAEx), 企业经单一统一集成即可触达马来西亚移动用户; CTO Jay Pandey 表示其基于 AWS 的云原生核心网可将复杂网络信号转化为应用开发者可直接使用的积木式能力; 公司计划进一步扩展 GSMA Open Gateway API 组合(身份保护/反欺诈/客户体验方向)。日期核验: Telecompaper 页标注 MALAYSIA 22 DEC, Pokde/Lowyat/MSN 多源 12-21~12-24 印证; 属 12-19~12-28 无执行日缺口内漏抓项, 本次补录。"},
    {date:"2026-12-18",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"GSMA 年终回顾: Number Verification 网络 API 2026 年获约 70 国需求、约 30 个反欺诈案例, v2 版经 TS.43 令牌打通 Wi-Fi 静默验证",source:"GSMA 官网博客",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma_resources/beyond-otp-silent-number-verification-digital-trust/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma_resources/beyond-otp-silent-number-verification-digital-trust/",summary:"GSMA 业务拓展经理 Shweta Rana 发布 2026 年终回顾, 聚焦从短信 OTP 转向网络侧静默验证的行业转变: 无验证码可截取、流程摩擦更低、转化更高, 银行与金融科技公司可同时获得更强安全与更好体验; 关键数字 — 2026 年 Number Verification 网络 API 收到约 70 个国家的明确需求记录(见 GSMA Fusion Statement of Requirements 与企业网络 API 需求地图), 反欺诈与身份认证案例研究累计约 30 个; 监管驱动方面, 阿联酋/印度/菲律宾/新加坡/马来西亚等市场的金融监管正提高强认证要求, 网络验证因依赖 SIM 与运营商网络而更契合监管方向; 技术演进方面, Number Verification v2 新增基于 GSMA TS.43 临时令牌的 SIM 侧认证(支持 CIBA 或 JWT-bearer 流程), 使静默验证突破 v1.x 必须活跃蜂窝数据连接的限制, 在家庭/公共 Wi-Fi 下同样可用, 并援引 Blocksport 案例(德甲篮球队 Telekom Baskets Bonn 球迷经 v2 API 静默认证); 文章呼吁运营商基于 CAMARA 标准对齐提供跨网络一致的静默认证供给(金融科技亦可转向 passkeys 等替代方案), 2027 年愿景是为银行与金融生态构建静默、标准化、可跨市场扩展的数字信任层; 配套发布 GSMA Intelligence 新报告《SMS OTP and network APIs》。日期核验: 原文页面标注 Friday December 18, 2026; 属 12-18 执行日漏抓项, 本次经 GSMA resources 列表页核验补录。"},
    {date:"2026-12-17",cat:"partner",catName:"渠道伙伴",vendor:"GSMA",title:"GSMA 渠道伙伴 2026 年度回顾: 签约 MoU 伙伴 61 家增至 89 家(+46%), Fusion 需求对接产生 180+ 意向, Agentic AI 成新消费驱动",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma_resources/open-gateway-channel-partners-2026-review-2027-outlook/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma_resources/open-gateway-channel-partners-2026-review-2027-outlook/",summary:"GSMA Open Gateway 战略渠道伙伴负责人 Raman Mistry 发布 2026 年度回顾(12 月 17 日): 渠道伙伴生态从年初 61 家签约 MoU 增至 89 家, 增长约 46%, 覆盖全球系统集成商/超大规模云厂商/CPaaS/聚合商/网络开放平台与专业方案商; GSMA Fusion 需求对接目录(Demand Fulfilment Directory)截至 12 月已有 36 家渠道伙伴响应企业需求, 对应 18 份需求声明(SoR)产生超 180 份意向表达(EOI), 覆盖金融服务/身份与反欺诈/航空/汽车/广播/公共安全/无人机等领域; Market View Enablement Map 已有 26 家渠道伙伴提供部署信息, 与 Fusion 需求图、网络 API 供给图共同打通需求-能力-交付三要素; 月度渠道伙伴工作会聚焦 QoD/Number Verification/API 认证/多运营商一致交付, 全年在 MWC 巴塞罗那/印度移动大会/MWC Doha/中国珠海举办区域圆桌; Agentic AI 被定位为网络 API 消费与变现的新驱动: 12 月珠海 GSMA Open Gateway 中国工作组上 7 家组织 20+ 专家评审中国联通牵头的《Network Capability Exposure in the Agentic AI Era》白皮书(CAMARA API+MCP+A2A 协议使 AI 代理接入网络能力), 白皮书与基于 CAMARA Region Device Count API 的救灾演示计划于 MWC 巴塞罗那 2027 发布; 2027 重点是将意向转化为试点、部署与可衡量的商业成果。"},
    {date:"2026-12-16",cat:"partner",catName:"渠道伙伴",vendor:"PAiCore/GSMA",title:"PAiCore 正式加入 GSMA Open Gateway 渠道伙伴计划: 以开源电信信令技术助力 CAMARA 网络 API 生态, 同期已获 3 项认证",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/paicore-technology-gsma-open-gateway-channel-partner/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/paicore-technology-gsma-open-gateway-channel-partner/",summary:"网络 API 平台商 PAiCore Technology 宣布加入 GSMA Open Gateway 渠道伙伴计划(官方公告巴塞罗那 12 月 15 日, GSMA 页面 12 月 16 日发布), 将其源自 2003 年 Mobicents 项目、深耕 20 余年的开源电信信令专长与电信级平台带入标准化 CAMARA 网络 API 生态, 帮助运营商以一致接口开放 Silent Authentication/SIM Swap/匿名化设备位置等能力; 其差异化在于完全开源的技术底座(运营商可自主部署审查, 不受闭源模式约束), 与 GSMA 及 Linux Foundation 通过开源 CAMARA 推动行业的初衷一致; 同期其开源 Network API Gateway 已累计获得 3 项 GSMA Open Gateway 软件产品类认证(Authorization Code 流程): Number Verification v1.0.0(ICM r0.2.1, 12-08 生效)、Number Verification v2.1.0(ICM r3.3, 12-10 生效)与 SimSwap v2.1.0(ICM r3.3, 12-10 生效), 为其八项计划认证 API 中的前两项 API; GSMA 网络负责人 Henry Calvert 表示生态增长依赖跨行业协作, PAiCore 的开源信令与工程专长将助力网络 API 采纳提速。"},
    {date:"2026-12-15",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"GSMA 官宣: Open Gateway 三年投资计划收尾, 网络 API 工作转入 Fusion 与 5G/6G 扩展变现计划 — 300+ 运营商、54 个市场发布、CAMARA 70+ API",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/future-of-network-apis-gsma-open-gateway-fusion",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/future-of-network-apis-gsma-open-gateway-fusion",summary:"GSMA Open Gateway & Fusion 营销总监 Justin Paul 12 月 15 日发文回应业界对「GSMA 三年 Open Gateway 投资计划收尾后是否放弃网络 API」的担忧, 明确 GSMA 承诺不减: 其一, Open Gateway 阶段目标已完成 — 300+ 运营商已可使用网络 API、54 个市场发布、CAMARA 提供 70+ 网络 API、86% 以上运营商已上线一项及以上 API 服务, 行业已从技术采纳曲线的「早期采用者」进入「早期大众」阶段; 其二, 遗产结构保留 — 区域冠军机制、渠道伙伴计划、自动 API 认证流程、部署地图、案例库与开发者沙盒继续作为 GSMA 核心服务, Open Gateway 作为营销项目停止运作, 网络 API 仍将是 2027 年 MWC 巴塞罗那/上海/多哈 Future Network Forum 与 Future Network Summit 的核心议题; 其三, Fusion 计划 2027 年继续并扩大, 聚焦「如何更好触达企业、驱动最终用户采纳」, 企业与渠道伙伴对接将把企业需求侧与运营商供给侧连接, 并作为 GSMA 未来三年 5G/6G 扩展与变现计划的重要组成部分; 文章并预判 AI 代理(Agentic AI)与 MCP 将成为网络 API 的最大消费方, 定位/隐私信任与 SoR 需求声明机制是下一阶段关键抓手。"},
    {date:"2026-12-15",cat:"tech",catName:"技术趋势",vendor:"Mplify/AT&T/GSMA",title:"Mplify 经 GSMA Open Telco AI 向 AT&T OTel 2.5 电信大模型贡献标准材料: Agentic LSO 与 CAMARA API 对齐, 打通固定+移动网络自动化",source:"Mplify 官网",region:"北美",url:"https://www.mplify.net/news/mplify-advances-agentic-lso-with-contribution-to-atts-otel-2-5-part-of-gsma-open-telco-ai",sourceUrl:"https://www.mplify.net/news/mplify-advances-agentic-lso-with-contribution-to-atts-otel-2-5-part-of-gsma-open-telco-ai",summary:"全球 NaaS 联盟 Mplify 12 月 15 日宣布, 经 GSMA Open Telco AI 向 AT&T 电信专用大模型 OTel 2.5 贡献选定标准材料(含基于电信规范的合成问答、技术文档、代码、配置与 schema, 覆盖网络 API、服务架构、运营与性能要求), 支撑 AI 代理自动完成跨提供商的 NaaS 供应链流程(可用性查询、性能协商、报价、下单与交付管理); 其 Agentic LSO 架构与 Agent Blueprints 定义 AI 代理在限定权限与人工监督下使用标准化 LSO API 的方式, NaaS Federation 框架解决跨生态的代理发现、身份与授权信任问题; 该贡献与其既有 GSMA Open Gateway 合作互补 — Mplify LSO 服务编排 API 已与 CAMARA 移动网络 API 对齐, GSMA 网络负责人 Henry Calvert 称双方合作把有线与无线网络能力结合, 支持企业应用跨环境的端到端连接需求; Mplify 将持续为后续 OTel 版本贡献标准知识。"},
    {date:"2026-12-10",cat:"industry",catName:"行业动态",vendor:"PAiCore",title:"PAiCore 通过 GSMA Open Gateway 认证: Number Verification v1.0.0, 为其八项计划认证 API 的首项",source:"PAiCore 官网",region:"全球",url:"https://paicore.tech/news/paicore-technology-is-now-gsma-open-gateway-certified-for-number-verification-v1-0-0/",sourceUrl:"https://paicore.tech/news/paicore-technology-is-now-gsma-open-gateway-certified-for-number-verification-v1-0-0/",summary:"网络 API 平台商 PAiCore Technology 12 月 10 日宣布通过 GSMA Open Gateway Certification Program 的 Number Verification v1.0.0 认证(软件产品类), 证书自 2026 年 12 月 8 日生效, 基于 ICM r0.2.1, 覆盖 POST /verify 与 GET /device-phone-number 两个 API 操作及 Authorization Code 授权流程, 于 PAiCore Lab 完成测试并确认完全符合 Open Gateway 技术规范; 这是其八项计划认证 API 中的第一项, 其余七项为 Silent Authentication、SIM Swap、Location Verification、Location Retrieval、Geofencing Subscriptions、KYC Age Verification 与 OTP SMS; 其 Network API Gateway 复用运营商既有信令基础设施(RADIUS accounting/SS7 MAP/Diameter Sh 做网络侧验证, TS.43 运营商令牌做 SIM 侧验证), 无需替换现有系统, 实现开源可审查且不按调用量收费; 认证价值在于运营商可基于既有信令网向企业提供跨网络一致、可互操作的标准化验证能力。"},
    {date:"2026-12-09",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"GSMA 博客: 信任类网络 API 如何阻断数字欺诈 — 金融服务场景的信任层方法论",source:"GSMA 官网博客",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma_resources/network-apis-fraud-prevention-financial-services/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma_resources/network-apis-fraud-prevention-financial-services/",summary:"GSMA 开放网关团队(Shweta Rana)发文阐述网络 API 在金融服务反欺诈中的信任层定位: 欺诈规模方面, 2024 年英国支付欺诈损失 11.7 亿英镑(UK Finance), 美国消费者报告损失超 125 亿美元、同比增 25%(FTC), AI 合成身份与社工攻击使传统 OTP/密码防线承压; 核心信号为四项 — Number Verification(会话号码与账户持有者注册号码静默比对)、SIM/Device Swap(支付或账户恢复前的关键风险信号)、Device Location(设备是否处于预期区域)、Number Recycle(号码用户是否变更); 新兴趋势是银行将静默 Number Verification 与 SIM Swap 组合, 在转账前触发阶梯式认证(step-up authentication); 对消费者减少 OTP 依赖、对银行提升欺诈检出率与通过率、降低误报与损失; 文章强调网络信号指示风险而非欺诈本身, 须以目的限定、用户同意、数据最小化等隐私设计为前提, 并建议企业从试点验证价值后规模化; 该文是 GSMA 行业系列博客(航空/汽车/媒体娱乐)之一。"},
    {date:"2026-12-09",cat:"vendor",catName:"运营商",vendor:"Sunrise/Aduna",title:"瑞士 Sunrise 联合 Aduna 推出反欺诈网络 API: Number Verification/SIM Swap/KYC Match",source:"Telecompaper",region:"欧洲",url:"https://www.telecompaper.com/news/sunrise-introduces-new-network-apis-in-partnership-with-aduna-to-protect-businesses-against-online-fraud--1591352",sourceUrl:"https://www.telecompaper.com/news/sunrise-introduces-new-network-apis-in-partnership-with-aduna-to-protect-businesses-against-online-fraud--1591352",summary:"瑞士运营商 Sunrise 与网络 API 聚合商 Aduna 合作推出面向企业及其客户的防在线欺诈网络 API 套件, 包括手机号校验(Number Verification)、SIM 卡更换检查(SIM Swap)与身份信息匹配(KYC Match)三项, 支持数字交易与在线签约场景的自动化识别与认证; Aduna 负责将不同移动运营商的标准化接口汇聚为统一接入, Sunrise 为最新一家通过 Aduna 引入 CAMARA 标准网络 API 的欧洲运营商。"},
    {date:"2026-12-09",cat:"tech",catName:"技术趋势",vendor:"TELUS/CAMARA",title:"TELUS 加入 CAMARA 成为 Premier Member: 首家进入 CAMARA 理事会的加拿大运营商",source:"CAMARA 官网",region:"北美",url:"https://camaraproject.org/2026/12/09/telus-joins-camara-as-premier-member-strengthening-north-american-collaboration-on-open-network-apis/",sourceUrl:"https://camaraproject.org/2026/12/09/telus-joins-camara-as-premier-member-strengthening-north-american-collaboration-on-open-network-apis/",summary:"加拿大领先电信科技公司 TELUS 加入 CAMARA 项目成为 Premier Member, 其市场与新兴服务总监 Ryan Tollofson 进入 CAMARA 理事会(Governing Board); TELUS 为首家加入 CAMARA 并进入理事会的加拿大运营商, 标志着 CAMARA 在加拿大及北美的参与进一步扩展; 双方将共同推进全球互操作性(开发者一次集成、随网络覆盖扩展全球部署)与企业采用等优先事项。"},
    {date:"2026-12-09",cat:"industry",catName:"行业动态",vendor:"Orange/Vodafone",title:"Orange Romania 与 Vodafone Romania 联合推出罗马尼亚首个 Open Gateway 服务: Number Verification 2 API",source:"GSMA 官网",region:"欧洲",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/romania-orange-vodafone-work-together/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/romania-orange-vodafone-work-together/",summary:"Orange Romania 与 Vodafone Romania 于 12 月 9 日宣布在罗马尼亚推出符合 CAMARA 标准的 Number Verification 2 API, 为罗马尼亚市场 GSMA Open Gateway 倡议下的首个商用服务; API 支持在蜂窝与 Wi-Fi 连接下由运营商网络直接校验用户手机号, 免去短信 OTP 接收与手动输入环节, 适用于账户注册、登录、账户恢复与敏感交易前的反欺诈校验, 且开源兼容、一次集成可随网络覆盖扩展全球部署; Orange 已在法国、西班牙、波兰规模商用网络 API 并通过 Orange Developer 提供完整 API 目录, 本次加速罗马尼亚推广; 两家运营商表示将以此为基础探索更多 Open Gateway API。"},
    {date:"2026-12-09",cat:"tech",catName:"技术趋势",vendor:"CAMARA",title:"CAMARA Welcomes Telstra as a Premier Member to Advance Global Network API Adoption",source:"CAMARA 官网",region:"全球",url:"https://camaraproject.org/2026/12/09/camara-welcomes-telstra-as-a-premier-member-to-advance-global-network-api-adoption/",sourceUrl:"https://camaraproject.org/2026/12/09/camara-welcomes-telstra-as-a-premier-member-to-advance-global-network-api-adoption/",summary:"CAMARA Welcomes Telstra as a Premier Member to Advance Global Network API Adoption"},
    {date:"2026-12-08",cat:"industry",catName:"行业动态",vendor:"Nokia",title:"Nokia 发布 2026 年度回顾: Network as Code 从演示走向生产, 网络能力开放扩展至 AI 代理",source:"Nokia 官网博客",region:"全球",url:"https://www.nokia.com/blog/2026-recap-from-network-apis-to-programmable-business/",sourceUrl:"https://www.nokia.com/blog/2026-recap-from-network-apis-to-programmable-business/",summary:"Nokia 官方博客回顾 Network as Code/网络 API 平台 2026 年进展: Deutsche Telekom 与 Blocksport 通过 Number Verification(NaC 提供)简化体育应用登录认证, 9 月与数字健康平台 BeeHealthy 达成商用合作(一次知识共享会话加一个工作日即完成 Number Verification 工作实现); 1 月 Globe 扩大合作, 10 月 MEO、NOS、Vodafone 通过 GSMA Open Gateway 与 Network as Code 在葡萄牙商用 Number Verification 与 SIM Swap; 信任建设方面, 8 月 Network as Code 与 API Hub 通过 SOC 2 Type II 认证(安全/可用性/保密性控制), 10 月 Network Exposure Platform 通过 GSMA Open Gateway 认证项目(SIM Swap、Device Swap、Device Location Verification、Device Reachability Status 四个 API 完全符合规范, 采用 CIBA 授权流程); 行业排名方面, ABI Research 连续第二年将 Nokia 评为网络 API 平台(内部暴露)第一(3 月), Juniper Research 11 月再次将其列为『成熟领导者』; Nokia 并表示正将网络能力开放扩展至 AI 代理场景。"},
    {date:"2026-12-04",cat:"industry",catName:"行业动态",vendor:"Claro/Vivo/TIM",title:"巴西三大运营商发布 Mobile DNA 反欺诈方案并计划转为 Open Gateway API",source:"TeleSíntese",region:"拉美",url:"https://telesintese.com.br/claro-vivo-e-tim-criam-mobile-dna-para-detectar-fraudes-em-compras-online/",sourceUrl:"https://telesintese.com.br/claro-vivo-e-tim-criam-mobile-dna-para-detectar-fraudes-em-compras-online/",summary:"巴西三大运营商 Claro、Vivo、TIM 联合开发数字安全方案 Mobile DNA, 于 12 月 4 日圣保罗 Mobimeeting Finance + ID 活动上由 Claro 数据分析负责人 Ageu Dantas 介绍: 方案将手机设备标识(IMEI)与电话线路信息交叉比对, 识别同一智能手机关联的不同号码, 用于电商平台识别新用户批量注册账号滥用优惠券与促销积分的欺诈行为; 方案源自某电商企业的实际需求, 预计将扩展至其他平台; 运营商计划将其转化为 GSMA Open Gateway 体系下的 API 对外开放。"},
    {date:"2026-12-04",cat:"industry",catName:"行业动态",vendor:"CPaaSAA",title:"CPaaSAA 报告: 网络 API 商业化分两步走 — 先把 Number Verification/SIM Swap 规模化卖出, 再推进 QoD 保障连接",source:"CPaaSAA",region:"全球",url:"https://cpaasaa.com/network-apis-job-1-job-2",sourceUrl:"https://cpaasaa.com/network-apis-job-1-job-2",summary:"CPaaSAA 发布《Mobile Network APIs: Signals of Value》报告（Connective Insight 的 Andrew Collinson 撰写）: 运营商网络 API 目录持续拉长（KYC Match、Verified Caller、QoD、位置、设备状态及面向 AI Agent 的新 API）, 但市场碎片化使买家更难决策, 建议分两个阶段推进 — Job 1（当期规模化销售）聚焦信任类信号, Number Verification 与 SIM Swap 需求、证据与交付最强, 是未来 2-3 年最可能产生实质收入的两项 API, KYC Match/Verified Caller 按明确客户需求开发, 过早堆叠新 API 会稀释行业信心、聚焦度与可信度; Job 2（第二阶段）为保障连接（QoD + Connectivity Insights）, 工作现在启动但规模化通常需 18 个月以上, 广播行业已提出需求, 其买家与时间线不同不应与 Job 1 混同叙述; Radisys CTO Adnan Saleem 指出 AI 语音/对话技术正被用于制作更具说服力的电话诈骗, 防御始于 Number Verification/SIM Swap 等基础网络 API; 报告还呼吁业界制定面向 2035 年的网络 API 长期愿景。"},
    {date:"2026-12-03",cat:"tech",catName:"技术趋势",vendor:"CAMARA",title:"CAMARA Welcomes Google as a Premier Member to Advance Open, Interoperable Network APIs",source:"CAMARA 官网",region:"全球",url:"https://camaraproject.org/2026/12/03/camara-welcomes-google-as-a-premier-member-to-advance-open-interoperable-network-apis/",sourceUrl:"https://camaraproject.org/2026/12/03/camara-welcomes-google-as-a-premier-member-to-advance-open-interoperable-network-apis/",summary:"CAMARA Welcomes Google as a Premier Member to Advance Open, Interoperable Network APIs"},
    {date:"2026-12-02",cat:"industry",catName:"行业动态",vendor:"PLDT/Smart、Globe、DITO",title:"菲律宾三家运营商在 GSMA Digital Nation Summit 签署 MoU: 通过 Open Gateway 向支付服务商与政府平台开放信任类网络 API",source:"Gadget Pilipinas",region:"东南亚",url:"https://www.gadgetpilipinas.net/2026/12/gsma-digital-nation-summit",sourceUrl:"https://www.gadgetpilipinas.net/2026/12/gsma-digital-nation-summit",summary:"GSMA Digital Nation Summit Manila 2026(11 月 4 日, 马尼拉 The Westin Manila)上, PLDT/Smart 企业业务负责人 Blums Pineda 签署谅解备忘录: 菲律宾移动运营商(PLDT/Smart、Globe Telecom、DITO Telecommunity)将通过 GSMA Open Gateway 向数字服务提供商(含支付服务商与政府平台)开放信任类网络 API, 覆盖 SIM Swap 检测、设备位置验证(交易地点是否与设备一致)、漫游状态、号码验证等实时信任信号; GSMA 调研显示 76% 的菲律宾消费者深度担忧诈骗、62% 因此回避特定联系人或交易, 菲律宾在 GSMA Digital Nations Index 2026 的 11 个东盟市场中并列第三; PLDT Enterprise 已将网络信号产品化为 SmartSafe 套件(SilentAccess 免 OTP 认证、NetIdentity 识别 SIM/设备更换、GeoCheck 交易位置校验、RoamStatus 漫游状态, 其中 GeoCheck/NetIdentity/RoamStatus 已于 10 月上市, SmartSafe 背后的 GSMA 认证工作 8 月已由本站报道)。"},
    {date:"2026-12-02",cat:"tech",catName:"技术趋势",vendor:"Claro (巴西)",title:"巴西首次在公共 5G SA 网络用 Open Gateway QoD API 远程操控四足机器人: 200 公里遥控、平均时延 150 毫秒",source:"Geekiki",region:"拉美",url:"https://geekiki.com/blog/claro-ericsson-inatel-testam-controle-robo-5g-open-gateway",sourceUrl:"https://geekiki.com/blog/claro-ericsson-inatel-testam-controle-robo-5g-open-gateway",summary:"Claro 与爱立信、Inatel 在巴西完成该国首次基于公共 5G SA 网络的 Open Gateway Quality on Demand API 远程操控四足机器人演示: 11 月 29 日在圣保罗保罗大道测试, 操作员在约 200 公里外米纳斯吉拉斯州 Santa Rita do Sapucaí 通过摇杆与 VR 眼镜遥控(实时回传视频), 机器人 4 分钟内行走两个街区, 指令到物理响应平均时延 150 毫秒; QoD API 同时优先高吞吐视频与低时延控制信号, Claro CMO Marcio Carvalho 称其作用如网络快车道; 项目属 Inatel 主导的 Open Gateway for Cyber Physical Bots(Embrapii xGMobile 5G/6G 网络能力中心), 爱立信拉美南锥区研发创新 VP Edvaldo Santos 指出未来可用于消防、矿难/坍塌救援、失踪人员搜救、远程手术, 并可与 AI Agent 结合。"},
    {date:"2026-12-01",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"GSMA Fusion 与 Open Gateway 亮相 MWC Doha: QoD 无人机远程操控/机场周界安防等四项演示, Future Network Summit 300+ 参会",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma-fusion-open-gateway-mwc-doha",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma-fusion-open-gateway-mwc-doha",summary:"GSMA 发布 MWC Doha(多哈)回顾: GSMA 展馆呈现四项 Fusion 演示 — Eonetics/XM2 基于无人机远程操控与 Cell on Wings(5G+网络切片+Open Gateway QoD API, 卡塔尔副首相与 GSMA CEO Vivek Badrinath 到场观看)、IDEMIA Public Security 生物识别(人脸/免接触指纹/虹膜)、Shabodi/Orange 机场周界智能安防(检测到威胁时用 QoD 激活优先连接与 4K 监控流)、Open Gateway/Fusion 生态展台; 举办四场 Open Gateway 圆桌(媒体娱乐 QoD 直播/远程制作、航空生物识别与数字身份、MNO 与渠道伙伴合作), 参与方含 beIN Media Group、NEP、Ooredoo、du、IDEMIA、哈马德国际机场、Gulf Air、Aduna、Slicefinity; Future Network Summit 超 300 人参会, 聚焦企业 API 需求、Open Gateway 商用化与 5G/6G NTN; 重点是从试点走向可规模化商用。"},
    {date:"2026-11-28",cat:"vendor",catName:"运营商",vendor:"Claro (巴西)",title:"Claro 计划 2027 年推出 Number Verification API V2: SIM Swap 月调用量一年内从 300 万增至 4000 万",source:"Guia de TI",region:"拉美",url:"https://guiadeti.com.br/noticias/claro-planeja-lancar-2027-api-verificacao-numero/",sourceUrl:"https://guiadeti.com.br/noticias/claro-planeja-lancar-2027-api-verificacao-numero/",summary:"Claro（巴西）数据分析与消息负责人 Ageu Dantas 在 Mobimeeting Finance + ID 2026 上披露 Open Gateway API 商用数据与路线图：计划 2027 年推出 Number Verification V2，V2 将由运营商直接、原生对接操作系统验证或发送号码（V1 为应用提交 IP 由网络核验连接归属），初期仅支持 Android 且需用户授权，与 Google 2030 年前以静默验证替代短信验证的战略对齐。现有客户包括 Itaú、TikTok、Méliuz、Lalamove、Bumble，Number Verification 月调用量 1000 万次（剔除内部消费），核验毫秒级完成而短信最长需 10 秒；Getnet 采用静默验证后 OTP 认证旅程时间缩短 66.7%、购买转化率提升 13%。SIM Swap API 调用量更高：月 4000 万次，一年前仅 300 万次。"},
    {date:"2026-11-22",cat:"industry",catName:"行业动态",vendor:"Pairpoint",title:"Pairpoint CEO 观点: 运营商该卖“信任”而非只卖连接 — Open Gateway 的 Number Verification/SIM Swap 是价值主张最清晰的早期案例",source:"Mobile Industry Review",region:"全球",url:"https://www.mobileindustryreview.com/opinion-telcos-keep-selling-connectivity-they-should-be-selling-trust/",sourceUrl:"https://www.mobileindustryreview.com/opinion-telcos-keep-selling-connectivity-they-should-be-selling-trust/",summary:"Vodafone 与住友支持的 Pairpoint CEO Zak Doffman 在 Mobile Industry Review 撰文: 据 GSMA 数据移动网络服务 58 亿用户, 运营商经 SIM/eSIM 与网络的密码学关系已完成订阅认证, 是全球规模最大的信任基础设施之一, 但长期被当作成本项低价出售; GSMA Open Gateway 下的 Number Verification 与 SIM Swap 是价值主张最清晰的早期案例 — SIM 刚被更换时银行可在高额交易授权前追加核验; 提醒行业勿过度营销: 反欺诈网络信号与基于网络密码学直接保护应用连接的置信水平不同, 后量子时代也须精确声明而非笼统宣称量子安全; 结论是运营商增长起点在于解决真实客户问题(降低复杂度、可衡量节省、降风险), 而非又一轮折扣谈判。"},
    {date:"2026-11-18",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"GSMA Open Gateway 三周年回顾: 网络 API 经济进入标准化复利阶段 — CAMARA 托管约 70 个 API, 认证体系覆盖 Scam Signal/CAMARA(70+)/TM Forum(3)",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/three-years-gsma-open-gateway-network-api-economy",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/three-years-gsma-open-gateway-network-api-economy",summary:"GSMA Open Gateway & Fusion 市场总监 Justin Paul 发布三周年回顾: CAMARA 项目托管约 70 个网络 API, GSMA 认证体系覆盖 Scam Signal、CAMARA(70+)与 TM Forum(3)三类 API, 认证确保规范一致实现、降低集成成本与技术债; 提出三分类分析框架—移动身份与验证(Cash Cow, Number Verification/SIM Swap/Device Location/KYC Match 最成功)、位置服务(Problem Child, 隐私/同意/监管仍待突破)、网络质量(Rising Star); 案例: 中国移动与支付宝在移动支付最终扣款阶段调用 QoD 提升首次支付完成率, 爱沙尼亚 Elmo Remote 用 QoD 支持远程驾驶车辆; 强调标准化 API 可跨运营商、跨市场复用是 Open Gateway 的核心价值。"},
    {date:"2026-11-17",cat:"industry",catName:"行业动态",vendor:"MEF",title:"行业分析: Open Gateway 进入“基准效应”阶段 — 已上线市场靠数据复利, 停滞市场被拉开差距",source:"Mobile Ecosystem Forum",region:"全球",url:"https://mobileecosystemforum.com/2026/11/17/the-case-for-network-apis-is-made-so-why-are-mnos-still-stalling/",sourceUrl:"https://mobileecosystemforum.com/2026/11/17/the-case-for-network-apis-is-made-so-why-are-mnos-still-stalling/",summary:"MEF 分析指出行业评估标准从“数发布”转向“看基准”: Meta 公布 Number Verification 转化率 80–95%; 葡萄牙三运营商 NOS 2024 年 1 月即签约 Nokia Network as Code, 距上线延迟 32 个月, 瓶颈在运营商间协议/治理/分成而非技术; Aduna 美国首个 API 商用后, 后续 KYC/Device Swap/Call Forwarding 快速跟进, 说明首条 API 摊销成本后组合扩展边际成本极低。"},
    {date:"2026-11-16",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Gsma Open Gateway Italy Market Launch",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma-open-gateway-italy-market-launch/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma-open-gateway-italy-market-launch/",summary:"Gsma Open Gateway Italy Market Launch"},
    {date:"2026-11-11",cat:"industry",catName:"行业动态",vendor:"Instarea",title:"中东欧落地观察: 斯洛伐克电信与捷克 T-Mobile 经 Deutsche Telekom/Aduna 平台暴露 CAMARA API, 技术侧 2026/2027 就绪",source:"Instarea 博客",region:"欧洲",url:"https://instarea.com/updates/blog/camara-network-apis-central-europe",sourceUrl:"https://instarea.com/updates/blog/camara-network-apis-central-europe",summary:"斯洛伐克电信(Number Verification、SIM Swap、KYC Match、KYC Fill-in)与捷克 T-Mobile(Number Verification、SIM Swap)经 Deutsche Telekom 集团平台/Aduna 暴露 CAMARA API, 运营商内部系统接口由 Instarea 建设, 技术上 2026/2027 运行, 商用上线由各运营商自行决定; 文章详述运营商侧集成全流程(内部系统分析、OAuth 2.0 接入、RFC 7807 错误标准、mTLS、DPIA/合规)。"},
    {date:"2026-11-10",cat:"tech",catName:"技术趋势",vendor:"CAMARA",title:"CAMARA Sync26 周期进展: KYC Match/Fill-in、Number Recycling RC2 已完成, Age Verification 与 Subscription Status 待发布",source:"CAMARA wiki",region:"全球",url:"https://lf-camaraproject.atlassian.net/wiki/spaces/CAM/pages/1274445826/",sourceUrl:"https://lf-camaraproject.atlassian.net/wiki/spaces/CAM/pages/1274445826/",summary:"11 月 10 日 KYC 子项目 SP 会议: 本轮(Sync26)KYC Match、KYC Fill-in、Number Recycling 已完成 RC2, Age Verification 与 Subscription Status 尚未发布 RC2; Marketing WG 正推动各 API 仓库的 API 描述优化审查(面向客户与开发者的描述改进)。"},
    {date:"2026-11-04",cat:"tech",catName:"技术趋势",vendor:"5G-MAG/Linux Foundation",title:"5G-MAG 探索网络 API 用于媒体制作: 基于 Telefónica sandbox 测试 QoD API consumer",source:"Linux Foundation Newsletter(11月号)",region:"欧洲",url:"https://www.worldprogramming.org/posts/linux-foundation-newsletter-november-2026-j1sift",sourceUrl:"https://www.worldprogramming.org/posts/linux-foundation-newsletter-november-2026-j1sift",summary:"5G 媒体与娱乐协会(5G-MAG)11 月 4 日公布网络 API 集成进展: Dedicated Networks API 工具开发、基于 Telefónica sandbox 的 Quality on Demand API consumer 初步测试, 探索标准化接口如何支撑对连接敏感的媒体制作应用。"},
    {date:"2026-11-04",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"GSMA 大中华区总裁斯寒乌镇峰会: 未来竞争是“连接智能体的能力之争”, 平台是开放的网络能力与开放生态",source:"腾讯网/北京日报",region:"全球",url:"https://new.qq.com/rain/a/20261104A08WTI00",sourceUrl:"https://new.qq.com/rain/a/20261104A08WTI00",summary:"2026 世界互联网大会乌镇峰会互联网企业家论坛: 斯寒提出三个判断—未来竞争不只是模型竞争而是连接智能体的能力之争; 未来平台不是超级 APP 而是开放的网络能力和开放生态; 未来增长是信任和协作的增长。移动网络已连接近 60 亿人, 下一阶段是“把智能连接起来”。"},
    {date:"2026-11-03",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"GSMA 董事长洪曜庄乌镇峰会: 通过开放合作推进 AI, GSMA 与中国三大运营商合作推出 Open Telco AI",source:"中国青年报/新浪财经",region:"全球",url:"https://news.youth.cn/jsxw/202611/t20261103_16947432.htm",sourceUrl:"https://news.youth.cn/jsxw/202611/t20261103_16947432.htm",summary:"2026 世界互联网大会乌镇峰会开幕式: 洪曜庄(John Hoffman)表示前沿大模型尚不能满足电信行业垂直应用需求, GSMA 与中国三大运营商合作推出 Open Telco AI, 汇聚生态构建开放模型、共享数据集与通用基准; 同时指出中国超 330 个城市实现 5G-A 覆盖。"},
    {date:"2026-10-20",cat:"partner",catName:"渠道伙伴",vendor:"Aduna/AT&T/T-Mobile/Verizon",title:"Aduna 联合美国三大运营商推出 KYC、Device Swap、Call Forwarding Detection 三项反欺诈 API, 目标 2026 Q4 上市",source:"Disrupts/Aduna",region:"北美",url:"https://disrupts.disruptsmedia.com/cybersecurity/aduna-and-us-carriers-launch-fraud-detection-apis-digital-business",sourceUrl:"https://disrupts.disruptsmedia.com/cybersecurity/aduna-and-us-carriers-launch-fraud-detection-apis-digital-business",summary:"Aduna(Ericsson 与 12 家运营商合资)与 AT&T、T-Mobile、Verizon 合作在美国推出三项反欺诈 API(KYC、Device Swap、Call Forwarding Detection), 目标 2026 Q4 交付, 企业单一集成点接入运营商级网络信号; 美国 Number Verification 已于 7 月商用; 目标客群覆盖金融服务、fintech、电商、医疗与政务, 底层标准为 CAMARA。"},
    {date:"2026-10-20",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Portugal Market Launch Leading Mobile Operators Launch Network Apis",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/portugal-market-launch-leading-mobile-operators-launch-network-apis/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/portugal-market-launch-leading-mobile-operators-launch-network-apis/",summary:"Portugal Market Launch Leading Mobile Operators Launch Network Apis"},
    {date:"2026-10-14",cat:"industry",catName:"行业动态",vendor:"CAMARA",title:"Austria Camara Api Launch",source:"CAMARA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/austria-camara-api-launch/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/austria-camara-api-launch/",summary:"Austria Camara Api Launch"},
    {date:"2026-10-12",cat:"industry",catName:"行业动态",vendor:"GSMA/Meta",title:"GSMA 移动认证分析: Meta 部署 CAMARA Number Verification 转化率 80–95%, SMS OTP 最优市场仅 60–75%",source:"TelecomLead",region:"全球",url:"https://telecomlead.com/telecom-services/telecom-identity-verification-in-2026-network-apis-open-new-fraud-prevention-revenue-opportunities-128109",sourceUrl:"https://telecomlead.com/telecom-services/telecom-identity-verification-in-2026-network-apis-open-new-fraud-prevention-revenue-opportunities-128109",summary:"GSMA 移动认证分析(经 TelecomLead 报道): Meta 用第一版 Number Verification 达到 80–95% 转化率, SMS OTP 在最优市场 60–75%、高成本/高风险市场低于 50%; 截至 2026 年 3 月, 86 个运营商集团、300+ 网络、80% 全球移动连接加入 Open Gateway, 65 个市场 300+ 商用实例覆盖 20 类 CAMARA API, 渠道伙伴 60+。"},
    {date:"2026-10-05",cat:"vendor",catName:"运营商",vendor:"Airtel",title:"Airtel IQ Gateway 印度商用: 企业通信平台内置 Number Verification 与 Airtel IQ Verify 反欺诈",source:"TelecomLead",region:"亚洲",url:"https://telecomlead.com/telecom-services/telecom-identity-verification-in-2026-network-apis-open-new-fraud-prevention-revenue-opportunities-128109",sourceUrl:"https://telecomlead.com/telecom-services/telecom-identity-verification-in-2026-network-apis-open-new-fraud-prevention-revenue-opportunities-128109",summary:"Airtel Business 10 月 5 日上线 Airtel IQ Gateway(经银行/金融机构试用后), 将 SMS、WhatsApp、RCS、语音与号码验证整合进一个企业通信平台; Airtel IQ Verify 基于网络/设备/使用信号识别可疑注册, Silent Authentication 校验输入号码与设备 SIM 匹配, 并覆盖 SMS pumping 防护与路由自动化。"},
    {date:"2026-09-28",cat:"vendor",catName:"运营商",vendor:"Google/运营商",title:"Google Firebase Phone Number Verification 新增 10 张运营商网络, Vodafone 六国与 MasOrange 等接入免验证码登录",source:"TelecomLead",region:"欧洲",url:"https://telecomlead.com/telecom-services/telecom-identity-verification-in-2026-network-apis-open-new-fraud-prevention-revenue-opportunities-128109",sourceUrl:"https://telecomlead.com/telecom-services/telecom-identity-verification-in-2026-network-apis-open-new-fraud-prevention-revenue-opportunities-128109",summary:"Google 9 月 28 日宣布 Firebase Phone Number Verification 扩展至 10 张运营商网络: Vodafone(德国、希腊、爱尔兰、荷兰、罗马尼亚、英国)、Tune Talk 与 U Mobile(马来西亚)、MasOrange(西班牙)、PTML(巴基斯坦); 支持经互联网连接完成同意式验证(移动数据关闭时也可用), Orange France 5 月已宣布网络能力经 Firebase 提供, 成为运营商认证服务的新分发通道。"},
    {date:"2026-09-02",cat:"tech",catName:"技术趋势",vendor:"CAMARA",title:"CAMARA Sync26 元发布进度更新: 59 个 API 仓库参与本轮周期, 27 个已发布候选版本(RC), 稳定 API 秋季公开发布在即",source:"CAMARA Release Management",region:"全球",url:"https://camaraproject.github.io/ReleaseManagement/progress.html"},
    {date:"2026-09-01",cat:"industry",catName:"行业",vendor:"GSMA",title:"Connected Britain 2026(9月9-10日伦敦): GSMA Open Gateway 技术总监 Mark Cornall 将演讲网络 API 与企业创新, 探讨 QoD 和反欺诈 API 超越安全场景的演进",source:"GSMA 官网",region:"欧洲",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway?p=47213"},
    {date:"2026-08-28",cat:"tech",catName:"技术趋势",vendor:"GSMA/运营商",title:"GSMA Open Gateway 网络 API 为企业 5G CPE 开放新能力: 运营商 2026 年标准化按需 QoS, CPE 从被动终端变为可编程网络参与节点",source:"Honlly Telecom",region:"全球",url:"https://honllytelecom.com/?p=4283"},
    {date:"2026-08-25",cat:"partner",catName:"渠道伙伴",vendor:"IBM/GSMA",title:"IBM Consulting 官宣加入 GSMA Open Gateway 渠道合作伙伴计划, 提供企业用例发现、方案架构、系统集成和托管服务, 弥合 API 可用性与规模化部署的差距",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/ibm-consulting-gsma-open-gateway-enterprise-network-api-adoption/"},
    {date:"2026-08-25",cat:"vendor",catName:"运营商",vendor:"GSMA",title:"GSMA H1 2026报告: 渠道合作伙伴从25家增至71家，英国银行Scam Signal API部署后欺诈损失减少44%",source:"GSMA/LinkedIn",region:"全球",url:"https://www.linkedin.com/posts/matteo-di-battista-75584b15b_networkapis-opengateway-fraudprevention-activity-7491400899257556994-uoZW"},
    {date:"2026-08-20",cat:"industry",catName:"行业",vendor:"GSMA",title:"GSMA Open Gateway 工作周报: 渠道合作伙伴达 79 家(Codec 签约)，发布车联网和无人机 2 项案例研究，MENA Ignite 黑客马拉松报名超 1100 人",source:"GSMA Open Gateway Flash Report",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/"},
    {date:"2026-08-20",cat:"industry",catName:"行业",vendor:"中国联通/奇瑞/蔚来/中兴",title:"案例研究: 中国联通联合奇瑞汽车、蔚来汽车、中兴通讯发布通信质量(QoD)车联网应用案例",source:"GSMA 案例研究",region:"中国内地",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma_study/china-unicom-chery-auto-nio-auto-zte-connected-mobility/"},
    {date:"2026-08-20",cat:"industry",catName:"行业",vendor:"Turk Telekom",title:"案例研究: 土耳其电信(Turk Telekom)发布基于 Open Gateway QoD API 的无人机安全飞行案例",source:"GSMA 案例研究",region:"欧洲",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma_study/turk-telekom-enabling-safe-drone-operations/"},
    {date:"2026-08-20",cat:"vendor",catName:"运营商",vendor:"中国电信",title:"天翼物联 IoT SIM 防欺诈 API 登陆 GSMA Open Gateway 全球地图，首个物联网安全 API",source:"中国工信新闻网/GSMA",region:"中国内地",url:"https://www.cnii.com.cn/rmydb/202608/t20260820_755729.html"},
    {date:"2026-08-19",cat:"tech",catName:"技术趋势",vendor:"CableLabs/CAMARA",title:"CableLabs 发布 CAMARA Session Insights API alpha 版: 面向流媒体实时性能反馈(吞吐/延迟/丢包/抖动), 可联动 QoD API 自动优化, 将纳入 Sync26 元发布",source:"StreamingMeme",region:"全球",url:"https://www.streamingmeme.com/articles/cablelabs-launches-alpha-version-of-camara-session-insights-api-for-streaming"},
    {date:"2026-08-19",cat:"industry",catName:"行业",vendor:"IBM/GSMA",title:"分析: IBM 加入 Open Gateway 标志网络 API 从\"运动期\"进入\"工程期\" — 85 国 300+ 网络已签署, 企业集成是最短板, 系统集成商入场补齐",source:"Telecoms.com",region:"全球",url:"https://www.telecoms.com/network-software/ibm-joins-the-gsma-s-network-api-club"},
    {date:"2026-08-17",cat:"vendor",catName:"运营商",vendor:"Smart/PLDT",title:"菲律宾 Smart Communications 获得 GSMA 认证: SIM Swap 和 Device Swap API 上线, 加入 SmartSafe NetIdentity 反欺诈套件(此前已认证 Number Verify 和 RoamStatus)",source:"TipsGeeks",region:"东南亚",url:"https://tipsgeeks.com/smart-adds-gsma-certified-sim-and-device-swap-apis-for-business-fraud-checks"},
    {date:"2026-08-14",cat:"tech",catName:"技术趋势",vendor:"Twilio/GSMA",title:"MWC26 Open Gateway Summit: Twilio 日处理 3080 万笔 API 交易，反欺诈 API 覆盖全球近 2/3 移动连接",source:"5GWorldPro",region:"全球",url:"https://5gworldpro.com/blog/2026/08/14/network-apis-and-camara-why-telecoms-api-monetization-push-is-finally-working-in-2026/"},
    {date:"2026-08-14",cat:"partner",catName:"渠道伙伴",vendor:"GSMA",title:"Blackdice Gsma Open Gateway Channel Partner",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/blackdice-gsma-open-gateway-channel-partner/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/blackdice-gsma-open-gateway-channel-partner/",summary:"Blackdice Gsma Open Gateway Channel Partner"},
    {date:"2026-08-13",cat:"industry",catName:"行业",vendor:"BlackDice",title:"BlackDice 加入 GSMA Open Gateway 渠道合作伙伴计划，提供 AI 驱动的网络级反欺诈安全能力",source:"EIN Presswire",region:"全球",url:"https://www.einpresswire.com/article/933906732/blackdice-joins-gsma-open-gateway-as-channel-partner-sharing-ai-powered-cyber-defence-to-the-global-operator-ecosystem"},
    {date:"2026-08-07",cat:"vendor",catName:"运营商",vendor:"中国电信",title:"中国电信天翼物联 IoT SIM Fraud Prevention API 正式上线 GSMA Open Gateway，纳入 CAMARA 开源项目",source:"China Tech Wire",region:"中国内地",url:"https://telbb.com/2026/08/china-telecom-debuts-world-s-first-iot-security-api-on-gsma"},
    {date:"2026-07-31",cat:"industry",catName:"行业",vendor:"Tata Elxsi",title:"案例研究: Tata Elxsi 利用 Open Gateway QoD API 实现无人机配送可靠连接, 保障低延迟高可靠的配送通信链路",source:"GSMA 案例研究",region:"亚洲",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma-open-gateway-case-studies"},
    {date:"2026-07-31",cat:"tech",catName:"技术趋势",vendor:"CAMARA",title:"Turning telco networks into programmable Spatial Web infrastructure",source:"CAMARA 官网",region:"全球",url:"https://camaraproject.org/2026/07/31/turning-telco-networks-into-programmable-spatial-web-infrastructure/",sourceUrl:"https://camaraproject.org/2026/07/31/turning-telco-networks-into-programmable-spatial-web-infrastructure/",summary:"Turning telco networks into programmable Spatial Web infrastructure"},
    {date:"2026-07-28",cat:"tech",catName:"技术趋势",vendor:"CAMARA",title:"From Insight to Action: Session Insights Reaches Its First Alpha Release",source:"CAMARA 官网",region:"全球",url:"https://camaraproject.org/2026/07/28/from-insight-to-action-session-insights-reaches-its-first-alpha-release/",sourceUrl:"https://camaraproject.org/2026/07/28/from-insight-to-action-session-insights-reaches-its-first-alpha-release/",summary:"From Insight to Action: Session Insights Reaches Its First Alpha Release"},
    {date:"2026-07-25",cat:"tech",catName:"技术趋势",vendor:"API Evangelist",title:"GSMA Open Gateway Kin Score 52.0: 33 个 CAMARA API、280 商用实例、50 市场覆盖",source:"APIs.io",region:"全球",url:"https://apis.io/providers/open-gateway"},
    {date:"2026-07-20",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Movitext Joins Gsma Open Gateway",source:"GSMA 官网",region:"拉美",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/movitext-joins-gsma-open-gateway/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/movitext-joins-gsma-open-gateway/",summary:"Movitext Joins Gsma Open Gateway"},
    {date:"2026-07-16",cat:"tech",catName:"技术趋势",vendor:"CAMARA",title:"RCR Wireless: The Agentic Network — Deutsche Telekom on APIs for trusted AI",source:"CAMARA 官网",region:"全球",url:"https://camaraproject.org/2026/07/16/rcr-wireless-the-agentic-network-deutsche-telekom-on-apis-for-trusted-ai/",sourceUrl:"https://camaraproject.org/2026/07/16/rcr-wireless-the-agentic-network-deutsche-telekom-on-apis-for-trusted-ai/",summary:"RCR Wireless: The Agentic Network — Deutsche Telekom on APIs for trusted AI"},
    {date:"2026-07-14",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Smart Gsma Certification Device Roaming Status Api",source:"GSMA 官网",region:"亚洲",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/smart-gsma-certification-device-roaming-status-api/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/smart-gsma-certification-device-roaming-status-api/",summary:"Smart Gsma Certification Device Roaming Status Api"},
    {date:"2026-07-13",cat:"tech",catName:"技术趋势",vendor:"CAMARA",title:"Vodafone begins global rollout of Number Verify 2.0 to strengthen protection against online fraud Share",source:"CAMARA 官网",region:"全球",url:"https://camaraproject.org/2026/07/13/vodafone-begins-global-rollout-of-number-verify-2-0-to-strengthen-protection-against-online-fraud-share/",sourceUrl:"https://camaraproject.org/2026/07/13/vodafone-begins-global-rollout-of-number-verify-2-0-to-strengthen-protection-against-online-fraud-share/",summary:"Vodafone begins global rollout of Number Verify 2.0 to strengthen protection against online fraud Share"},
    {date:"2026-07-10",cat:"tech",catName:"技术趋势",vendor:"CAMARA",title:"Globe and GCash test silent network authentication using the Number Verification API",source:"CAMARA 官网",region:"全球",url:"https://camaraproject.org/2026/07/10/globe-and-gcash-test-silent-network-authentication-using-the-number-verification-api/",sourceUrl:"https://camaraproject.org/2026/07/10/globe-and-gcash-test-silent-network-authentication-using-the-number-verification-api/",summary:"Globe and GCash test silent network authentication using the Number Verification API"},
    {date:"2026-07-01",cat:"industry",catName:"行业",vendor:"MasOrange",title:"MasOrange 启动 Quality-on-Demand 早期商用部署，聚焦流量优先级场景",source:"5GWorldPro",region:"欧洲",url:"#"},
    {date:"2026-06-30",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Uruguay Gsma Open Gateway Antel Claro Apis",source:"GSMA 官网",region:"拉美",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/uruguay-gsma-open-gateway-antel-claro-apis/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/uruguay-gsma-open-gateway-antel-claro-apis/",summary:"Uruguay Gsma Open Gateway Antel Claro Apis"},
    {date:"2026-06-26",cat:"industry",catName:"行业",vendor:"GSMA",title:"GSMA Open Gateway 中国工作组 2026 年第一次会议在 MWC 上海召开，主题: Agentic AI 时代下的 Open Gateway",source:"中国联通研究院",region:"中国内地",url:"#"},
    {date:"2026-06-24",cat:"partner",catName:"渠道伙伴",vendor:"GSMA",title:"Sc Soft Gsma Open Gateway Channel Partner Network Apis Fraud Prevention",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/sc-soft-gsma-open-gateway-channel-partner-network-apis-fraud-prevention/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/sc-soft-gsma-open-gateway-channel-partner-network-apis-fraud-prevention/",summary:"Sc Soft Gsma Open Gateway Channel Partner Network Apis Fraud Prevention"},
    {date:"2026-06-23",cat:"vendor",catName:"运营商",vendor:"Antel/Claro",title:"乌拉圭 Antel 和 Claro 正式上线 SIM Swap 和 Number Verification API，聚焦 A2A 支付反欺诈",source:"Pyxis.tech/GSMA",region:"拉美",url:"https://pyxis.tech/open-gateway-when-the-mobile-network-becomes-a-security-layer"},
    {date:"2026-06-15",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Coure Joins Gsma Open Gateway Network Apis Africa",source:"GSMA 官网",region:"非洲",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/coure-joins-gsma-open-gateway-network-apis-africa/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/coure-joins-gsma-open-gateway-network-apis-africa/",summary:"Coure Joins Gsma Open Gateway Network Apis Africa"},
    {date:"2026-06-11",cat:"tech",catName:"技术趋势",vendor:"CAMARA",title:"Community Spotlight: Alberto Ramos Monagas",source:"CAMARA 官网",region:"全球",url:"https://camaraproject.org/2026/06/11/community-spotlight-alberto-ramos-monagas/",sourceUrl:"https://camaraproject.org/2026/06/11/community-spotlight-alberto-ramos-monagas/",summary:"Community Spotlight: Alberto Ramos Monagas"},
    {date:"2026-05-28",cat:"partner",catName:"渠道伙伴",vendor:"GSMA",title:"Netapi Telecom Gsma Open Gateway Channel Partner Africa",source:"GSMA 官网",region:"非洲",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/netapi-telecom-gsma-open-gateway-channel-partner-africa/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/netapi-telecom-gsma-open-gateway-channel-partner-africa/",summary:"Netapi Telecom Gsma Open Gateway Channel Partner Africa"},
    {date:"2026-05-27",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Vnpt Achieves Gsma Opengateway Certification",source:"GSMA 官网",region:"亚洲",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/vnpt-achieves-gsma-opengateway-certification/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/vnpt-achieves-gsma-opengateway-certification/",summary:"Vnpt Achieves Gsma Opengateway Certification"},
    {date:"2026-05-20",cat:"partner",catName:"渠道伙伴",vendor:"GSMA",title:"Plumma Becomes Gsma Open Gateway Channel Partner Italys Pioneer For Network Apis In Enterprise Fraud Prevention And Identity Verification 2",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/plumma-becomes-gsma-open-gateway-channel-partner-italys-pioneer-for-network-apis-in-enterprise-fraud-prevention-and-identity-verification-2/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/plumma-becomes-gsma-open-gateway-channel-partner-italys-pioneer-for-network-apis-in-enterprise-fraud-prevention-and-identity-verification-2/",summary:"Plumma Becomes Gsma Open Gateway Channel Partner Italys Pioneer For Network Apis In Enterprise Fraud Prevention And Identity Verification 2"},
    {date:"2026-05-15",cat:"tech",catName:"技术趋势",vendor:"Telefónica/Nokia",title:"Telefónica 与 Nokia 试点 Agentic AI + Open Gateway: A2A 协议自动发现和编排网络 API",source:"GSMA/MWC2026",region:"欧洲",url:"#"},
    {date:"2026-05-06",cat:"tech",catName:"技术趋势",vendor:"CAMARA",title:"(GSMA) The Dawn of a New Era for Authentication",source:"CAMARA 官网",region:"全球",url:"https://camaraproject.org/2026/05/06/gsma-the-dawn-of-a-new-era-for-authentication/",sourceUrl:"https://camaraproject.org/2026/05/06/gsma-the-dawn-of-a-new-era-for-authentication/",summary:"(GSMA) The Dawn of a New Era for Authentication"},
    {date:"2026-04-08",cat:"tech",catName:"技术趋势",vendor:"CAMARA",title:"(Ericsson) Four ways agentic AI will reshape the telecom ecosystem",source:"CAMARA 官网",region:"全球",url:"https://camaraproject.org/2026/04/08/ericsson-four-ways-agentic-ai-will-reshape-the-telecom-ecosystem/",sourceUrl:"https://camaraproject.org/2026/04/08/ericsson-four-ways-agentic-ai-will-reshape-the-telecom-ecosystem/",summary:"(Ericsson) Four ways agentic AI will reshape the telecom ecosystem"},
    {date:"2026-04-01",cat:"industry",catName:"行业",vendor:"YTL Communications",title:"马来西亚 YTL Communications 与 CAMARA 签约，部署 Number Verification 和 SIM Swap API",source:"U2opia",region:"东南亚",url:"https://www.u2opia.com/blog/what-is-silent-network-authentication"},
    {date:"2026-04-01",cat:"tech",catName:"技术趋势",vendor:"CAMARA",title:"(TelecomTV) Network programmability APIs offer monetisation opportunity for telcos – GSMA",source:"CAMARA 官网",region:"全球",url:"https://camaraproject.org/2026/04/01/telecomtv-network-programmability-apis-offer-monetisation-opportunity-for-telcos-gsma/",sourceUrl:"https://camaraproject.org/2026/04/01/telecomtv-network-programmability-apis-offer-monetisation-opportunity-for-telcos-gsma/",summary:"(TelecomTV) Network programmability APIs offer monetisation opportunity for telcos – GSMA"},
    {date:"2026-03-30",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Broadcast Industry Urges Mobile Network Operators To Help Commercialise Live Production Over 5g By Exposing Standardised Quality On Demand A",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/broadcast-industry-urges-mobile-network-operators-to-help-commercialise-live-production-over-5g-by-exposing-standardised-quality-on-demand-a/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/broadcast-industry-urges-mobile-network-operators-to-help-commercialise-live-production-over-5g-by-exposing-standardised-quality-on-demand-a/",summary:"Broadcast Industry Urges Mobile Network Operators To Help Commercialise Live Production Over 5g By Exposing Standardised Quality On Demand A"},
    {date:"2026-03-15",cat:"vendor",catName:"运营商",vendor:"Viettel/Aduna",title:"MWC 2026: Viettel Solutions 与 Aduna Global 签署网络 API 服务框架协议",source:"GSMA",region:"东南亚",url:"#"},
    {date:"2026-03-06",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Gsma Open Gateway Launches In Greece Greek Mobile Operators Collaborate To Transform Fraud Prevention And Ensure Customer Security",source:"GSMA 官网",region:"欧洲",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma-open-gateway-launches-in-greece-greek-mobile-operators-collaborate-to-transform-fraud-prevention-and-ensure-customer-security/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma-open-gateway-launches-in-greece-greek-mobile-operators-collaborate-to-transform-fraud-prevention-and-ensure-customer-security/",summary:"Gsma Open Gateway Launches In Greece Greek Mobile Operators Collaborate To Transform Fraud Prevention And Ensure Customer Security"},
    {date:"2026-03-05",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Rakuten Mobile Signs Gsma Open Gateway Mou",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/rakuten-mobile-signs-gsma-open-gateway-mou/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/rakuten-mobile-signs-gsma-open-gateway-mou/",summary:"Rakuten Mobile Signs Gsma Open Gateway Mou"},
    {date:"2026-03-04",cat:"industry",catName:"行业",vendor:"One NZ/Spark/2degrees",title:"新西兰三大运营商(Spark/One NZ/2degrees)完成 2G/3G 退网，全面拥抱 Open Gateway 网络 API 生态",source:"Briefpedia",region:"大洋洲",url:"https://briefpedia.org/articles/spark-new-zealand-the-evolution-from-telecom-to-digital-services"},
    {date:"2026-03-03",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Gms Partners With Shabodi To Accelerate Network Apis Enablement And Aggregation",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gms-partners-with-shabodi-to-accelerate-network-apis-enablement-and-aggregation/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gms-partners-with-shabodi-to-accelerate-network-apis-enablement-and-aggregation/",summary:"Gms Partners With Shabodi To Accelerate Network Apis Enablement And Aggregation"},
    {date:"2026-03-03",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"New Zealand Telcos Announce New Collaboration That Will Enable Real Time Fraud And Scam Protections For Customers",source:"GSMA 官网",region:"欧洲",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/new-zealand-telcos-announce-new-collaboration-that-will-enable-real-time-fraud-and-scam-protections-for-customers/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/new-zealand-telcos-announce-new-collaboration-that-will-enable-real-time-fraud-and-scam-protections-for-customers/",summary:"New Zealand Telcos Announce New Collaboration That Will Enable Real Time Fraud And Scam Protections For Customers"},
    {date:"2026-03-03",cat:"tech",catName:"技术趋势",vendor:"CAMARA",title:"Aduna Accelerates Global Network API Adoption with Major Ecosystem Expansion at MWC",source:"CAMARA 官网",region:"全球",url:"https://camaraproject.org/2026/03/03/aduna-accelerates-global-network-api-adoption-with-major-ecosystem-expansion-at-mwc/",sourceUrl:"https://camaraproject.org/2026/03/03/aduna-accelerates-global-network-api-adoption-with-major-ecosystem-expansion-at-mwc/",summary:"Aduna Accelerates Global Network API Adoption with Major Ecosystem Expansion at MWC"},
    {date:"2026-03-01",cat:"policy",catName:"政策",vendor:"UAE 央行",title:"阿联酋央行 Notice 3057 生效: 金融机构禁用 SMS OTP，推动 SNA 网络认证",source:"U2opia",region:"中东",url:"#"},
    {date:"2026-03-01",cat:"industry",catName:"行业",vendor:"One NZ",title:"新西兰 One NZ 商用发布 Network Authentication API 套件",source:"U2opia",region:"大洋洲",url:"#"},
    {date:"2026-03-01",cat:"partner",catName:"渠道伙伴",vendor:"GSMA",title:"Teligen Joins Gsma Open Gateway Initiative As Channel Partner To Drive Global Mobile Api Innovation",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/teligen-joins-gsma-open-gateway-initiative-as-channel-partner-to-drive-global-mobile-api-innovation/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/teligen-joins-gsma-open-gateway-initiative-as-channel-partner-to-drive-global-mobile-api-innovation/",summary:"Teligen Joins Gsma Open Gateway Initiative As Channel Partner To Drive Global Mobile Api Innovation"},
    {date:"2026-02-25",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Prudent Technologies Joins Gsma Open Gateway To Advance Secure Telecom Apis",source:"GSMA 官网",region:"全球",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/prudent-technologies-joins-gsma-open-gateway-to-advance-secure-telecom-apis/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/prudent-technologies-joins-gsma-open-gateway-to-advance-secure-telecom-apis/",summary:"Prudent Technologies Joins Gsma Open Gateway To Advance Secure Telecom Apis"},
    {date:"2026-02-25",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Gsma Open Gateway Italian Operators Unite To Combat Fraud And Enhance Digital Security",source:"GSMA 官网",region:"欧洲",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma-open-gateway-italian-operators-unite-to-combat-fraud-and-enhance-digital-security/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma-open-gateway-italian-operators-unite-to-combat-fraud-and-enhance-digital-security/",summary:"Gsma Open Gateway Italian Operators Unite To Combat Fraud And Enhance Digital Security"},
    {date:"2026-02-25",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Gsma Open Gateway Joint Initiative In Poland Mobile Operators Collaborate To Transform Fraud Prevention And Ensure Customer Security",source:"GSMA 官网",region:"欧洲",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma-open-gateway-joint-initiative-in-poland-mobile-operators-collaborate-to-transform-fraud-prevention-and-ensure-customer-security/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma-open-gateway-joint-initiative-in-poland-mobile-operators-collaborate-to-transform-fraud-prevention-and-ensure-customer-security/",summary:"Gsma Open Gateway Joint Initiative In Poland Mobile Operators Collaborate To Transform Fraud Prevention And Ensure Customer Security"},
    {date:"2026-02-17",cat:"vendor",catName:"运营商",vendor:"Vodafone/Nokia",title:"Vodafone 与 Nokia 合作欧洲反欺诈: Scam Signal API 通过 Identity Hub 实时检测冒充诈骗(APP 欺诈), 英国银行试点 3 个月检测率提升 30%",source:"AInvest/Vodafone",region:"欧洲",url:"https://www.vodafone.com/news/newsroom/technology/vodafone-business-launches-scam-signal-to-defend-against-impersonation-fraud"},
    {date:"2026-02-09",cat:"industry",catName:"行业动态",vendor:"GSMA",title:"Colombian Operators Join Gsma Open Gateway With Two Digital Solutions To Combat Online Fraud",source:"GSMA 官网",region:"拉美",url:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/colombian-operators-join-gsma-open-gateway-with-two-digital-solutions-to-combat-online-fraud/",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/colombian-operators-join-gsma-open-gateway-with-two-digital-solutions-to-combat-online-fraud/",summary:"Colombian Operators Join Gsma Open Gateway With Two Digital Solutions To Combat Online Fraud"},
    {date:"2026-02-03",cat:"vendor",catName:"运营商",vendor:"Claro/Movistar/Tigo",title:"哥伦比亚 Claro、Movistar、Tigo 加入 GSMA Open Gateway，推出 SIM Swap 和 Number Verification",source:"GSMA 官网",region:"拉美",url:"https://www.gsma.com/about-us/regions/latin-america-and-the-caribbean/open-gateway-colombia/"},
    {date:"2025-09-30",cat:"policy",catName:"政策",vendor:"马来西亚运营商",title:"马来西亚主要运营商签署 MOU: 基于 GSMA Open Gateway 部署联合网络认证服务",source:"U2opia",region:"东南亚",url:"#"},
    {date:"2025-08-27",cat:"industry",catName:"行业",vendor:"GSMA",title:"GSMA Open Gateway 中国工作组 2025 年第二次会议在珠海召开，成员从 7 家增长到 20 家",source:"中国联通研究院",region:"中国内地",url:"#"},
    {date:"2025-04-01",cat:"tech",catName:"技术趋势",vendor:"中国三大运营商",title:"中国电信联合移动、联通基于 Open Gateway 标准实现 5G QoD 三网能力对接与平台互通",source:"百度百科",region:"中国内地",url:"https://baike.baidu.com/item/GSMA Open Gateway/64211582"},
    {date:"2025-03-04",cat:"policy",catName:"政策",vendor:"中国信通院",title:"中国信通院正式加入 GSMA Open Gateway 倡议，签署合作备忘录",source:"百度百科",region:"中国内地",url:"#"},
    {date:"2024-03-26",cat:"industry",catName:"行业",vendor:"中国三大运营商",title:"中国移动、电信、联通发布商用 OTP API，中国成为全球首个推出 GSMA Open Gateway OTP API 的市场",source:"百度百科",region:"中国内地",url:"#"},
    {date:"2023-02-27",cat:"policy",catName:"政策",vendor:"GSMA",title:"GSMA 在 MWC 巴塞罗那正式发布 Open Gateway 倡议，21 家运营商签署备忘录，8 个通用 API",source:"百度百科/GSMA",region:"全球",url:"#"}

  ],
  newsSources:["GSMA 官网/新闻","CAMARA GitHub/Linux Foundation","行业媒体(5GWorldPro/Asia Tech Journal/Computer Weekly)","运营商官网/新闻中心","财经产业媒体","政府监管机构","研报智库(麦肯锡/GSMA)","微信公众号","MWC 大会公告","Pyxis.tech","EIN Presswire","Briefpedia","中国工信新闻网","APIs.io","LinkedIn"],
  // M2: 运营商能力对标
  operators:[
    {name:"Telefónica",country:"西班牙",region:"欧洲",type:"跨国运营商",score:9.0,dims:[5,5,5,5,4,5],devPortal:"https://developers.opengateway.telefonica.com/"},
    {name:"Vodafone Group",country:"英国",region:"欧洲",type:"跨国运营商",score:8.8,dims:[5,4,5,5,4,5],devPortal:"https://developer.vodafone.com"},
    {name:"Orange Group",country:"法国",region:"欧洲",type:"跨国运营商",score:8.6,dims:[5,4,4,5,4,5],devPortal:"https://developer.orange.com/"},
    {name:"Deutsche Telekom",country:"德国",region:"欧洲",type:"跨国运营商",score:8.5,dims:[4,4,4,5,4,4],devPortal:"https://developer.telekom.com/en"},
    {name:"中国联通",country:"中国",region:"中国内地",type:"国有运营商",score:8.6,dims:[4,5,4,5,5,3],devPortal:"https://open.10010.com/"},
    {name:"中国移动",country:"中国",region:"中国内地",type:"国有运营商",score:8.4,dims:[4,5,4,4,5,3],devPortal:"https://open.10086.cn/"},
    {name:"中国电信",country:"中国",region:"中国内地",type:"国有运营商",score:8.5,dims:[5,5,4,4,4,3],devPortal:"https://open.189.cn/"},
    {name:"CITIC Telecom",country:"中国香港",region:"中国内地",type:"跨国运营商",score:7.8,dims:[3,3,4,4,4,3],devPortal:"https://developer.citictel.com/"},
    {name:"Verizon",country:"美国",region:"北美洲",type:"商业运营商",score:8.0,dims:[4,3,4,4,3,4],devPortal:"https://developers.verizon.com/"},
    {name:"AT&T",country:"美国",region:"北美洲",type:"商业运营商",score:7.8,dims:[4,3,4,4,3,4],devPortal:"https://developer.att.com/"},
    {name:"T-Mobile US",country:"美国",region:"北美洲",type:"商业运营商",score:7.6,dims:[4,3,3,4,3,4],devPortal:"https://developer.t-mobile.com/"},
    {name:"NTT Docomo",country:"日本",region:"亚洲",type:"商业运营商",score:7.8,dims:[4,3,4,4,3,3],devPortal:"https://dev.smt.docomone.jp/"},
    {name:"SK Telecom",country:"韩国",region:"亚洲",type:"商业运营商",score:7.6,dims:[4,3,3,4,3,3],devPortal:"https://openapi.sk.com/"},
    {name:"Reliance Jio",country:"印度",region:"亚洲",type:"商业运营商",score:7.4,dims:[4,3,3,3,3,3],devPortal:"https://developer.jio.com"},
    {name:"Bharti Airtel",country:"印度",region:"亚洲",type:"商业运营商",score:7.4,dims:[4,3,3,3,3,3],devPortal:"https://developers.airtel.in/"},
    {name:"MasOrange",country:"西班牙",region:"欧洲",type:"商业运营商",score:7.6,dims:[4,3,4,4,3,3],devPortal:""},
    {name:"Claro",country:"拉美多国",region:"拉美",type:"跨国运营商",score:7.2,dims:[3,3,3,4,3,3],devPortal:"https://www.claroinsight.com.br/"}
  ],
  dimLabels:["API 上线数","API 品类覆盖","商用化进展","安全合规","计费灵活","开发者生态"],
  dimWeights:["25%","20%","20%","12%","13%","10%"],
  dimExplain:[
    "已上线的 CAMARA API 数量。评估标准：运营商已商用发布的 API 数量越多得分越高（5分=15+个API，3分=8-10个，1分=3个以下）",
    "覆盖的 API 类别数。评估标准：认证/设备/位置/网络质量/计费/边缘/IoT 等 7 大类中覆盖几类（5分=全覆盖，3分=覆盖4类，1分=仅认证类）",
    "商用化部署程度。评估标准：有真实商用案例+收入=5分，有试点但无收入=3分，仅宣布未部署=1分",
    "数据安全与合规认证。评估标准：通过 GDPR/PCI DSS/ISO 27001 等认证情况（5分=多项认证，3分=部分认证，1分=未公开认证）",
    "计费模式多样性。评估标准：按次/阶梯/套餐/批发分成/直销等模式覆盖度（5分=5种以上，3分=2-3种，1分=仅直销）",
    "开发者生态成熟度。评估标准：是否有开发者门户、SDK、沙箱测试、文档质量、开发者数量（5分=完整门户+850+开发者，3分=有门户但规模小，1分=无公开门户）"
  ],
  // CAMARA API 清单 (名称与 camaraproject.org 官方一致)
  camaraAPIs:[
    {name:"Number Verification",desc:"验证手机号与设备 SIM 一致性(无 SMS OTP)",status:"Stable",version: "2027-01-02",releaseTag:"r4.2",category:"认证与反欺诈",launchMarkets:35,camaraUrl:"https://camaraproject.org/number-verification/"},
    {name:"Sim Swap",desc:"检测 SIM 卡近期是否被更换",status:"Stable",version: "2027-01-02",releaseTag:"r4.3",category:"认证与反欺诈",launchMarkets:40,camaraUrl:"https://camaraproject.org/sim-swap/"},
    {name:"Device Status",desc:"设备在线/漫游/离线状态查询",status:"Stable",version: "2027-01-02",releaseTag:"r2.2",category:"设备信息",launchMarkets:20,camaraUrl:"https://github.com/camaraproject/DeviceStatus"},
    {name:"Device Roaming Status",desc:"设备漫游状态及所在国家",status:"Stable",version: "2027-01-02",releaseTag:"r2.3",category:"设备信息",launchMarkets:18,camaraUrl:"https://camaraproject.org/device-roaming-status/"},
    {name:"Device Reachability Status",desc:"设备是否可通过 SMS/数据到达",status:"Stable",version: "2027-01-02",releaseTag:"r2.3",category:"设备信息",launchMarkets:15,camaraUrl:"https://camaraproject.org/device-reachability-status/"},
    {name:"Location Verification",desc:"设备位置验证(地理围栏)",status:"Stable",version: "2027-01-02",releaseTag:"r3.2",category:"位置服务",launchMarkets:12,camaraUrl:"https://camaraproject.org/location-verification/"},
    {name:"Quality on Demand",desc:"按需请求网络质量保障(延迟/带宽)",status:"Stable",version: "2027-01-02",releaseTag:"r4.3",category:"网络质量",launchMarkets:8,camaraUrl:"https://camaraproject.org/quality-on-demand/"},
    {name:"Know Your Customer Match",desc:"KYC 身份信息匹配验证",status:"Stable",version: "2027-01-02",releaseTag:"r3.2",category:"认证与反欺诈",launchMarkets:10,camaraUrl:"https://camaraproject.org/know-your-customer-match/"},
    {name:"Know Your Customer Age Verification",desc:"年龄验证(是否成年)",status:"Stable",version: "2027-01-02",releaseTag:"r3.2",category:"认证与反欺诈",launchMarkets:8,camaraUrl:"https://camaraproject.org/know-your-customer-age-verification/"},
    {name:"One Time Password SMS",desc:"标准化 OTP 短信发送",status:"Stable",version: "2027-01-02",releaseTag:"r4.3",category:"认证与反欺诈",launchMarkets:25,camaraUrl:"https://camaraproject.org/one-time-password-sms/"},
    {name:"Carrier Billing",desc:"运营商计费/代扣费 API",status:"Stable",version: "2027-01-02",releaseTag:"r3.2",category:"计费与支付",launchMarkets:12,camaraUrl:"https://camaraproject.org/carrier-billing/"},
    {name:"Call Forwarding Signal",desc:"呼叫转移状态检测(反欺诈)",status:"Stable",version: "2027-01-02",releaseTag:"r4.3",category:"认证与反欺诈",launchMarkets:6,camaraUrl:"https://camaraproject.org/call-forwarding-signal/"},
    {name:"Device Swap",desc:"检测设备是否被更换",status:"Stable",version: "2027-01-02",releaseTag:"r4.3",category:"设备信息",launchMarkets:10,camaraUrl:"https://camaraproject.org/device-swap/"},
    {name:"Silent Authentication",desc:"无感网络认证(替代 SMS OTP，Number Verification 的高级模式)",status:"Stable",version: "2027-01-02",releaseTag:"r3.2",category:"认证与反欺诈",launchMarkets:5,camaraUrl:"https://github.com/camaraproject/SilentAuthentication"},
    {name:"Simple Edge Discovery",desc:"边缘计算节点发现与路由",status:"Stable",version: "2027-01-02",releaseTag:"r3.3",category:"边缘计算",launchMarkets:3,camaraUrl:"https://camaraproject.org/simple-edge-discovery/"},
    {name:"Population Density Data",desc:"区域人口密度估算数据",status:"Stable",version: "2027-01-02",releaseTag:"r4.3",category:"位置服务",launchMarkets:2,camaraUrl:"https://camaraproject.org/population-density-data/"},
    {name:"IoT SIM Fraud Prevention",desc:"物联网 SIM 卡防欺诈(中国电信贡献)",status:"Beta",version: "2027-01-02",releaseTag:"Beta",category:"物联网安全",launchMarkets:1,camaraUrl:"https://camaraproject.org/iot-sim-fraud-prevention/"},
    {name:"QoS Booking",desc:"预约特定时间地点的网络质量保障",status:"Beta",version: "2027-01-02",releaseTag:"r2.3",category:"网络质量",launchMarkets:1,camaraUrl:"https://camaraproject.org/qos-booking/"},
    {name:"Blockchain Public Address",desc:"手机号关联区块链地址(DID)",status:"Stable",version: "2027-01-02",releaseTag:"r2.2",category:"计费与支付",launchMarkets:1,camaraUrl:"https://camaraproject.org/blockchain-public-address/"},
    {name:"Scam Signal",desc:"通话欺诈信号检测(英国银行业反欺诈)",status:"Stable",version: "2027-01-02",releaseTag:"r3.2",category:"认证与反欺诈",launchMarkets:1,camaraUrl:"https://camaraproject.org/scam-signal/"},
    {name:"Number Recycling",desc:"手机号是否被回收重新分配",status:"Stable",version: "2027-01-02",releaseTag:"r3.3",category:"认证与反欺诈",launchMarkets:2,camaraUrl:"https://camaraproject.org/number-recycling/"},
    {name:"Location Retrieval",desc:"设备地理位置获取(基于网络数据)",status:"Stable",version: "2027-01-02",releaseTag:"r3.2",category:"位置服务",launchMarkets:5,camaraUrl:"https://camaraproject.org/location-retrieval/"}
  ],
  apiCategories:["认证与反欺诈","设备信息","位置服务","网络质量","计费与支付","边缘计算","物联网安全"],
  // 热力矩阵: 运营商 x API 能力
  capabilities:["Number Verification","Sim Swap","Device Status","Device Roaming Status","Device Reachability Status","Location Verification","Quality on Demand","Know Your Customer Match","Know Your Customer Age Verification","One Time Password SMS","Carrier Billing","Call Forwarding Signal","Device Swap","Silent Authentication","Simple Edge Discovery","Population Density Data","IoT SIM Fraud Prevention","QoS Booking","Blockchain Public Address","Scam Signal","Number Recycling","Location Retrieval"],
  // 值: 2=已商用  1=试点/部分支持  0=未部署
  heatmap:[
    [2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,0,0,1,1,1,1], // Telefónica
    [2,2,2,2,2,2,2,1,1,2,2,1,2,1,1,0,0,0,0,1,0,1], // Vodafone
    [2,2,2,2,2,2,2,2,2,2,1,2,2,1,1,0,0,0,0,0,0,1], // Orange
    [2,2,2,2,1,2,2,1,1,2,1,1,2,1,1,0,0,0,0,0,0,0], // Deutsche Telekom
    [2,2,1,1,1,1,2,1,1,2,2,0,1,1,0,0,1,1,0,0,0,0], // 中国联通
    [2,2,1,1,1,1,2,1,1,2,2,0,1,1,0,0,1,0,0,0,0,0], // 中国移动
    [2,2,1,1,1,2,2,1,1,2,1,0,1,1,0,1,2,1,0,0,0,0], // 中国电信
    [2,2,0,2,0,2,2,0,0,2,0,0,0,0,0,0,0,0,0,0,0,2], // CITIC Telecom (7个API已在developer.citictel.com上线)
    [2,2,2,1,1,1,1,1,0,2,1,0,1,1,0,0,0,0,0,0,0,0], // Verizon
    [2,2,2,1,1,1,1,1,0,2,1,0,1,1,0,0,0,0,0,0,0,0], // AT&T
    [2,2,1,1,1,1,1,0,0,2,0,0,1,1,0,0,0,0,0,0,0,0], // T-Mobile US
    [2,2,2,1,1,1,1,1,1,2,1,0,1,1,0,0,0,0,0,0,0,0], // NTT Docomo
    [2,2,1,1,1,1,1,0,0,2,1,0,1,1,1,0,0,0,0,0,0,0], // SK Telecom
    [2,2,1,1,1,0,0,1,0,2,1,0,1,1,0,0,0,0,0,0,0,0], // Reliance Jio
    [2,2,1,1,1,0,0,1,0,2,1,0,1,1,0,0,0,0,0,0,0,0], // Bharti Airtel
    [2,2,2,2,2,1,2,1,1,2,1,1,2,1,1,0,0,0,0,0,0,1], // MasOrange
    [2,2,1,1,1,1,0,0,0,2,0,0,1,0,0,0,0,0,0,0,0,0]  // Claro
  ],
  radarDims:["API上线数","品类覆盖","商用进展","安全合规","计费灵活","开发者生态","生态合作","开发者体验"],
  radarData:[
    {name:"Telefónica",values:[5,5,5,5,4,5,5,5]},
    {name:"Orange",values:[5,4,4,5,4,5,5,4]},
    {name:"中国联通",values:[4,5,4,5,5,3,4,3]},
    {name:"中国电信",values:[5,5,4,4,4,3,4,3]},
    {name:"CITIC Telecom",values:[3,3,4,4,4,3,3,2]},
    {name:"Vodafone",values:[5,4,5,5,4,5,4,4]},
    {name:"Verizon",values:[4,3,4,4,3,4,3,3]}
  ],
  channelPartners:[
    {name:"AWS",type:"云厂商/聚合",apis:"Number Verify, SIM Swap, QoD, Device Status",devPortal:"https://aws.amazon.com/marketplace"},
    {name:"Google Cloud",type:"云厂商/聚合",apis:"Number Verify, SIM Swap, QoD",devPortal:"https://cloud.google.com/"},
    {name:"Microsoft Azure",type:"云厂商/聚合",apis:"Number Verify, SIM Swap",devPortal:"https://azure.microsoft.com/"},
    {name:"Twilio",type:"CPaaS",apis:"Number Verify, SIM Swap, OTP, Silent Auth",devPortal:"https://www.twilio.com/docs"},
    {name:"Vonage",type:"CPaaS",apis:"Number Verify, SIM Swap, QoD",devPortal:"https://developer.vonage.com/"},
    {name:"Infobip",type:"CPaaS",apis:"Number Verify, SIM Swap, OTP",devPortal:"https://www.infobip.com/docs"},
    {name:"Sinch",type:"CPaaS",apis:"Number Verify, SIM Swap",devPortal:"https://developers.sinch.com/"},
    {name:"Nokia",type:"设备商/平台",apis:"QoD, Device Status, Number Verify",devPortal:"https://www.nokia.com/"},
    {name:"Aduna",type:"聚合平台",apis:"Number Verify, SIM Swap, QoD, KYC",devPortal:"https://aduna.global/"},
    {name:"IBM Consulting",type:"集成商",apis:"全 API 集成咨询",devPortal:"https://www.ibm.com/consulting"},
    {name:"Huawei",type:"设备商",apis:"QoD, Number Verify",devPortal:"https://developer.huawei.com/"},
    {name:"ZTE",type:"设备商",apis:"QoD",devPortal:"https://www.zte.com.cn/"},
    {name:"Alibaba Cloud",type:"云厂商",apis:"Number Verify, SIM Swap",devPortal:"https://www.alibabacloud.com/"},
    {name:"Meta",type:"技术伙伴",apis:"Number Verify",devPortal:"https://developers.facebook.com/"},
    {name:"Oracle",type:"技术伙伴",apis:"Carrier Billing",devPortal:"https://docs.oracle.com/"},
    {name:"BlackDice",type:"安全/反欺诈",apis:"AI 驱动网络级反欺诈安全能力",devPortal:"https://www.blackdice.com/"},
    {name:"Codec",type:"CPaaS",apis:"Number Verify, SIM Swap, OTP",devPortal:"https://www.codec.com/"},
    {name:"CITIC Telecom",type:"NaaS/聚合",apis:"Number Verify, SIM Swap, QoD, Location, OTP",devPortal:"https://developer.citictel.com/"}
  ],
  // 市场规模数据
  marketData:{
    globalStats:[
      {metric:"运营商集团",value:"86",unit:"家",note:"覆盖全球 80% 移动连接",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/",updateTime:"2026-08-26"},
      {metric:"移动网络",value:"300+",unit:"个",note:"全球范围",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/",updateTime:"2026-08-26"},
      {metric:"渠道合作伙伴",value:"77",unit:"家",note:"云厂商/CPaaS/设备商/安全厂商",sourceUrl:"https://www.linkedin.com/posts/matteo-di-battista-75584b15b_networkapis-opengateway-fraudprevention-activity-7491400899257556994-uoZW",updateTime:"2026-08-25"},
      {metric:"CAMARA 认证 API",value:"36",unit:"个",note:"含 Beta；本站追踪 22 个核心 API(20 Stable / 2 Beta)，20 个已有商用部署",sourceUrl:"https://camaraproject.org/",updateTime:"2026-08-26"},
      {metric:"商用 API 实例",value:"300+",unit:"个",note:"跨 85 个网络",sourceUrl:"https://5gworldpro.com/blog/2026/08/14/network-apis-and-camara-why-telecoms-api-monetization-push-is-finally-working-in-2026/",updateTime:"2026-08-14"},
      {metric:"商用市场",value:"65",unit:"个",note:"27 个市场已 100% API 对齐",sourceUrl:"https://5gworldpro.com/blog/2026/08/14/network-apis-and-camara-why-telecoms-api-monetization-push-is-finally-working-in-2026/",updateTime:"2026-08-14"}
    ],
    marketForecast:[
      {source:"GSMA",metric:"网络 API 市场收入(连接+边缘)",value:"3000",unit:"亿美元",horizon:"5-7年"},
      {source:"GSMA",metric:"API 本身额外营收",value:"300",unit:"亿美元",horizon:"5-7年"},
      {source:"麦肯锡",metric:"网络能力 API 核心价值",value:"300-500",unit:"亿美元",horizon:"至 2030 年"},
      {source:"行业报告",metric:"Number Verification API 市场",value:"112",unit:"亿美元",horizon:"至 2034 年 (CAGR 12.8%)"}
    ],
    regionalProgress:[
      {region:"欧洲",operators:"Telefónica/Vodafone/Orange/DT/MasOrange",apis:"全品类覆盖",note:"商用化领先，QoD 早期部署"},
      {region:"中国内地",operators:"移动/电信/联通",apis:"OTP/QoD/IoT安全/KYC",note:"QoD 三网互通，IoT 安全 API 全球首发"},
      {region:"北美洲",operators:"Verizon/AT&T/T-Mobile",apis:"Number Verify/SIM Swap",note:"商用化中，聚焦反欺诈"},
      {region:"拉美",operators:"Claro/Movistar/Tigo/Antel",apis:"SIM Swap/Number Verify",note:"8 国已上线，快速增长"},
      {region:"亚洲",operators:"Jio/Airtel/NTT/SK",apis:"SIM Swap/Number Verify/OTP",note:"印度三大运营商已上线"},
      {region:"东南亚",operators:"DITO/YTL/Viettel",apis:"SIM Swap/Number Verify",note:"马来西亚 MOU 联合部署"},
      {region:"中东",operators:"Emirates NBD/ADIB/FAB",apis:"Silent Auth/SIM Swap",note:"央行强制禁用 SMS OTP"},
      {region:"大洋洲",operators:"One NZ/Spark/2degrees",apis:"Number Verify/SIM Swap",note:"2G/3G 退网后全面拥抱 Open Gateway"}
    ]
  },
  // 差异化能力矩阵
  diffMatrix:[
    {name:"IoT SIM 防欺诈 API",desc:"全球首个物联网安全 API，中国电信天翼物联贡献",vendors:["中国电信"]},
    {name:"5G QoD 三网互通",desc:"中国三大运营商基于统一标准实现跨网 QoD",vendors:["中国联通","中国移动","中国电信"]},
    {name:"Silent Authentication",desc:"无感网络认证替代 SMS OTP",vendors:["Telefónica","Orange","Verizon"]},
    {name:"QoD 流量优先级",desc:"MasOrange 首批商用 QoD 流量优先级场景",vendors:["MasOrange"]},
    {name:"Agentic AI + API 编排",desc:"AI 智能体自动发现和编排网络 API",vendors:["Telefónica","Nokia"]},
    {name:"A2A 协议试点",desc:"Agent-to-Agent 协议跨运营商 API 编排",vendors:["Orange","Google Cloud","AWS"]},
    {name:"跨境联合 MOU",desc:"多运营商签署 MOU 联合部署网络认证",vendors:["马来西亚运营商","One NZ"]},
    {name:"MCP 能力开放",desc:"基于 Model Context Protocol 开放网络能力",vendors:["中国联通"]}
  ],
  // 商业模式
  billingModels:[
    {model:"按次计费 (Per-Call)",vendors:"Twilio, Vonage, Infobip",desc:"每次 API 调用计费，$0.02-$0.05/次验证，量大可议"},
    {model:"按量阶梯定价",vendors:"AWS, Google Cloud",desc:"按月调用量阶梯计费，大客户可签批量协议"},
    {model:"批发分成",vendors:"Aduna, Sinch",desc:"运营商通过聚合商暴露能力，按调用次数分成"},
    {model:"套餐订阅",vendors:"Sinch, Infobip",desc:"月度/年度 API 套餐，含一定调用量"},
    {model:"运营商直销",vendors:"Telefónica, 中国联通",desc:"运营商直接向企业销售 API 服务"}
  ],
  // 分层参考架构
  // 来源依据: GSMA Open Gateway 白皮书 (定义运营商网络能力暴露框架) + CAMARA API 架构规范 (定义 API 标准化接口) + TM Forum Open API 框架 (定义 BSS/OSS 开放标准)
  // 层级划分逻辑: 从上到下为"从开发者到网络"的数据流路径，上层消费下层能力，下层为上层提供服务
  // 层级关联: 每层通过标准化接口(REST API/OpenAPI)与相邻层通信，CAMARA 规范贯穿"接入→聚合→网关→暴露"四层
  architectureSource:"来源: GSMA Open Gateway 白皮书(网络能力暴露框架) + CAMARA 架构规范(API 标准化接口) + TM Forum Open API 框架(BSS/OSS 开放标准)。层级逻辑: 从上到下为开发者→网络的数据流路径，上层消费下层能力，CAMARA 规范贯穿接入→聚合→网关→暴露四层",
  architecture:[
    {layer:"1. 开发者接入层",desc:"API 门户、文档、SDK、沙箱测试环境。开发者在此层注册、查阅 API 文档、下载 SDK、在沙箱中测试 API 调用",vendors:["GSMA","CAMARA","TM Forum","Telefónica Developer Hub"],relation:"向下调用渠道聚合层或直连 API 网关层获取能力"},
    {layer:"2. 渠道聚合层",desc:"CPaaS/云厂商/NaaS 平台聚合多家运营商 API，提供统一接口和统一计费，企业无需逐一对接每个运营商",vendors:["AWS","Twilio","Vonage","Infobip","Aduna","CITIC Telecom NaaS"],relation:"向上为开发者层提供统一接口，向下通过 API 网关层调用运营商能力"},
    {layer:"3. API 网关层",desc:"认证授权、OAuth2 令牌管理、限流、路由、计量、API 版本管理。运营商在此层控制 API 访问权限和用量",vendors:["Nokia","Telefónica","Orange","华为"],relation:"向上接收聚合层或直连开发者的请求，向下将请求转发至能力编排层或直接到 NEF"},
    {layer:"4. 能力编排层",desc:"API 组合编排、Agentic AI 自动发现和编排 API、A2A 协议跨运营商协同。可将多个 API 组合为复杂业务流程",vendors:["Telefónica","Nokia","Google Cloud","AWS"],relation:"向上为网关层提供组合能力，向下调用 NEF 层暴露的网络能力"},
    {layer:"5. 网络能力暴露层 (NEF)",desc:"5G 核心网 NEF (Network Exposure Function) 映射。将 5G 网络内部能力(QoS/位置/状态)映射为 CAMARA 标准 API 规范",vendors:["华为","中兴","Nokia","Ericsson"],relation:"向上为编排层/网关层提供标准 API，向下调用核心网网元能力"},
    {layer:"6. 核心网/网络层",desc:"5G SA 独立组网、EPC、IMS 等网络基础设施。提供移动性管理、会话管理、策略控制等基础网络能力",vendors:["华为","中兴","Ericsson","Nokia","CITIC Telecom"],relation:"向上为 NEF 层提供网络网元接口，是所有 API 能力的最终来源"},
    {layer:"7. BSS/OSS 层",desc:"计费系统、配额管理、用户身份管理、运营支撑系统。支撑 API 的计量计费、用户签约和运营管理",vendors:["Amdocs","华为","亚信科技","新华三"],relation:"贯穿所有层，为 API 网关层提供计费数据，为开发者层提供用量统计，为 NEF 层提供策略控制"}
  ],
  // API 调用量排行
  apiCallVolume:[
    {operator:"Telefónica",api:"Number Verification",calls:"23 亿",period:"累计 (2024-2026)",unit:"次",source:"Telefónica 财报/GSMA",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/"},
    {operator:"Telefónica",api:"SIM Swap",calls:"3.4 亿",period:"累计 (2024-2026)",unit:"次",source:"Telefónica 财报/GSMA",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/"},
    {operator:"Itaú Unibanco",api:"SIM Swap",calls:"7000 万",period:"月均",unit:"次",source:"Telefónica/GSMA",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/"},
    {operator:"Deutsche Telekom",api:"Quality on Demand",calls:"420 万",period:"月均",unit:"次",source:"5GWorldPro",sourceUrl:"https://5gworldpro.com/blog/2026/08/14/network-apis-and-camara-why-telecoms-api-monetization-push-is-finally-working-in-2026/"},
    {operator:"Twilio (CPaaS 聚合)",api:"多 API 聚合",calls:"3080 万",period:"日均",unit:"笔",source:"5GWorldPro/MWC26",sourceUrl:"https://5gworldpro.com/blog/2026/08/14/network-apis-and-camara-why-telecoms-api-monetization-push-is-finally-working-in-2026/"},
    {operator:"英国银行联盟",api:"Scam Signal",calls:"N/A",period:"2026 上半年",unit:"—",source:"GSMA/FICO",sourceUrl:"https://www.linkedin.com/posts/matteo-di-battista-75584b15b_networkapis-opengateway-fraudprevention-activity-7491400899257556994-uoZW"}
  ],
  // 营收数据
  revenueData:[
    {operator:"Telefónica",revenue:"4500 万",currency:"欧元",period:"年 (2025-2026)",note:"API 业务年收入(GSMA/行业估算，非 Telefónica 官方财报独立披露)，850+ 开发者接入",source:"5GWorldPro/GSMA",sourceUrl:"https://5gworldpro.com/blog/2026/08/14/network-apis-and-camara-why-telecoms-api-monetization-push-is-finally-working-in-2026/"},
    {operator:"GSMA (全行业)",revenue:"3000 亿",currency:"美元",period:"5-7 年预测",note:"网络 API 市场收入 (连接+边缘)",source:"GSMA 预测",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/"},
    {operator:"GSMA (全行业)",revenue:"300 亿",currency:"美元",period:"5-7 年预测",note:"API 本身额外营收",source:"GSMA 预测",sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/"},
    {operator:"麦肯锡 (全行业)",revenue:"300-500 亿",currency:"美元",period:"至 2030 年",note:"网络能力 API 核心价值",source:"麦肯锡报告",sourceUrl:"#"},
    {operator:"行业报告",revenue:"112 亿",currency:"美元",period:"至 2034 年",note:"Number Verification API 市场 (CAGR 12.8%)",source:"行业报告",sourceUrl:"#"}
  ],
  // 覆盖率趋势
  coverageTrends:[
    {period:"2023-02",operators:"21",markets:"3",apis:"8",note:"GSMA 在 MWC 巴塞罗那正式发布 Open Gateway 倡议",source:"GSMA"},
    {period:"2024-03",operators:"47",markets:"9",apis:"12",note:"中国三大运营商发布商用 OTP API",source:"百度百科/GSMA"},
    {period:"2025-03",operators:"61",markets:"25",apis:"18",note:"中国信通院正式加入 GSMA Open Gateway",source:"百度百科"},
    {period:"2025-09",operators:"72",markets:"40",apis:"25",note:"马来西亚运营商签署 MOU 联合部署",source:"U2opia"},
    {period:"2026-03",operators:"80",markets:"55",apis:"30",note:"MWC26: Twilio 日处理 3080 万笔交易",source:"5GWorldPro"},
    {period:"2026-08",operators:"86",markets:"65",apis:"36",note:"300+ 商用实例，77 家渠道合作伙伴，36 个 CAMARA 认证 API",source:"GSMA/CAMARA"}
  ],
  // M6: 商用案例与试商用案例
  commercialCases:[
    {
      company:"中国联通 × 奇瑞汽车 × 蔚来汽车 × 中兴通讯",
      country:"中国",
      region:"中国内地",
      industry:"汽车/车联网",
      apis:["Quality on Demand (QoD)","Communications Quality"],
      apiCount:2,
      type:"商用",
      painPoint:"智能网联汽车需要稳定低延迟的网络通信保障，车联网服务在不同网络条件下体验不一致",
      solution:"中国联通联合奇瑞汽车、蔚来汽车和中兴通讯，基于 Open Gateway QoD API 为车联网场景提供通信质量保障，实现车辆与云端之间的稳定连接",
      results:"发布 GSMA 官方案例研究，展示 QoD API 在车联网领域的商业化应用",
      source:"GSMA 案例研究",
      sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma_study/china-unicom-chery-auto-nio-auto-zte-connected-mobility/",
      date:"2026-08-20"
    },
    {
      company:"Turk Telekom (土耳其电信)",
      country:"土耳其",
      region:"欧洲",
      industry:"无人机/航空",
      apis:["Quality on Demand (QoD)","Device Location Verification"],
      apiCount:2,
      type:"商用",
      painPoint:"无人机飞行需要实时网络通信保障和位置验证，网络不稳定影响飞行安全",
      solution:"基于 Open Gateway QoD API 为无人机飞行提供网络质量保障，结合 Device Location Verification 验证无人机位置在授权飞行区域内",
      results:"发布 GSMA 官方案例研究，展示 Open Gateway API 在无人机安全飞行领域的应用",
      source:"GSMA 案例研究",
      sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/gsma_study/turk-telekom-enabling-safe-drone-operations/",
      date:"2026-08-20"
    },
    {
      company:"Itaú Unibanco",
      country:"巴西",
      region:"拉美",
      industry:"银行/金融",
      apis:["SIM Swap","Number Verification","KYC Match","KYC Age Verification","Device Status","Carrier Billing"],
      apiCount:10,
      type:"商用",
      painPoint:"账户接管欺诈频发，SMS OTP 验证存在 SIM 劫持风险，客户开户流程冗长导致流失率高",
      solution:"集成 10 个 Open Gateway API，核心使用 SIM Swap 检测异常换卡，Number Verification 替代 SMS OTP 实现无感认证，KYC Match 自动匹配身份信息",
      results:"SIM Swap API 月查询量 7000 万次，开户效率提升 15%，首次通话解决率提升 30%，账户接管欺诈显著下降",
      source:"Telefónica / GSMA",
      sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/",
      date:"2024-06"
    },
    {
      company:"Daycoval Bank",
      country:"巴西",
      region:"拉美",
      industry:"银行/金融",
      apis:["SIM Swap","Number Verification"],
      apiCount:2,
      type:"商用",
      painPoint:"远程开户需验证用户手机号真实性，传统 SMS OTP 易被 SIM 交换攻击绕过",
      solution:"通过 Telefónica Brasil 网络调用 SIM Swap API 检测近期换卡记录，Number Verification 确认手机号与设备 SIM 一致",
      results:"开户欺诈风险大幅降低，客户身份验证流程从分钟级缩短至秒级",
      source:"Telefónica",
      sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/",
      date:"2024-03"
    },
    {
      company:"Vinted",
      country:"西班牙",
      region:"欧洲",
      industry:"电商/C2C",
      apis:["Number Verification"],
      apiCount:1,
      type:"商用",
      painPoint:"C2C 二手交易平台用户注册需验证手机号，SMS OTP 成本高且体验差",
      solution:"通过 Telefónica 网络 Number Verification API 直接验证手机号与设备一致性，无需发送短信",
      results:"注册转化率提升，验证成本降低，用户体验改善",
      source:"Telefónica",
      sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/",
      date:"2024-09"
    },
    {
      company:"Frete.com",
      country:"巴西",
      region:"拉美",
      industry:"物流/货运",
      apis:["KYC Match"],
      apiCount:1,
      type:"商用",
      painPoint:"货车司机注册需核实身份，虚假注册导致安全问题",
      solution:"通过 KYC Match API 匹配司机提交的身份信息与运营商登记信息，自动验证姓名、身份证号一致性",
      results:"司机注册审核效率提升，虚假注册大幅减少",
      source:"Telefónica",
      sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/",
      date:"2024-05"
    },
    {
      company:"英国银行反欺诈联盟",
      country:"英国",
      region:"欧洲",
      industry:"银行/金融",
      apis:["Scam Signal"],
      apiCount:1,
      type:"商用",
      painPoint:"英国年度欺诈损失达 4.507 亿英镑，诈骗分子通过电话诱导受害者转账",
      solution:"Vodafone、EE、Virgin Media O2 三家运营商联合部署 Scam Signal API，结合 FICO 与 JT Intelligence 平台，实时检测通话中是否存在诈骗信号",
      results:"诈骗呼叫减少 41%，欺诈损失降低 44%，误报率降低 55%",
      source:"GSMA / FICO",
      sourceUrl:"https://www.linkedin.com/posts/matteo-di-battista-75584b15b_networkapis-opengateway-fraudprevention-activity-7491400899257556994-uoZW",
      date:"2026-06"
    },
    {
      company:"Deutsche Telekom",
      country:"德国/奥地利/希腊/匈牙利",
      region:"欧洲",
      industry:"视频流媒体/云游戏",
      apis:["Quality on Demand (QoD)"],
      apiCount:1,
      type:"商用",
      painPoint:"视频流媒体卡顿率高，云游戏延迟不稳定，用户投诉多",
      solution:"通过 QoD API 按需请求网络质量保障，为视频流和游戏流量分配优先级带宽。与 Broadpeak 合作完成视频流 PoC 验证",
      results:"月均 QoD 会话 420 万次，视频卡顿率显著下降，云游戏体验提升",
      source:"5GWorldPro / GSMA",
      sourceUrl:"https://5gworldpro.com/blog/2026/08/14/network-apis-and-camara-why-telecoms-api-monetization-push-is-finally-working-in-2026/",
      date:"2026-07"
    },
    {
      company:"MasOrange",
      country:"西班牙",
      region:"欧洲",
      industry:"企业/通信",
      apis:["Quality on Demand (QoD)"],
      apiCount:1,
      type:"商用",
      painPoint:"企业客户需要差异化网络质量保障，特定业务流量需优先处理",
      solution:"首批商用 QoD 流量优先级场景，企业客户通过 API 按需请求网络质量保障",
      results:"早期商用部署完成，企业客户网络体验差异化能力上线",
      source:"5GWorldPro",
      sourceUrl:"https://5gworldpro.com/blog/2026/08/14/network-apis-and-camara-why-telecoms-api-monetization-push-is-finally-working-in-2026/",
      date:"2026-07"
    },
    {
      company:"Bharti Airtel / Reliance Jio / Vodafone Idea",
      country:"印度",
      region:"亚洲",
      industry:"银行/金融",
      apis:["SIM Swap"],
      apiCount:1,
      type:"商用",
      painPoint:"印度消费者诈骗率高达 53%，SIM 交换欺诈导致银行账户被盗",
      solution:"印度三大运营商联合上线 SIM Swap API，银行可实时查询用户近期是否更换 SIM 卡，拦截可疑交易",
      results:"累计拦截 530 亿次诈骗呼叫，银行账户接管欺诈显著下降",
      source:"GSMA / 运营商公告",
      sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/",
      date:"2025-11"
    },
    {
      company:"Telefónica",
      country:"西班牙/巴西/德国/英国",
      region:"欧洲",
      industry:"多行业",
      apis:["Number Verification","SIM Swap","KYC Match","QoD"],
      apiCount:15,
      type:"商用",
      painPoint:"多市场多业务需统一认证能力，传统 SMS OTP 成本高且不安全",
      solution:" Telefónica 在旗下 4 个市场全面部署 Open Gateway API，为 850+ 开发者提供标准化网络 API 接入",
      results:"Number Verify 累计调用 23 亿次，SIM Swap 调用 3.4 亿次，API 业务年收入 4500 万欧元",
      source:"Telefónica / GSMA",
      sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/",
      date:"2026-06"
    },
    {
      company:"YBVR",
      country:"西班牙",
      region:"欧洲",
      industry:"VR/体育",
      apis:["Quality on Demand (QoD)"],
      apiCount:1,
      type:"试商用",
      painPoint:"VR 体育赛事直播对网络延迟和带宽要求极高，普通网络体验差",
      solution:"通过 Telefónica 网络 QoD API 为 VR 视频流分配专属带宽和低延迟保障",
      results:"VR 直播体验提升，延迟降低，画质改善",
      source:"Telefónica",
      sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/",
      date:"2025-10"
    },
    {
      company:"Twilio (CPaaS 聚合)",
      country:"全球",
      region:"全球",
      industry:"多行业",
      apis:["Number Verification","SIM Swap","OTP SMS","Silent Authentication"],
      apiCount:4,
      type:"商用",
      painPoint:"全球企业需要统一接口接入多运营商 API，逐一对接成本高",
      solution:"Twilio 作为 CPaaS 聚合商，统一封装多运营商 Open Gateway API，企业通过 Twilio API 即可调用全球近 2/3 移动连接的验证能力",
      results:"MWC26 峰会公布日处理 3080 万笔 API 交易，覆盖近 2/3 全球移动连接",
      source:"5GWorldPro",
      sourceUrl:"https://5gworldpro.com/blog/2026/08/14/network-apis-and-camara-why-telecoms-api-monetization-push-is-finally-working-in-2026/",
      date:"2026-08"
    },
    {
      company:"中国电信 (天翼物联)",
      country:"中国",
      region:"中国内地",
      industry:"物联网",
      apis:["IoT SIM Fraud Prevention"],
      apiCount:1,
      type:"商用",
      painPoint:"物联网 SIM 卡被恶意复制或劫持，IoT 设备安全风险高",
      solution:"全球首个物联网安全 API，检测 IoT SIM 卡异常行为，防止 SIM 卡克隆和欺诈使用",
      results:"正式上线 GSMA Open Gateway 全球地图，纳入 CAMARA 开源项目",
      source:"中国工信新闻网 / China Tech Wire",
      sourceUrl:"https://www.cnii.com.cn/rmydb/202608/t20260820_755729.html",
      date:"2026-08"
    }
  ],
  // M6: 应用场景
  appScenarios:[
    {
      industry:"银行/金融",
      icon:"bank",
      sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/",
      sourceName:"GSMA / Telefónica 商用案例",
      scenarios:[
        {
          scene:"账户开户身份核验",
          need:"远程开户需验证用户身份真实性，防止虚假开户和身份冒用",
          apis:["KYC Match","Number Verification","SIM Swap"],
          desc:"KYC Match 匹配姓名/身份证号，Number Verification 确认手机号真实，SIM Swap 检测近期换卡异常",
          sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/"
        },
        {
          scene:"交易反欺诈",
          need:"大额转账前确认用户设备未被劫持，防止账户接管欺诈",
          apis:["SIM Swap","Device Status","Scam Signal"],
          desc:"SIM Swap 检测换卡，Device Status 确认设备在线，Scam Signal 分析通话是否涉诈",
          sourceUrl:"https://www.linkedin.com/posts/matteo-di-battista-75584b15b_networkapis-opengateway-fraudprevention-activity-7491400899257556994-uoZW"
        },
        {
          scene:"无感登录认证",
          need:"替代 SMS OTP，提升登录体验同时增强安全性",
          apis:["Silent Authentication","Number Verification"],
          desc:"Silent Auth 基于网络层自动完成认证，Number Verification 验证手机号与设备一致性",
          sourceUrl:"https://www.u2opia.com/blog/what-is-silent-network-authentication"
        }
      ]
    },
    {
      industry:"电商/零售",
      icon:"cart",
      sourceUrl:"https://www.gsma.com/solutions-and-impact/gsma-open-gateway/",
      sourceName:"Telefónica 商用案例 (Vinted)",
      scenarios:[
        {
          scene:"用户注册验证",
          need:"C2C/C2B 平台用户注册需低成本验证手机号真实性",
          apis:["Number Verification"],
          desc:"直接验证手机号与设备 SIM 一致性，无需发送短信，降低成本提升转化率"
        },
        {
          scene:"支付安全增强",
          need:"交易支付环节防止 SIM 劫持导致的支付劫持",
          apis:["SIM Swap","Carrier Billing"],
          desc:"支付前查询 SIM Swap 状态，Carrier Billing 支持运营商代扣费"
        }
      ]
    },
    {
      industry:"物流/出行",
      icon:"truck",
      scenarios:[
        {
          scene:"司机/骑手身份审核",
          need:"货运平台需核实司机身份，防止虚假注册",
          apis:["KYC Match","KYC Age Verification"],
          desc:"KYC Match 匹配身份信息，KYC Age Verification 确认年龄合规"
        },
        {
          scene:"车辆位置验证",
          need:"物流配送需验证车辆是否到达指定区域",
          apis:["Device Location Verification"],
          desc:"地理围栏验证设备位置，确认配送到达"
        }
      ]
    },
    {
      industry:"游戏/多媒体",
      icon:"game",
      scenarios:[
        {
          scene:"云游戏低延迟保障",
          need:"云游戏对网络延迟敏感，需稳定低延迟保障",
          apis:["Quality on Demand (QoD)"],
          desc:"QoD API 按需请求低延迟保障，为游戏流量分配优先级带宽"
        },
        {
          scene:"VR/AR 视频流保障",
          need:"VR/AR 直播需高带宽低延迟，普通网络体验差",
          apis:["Quality on Demand (QoD)"],
          desc:"QoD API 为 VR/AR 视频流分配专属带宽，保障沉浸式体验"
        }
      ]
    },
    {
      industry:"物联网",
      icon:"iot",
      scenarios:[
        {
          scene:"IoT SIM 卡防欺诈",
          need:"物联网设备 SIM 卡被克隆或劫持，设备安全风险高",
          apis:["IoT SIM Fraud Prevention"],
          desc:"检测 IoT SIM 卡异常行为，防止克隆和欺诈使用"
        },
        {
          scene:"设备状态监控",
          need:"远程监控 IoT 设备在线状态和漫游位置",
          apis:["Device Status","Device Roaming Status","Device Reachability Status"],
          desc:"组合查询设备在线/漫游/可达状态，实现 IoT 设备全生命周期管理"
        }
      ]
    },
    {
      industry:"企业 IT/安全",
      icon:"shield",
      scenarios:[
        {
          scene:"零信任网络接入",
          need:"企业远程办公需验证设备身份和网络状态",
          apis:["Silent Authentication","Device Status"],
          desc:"Silent Auth 自动认证设备，Device Status 确认设备在线状态后才允许接入"
        },
        {
          scene:"企业账号保护",
          need:"企业账号防接管，防止 SIM 交换攻击",
          apis:["SIM Swap","Number Verification"],
          desc:"关键操作前检测 SIM Swap 状态，Number Verification 二次确认设备"
        },
        {
          scene:"内容年龄合规",
          need:"限制未成年人访问特定内容",
          apis:["KYC Age Verification"],
          desc:"通过运营商数据验证用户年龄是否成年，无需收集身份证号"
        }
      ]
    }
  ],
  // M8: 监管动态
  regulatoryData:[
    {
      regulator:"阿联酋央行 (CBUAE)",
      country:"阿联酋",
      policyName:"Notice 2025/3057",
      date:"2026-03-31",
      newsDate:"2026-03-25",
      effectiveDate:"2026-03-31",
      summary:"要求所有持牌金融机构完全停用 SMS 和邮件 OTP，替代方案包括 FIDO2 passkeys、生物识别、设备绑定等。违规罚款最高 250,000 AED，SMS OTP 欺诈需全额赔偿客户。",
      impact:"Emirates NBD、ADIB、FAB 等已率先切换至生物识别认证，推动 Open Gateway SNA API 需求",
      source:"CBUAE / UAE Advisor Guide",
      sourceUrl:"https://www.uaeadvisorguide.com/2026/03/uae-banks-must-drop-sms-otps-by-31-march.html"
    },
    {
      regulator:"印度储备银行 (RBI)",
      country:"印度",
      policyName:"Authentication Mechanisms for Digital Payment Transactions Directions, 2025",
      date:"2025-09-25",
      newsDate:"2025-09-25",
      effectiveDate:"2026-04-01",
      summary:"要求数字支付交易强制双因子认证，至少一个动态因子。不禁止 SMS OTP 但鼓励采用生物识别、app 令牌等替代方案。跨境 CNP 交易需额外验证。",
      impact:"推动 Jio、Airtel、Vi 与银行加速 SIM Swap API 和 Number Verification API 部署",
      source:"RBI 官网",
      sourceUrl:"https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=61282"
    },
    {
      regulator:"GSMA Identity and Data Community",
      country:"全球",
      policyName:"GSMA Task Force for SIM-based Authentication",
      date:"2026-01-15",
      newsDate:"2026-01-15",
      effectiveDate:"2026 全年推进",
      summary:"GSMA 成立任务组加速 SIM 认证方案普及，解决运营商 entitlement server 支持和设备 OS 兼容问题",
      impact:"加速 Silent Authentication API 在全球运营商中的部署",
      source:"GSMA 官网",
      sourceUrl:"https://www.gsma.com/solutions-and-impact/technologies/mobile-identity/uncategorized/the-dawn-of-a-new-era-for-authentication/"
    },
    {
      regulator:"巴基斯坦 PTCL/Ufone",
      country:"巴基斯坦",
      policyName:"PCI DSS v4.0.1 认证",
      date:"2026-04-27",
      newsDate:"2026-04-27",
      effectiveDate:"2026",
      summary:"PTCL 和 Ufone 通过 PCI DSS v4.0.1 认证，经 Risk Associates 独立评估，覆盖云基础设施和持卡人数据环境",
      impact:"为巴基斯坦电信运营商开展 Carrier Billing API 业务奠定安全合规基础",
      source:"Next Generation Pakistan",
      sourceUrl:"https://nextgenerationpakistan.com?p=24320/"
    },
    {
      regulator:"欧盟 (EU)",
      country:"欧洲",
      policyName:"GDPR 数据保护条例",
      date:"2018-05-25",
      newsDate:"2026-08-20",
      effectiveDate:"持续执行",
      summary:"对所有处理欧盟居民个人数据的组织适用，违规罚款最高 2000 万欧元或全球营收 4%。Telefónica 已建立 GDPR 合规体系并应用于 Open Gateway API，2026 年持续强化 Privacy by Design",
      impact:"Open Gateway API 设计需遵循 Privacy by Design 原则，影响所有在欧洲运营的运营商 API 部署",
      source:"Telefónica / GDPR",
      sourceUrl:"https://www.telefonica.com/en/communication-room/reports/data-privacy-at-telefonica-innovation-and-digital-transparency"
    },
    {
      regulator:"PCI Security Standards Council",
      country:"全球",
      policyName:"PCI DSS v4.0.1",
      date:"2025-03-31",
      effectiveDate:"2025-03-31",
      summary:"支付卡行业数据安全标准 v4.0.1 全面执行，要求强制多因子认证、持续监控和更强加密。适用于所有存储/处理/传输卡数据的组织",
      impact:"运营商部署 Carrier Billing API 需通过 PCI DSS 认证",
      source:"PCI SSC 官网",
      sourceUrl:"https://www.pcisecuritystandards.org/"
    }
  ],
  // M8: CAMARA 标准进展
  camaraStandards:[
    {
      api:"Number Verification",
      repo:"camaraproject/NumberVerification",
      currentVersion:"v2.1.0",
      releaseTag:"r3.2",
      status:"Stable",
      releaseDate:"2025-09-12",
      changelog:"添加 hashedPhoneNumber 模式验证，JWT-bearer 认证流程文档",
      sourceUrl:"https://github.com/camaraproject/NumberVerification/releases"
    },
    {
      api:"SIM Swap",
      repo:"camaraproject/SimSwap",
      currentVersion:"v2.1.0",
      releaseTag:"r3.2",
      status:"Stable",
      releaseDate:"2025-09-17",
      changelog:"公开发布版本，含 sim-swap 2.1.0 和 sim-swap-subscriptions 0.3.0",
      sourceUrl:"https://github.com/camaraproject/SimSwap/releases"
    },
    {
      api:"Quality on Demand",
      repo:"camaraproject/QualityOnDemand",
      currentVersion:"v1.1.0",
      releaseTag:"r3.2",
      status:"Stable",
      releaseDate:"2025",
      changelog:"quality-on-demand v1.1.0 + qos-profiles v1.1.0 + qos-provisioning v0.3.0，向后兼容 v1.0.0",
      sourceUrl:"https://github.com/camaraproject/QualityOnDemand/releases"
    },
    {
      api:"Quality on Demand (RC)",
      repo:"camaraproject/QualityOnDemand",
      currentVersion:"v1.2.0-rc.3",
      releaseTag:"r4.1",
      status:"Release Candidate",
      releaseDate:"2026",
      changelog:"对齐 Commonalities r4.3 (0.8.0) 和 ICM r4.2 (0.5.0)",
      sourceUrl:"https://github.com/camaraproject/QualityOnDemand/releases"
    },
    {
      api:"Number Verification (RC)",
      repo:"camaraproject/NumberVerification",
      currentVersion:"v2.1.0-rc.1",
      releaseTag:"r3.1",
      status:"Release Candidate",
      releaseDate:"2025-07-18",
      changelog:"首个发布候选版本，基于 Commonalities v0.6.0-rc.1",
      sourceUrl:"https://github.com/camaraproject/NumberVerification/releases"
    },
    {
      api:"SIM Swap (RC)",
      repo:"camaraproject/SimSwap",
      currentVersion:"v2.1.0-rc.2",
      releaseTag:"r3.1",
      status:"Release Candidate",
      releaseDate:"2025-07-18",
      changelog:"发布候选版本，含 sim-swap 2.1.0-rc.2 和 subscriptions 0.3.0-rc.1",
      sourceUrl:"https://github.com/camaraproject/SimSwap/releases"
    },
    {
      api:"Commonalities",
      repo:"camaraproject/Commonalities",
      currentVersion:"v0.6.0",
      releaseTag:"r3.3",
      status:"Stable",
      releaseDate:"2025",
      changelog:"API 设计指南和公共工件基础规范",
      sourceUrl:"https://github.com/camaraproject/Commonalities"
    },
    {
      api:"Identity & Consent Management",
      repo:"camaraproject/IdentityAndConsentManagement",
      currentVersion:"v0.4.0",
      releaseTag:"r3.3",
      status:"Stable",
      releaseDate:"2025",
      changelog:"安全互操作性和用户同意管理规范",
      sourceUrl:"https://github.com/camaraproject/IdentityAndConsentManagement"
    }
  ],
  // M8: 合规认证
  complianceData:[
    {
      operator:"Telefónica",
      certification:"GDPR",
      status:"已认证",
      scope:"全集团数据保护管理体系，含 Open Gateway API Privacy by Design",
      certifyingBody:"西班牙数据保护局 (AEPD)",
      date:"持续合规",
      sourceUrl:"https://www.telefonica.com/en/communication-room/reports/data-privacy-at-telefonica-innovation-and-digital-transparency"
    },
    {
      operator:"Telefónica Germany (O2)",
      certification:"ISO/IEC 27001",
      status:"已认证",
      scope:"信息安全管理体系 (ISMS)，网络服务安全",
      certifyingBody:"TISAX / ISO 认证机构",
      date:"2025",
      sourceUrl:"https://reporting.telefonica.de/o2/sustainability/2025"
    },
    {
      operator:"Telefónica Germany (O2)",
      certification:"GDPR",
      status:"已认证",
      scope:"全集团数据保护管理体系 (DSMS)，含 SOC 安全运营中心",
      certifyingBody:"德国数据保护监管机构",
      date:"2025",
      sourceUrl:"https://reporting.telefonica.de/o2/sustainability/2025"
    },
    {
      operator:"PTCL / Ufone",
      certification:"PCI DSS v4.0.1",
      status:"已认证",
      scope:"云基础设施和持卡人数据环境",
      certifyingBody:"Risk Associates (PCI QSA)",
      date:"2026-04-27",
      sourceUrl:"https://nextgenerationpakistan.com?p=24320/"
    },
    {
      operator:"Telefónica",
      certification:"Binding Corporate Rules (BCR)",
      status:"已批准",
      scope:"跨国个人数据传输保护，覆盖 Telefónica 集团全球业务",
      certifyingBody:"西班牙数据保护局 (AEPD)",
      date:"持续合规",
      sourceUrl:"https://www.telefonica.com/en/communication-room/reports/data-privacy-at-telefonica-innovation-and-digital-transparency"
    },
    {
      operator:"Telefónica Germany (O2)",
      certification:"ISO 9001 / ISO 14001 / ISO 50001",
      status:"已认证",
      scope:"质量管理 / 环境管理 / 能源管理",
      certifyingBody:"TÜV 等认证机构",
      date:"2025",
      sourceUrl:"https://reporting.telefonica.de/o2/sustainability/2025"
    },
    {
      operator:"是方电讯 (CHIEF Telecom)",
      certification:"PCI DSS",
      status:"已认证",
      scope:"数据中心基础设施与安全管理",
      certifyingBody:"PCI SSC 授权 QSA",
      date:"2026-04-27",
      sourceUrl:"https://www.chief.com.tw/announce/news/20260427news"
    }
  ],
  _end: true
};