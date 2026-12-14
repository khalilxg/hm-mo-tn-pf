"use client"

import { handleFlouciStart, handleFreeStart } from "./hero-section-action"
import { SUBSCRIPTION_PRICE_MILLIMES, SUBSCRIPTION_PRICE_TND } from "@/lib/pricing"

// Unchanged logic: Flouci payment with the 94 DT amount bound in.
const subscribeWithAmount = handleFlouciStart.bind(null, SUBSCRIPTION_PRICE_MILLIMES)

const REFUND_MAILTO =
  "mailto:contact@aibc.tn?subject=%D8%B7%D9%84%D8%A8%20%D8%A7%D8%B3%D8%AA%D8%B1%D8%AC%D8%A7%D8%B9%20%D8%A7%D9%84%D9%85%D8%A8%D9%84%D8%BA"
const ENTERPRISE_MAILTO =
  "mailto:contact@aibc.tn?subject=%D8%B7%D9%84%D8%A8%20%D9%86%D8%B3%D8%AE%D8%A9%20%D9%85%D8%A4%D8%B3%D8%B3%D9%8A%D8%A9"

export function PricingSection() {
  return (
    <section>
      <div className="wrap">
        <p className="manifesto rv" id="pricing">
          قوة القانون، مع ذكاء اصطناعي <b>يفهمك ويدعمك ويوفر عليك ساعات العمل</b>. لأن مستقبلك يستحق أفضل الأدوات وأسرع
          الحلول، أنشأنا مرشد القانوني التونسي من أجلك.
        </p>

        <div className="plans rv">
          {/* Free trial — handleFreeStart (SSO, 10 messages) */}
          <div className="plan">
            <span className="tag">للتجربة</span>
            <h3>تجربة الطلبة</h3>
            <div className="price">مجانًا</div>
            <p className="vat">بدون دفع وبدون التزام</p>
            <ul>
              <li>10 رسائل مع مرشد</li>
              <li>مساحة القانون مباشرة</li>
              <li>لاكتشاف المنصة قبل الاشتراك</li>
            </ul>
            <form action={handleFreeStart} className="plan-form">
              <button type="submit" className="btn btn-ghost">
                ابدأ التجربة المجانية
              </button>
            </form>
          </div>

          {/* Yearly plan — handleFlouciStart(94000) */}
          <div className="plan main">
            <span className="tag">العرض الأكثر اختيارًا</span>
            <h3>الاشتراك السنوي</h3>
            <div className="price">
              {SUBSCRIPTION_PRICE_TND} <small>دينار / السنة</small>
            </div>
            <p className="vat">السعر بالدينار التونسي (TND) شامل الأداء على القيمة المضافة (TVA)</p>
            <ul>
              <li>اشتراك لمدة 12 شهرًا كاملة</li>
              <li>رسائل غير محدودة مع الذكاء الاصطناعي</li>
              <li>الوصول إلى مكتبة المراجع والنصوص القانونية المتاحة على المنصة</li>
            </ul>
            <form action={subscribeWithAmount} className="plan-form">
              <button type="submit" className="btn btn-primary">
                اشترك الآن عبر Flouci <span className="arrow">←</span>
              </button>
            </form>
          </div>

          {/* Enterprise — contact by email only */}
          <div className="plan">
            <span className="tag">للمؤسسات</span>
            <h3>الخطة المؤسسية</h3>
            <div className="price" style={{ fontSize: 34 }}>
              حل مخصص
            </div>
            <p className="vat">احصل على نسختك الخاصة (Instance) — تواصل معنا لتفاصيل الأسعار والتنفيذ.</p>
            <ul>
              <li>نسخة خاصة كاملة، نشر كصورة Docker</li>
              <li>نطاق DNS خاص وعلامة بيضاء 100%</li>
              <li>إدارة المستخدمين والأذونات</li>
              <li>تكامل API وروبوت المراسلة</li>
              <li>تحكم كامل على مزود الذكاء الاصطناعي</li>
              <li>أمان كامل على خوادمك</li>
            </ul>
            <a href={ENTERPRISE_MAILTO} className="btn btn-ghost">
              اطلب نسختك الخاصة
            </a>
          </div>
        </div>

        <div className="pay rv">
          <div>
            <h3>الدفع الإلكتروني عبر Flouci</h3>
            <p>
              انقر على «اشترك الآن» وسيتم توجيهك بأمان إلى صفحة دفع Flouci. بعد إتمام الدفع ستحصل على الوصول إلى المنصة.
            </p>
            <p>
              لاسترجاع المصاريف في حال الدفع الخطأ، اضغط على «طلب استرجاع المبلغ» وراسلنا على{" "}
              <span className="ltr">contact@aibc.tn</span>. الرجاء الاطلاع على{" "}
              <a href="/cgv">الشروط العامة للبيع</a> قبل إرسال الطلب.
            </p>
          </div>
          <div className="actions">
            <a href={REFUND_MAILTO} className="btn btn-ghost">
              طلب استرجاع المبلغ
            </a>
          </div>
        </div>
        <p className="note">
          جميع الأسعار المعروضة معلنة بالدينار التونسي (TND) وتشمل الأداء على القيمة المضافة (TVA) المعمول به قانونيًا في
          تونس. أي عملية شراء إضافية خارج نطاق الباقة المشترَك فيها (مثل رسائل إضافية أو خدمات تكميلية) تخضع للـ TVA بشكل
          منفصل وتُضاف إلى السعر المعلن وقت الشراء.
        </p>
      </div>

      {/* Floating "buy" button — same server action as before (bottom-left on desktop, bottom bar on mobile) */}
      <div className="float" id="float-actions">
        <form action={subscribeWithAmount}>
          <button type="submit" className="fab buy" aria-label="اشترِ باقة مرشد — 94 دينار / سنة">
            <span>شراء</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 7h12l-1 13H7L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
          </button>
        </form>
      </div>
    </section>
  )
}
