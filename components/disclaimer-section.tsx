import { dict, type Lang } from "@/lib/i18n"

export function DisclaimerSection({ lang = "ar" }: { lang?: Lang }) {
  const t = dict[lang].disclaimer
  return (
    <section className="stone">
      <div className="wrap">
        <div className="head rv" id="disclaimer">
          <h2>{t.title}</h2>
          <p>{t.intro}</p>
        </div>
        <div className="disc">
          {t.points.map((p, i) => (
            <div className="rv" key={p.title} style={{ ["--d" as string]: `${i * 0.1}s` }}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
