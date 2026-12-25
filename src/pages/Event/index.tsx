import { ButtonLink, Eyebrow, Page } from "../../components/SiteChrome";
import { assetUrl } from "../../paths";

export function EventPage() {
  return (
    <Page active="Event">
      <section className="event-hero wrap">
        <Eyebrow>EVENT &amp; EXPERIENCE</Eyebrow>
        <h1 className="quote-title">
          “Saya aslinya
          <br />
          dua orang”
        </h1>
        <p>Sebagai Orang Introvert dan sebagai Orang JosJis.</p>
        <small>PILIH KARAKTER:</small>
        <div className="character-cards">
          <a href="#individu">
            <small>PLAYER 1</small>
            <b>Faiz Rochmatullah</b>
            <span>Sebagai Orang Introvert</span>
            <strong>→</strong>
          </a>
          <a href="#level-uwu">
            <small>PLAYER 2</small>
            <b>NuaiManbinAmr (Naim)</b>
            <span>Sebagai Orang JosJis</span>
            <strong>→</strong>
          </a>
        </div>
      </section>
      <section id="individu" className="individual-section section-pad">
        <div className="wrap two-col">
          <div>
            <h2>Sebagai Orang Introvert</h2>
            <span className="name-tag">
              <span className="name-tag-label">NAMA</span>　Faiz Rochmatullah
            </span>
            <p>
              Nah di sini si Faiz pake mode serius nih. Yang biasanya ngobrol
              bareng Faiz adalah orang-orang yang memiliki permasalahan
              kehidupan. Karena bagi nya orang introvert itu biasanya lebih suka
              mendengar daripada berbicara.
            </p>
            <h3>
              Yaaa.. begitulah
              <br />
              kehidupan si Faiz Rochmatullah.
            </h3>
            <p>
              Topik yang biasa dibahas adalah seputar <i>percintaan</i>, masalah
              hidup, teknologi, manajemen waktu dan stres,{" "}
              <i>Narrative Approach</i>, dan banyak lagi.
            </p>
            <ButtonLink href="https://wa.me/6285811113905">
              ◉ &nbsp;Yakin Mau Pilih Orang Introvert
            </ButtonLink>
          </div>
          <img
            className="event-photo"
            src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=85"
            alt="Pembicara berbagi di sebuah acara"
          />
        </div>
      </section>
      <section id="level-uwu" className="level-section section-pad">
        <div className="wrap two-col">
          <div>
            <h2>
              <span className="level-title-emphasis">Sebagai</span>
              <br />
              Orang JosJis
            </h2>
            <span className="name-tag">
              <span className="name-tag-label">NAMA</span>　NuaimanbinAmr (Naim)
            </span>
            <p>
              Level Josjis adalah level di mana si Faiz atau si Naim, lebih
              asyik diajak Ngos-Ngosan (Ngobrol Sambil Santai). Kebanyakan orang
              pakai level ini untuk konsultasi sambil bercanda. Jadi, kalau ada
              yang mau konsultasi sambil bercanda, Naim siap mendengarkan.
            </p>
            <div className="cartoon-note">
              <img
                src={assetUrl("84bbbbd648a21cdab1975aaeedc11ffc.jpg")}
                alt="Foto bersama tiga orang di sebuah meja"
              />
              <b>
                Duh, Fotonya bukan yang ini.
                <br />
                Lho lho, ini saha wey.
              </b>
            </div>
            <p>
              <i>Oke, kenalin ini NaNaNu</i>
            </p>
            <p>
              <b>Kepanjangannya kalian cari sendiri ya hehe</b> Nah konon
              katanya mereka tuh support system nya si Naim, setiap ada problem
              atau apapun, kita saling melengkapi satu sama lain. Maka dari itu
              kita bertiga disebut sebagai <b>NaNaNu (Na__, Na___,Nu___).</b>
            </p>
            <p>
              Awal pertemuan mereka sungguh menarik. Suatu hari setelah kami
              bertiga lulus dari Pesantren, tanpa sengaja kami bertiga bertemu
              di satu kafe. Eh sengaja atau engga ya, kayaknya ga sengaja deh
              wkwkwk. Nah Sejak itu mereka menganggap satu sama lain sebagai
              musuh karib dan kadang sahabat bebuyutan.
            </p>
          </div>
          <img
            className="level-poster"
            src={assetUrl("Gemini_Generated_Image_f17ce71af3e663c4.jpeg")}
            alt="Ilustrasi Level Orang JosJis dengan tiga karakter"
          />
        </div>
        <div className="wrap">
          <figure className="wide-event-photo">
            <img
              src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1500&q=85"
              alt="Tim berbincang dengan peserta acara"
            />
          </figure>
        </div>
      </section>
      <section className="event-cta">
        <p>
          Apabila ada permasalahan hidup, percintaan, atau ingin mendapatkan
          pencerita yang asyik sendiri
          <br />
          serta mendapatkan suatu pencerahan dari pengalaman hidupnya.
        </p>
        <em>jangan undang Orang Introvert sebagai pencerita.</em>
        <h2>Undanglah Orang JosJis.</h2>
        <ButtonLink href="https://wa.me/6285811113905">
          ◉ &nbsp;Orang Introvert
        </ButtonLink>{" "}
        <ButtonLink href="https://wa.me/6285811113905" outline>
          ◎ &nbsp;Orang JosJis
        </ButtonLink>
      </section>
    </Page>
  );
}
