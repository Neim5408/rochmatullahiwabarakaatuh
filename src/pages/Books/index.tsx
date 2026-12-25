import {
  Eyebrow,
  Page,
} from "../../components/SiteChrome";
import { assetUrl, santriBookCover } from "../../paths";

const books = [
  {
    id: "santri-kok-gituh",
    title: "Santri Kok Gituh?",
    image: santriBookCover,
    description:
      "Terinspirasi dari pengalaman hidup seorang introvert yang suka bercanda dan senang mendengarkan cerita orang lain.",
    detail:
      "Buku ini mengisahkan seorang introvert yang menyadari bahwa dunia luar dan dunia pesantren terasa sangat berbeda. Sehingga ia bertanya-tanya, 'Kok ada ya orang yang seperti ini?' Maka dari situ lah dia menuliskan kisah tersebut di dalam buku ini",
  },
  {
    id: "manusia-manusia-unik",
    title: "Manusia Manusia Unik",
    image: assetUrl("Sampul E-Book Manusia Manusia Unik.png"),
    description:
      "Sebuah buku tentang keunikan manusia dalam berbagai konteks kehidupan.",
    detail:
      "Unik? Apa itu unik? Menurutku ya, Unik itu adalah sesuatu yang berbeda dari yang lain. Ga harus beda sih sebenarnya, tapi kayak sesuatu yang wahhh gitu. Nah di buku ini Aku terinspirasi karena menjadi seorang pendengar dari permasalahan orang lain. Yang mana di dalam permasalahannya tersebut mengandung Manusia Manusia yang Unik.",
  },
];

export function BooksPage() {
  return (
    <Page active="Ebook">
      <section className="books-index section-pad">
        <div className="wrap">
          <Eyebrow>E-BOOK</Eyebrow>
          <h1>
            <span className="book-heading-emphasis">E-book</span> Faiz
            Rochmatullah
          </h1>
          <p>
            Kenali dua e-book karya Faiz Rochmatullah, yaa walaupun belum jadi
            dua duanya wkkwk. Kedua buku ini menceritakan tentang pengalaman
            hidup dan keunikan manusia.
          </p>

          <div className="book-list">
            {books.map((book, index) => (
              <article key={book.id}>
                <img
                  className="book-cover book-cover-photo"
                  src={book.image}
                  alt={`Sampul e-book ${book.title} karya Faiz Rochmatullah`}
                />
                <small>E-BOOK {index + 1}</small>
                <h2>{book.title}</h2>
                <p>{book.description}</p>
                <div className="button-row">
                  <button type="button" className="button">
                    Tombolnya Ga Bisa ↗
                  </button>
                  <button type="button" className="button button-outline">
                    Karena Belum Jadi Bukunya&nbsp; →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {books.map((book, index) => (
        <section
          id={`detail-${book.id}`}
          key={book.id}
          className={`book-detail section-pad ${index % 2 ? "tint" : ""}`}
        >
          <div className="wrap two-col">
            <div className="large-cover">
              <img
                className="book-cover book-cover-photo"
                src={book.image}
                alt={`Sampul e-book ${book.title}`}
              />
            </div>
            <div>
              <Eyebrow>E-BOOK {index + 1}</Eyebrow>
              <h2>{book.title}</h2>
              <p className="book-byline">oleh Faiz Rochmatullah</p>
              <p>{book.detail}</p>
              <button type="button" className="button">
                Tombolnya Ga Bisa ↗
              </button>
            </div>
          </div>
        </section>
      ))}
    </Page>
  );
}
