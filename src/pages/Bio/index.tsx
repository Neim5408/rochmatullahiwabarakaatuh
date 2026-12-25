import {
  BookCover,
  ButtonLink,
  Eyebrow,
  Page,
} from "../../components/SiteChrome";
import { assetUrl, routeHref, santriBookCover } from "../../paths";

const partners = [
  "NaNaNu",
  "Laptop",
  "Komputer",
  "◇",
  "Kopi Americano",
  "Buku",
  "Charger",
  "Wi-Fi",
  "Playlist Naruto",
  "Mainan",
  "Kucing",
  "Salah Klik",
  "Kasur",
  "Tidur Siang",
  "Memasak",
  "Nge-blank",
  "Tab Kebanyakan",
  "Ngantuk",
  "Sakit Punggung",
  "Pulpen",
  "Pensil",
];

export function BioPage() {
  return (
    <Page active="Bio">
      <section className="bio-hero wrap two-col">
        <div className="hero-copy">
          <Eyebrow>PENDIAM · PENDENGAR · PENCERAMAH</Eyebrow>
          <h1>
            <span className="hero-name-first">Faiz Rochmatullah</span>
            <br />
            Widhaputra
          </h1>
          <p className="lead-script">
            Seorang Introvert yang suka
            <br />
            bercanda.
          </p>
          <p>
            88 % MBTI (Myers-Briggs Type Indicator) Introvert, yaa itu Aku.
            Orangnya suka menyendiri. Mood nya juga gampang berubah, kadang suka
            sedih, kadang suka seneng. Tapi, Aku selalu berusaha untuk tetap
            positif dan menebar kebaikan.
          </p>
          <ButtonLink href={routeHref("/event")}>
            Dengerin Introvert Bercerita&nbsp; →
          </ButtonLink>
        </div>
        <div className="portrait-frame">
          <img
            src={assetUrl("WhatsApp Image 2026-12-24 at 16.12.51.jpeg")}
            alt="Potret seorang psikiater"
          />
        </div>
      </section>

      <section className="story-section section-pad">
        <div className="wrap two-col story-grid">
          <div>
            <h2>
              Introvert yang
              <br />
              suka bercanda?
            </h2>
            <p>
              Yap, si Faiz ini... Atau waktu dulu dipanggil si Naim, suka
              membranding dirinya sebagai "Introvert yang suka bercanda".
            </p>
            <p>
              Katanya sih, Kalau lagi sedih banget, Dia biasanya suka nonton
              podcast atau baca buku. Tapi kalau lagi seneng, Dia suka banget
              main game namanya Genshin Impact. Pokoknya, Dia itu orangnya
              fleksibel banget deh.
            </p>
            <blockquote className="rust-quote">
              “Yaa begitu lah hidup, Just keep it simple”
            </blockquote>
            <p>dan memutuskan untuk melihat hidup dari sisi introvertnya.</p>
          </div>
          <aside className="meme-note">
            <p>
              Kira-kira seperti ini ekspresi
              <br />
              wajahnya di hari itu:
            </p>
            <div className="meme-art">
              <img
                src={assetUrl("WhatsApp Image 2026-12-24 at 21.25.52.jpeg")}
                alt="Foto Faiz sedang tersenyum"
              />
            </div>
            <b>
              dan sejak saat itu, hidup jadi
              <br />
              terasa sedikit lebih lucu.
            </b>
          </aside>
        </div>
      </section>

      <section className="services-section section-pad">
        <div className="wrap two-col services-grid">
          <div>
            <h2>Eh, Faiz kamu bisa apa?</h2>
            <h3>Maunya apa? Saya multitalent orangnya wkwk</h3>
            <p>
              Dalam kesehariannya, Faiz suka banget di depan layar komputer. Dia
              suka banget nulis, bikin konten, dan ngobrol sama orang-orang yang
              mau ngobrol sama dia. Tapi kalau lagi capek, yaaa tidur aja deh.
            </p>
            <p>
              Dia juga suka banget ngobrol sama orang-orang yang lagi ada
              masalah, dan kadang suka banget ngobrol sama orang-orang yang lagi
              seneng juga. Dari berbagai ilmu yang dipelajari, menurutnya ilmu
              yang paling seru adalah <b>Ilmu memahami Seseorang</b> atau bahasa
              kerennya tuh <b>Ilmu Psikologi</b>. Karena menurutnya Manusia tuh
              Sifatnya Unik Unik lho. Saking uniknya manusia, kadang suka bikin
              bingung juga wkwkwk.
            </p>
            <p></p>
            <p>
              Tapi ya, menurutku kalau kita mau belajar memahami orang lain,
              kita bisa jadi lebih paham sama diri sendiri juga lho.
            </p>
            <div className="social-inline">
              ◎ &nbsp;@rochmatullahiwabarakaatuh　 ◎
              &nbsp;faisf5408@gmail.com　◎ &nbsp;@fabizan.official
            </div>
          </div>
          <article className="service-card">
            <h3>Yang biasa ditangani</h3>
            <div className="pills">
              {[
                "Hardware & Software",
                "Cemas",
                "Stres Dunia",
                "Permasalahan",
                "Overthinking",
              ].map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <h3>Pendekatan favorit</h3>
            <div className="pills">
              <span className="warm">Journaling</span>
              <span className="warm">Active Listening</span>
              <span>Narrative Approach</span>
            </div>
            <small>*Bismillaahirrahmaanirrahiim... Bisa yok bisa...</small>
            <hr />
            <p>Santai aja ya, nggak kayak bimbingan skripsi kok hehe</p>
            <ButtonLink href="https://www.instagram.com/rochmatullahiwabarakaatuh?fqnt=MWNnOXI0dWU5bDEyYQ==">
              ◎ &nbsp;Jangan di ketik yaa, langsung aja klik
            </ButtonLink>
          </article>
        </div>
      </section>

      <section className="collab-section section-pad">
        <div className="wrap">
          <div className="two-col collab-intro">
            <img
              className="event-photo"
              src={assetUrl("WhatsApp Image 2026-12-25 at 05.22.46.jpeg")}
              alt="Diskusi di sebuah acara"
            />
            <div>
              <h2>Selain itu, ngapain lagi?</h2>
              <p>
                Kalau lagi bosan di rumah, introvert yang suka mainan ini
                biasanya milih tenggelam di tumpukan buku, nulis sesuatu yang
                random, atau sekadar ngobrol seru bareng teman-teman soal
                kehidupan dan pengembangan diri.
              </p>
              <a className="text-link" href={routeHref("/event")}>
                Lihat detail Event &amp; Experience →
              </a>
            </div>
          </div>
          <p className="partner-label">BEBERAPA HAL YANG SERING MENEMANI</p>
          <div className="partner-grid">
            {partners.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="book-spotlight section-pad">
        <div className="wrap two-col">
          <div className="spotlight-cover">
            <BookCover
              variant="cover-one"
              title="Santri Kok Gituh?"
              imageSrc={santriBookCover}
            />
          </div>
          <div>
            <Eyebrow>E-BOOK</Eyebrow>
            <p>
              Buku yang terinspirasi dari pengalaman hidup seorang introvert
              yang suka bercanda, dan suka banget ngobrol sama orang-orang yang
              lagi ada masalah.
            </p>
            <h2>Santri Kok Gituh?</h2>
            <p>
              <b>Belum punya?</b> Yaaa, emang belum jadi bukunya wkwkwk. Buku
              ini mengisahkan tentang seorang introvert yang menyadari bahwa
              dunia luar dan dunia pesantren itu beda jauh banget. Saking beda
              nya, Aku sampai berpikir "Kok ada ya orang yang seperti ini?"
            </p>
            <div className="button-row">
              <ButtonLink href={routeHref("/ebook")}>Lihat e-book-nya ↗</ButtonLink>
              <ButtonLink href={routeHref("/ebook")} outline>
                Semua e-book&nbsp; →
              </ButtonLink>
            </div>
            <hr />
            <p className="eyebrow-text">E-BOOK LAINNYA YANG MASIH DIBUAT</p>
            <p>
              2025　{" "}
              <b>
                Santri Kok Gituh? (Buku yang terinspirasi dari pengalaman hidup
                seorang introvert yang suka bercanda)
              </b>
            </p>
            <p>
              2026　{" "}
              <b>
                Manusia Manusia Unik (Buku yang mengisahkan keunikan manusia
                dalam berbagai konteks kehidupan)
              </b>
            </p>
          </div>
        </div>
      </section>
    </Page>
  );
}
