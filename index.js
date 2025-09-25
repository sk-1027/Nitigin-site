// src/pages/index.js
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>日銀ナビ | 日銀資料をやさしく要約・整理</title>
        <meta
          name="description"
          content="日銀ナビは、生成AIによる日銀資料の要約、専門家Q&A、テーマ別解説で日銀の活動をわかりやすく解説します。"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="日銀ナビ" />
        <meta
          property="og:description"
          content="生成AIの要約・専門家Q&A・テーマ別解説で、日銀の情報を一元的に。"
        />
        <meta property="og:type" content="website" />
      </Head>

      <main className="wrap">
        <header className="hero">
          <h1>日銀ナビ</h1>
          <p className="subtitle">
            生成AIによる要約、専門家へのQ&A、テーマ別解説ページで
            <br className="br" />
            日銀の情報を、誰でも迷わずキャッチアップ。
          </p>
        </header>

        <section className="grid">
          <a href="/minutes" className="card" aria-label="日銀資料の要約">
            <div className="icon">📝</div>
            <h2>日銀資料の要約</h2>
            <p>
              議事録・講演・展望レポート等を、専門用語を抑えて要約。重要ポイントだけを素早く把握。
            </p>
            <span className="more">開く →</span>
          </a>

          <a href="/faq" className="card" aria-label="専門家へのQ&A">
            <div className="icon">🤝</div>
            <h2>専門家へのQ&A</h2>
            <p>
              疑問を投げると、補足資料とあわせて整理された回答に。学習履歴に応じて関連質問も提示。
            </p>
            <span className="more">開く →</span>
          </a>

          <a
            href="https://sites.google.com/view/nitiginnabi/%E3%83%9B%E3%83%BC%E3%83%A0"
            target="_blank"
            rel="noopener noreferrer"
            className="card"
            aria-label="テーマ別解説ページ（外部サイト）"
          >
            <div className="icon">📚</div>
            <h2>テーマ別解説ページ</h2>
            <p>
              物価・金利・オペなどの基礎を体系的に。図解とリンクで“迷子にならない学び”を提供。
            </p>
            <span className="more">新しいタブで開く →</span>
          </a>

          <a href="/expert" className="card" aria-label="専門家の方はこちら">
            <div className="icon">🔒</div>
            <h2>専門家の方はこちら</h2>
            <p>
              校閲・監修・用語登録・出典管理などの管理機能。公開前のドラフトも一元管理。
            </p>
            <span className="more">開く →</span>
          </a>
        </section>

        <footer className="foot">
          <p>
            © {new Date().getFullYear()} 日銀ナビ — 情報の正確性向上に努めています。
            出典：日本銀行公式サイト 等
          </p>
        </footer>
      </main>

      {/* カラーテーマ（グローバル） */}
      <style jsx global>{`
        :root {
          --bg: #0b0c10;
          --panel: #111319;
          --text: #e7ecf3;
          --muted: #a8b3c7;
          --primary: #4f7cff;
          --primary-weak: rgba(79, 124, 255, 0.15);
          --border: #232632;
          --ring: rgba(79, 124, 255, 0.5);
        }
        @media (prefers-color-scheme: light) {
          :root {
            --bg: #f7f9fc;
            --panel: #ffffff;
            --text: #0a0c12;
            --muted: #475166;
            --primary: #3b6cff;
            --primary-weak: rgba(59, 108, 255, 0.12);
            --border: #e6eaf2;
            --ring: rgba(59, 108, 255, 0.35);
          }
        }
      `}</style>

      {/* ページ固有スタイル */}
      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .wrap {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          padding: 3.5rem 1.25rem 2rem;
          background:
            radial-gradient(1200px 600px at 20% -10%, var(--primary-weak), transparent 60%),
            radial-gradient(600px 400px at 80% -20%, var(--primary-weak), transparent 50%),
            var(--bg);
          color: var(--text);
        }

        .hero {
          max-width: 1000px;
          margin: 0 auto;
          text-align: center;
        }

        h1 {
          margin: 0.25rem 0 0.5rem;
          font-size: clamp(2rem, 3.8vw, 3rem);
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.1;
          background: linear-gradient(180deg, var(--text), var(--muted));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .subtitle {
          margin: 0.75rem auto 1.25rem;
          max-width: 760px;
          color: var(--muted);
          font-size: clamp(0.98rem, 1.6vw, 1.08rem);
          line-height: 1.7;
        }
        .br {
          display: none;
        }
        @media (min-width: 640px) {
          .br {
            display: initial;
          }
        }

        .grid {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
          gap: 1rem;
        }
        @media (min-width: 760px) {
          .grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 1.1rem;
          }
        }

        .card {
          display: block;
          padding: 1.1rem;
          border-radius: 16px;
          background: var(--panel);
          border: 1px solid var(--border);
          text-decoration: none;
          color: var(--text);
          transition: transform 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
        }
        .card:hover {
          transform: translateY(-2px);
          border-color: var(--ring);
          box-shadow: 0 16px 40px -24px var(--ring);
        }
        .icon {
          font-size: 1.6rem;
          line-height: 1;
          margin-bottom: 0.25rem;
        }
        .card h2 {
          margin: 0.4rem 0 0.25rem;
          font-size: 1.15rem;
          letter-spacing: -0.01em;
        }
        .card p {
          margin: 0.25rem 0 0.75rem;
          color: var(--muted);
          line-height: 1.65;
          font-size: 0.98rem;
        }
        .more {
          font-size: 0.92rem;
          color: var(--primary);
          font-weight: 700;
        }

        .foot {
          max-width: 1000px;
          margin: 0 auto;
          padding-top: 0.5rem;
          border-top: 1px dashed var(--border);
          text-align: center;
          color: var(--muted);
          font-size: 0.92rem;
        }
      `}</style>
    </>
  );
}
