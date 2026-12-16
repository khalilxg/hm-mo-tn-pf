import type { Metadata } from "next"
import Link from "next/link"
import { SocialLinks } from "@/components/social-links"

export const metadata: Metadata = {
  title: "الصفحة غير موجودة | مرشد",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <div className="mz" dir="rtl">
      <main className="nf">
        <div className="wrap">
          <Link className="logo" href="/">
            <img src="/img/logo.png" alt="مرشد" />
            مرشد
          </Link>
          <p className="code">404</p>
          <h1>هذه الصفحة غير موجودة.</h1>
          <p className="lead">ربما تغيّر الرابط أو حُذفت الصفحة. يمكنك العودة إلى الصفحة الرئيسية أو الانتقال مباشرة إلى ما تبحث عنه.</p>
          <div className="actions">
            <Link href="/" className="btn btn-primary">
              الصفحة الرئيسية <span className="arrow">←</span>
            </Link>
            <Link href="/#pricing" className="btn btn-ghost">الأسعار</Link>
            <Link href="/#faq" className="btn btn-ghost">الأسئلة الشائعة</Link>
            <Link href="/#contact" className="btn btn-ghost">اتصل بنا</Link>
          </div>
          <SocialLinks />
        </div>
      </main>
    </div>
  )
}
