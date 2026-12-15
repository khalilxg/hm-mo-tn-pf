"use client"

import { useState } from "react"
import Link from "next/link"
import { TunisiaMotif } from "./ui/tunisia-motif"
import { SocialLinks } from "./social-links"
import { EditeurSection, ContactInfoSection, CGVSection, PrivacyPolicySection, Divider } from "./legal-content"

export function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <footer>
        <TunisiaMotif className="motif" opacity={0.04} />
        <div className="wrap">
          <div className="cols">
            <div>
              <a className="logo" href="#">
                <img src="/img/logo.png" alt="" />
                مرشد القانوني التونسي
              </a>
              <p>
                مرشد .. أول منصة للمساعد القانوني الذكي في تونس. منصة مرشد قانون تساعد طلبة الحقوق على الوصول إلى أكثر من
                5000 وثيقة قانونية تونسية، وتسهيل المراجعة والتحضير للامتحانات.
              </p>
              <q>ابدأ رحلتك في إتقان القانون التونسي مع مرشد قانون</q>
              <SocialLinks />
            </div>
            <div>
              <h4>المنصة</h4>
              <ul>
                <li><a href="#pricing">الاشتراك</a></li>
                <li><a href="#features">المميزات</a></li>
                <li><a href="#enterprise">المؤسسات</a></li>
                <li><a href="#faq">الأسئلة</a></li>
              </ul>
            </div>
            <div>
              <h4>عن المنصة</h4>
              <ul>
                <li><a href="#disclaimer">إخلاء المسؤولية</a></li>
                <li><a href="#contact">اتصل بنا</a></li>
                <li><a href="mailto:contact@aibc.tn" className="ltr">contact@aibc.tn</a></li>
              </ul>
            </div>
            <div>
              <h4>قانوني</h4>
              <ul>
                <li>
                  <button type="button" className="linklike" onClick={() => setIsModalOpen(true)}>
                    Mentions légales
                  </button>
                </li>
                <li><Link href="/cgv">Conditions générales de vente</Link></li>
                <li><Link href="/politique-de-confidentialite">Politique de confidentialité</Link></li>
              </ul>
            </div>
          </div>
          <div className="legal">
            <span>
              &copy; 2026 مرشد قانون. جميع الحقوق محفوظة.
            </span>
            <a className="aibc" href="https://web.aibc.tn" target="_blank" rel="noopener noreferrer">
              <i />
              Made by <b>AIBC</b>
              <span className="go" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Mentions légales modal — same content as before */}
      {isModalOpen && (
        <div
          className="legal-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Mentions légales"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false)
          }}
        >
          <div className="legal-box" dir="ltr">
            <div className="legal-head">
              <h2>Mentions légales</h2>
              <button type="button" onClick={() => setIsModalOpen(false)} aria-label="Fermer">
                &times;
              </button>
            </div>
            <div className="legal-body">
              <EditeurSection />
              <ContactInfoSection />
              <Divider />
              <CGVSection />
              <Divider />
              <PrivacyPolicySection />
            </div>
            <div className="legal-foot">
              <button type="button" className="btn btn-primary" onClick={() => setIsModalOpen(false)}>
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
