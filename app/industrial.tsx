import type { SiteLang } from "./language-path";
import "./industrial.css";

const copy = {
  zh: ["水泵轴承座测点", "无线温振传感器", "离心泵与驱动电机", "泵组监测", "三维示意",
    "传感器安装在泵侧轴承座上，记录这一测点的振动和表面温度。"],
  en: ["Pump bearing housing", "Wireless vibration and temperature sensor", "Centrifugal pump and drive motor", "Pump monitoring", "3D illustration",
    "The sensor on the pump bearing housing measures vibration and surface temperature at that point."],
  ja: ["ポンプの軸受部", "無線振動・温度センサー", "遠心ポンプと駆動モーター", "ポンプの状態監視", "3D イメージ",
    "ポンプの軸受ハウジングに取り付けたセンサーで、振動と表面温度を測定します。"],
  de: ["Lagergehäuse der Pumpe", "Funksensor für Schwingung und Temperatur", "Kreiselpumpe mit Antriebsmotor", "Pumpenüberwachung", "3D-Darstellung",
    "Der Sensor am Lagergehäuse der Pumpe misst Schwingungen und Oberflächentemperatur."],
  ar: ["مبيت محمل المضخة", "مستشعر لاسلكي للاهتزاز ودرجة الحرارة", "مضخة طرد مركزي ومحركها", "مراقبة المضخات", "رسم ثلاثي الأبعاد",
    "يقيس المستشعر المثبّت على مبيت محمل المضخة الاهتزاز ودرجة حرارة السطح عند نقطة التركيب."],
};
type Props = {lang: SiteLang};
type Shot = "aura" | "pump" | "field" | "detail";

function Photo({lang, shot}: Props & {shot: Shot}) {
  const c = copy[lang];
  const single = shot === "aura";
  const hero = shot === "detail";
  const w = single ? 480 : 768;
  const h = { aura: 585, pump: 471, detail: 512, field: 436 }[shot];
  const root = "/images/industrial/" + shot + "-";
  const subject = shot === "pump" ? c[2] : c[single ? 1 : 0];
  return (
    <figure className={"industrial-shot shot-" + shot}>
      <img
        src={root + w * 2 + ".webp"}
        srcSet={root + w + ".webp " + w + "w, " + root + w * 2 + ".webp " + w * 2 + "w"}
        sizes={single ? "(max-width: 520px) 91vw, 430px" : "(max-width: 960px) 94vw, (max-width: 1440px) 47vw, 660px"}
        width={w} height={h} alt={(shot === "pump" ? "" : "Aura P15 · ") + subject}
        loading={hero ? "eager" : "lazy"} decoding="async" fetchPriority={hero ? "high" : "auto"} />
      <figcaption>
        <span>{shot !== "pump" && <><bdi>Aura P15</bdi> · </>}{subject}</span>
        <small>{c[4]}</small>
      </figcaption>
    </figure>
  );
}

export const HeroPhoto = ({lang}: Props) => <Photo lang={lang} shot="detail"/>;
export const ProductPhoto = ({lang}: Props) => <Photo lang={lang} shot="aura"/>;

export function ProductSpotlight({lang}: Props) {
  const c = copy[lang];
  return (
    <section className="product-spotlight wrap">
      <ProductPhoto lang={lang}/>
      <div>
        <p className="eyebrow"><bdi>AUR-10-P15</bdi></p>
        <h2>{c[1]}</h2>
        <p>{c[5]}</p>
      </div>
    </section>
  );
}

export function PumpExample({lang}: Props) {
  const c = copy[lang];
  return (
    <section className="pump-example wrap">
      <div className="pump-intro"><h2>{c[3]}</h2><p>{c[5]}</p></div>
      <div className="pump-images"><Photo lang={lang} shot="pump"/><Photo lang={lang} shot="field"/></div>
    </section>
  );
}

