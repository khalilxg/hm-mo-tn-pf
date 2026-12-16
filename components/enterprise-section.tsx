import { dict, type Lang } from "@/lib/i18n"

export function EnterpriseSection({ lang = "ar" }: { lang?: Lang }) {
  const t = dict[lang].enterprise
  return (
    <section>
      <div className="wrap">
        <div className="head rv" id="enterprise">
          <h2>{t.title}</h2>
          <p>{t.intro}</p>
        </div>
        <div className="caps">
          {t.caps.map(([t, d], i) => (
            <div className="rv" key={t} style={{ ["--d" as string]: `${i * 0.08}s` }}>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
