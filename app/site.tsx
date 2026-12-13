"use client";
import { HeroPhoto } from "./industrial";
import { useEffect } from "react";
import JapaneseSite from "./japanese";
import Assessment from "./assessment";
import InternationalSite from "./international";
import LanguageSwitcher, {type SiteLang} from "./languages";
import Image from "next/image";
import Secondary from "./sections";
import RuleKnowledge from "./rule-knowledge";
import brandDesign from "./brand-design.json";
import {
  ArrowUpRight,
  ArrowRight,
  Activity,
  Network,
  Cpu,
  Workflow,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
export type PageKey = "home" | "products" | "applications" | "about" | "contact" | "brand";
export function Mark() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="brand-mark">
      <rect width="64" height="64" rx="10" fill={brandDesign.blue} />
      <circle
        cx="32"
        cy="32"
        r={brandDesign.circleRadius}
        stroke="white"
        strokeWidth={brandDesign.circleStroke}
      />
      <path d={brandDesign.symbolPath} fill="white" />
    </svg>
  );
}
export function Wordmark() {
  return (
    <span className="brand-type">
      <span className="sr-only">交泰智能 LinkedTi</span>
      <span className="brand-chinese" aria-hidden="true">{Array.from("交泰智能").map((letter, i) => <span key={i}>{letter}</span>)}</span>
      <small className="brand-english" aria-hidden="true">{Array.from("LinkedTi").map((letter, i) => <span key={i}>{letter}</span>)}</small>
    </span>
  );
}
export const productData = [
  {
    name: "Aura",
    id: "aura",
    code: "01 / SENSING",
    Icon: Activity,
    zh: "工业传感器",
    en: "Industrial sensors",
    descZh: "采集温度、振动与电流等状态信息，为设备趋势跟踪与故障分析提供现场依据。",
    descEn:
      "Capture temperature, vibration, and current measurements to support condition trends and fault analysis.",
  },
  {
    name: "Conflux",
    id: "conflux",
    code: "02 / CONNECTIVITY",
    Icon: Network,
    zh: "工业网关",
    en: "Industrial gateways",
    descZh: "连接传感器与现有自动化系统，按配置执行局部逻辑，并向 PLC/DCS 提供设备状态与报警。",
    descEn:
      "Connect sensors to existing automation, execute configured local logic, and provide equipment status and alarms to PLC/DCS systems.",
  },
  {
    name: "Euda",
    id: "euda",
    code: "03 / INTELLIGENCE",
    Icon: Cpu,
    zh: "设备健康与运维软件",
    en: "Equipment health software",
    descZh: "结合专业分析与诊断规则，将设备监测衔接到工单和维护记录。",
    descEn:
      "Bring analysis and diagnostic rules together with work orders and maintenance records.",
  },
  {
    name: "Agent",
    id: "agent",
    code: "04 / COLLABORATION",
    Icon: Workflow,
    zh: "工业运维智能体",
    en: "Industrial maintenance AI",
    descZh: "融合设备机理与大模型，串联分析、现场复核、报告与知识沉淀，持续积累可复用的运维经验。",
    descEn:
      "Combine equipment physics and language models to connect analysis, field verification, reporting, and reusable maintenance knowledge.",
  },
];
function FlowVisual({ en }: { en: boolean }) {
  return (
    <figure
      className="flow-visual"
      aria-label={
        en
          ? "Architecture: sensing, edge integration, diagnostics, and maintenance feedback"
          : "架构示意：现场感知、边缘接入、智能诊断与运维反馈"
      }
    >
      <div className="flow-grid" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="visual-caption">
        <span className="signal-dot" />
        {en ? "CONNECTED MAINTENANCE" : "工业设备 · 智能协同"}
        <span>LinkedTi</span>
      </div>
      <svg className="flow-lines" viewBox="0 0 620 520" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="flowGradient">
            <stop stopColor="#5892ff" />
            <stop offset="1" stopColor="#91bfff" />
          </linearGradient>
        </defs>
        <path
          d="M85 165H180Q210 165 235 195L310 260L450 120M85 370H170Q205 370 230 335L310 260L485 365M450 120H520V365H485"
          stroke="url(#flowGradient)"
          strokeWidth="1.5"
        />
        <path
          className="flow-trace"
          d="M85 165H180Q210 165 235 195L310 260L485 365"
          stroke="#c3dcff"
          strokeWidth="3"
          strokeDasharray="8 240"
        />
      </svg>
      <div className="flow-node node-sensor">
        <Activity />
        <div>
          <b>Aura</b>
          <span>{en ? "Field sensing" : "现场感知"}</span>
        </div>
      </div>
      <div className="flow-node node-edge">
        <Network />
        <div>
          <b>Conflux</b>
          <span>PLC / DCS</span>
        </div>
      </div>
      <div className="flow-core">
        <div className="core-mark">
          <Mark />
        </div>
        <Wordmark />
        <span>{en ? "Equipment intelligence" : "设备健康智能"}</span>
      </div>
      <div className="flow-node node-software">
        <Cpu />
        <div>
          <b>Euda</b>
          <span>{en ? "Diagnostics" : "智能诊断"}</span>
        </div>
      </div>
      <div className="flow-node node-agent">
        <Workflow />
        <div>
          <b>Agent</b>
          <span>{en ? "Maintenance workflow" : "运维协同"}</span>
        </div>
      </div>
      <div className="visual-foot">
        <span>{en ? "SENSE → UNDERSTAND → ACT" : "感知 → 理解 → 行动"}</span>
        <span>{en ? "Architecture overview" : "技术架构示意"}</span>
      </div>
    </figure>
  );
}

export default function Site({ page, lang }: { page: PageKey; lang: SiteLang }) {
  if (page === "contact") return <Assessment lang={lang} />;
  if (lang === "de" || lang === "ar") return <InternationalSite page={page} lang={lang}/>;
  return lang === "ja" ? <JapaneseSite page={page} /> : <BilingualSite page={page} lang={lang} />;
}
function BilingualSite({ page, lang }: { page: PageKey; lang: "zh" | "en" }) {
  const en = lang === "en";
  const t = (zh: string, english: string) => (en ? english : zh);
  const href = (p = "") => `${en ? "/en" : ""}/${p}`.replace(/\/$/, "") || "/";
  useEffect(() => {
    document.documentElement.dir = "ltr";
    document.documentElement.lang = en ? "en" : "zh-CN";
  }, [en]);
  const nav = [
    ["products", "产品与技术", "Products"],
    ["applications", "行业应用", "Applications"],
    ["about", "关于交泰", "About"],
  ] as const;
  return (
    <div lang={en ? "en" : "zh-CN"}>
      <a href="#main" className="skip-link">
        {t("跳转至正文", "Skip to content")}
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a href={href()} className="brand" aria-label={t("交泰智能首页", "LinkedTi home")}>
            <Mark />
            <Wordmark />
          </a>
          <nav className="desktop-nav" aria-label={t("主导航", "Main navigation")}>
            {nav.map(([p, zh, eng]) => (
              <a href={href(p)} key={p} aria-current={page === p ? "page" : undefined}>
                {t(zh, eng)}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <LanguageSwitcher lang={lang} page={page}/>
            <a className="header-cta" href={href("contact")}>
              {t("技术交流", "Let’s talk")}
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <nav className="mobile-nav" aria-label={t("移动导航", "Mobile navigation")}>
          {nav.map(([p, zh, eng]) => (
            <a key={p} href={href(p)} aria-current={page === p ? "page" : undefined}>
              {t(zh, eng)}
            </a>
          ))}
        </nav>
      </header>
      <main id="main">
        {page === "home" ? (
          <>
            <section className="hero wrap">
              <div className="hero-copy">
                <div className="eyebrow">
                  <span />
                  {t(
                    "关键旋转设备 · 预测性维护",
                    "PREDICTIVE MAINTENANCE FOR ROTATING EQUIPMENT",
                  )}
                </div>
                <h1 className="brand-promise" lang="en">
                  Not one more thing to manage.
                  <br />
                  <em>One less thing to do.</em>
                </h1>
                {!en && <h2 className="hero-subtitle" style={{ textWrap: "balance" }}>不是多一件事要管，而是少一件事要做。</h2>}
                <p>
                  {t(
                    "电机、水泵和齿轮箱的振动变化，可以提前提示磨损。交泰把设备状态接入已有控制系统，让值班员看到报警，让维修班组有时间复核异常、备好配件、安排检修。",
                    "Changes in vibration can reveal wear in motors, pumps and gearboxes. LinkedTi brings equipment health into your control system so operators see alarms and maintenance crews have time to investigate, order parts and schedule repairs.",
                  )}
                </p>
                <div className="actions">
                  <a className="button primary" href="#integration">
                    {t("看设备如何接入中控", "See how it connects")}
                    <ArrowUpRight size={19} />
                  </a>
                  <a className="text-link" href="#field-case">
                    {t("看辊道轴承案例", "Read the bearing case")}
                    <ArrowRight size={18} />
                  </a>
                </div>
                <div className="hero-notes">
                  <span>{t("软硬一体", "Integrated hardware and software")}</span>
                  <span>{t("控管融合", "Control and maintenance")}</span>
                  <span>{t("AI 协同", "AI-assisted teamwork")}</span>
                </div>
              </div>
              <HeroPhoto lang={lang} />
            </section>
            <section className="section wrap" id="integration">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">{t("控管融合 · 水泵应用示意", "CONTROL INTEGRATION · PUMP EXAMPLE")}</p>
                  <h2>{t("一台水泵振动升高，谁先知道？", "A pump starts vibrating. Who sees it first?")}</h2>
                </div>
                <p>{t("同一个异常，在中控室是一条设备报警，在维修班组是一项待复核的任务。两边说的是同一台泵。", "Operators need an alarm on the pump they already supervise. Maintenance needs evidence to check that same pump. Both start with the same change in vibration.")}</p>
              </div>
              <div className="integration-grid">
                <article>
                  <span>Sense · Aura</span>
                  <h3>{t("在轴承座上看见变化", "Measure at the bearing housing")}</h3>
                  <p>{t("Aura 无线温振传感器记录测点的振动和温度。工程师对照相近工况下的历史趋势，判断这次升高是否值得检查。", "An Aura wireless sensor records vibration and temperature at the bearing housing. Engineers compare readings under similar operating conditions to decide whether the rise needs investigation.")}</p>
                </article>
                <article>
                  <span>Control · Conflux</span>
                  <h3>{t("让当班人员在中控看到报警", "Bring the alarm to the control room")}</h3>
                  <p>{t("Conflux 在边缘按配置执行局部逻辑，将状态和报警送入现有 PLC / DCS。需要联动时，由现场控制系统按项目确认的逻辑响应。", "Conflux runs configured local logic and passes status and alarms to the existing PLC or DCS. Where a control response is required, the plant system acts according to the agreed logic.")}</p>
                </article>
                <article>
                  <span>Collaborate · Euda + Agent</span>
                  <h3>{t("让维修班组带着线索去复核", "Give the crew a starting point")}</h3>
                  <p>{t("工程师在 Euda 查看趋势和频谱，决定检查哪个部位。按项目配置的 Agent 辅助整理分析记录和报告，复核结果随工单交给下一班。", "Engineers review trends and spectra in Euda and decide where to inspect. A project-configured agent helps prepare notes and reports. The work order carries the findings into the next shift.")}</p>
                </article>
              </div>
            </section>
            <section className="section wrap" id="field-case">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">{t("项目实践", "IN PRACTICE")}</p>
                  <h2>
                    {t("振动先给出了线索。", "The vibration told the story first.")}
                  </h2>
                </div>
              </div>
              <a className="case-feature" href={href("applications")}>
                <div className="case-marker">
                  <span>Fe</span>
                  <small>STEEL INDUSTRY</small>
                </div>
                <div>
                  <span className="pill">
                    {t("钢铁 · 真实项目实践", "STEEL · PROJECT EXPERIENCE")}
                  </span>
                  <h3>
                    {t(
                      "巡检未见明显异常，检修确认轴承损伤。",
                      "No obvious signs on inspection. Bearing damage confirmed during maintenance.",
                    )}
                  </h3>
                  <p>
                    {t(
                      "交泰通过振动监测与故障分析识别轧机辊道轴承损伤线索。随后拆检确认滚珠损伤，客户及时完成更换。",
                      "Vibration monitoring and analysis identified signs of bearing damage in a rolling mill roller table. A subsequent inspection confirmed damage to the bearing balls, and the customer replaced the bearing.",
                    )}
                  </p>
                </div>
                <ArrowUpRight className="case-arrow" />
              </a>
            </section>
            <section className="software-section">
              <div className="wrap">
                <div className="section-heading"><h2>{t("提前知道，现场有什么不同？", "What changes when you know earlier?")}</h2></div>
                <div className="integration-grid">
                  <article>
                    <span lang="en">Make Operations Predictable.</span>
                    <h3>{t("把检修排进生产计划", "Schedule the work around production")}</h3>
                    <p>{t("及早发现劣化迹象，班组就有时间核查备件、协调人手，选择合适的检修窗口。", "Earlier signs of wear give crews time to check spares, assign people and agree on a maintenance window.")}</p>
                  </article>
                  <article>
                    <span lang="en">Make Industrial Work Better.</span>
                    <h3>{t("让夜班接得住上一班的判断", "Give the next shift a head start")}</h3>
                    <p>{t("哪个测点异常、上次查过什么、接下来该看哪里，都能随工单交接。让工程师少花时间找记录，多花时间做判断。", "The next shift can see which point changed, what was checked and where to look next. Engineers spend less time chasing records and more time on the equipment.")}</p>
                  </article>
                  <article>
                    <span lang="en">Make Assets Live Longer.</span>
                    <h3>{t("趁局部磨损时安排处理", "Address wear while it is still local")}</h3>
                    <p>{t("跟踪电机、水泵和齿轮箱的关键部件，趁小问题尚可处理时安排维护，让整机有机会服役更久。", "Track critical components in motors, pumps and gearboxes. Addressing wear early helps protect the rest of the machine and extend its working life.")}</p>
                  </article>
                </div>
              </div>
            </section>
            <section className="section wrap" id="products">
              <div className="architecture-intro">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">{t("产品与技术", "PRODUCTS & TECHNOLOGY")}</p>
                    <h2>
                      {t("从现场感知，", "From the field,")}
                      <br />
                      {t("到智能协同。", "to intelligent action.")}
                    </h2>
                  </div>
                  <p>
                    {t(
                      "按现场需求组合传感器、网关、软件与 AI 能力，融入客户已有的自动化和运维体系。",
                      "Combine sensors, gateways, software, and AI to fit your site and work within your existing automation and maintenance systems.",
                    )}
                  </p>
                </div>
                <FlowVisual en={en} />
              </div>
              <div className="product-grid">
                {productData.map((p) => (
                  <a className="product-card" key={p.id} href={href("products") + "#" + p.id}>
                    <div className="product-top">
                      <p.Icon size={28} />
                      <ArrowUpRight size={20} />
                    </div>
                    <span className="micro">{p.code}</span>
                    <h3>{p.name}</h3>
                    <h4>{t(p.zh, p.en)}</h4>
                    <p>{t(p.descZh, p.descEn)}</p>
                  </a>
                ))}
              </div>
            </section>
            <RuleKnowledge lang={en ? "en" : "zh"} />
            <section className="software-section">
              <div className="wrap software-layout">
                <div>
                  <p className="eyebrow">{t("设备智能", "EQUIPMENT INTELLIGENCE")}</p>
                  <h2>
                    {t("看见变化，", "See the change.")}
                    <br />
                    {t("理解原因。", "Understand the cause.")}
                  </h2>
                  <p className="muted">
                    {t(
                      "让状态数据成为维护的依据。通过趋势、频谱与诊断规则，帮助现场团队缩小排查范围。",
                      "Make condition data useful for maintenance. Trends, spectra, and diagnostic rules help teams focus their investigation.",
                    )}
                  </p>
                  <a className="text-link" href={href("products") + "#euda"}>
                    {t("了解 Euda 软件", "Discover Euda")}
                    <ArrowRight size={18} />
                  </a>
                </div>
                <figure className="screen-frame">
                  <div className="window-bar">
                    <span />
                    <span />
                    <span />
                    <b>Euda / {t("设备状态总览", "Equipment overview")}</b>
                  </div>
                  <Image
                    unoptimized
                    src="/images/euda-overview.png"
                    alt={t(
                      "软件手册中的设备状态概览界面",
                      "Equipment status overview from the software manual",
                    )}
                    width={1267}
                    height={576}
                    loading="lazy"
                  />
                  <figcaption>
                    {t("软件操作手册界面示例", "Interface example from the software user manual")}
                  </figcaption>
                </figure>
              </div>
            </section>
          </>
        ) : (
          <Secondary page={page} en={en} href={href} />
        )}
        {page !== "contact" && (
          <section className="contact-band wrap">
            <div>
              <p className="eyebrow" lang="en">{page === "home" ? "Make Industrial Work Better." : "LET’S CONNECT"}</p>
              <h2>
                {t("从一台关键设备，", "Start with one")}
                <br />
                {t("开始交流。", "critical asset.")}
              </h2>
            </div>
            <a className="button primary" href={href("contact")}>
              {page === "home" ? t("评估设备维护现状", "Assess your maintenance practices") : t("讨论你的应用", "Discuss your application")}
              <ArrowUpRight size={20} />
            </a>
          </section>
        )}
      </main>
      <footer className="wrap">
        <div className="footer-top">
          <a className="brand" href={href()}>
            <Mark />
            <Wordmark />
          </a>
          <p>{t("不是多一件事要管，而是少一件事要做。", "Not one more thing to manage. One less thing to do.")}</p>
          <div>
            <a href="mailto:sales@linkedti.com">
              <Mail size={16} />
              sales@linkedti.com
            </a>
            <a href="tel:+8613951419340">
              <Phone size={16} />
              +86 139 5141 9340
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()}{" "}
            {t("安徽交泰智能技术有限公司", "LinkedTi. All rights reserved.")}
          </span>
          <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
            皖ICP备2023008887号-2
          </a>
          <span>
            <MapPin size={14} />
            {t("安徽省合肥市高新区红宝石R栋", "Building R, Hongbaoshi, Hefei, Anhui, China")}
          </span>
        </div>
      </footer>
    </div>
  );
}
