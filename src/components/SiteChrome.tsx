import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export const santriBookCover =
  "/Santri%20Kok%20Gituh_%20%E2%80%93%20Faiz%20Rochmatullah.png";

const links = [
  { label: "Bio", href: "/" },
  { label: "Event", href: "/event" },
  { label: "Ebook", href: "/ebook" },
];

export function Header({ active }: { active: string }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          className="brand"
          href="/"
          aria-label="NuaiMan — Faiz Rochmatullah, halaman utama"
        >
          <img
            className="brand-avatar"
            src="/Waving%20Chibi%20in%20Black%20New%20Balance%20Tee.png"
            alt=""
            aria-hidden="true"
          />
          <span>
            <strong>NuaiMan</strong>
            <small>Faiz Rochmatullah</small>
          </span>
        </a>
        <nav aria-label="Navigasi utama">
          {links.map((link) => (
            <a
              key={link.label}
              className={active === link.label ? "active" : ""}
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-topline">
          <span /> KONTAK <b>•</b>
        </div>
        <div className="footer-heading">
          <div>
            <h2>Mau ngobrol?</h2>
            <p>Pilih jalurnya, biar pesannya sampai ke orang yang tepat.</p>
          </div>
          <img
            className="footer-face"
            src="/Waving%20Chibi%20in%20Black%20New%20Balance%20Tee.png"
            alt=""
            aria-hidden="true"
          />
        </div>
        <div className="contact-grid">
          <a className="contact-card" href="https://wa.me/6285811113905">
            <small>WHATSAPP</small>
            <strong>Faiz Rochmatullah</strong>
            <span>+62 858-1111-3905</span>
            <b>◉ &nbsp;Chat via WhatsApp</b>
          </a>
          <a
            className="contact-card"
            href="https://www.instagram.com/rochmatullahiwabarakaatuh?fqnt=MWNnOXI0dWU5bDEyYQ=="
          >
            <small>INSTAGRAM</small>
            <strong>rochmatullahiwabarakaatuh</strong>
            <span>Bio: 88% MBTI Introvert</span>
            <b>＠ &nbsp;Chat via Instagram</b>
          </a>
          <a className="contact-card" href="mailto:faisf5408@gmail.com">
            <small>EMAIL</small>
            <strong className="email">faisf5408@gmail.com</strong>
            <span>Untuk kerja sama &amp; pertanyaan lain</span>
            <b>✉ &nbsp;Kirim email</b>
          </a>
        </div>
        <div className="footer-bottom">
          <div className="social-circles">
            <span>◎</span>
            <span>＠</span>
            <span>✉</span>
          </div>
          <nav aria-label="Navigasi footer">
            {links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <small>© 2026 Faiz Rochmatullah</small>
        </div>
        <p className="emergency">
          Website ini bukan layanan gawat darurat. Jika kamu atau orang terdekat
          sedang dalam bahaya, segera
          <br />
          hubungi <a href="tel:112">112</a> atau datang ke IGD rumah sakit
          terdekat.
        </p>
      </div>
    </footer>
  );
}

export function Page({
  active,
  children,
}: {
  active: string;
  children: ReactNode;
}) {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (
      !main ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -48px 0px", threshold: 0.05 },
    );

    main.querySelectorAll("section").forEach((section) => {
      if (section.getBoundingClientRect().top > window.innerHeight * 0.9) {
        section.classList.add("reveal-on-scroll");
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header active={active} />
      <main ref={mainRef}>{children}</main>
      <Footer />
    </>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
      <b>•</b>
    </div>
  );
}

export function ButtonLink({
  children,
  href = "#kontak",
  outline = false,
}: {
  children: ReactNode;
  href?: string;
  outline?: boolean;
}) {
  return (
    <a className={`button ${outline ? "button-outline" : ""}`} href={href}>
      {children}
    </a>
  );
}

export function BookCover({
  variant,
  title,
  imageSrc,
}: {
  variant: string;
  title: string;
  imageSrc?: string;
}) {
  if (imageSrc) {
    return (
      <img
        className={`book-cover ${variant} book-cover-photo`}
        src={imageSrc}
        alt={`Sampul buku ${title}`}
      />
    );
  }

  return (
    <div
      className={`book-cover ${variant}`}
      role="img"
      aria-label={`Sampul buku ${title}`}
    >
      <span className="cover-window" />
      <span className="cover-sun" />
      <span className="cover-plant">♧</span>
      <span className="cover-people">♙</span>
      <span className="cover-title">{title}</span>
      <span className="cover-author">
        dr. Andreas
        <br />
        Kurniawan, Sp.KJ
      </span>
    </div>
  );
}
