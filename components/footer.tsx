"use client"

import { useState } from "react"
import Link from "next/link"
import { TunisiaMotif } from "./ui/tunisia-motif"
import { SocialLinks } from "./social-links"
import { dict, homePath, type Lang } from "@/lib/i18n"
import { EditeurSection, ContactInfoSection, CGVSection, PrivacyPolicySection, Divider } from "./legal-content"

export function Footer({ lang = "ar" }: { lang?: Lang }) {
  const t = dict[lang].footer
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <footer>
        <TunisiaMotif className="motif" opacity={0.04} />
        <div className="wrap">
          <div className="cols">
            <div>
              <a className="logo" href={homePath(lang)}>
                <img src="/img/logo.png" alt="" />
                {t.brand}
              </a>
              <p>{t.about}</p>
              <q>{t.quote}</q>
              <SocialLinks lang={lang} />
            </div>
            <div>
              <h4>{t.platform}</h4>
              <ul>
                <li><a href="#pricing">{t.subscription}</a></li>
                <li><a href="#features">{t.features}</a></li>
                <li><a href="#enterprise">{t.enterprise}</a></li>
                <li><a href="#faq">{t.questions}</a></li>
                <li><Link href="/boutiques" className="ltr">ltd.morched.tn</Link></li>
              </ul>
            </div>
            <div>
              <h4>{t.aboutCol}</h4>
              <ul>
                <li><a href="#disclaimer">{t.disclaimer}</a></li>
                <li><a href="#contact">{t.contact}</a></li>
                <li><a href="mailto:contact@aibc.tn" className="ltr">contact@aibc.tn</a></li>
              </ul>
            </div>
            <div>
              <h4>{t.legal}</h4>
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
              {t.rights}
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
