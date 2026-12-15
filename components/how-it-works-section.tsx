const steps = [
  {
    label: "الخطوة الأولى",
    title: "اطرح سؤالك القانوني",
    text: "اكتب سؤالك حول درس أو مفهوم أو نص قانوني تونسي بلغة واضحة.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
        <path d="M10 9.5a2 2 0 1 1 3 1.7c-.6.4-1 .8-1 1.5M12 15.5h0" />
      </svg>
    ),
  },
  {
    label: "الخطوة الثانية",
    title: "تحليل مبني على القانون التونسي",
    text: "يساعدك مرشد على استكشاف المراجع القانونية التونسية وفهم ما يتصل بسؤالك.",
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3" />
      </svg>
    ),
  },
  {
    label: "الخطوة الثالثة",
    title: "إجابة مبسطة مع مصادرها",
    text: "تحصل على شرح منظم يساعدك في المراجعة، مع ضرورة الرجوع إلى المصدر الرسمي للتحقق.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6M9 15l2 2 4-4" />
      </svg>
    ),
  },
]

export function HowItWorksSection() {
  return (
    <section className="stone">
      <span className="orb ring" data-depth="-0.12" style={{ width: 520, height: 520, top: -140, left: -180 }} aria-hidden="true" />
      <span className="orb dot" data-depth="-0.25" style={{ width: 10, height: 10, top: '22%', left: '12%' }} aria-hidden="true" />
      <div className="wrap">
        <div className="head rv" id="how-it-works">
          <h2>كيف يعمل مرشد؟</h2>
          <p>
            بكل بساطة: من السؤال إلى شرح منظم ومسنود بالمراجع. لغة كل مساحة حسب مصادرها: مرشد قانون بالعربية فقط، والمالية وغيرها بالحروف اللاتينية.
          </p>
        </div>
        <div className="steps rv-line">
          {steps.map((s, i) => (
            <div className="rv" key={s.title} style={{ ["--d" as string]: `${i * 0.12}s` }}>
              {s.icon}
              <small>{s.label}</small>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <div className="sample rv">
          <small>مثال على سؤال</small>
          <span className="typed" data-text="ما هي شروط صحة العقد حسب مجلة الالتزامات والعقود؟" />
        </div>
      </div>
    </section>
  )
}
