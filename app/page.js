"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const CARS = [
  { name: "レクサス RX 200t Fスポーツ", price: "￥3,198,000" },
  { name: "メルセデス・ベンツ C200 AMGライン", price: "￥2,415,000" },
  { name: "マツダ CX-5 XD Lパッケージ", price: "￥1,003,000" },
];

const SERVICES = [
  { title: "販売", text: "お問い合わせから納車まで、理想に近い車探しをお手伝いします。" },
  { title: "整備・板金塗装", text: "自動車修理から板金塗装まで、分かりやすい説明と明朗会計で。" },
  { title: "レッカー・ロードサービス", text: "事故やトラブルに対応。田んぼへの転落や雪道でもご相談ください。" },
];

const VOICES = [
  "「長崎県まで親切に届けてくれて感謝してます」",
  "「遠方にもかかわらずアフターフォローにも完璧な対応です！」",
];

const NAMES = ["トップ", "在庫車", "サービス", "お客様の声", "お問い合わせ"];

// 逆三角形（上が広く、下が頂点）。中央の1点から画面全体まで広がる
const TRI_START = "polygon(50% 50%, 50% 50%, 50% 50%)";
const TRI_END = "polygon(-150% -100%, 250% -100%, 50% 200%)";

const DURATION = 1000;

export default function Home() {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState(null);
  const [menu, setMenu] = useState(false);
  const lock = useRef(false);
  const first = useRef(true);
  const refs = useRef([]);
  const indexRef = useRef(0);
  const total = NAMES.length;

  const go = useCallback(
    (n) => {
      if (lock.current || n < 0 || n >= total || n === indexRef.current) return;
      lock.current = true;
      setPrev(indexRef.current);
      indexRef.current = n;
      setIndex(n);
      setMenu(false);
    },
    [total]
  );

  // 切り替え演出：新しいスライドが中央から逆三角形に広がる
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = refs.current[index];
    if (!el) {
      lock.current = false;
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const anim = el.animate(
      [{ clipPath: TRI_START }, { clipPath: TRI_END }],
      {
        duration: reduce ? 1 : DURATION,
        easing: "cubic-bezier(0.77, 0, 0.18, 1)",
        fill: "both",
      }
    );
    anim.finished
      .then(() => {
        setPrev(null);
        lock.current = false;
      })
      .catch(() => {
        lock.current = false;
      });
  }, [index]);

  // ホイール・キー・スワイプで切り替え
  useEffect(() => {
    const canScrollInside = (target, dir) => {
      const inner = target.closest && target.closest(".inner");
      if (!inner) return false;
      if (inner.scrollHeight <= inner.clientHeight + 1) return false;
      if (dir > 0) return inner.scrollTop + inner.clientHeight < inner.scrollHeight - 1;
      return inner.scrollTop > 0;
    };

    const onWheel = (e) => {
      if (Math.abs(e.deltaY) < 20) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      if (canScrollInside(e.target, dir)) return;
      go(indexRef.current + dir);
    };
    const onKey = (e) => {
      if (["ArrowDown", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        go(indexRef.current + 1);
      } else if (["ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        go(indexRef.current - 1);
      }
    };
    let startY = 0;
    let startTarget = null;
    const onStart = (e) => {
      startY = e.touches[0].clientY;
      startTarget = e.target;
    };
    const onEnd = (e) => {
      const dy = startY - e.changedTouches[0].clientY;
      if (Math.abs(dy) < 60) return;
      const dir = dy > 0 ? 1 : -1;
      if (startTarget && canScrollInside(startTarget, dir)) return;
      go(indexRef.current + dir);
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
    };
  }, [go]);

  const cls = (i, extra) =>
    `slide ${extra} ${i === index ? "active" : ""} ${i === prev ? "prev" : ""}`;

  const slideProps = (i) => ({
    ref: (el) => (refs.current[i] = el),
    "aria-hidden": i !== index,
  });

  return (
    <main>
      <style>{css}</style>

      <header className="head">
        <button className="logo" onClick={() => go(0)}>
          <strong>ENGINE</strong>
          <span>USED CAR DEALER</span>
        </button>
        <button className="menuBtn" onClick={() => setMenu((v) => !v)} aria-expanded={menu}>
          {menu ? "close" : "menu"}
        </button>
      </header>

      <nav className={`menu ${menu ? "open" : ""}`}>
        {NAMES.map((n, i) => (
          <button key={n} onClick={() => go(i)} tabIndex={menu ? 0 : -1}>
            {n}
          </button>
        ))}
      </nav>

      <div className="dots">
        {NAMES.map((n, i) => (
          <button
            key={n}
            className={i === index ? "on" : ""}
            onClick={() => go(i)}
            aria-label={n}
          />
        ))}
      </div>

      {/* 0: トップ */}
      <section {...slideProps(0)} className={cls(0, "s-hero")}>
        <div className="hero-img" style={{ backgroundImage: "url(/hero.png)" }} />
        <div className="inner hero-inner">
          <p className="big rise" style={{ "--i": 0 }}>SMILE</p>
          <h1 className="rise" style={{ "--i": 1 }}>納車の日の、この笑顔。</h1>
          <button className="scroll rise" style={{ "--i": 2 }} onClick={() => go(1)}>
            scroll ↓
          </button>
        </div>
      </section>

      {/* 1: 在庫車 */}
      <section {...slideProps(1)} className={cls(1, "s-stock")}>
        <div className="inner">
          <p className="label rise" style={{ "--i": 0 }}>STOCK</p>
          <h2 className="rise" style={{ "--i": 1 }}>在庫車</h2>
          <div className="cards">
            {CARS.map((c, k) => (
              <article key={c.name} className="card rise" style={{ "--i": 2 + k }}>
                <div className="photo">写真</div>
                <h3>{c.name}</h3>
                <p className="price">{c.price}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2: サービス */}
      <section {...slideProps(2)} className={cls(2, "s-service")}>
        <div className="inner">
          <p className="label rise" style={{ "--i": 0 }}>SERVICE</p>
          <h2 className="rise" style={{ "--i": 1 }}>サービス</h2>
          <div className="list">
            {SERVICES.map((s, k) => (
              <div key={s.title} className="item rise" style={{ "--i": 2 + k }}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3: お客様の声 */}
      <section {...slideProps(3)} className={cls(3, "s-voice")}>
        <div className="inner">
          <p className="label rise" style={{ "--i": 0 }}>VOICE</p>
          <h2 className="rise" style={{ "--i": 1 }}>お客様の声</h2>
          <div className="quotes">
            {VOICES.map((v, k) => (
              <p key={v} className="quote rise" style={{ "--i": 2 + k }}>{v}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 4: お問い合わせ */}
      <section {...slideProps(4)} className={cls(4, "s-contact")}>
        <div className="inner contact-inner">
          <h2 className="rise" style={{ "--i": 0 }}>車のこと、お気軽にどうぞ。</h2>
          <div className="btns rise" style={{ "--i": 1 }}>
            <a href="https://lin.ee/cBVKx5I" target="_blank" rel="noopener noreferrer">
              LINEで相談する
            </a>
            <a
              href="https://www.instagram.com/motorsengine383"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagramを見る
            </a>
          </div>
          <p className="copy rise" style={{ "--i": 2 }}>© 株式会社エンジン</p>
        </div>
      </section>
    </main>
  );
}

const css = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;overflow:hidden;background:#111}
body{font-family:"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic",Meiryo,sans-serif;-webkit-font-smoothing:antialiased}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
a{color:inherit}
main{position:fixed;inset:0;overflow:hidden}

/* ヘッダー（背景色が変わっても読めるよう差分ブレンド） */
.head{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;justify-content:space-between;align-items:center;padding:20px 28px;color:#fff;mix-blend-mode:difference;pointer-events:none}
.head button{pointer-events:auto}
.logo{display:flex;flex-direction:column;align-items:flex-start;text-align:left;line-height:1.2}
.logo strong{font-size:22px;letter-spacing:.2em}
.logo span{font-size:10px;letter-spacing:.3em}
.menuBtn{font-size:14px;letter-spacing:.2em;padding:8px 0}

.menu{position:fixed;inset:0;z-index:40;background:#111;color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:8px;padding:0 10vw;clip-path:polygon(50% 0,50% 0,50% 0);visibility:hidden;transition:clip-path .7s cubic-bezier(.77,0,.18,1),visibility 0s .7s}
.menu.open{clip-path:polygon(-150% -100%,250% -100%,50% 200%);visibility:visible;transition:clip-path .7s cubic-bezier(.77,0,.18,1),visibility 0s}
.menu button{font-size:clamp(28px,6vw,56px);font-weight:700;padding:6px 0;text-align:left}
.menu button:hover{opacity:.6}

.dots{position:fixed;right:22px;top:50%;transform:translateY(-50%);z-index:30;display:flex;flex-direction:column;gap:14px;mix-blend-mode:difference}
.dots button{width:10px;height:10px;border-radius:50%;border:1.5px solid #fff;transition:background .3s,transform .3s}
.dots button.on{background:#fff;transform:scale(1.3)}

/* スライド共通 */
.slide{position:absolute;inset:0;visibility:hidden;z-index:0;display:flex;align-items:center;justify-content:center;overflow:hidden}
.slide.prev{visibility:visible;z-index:1}
.slide.active{visibility:visible;z-index:2}
.inner{position:relative;width:100%;max-height:100%;overflow-y:auto;padding:96px 8vw 64px;scrollbar-width:none}
.inner::-webkit-scrollbar{display:none}

/* 切り替え後に文字がふわっと出る（シンプルな演出） */
.rise{opacity:0;transform:translateY(28px);transition:opacity .3s,transform .3s}
.slide.prev .rise{opacity:1;transform:none}
.slide.active .rise{opacity:1;transform:none;transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1);transition-delay:calc(.55s + var(--i,0) * .12s)}
/* 最初に開いた時はすぐ出す */
.slide.s-hero.active .rise{transition-delay:calc(.15s + var(--i,0) * .15s)}

.label{font-size:13px;letter-spacing:.25em;margin-bottom:10px;opacity:.8}
h2{font-size:clamp(34px,6vw,64px);font-weight:800;letter-spacing:.04em;margin-bottom:40px;line-height:1.2}
h3{font-size:clamp(16px,1.6vw,20px);font-weight:700;line-height:1.5}

/* トップ */
.s-hero{background:#0d1b2a;color:#fff}
.hero-img{position:absolute;inset:0;background-size:cover;background-position:center;opacity:.55}
.s-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,27,42,.35),rgba(13,27,42,.75))}
.hero-inner{z-index:1;z-index:3;text-align:center;overflow:visible}
.big{font-size:clamp(72px,18vw,220px);font-weight:900;letter-spacing:.06em;line-height:1}
.s-hero h1{font-size:clamp(20px,3.4vw,38px);font-weight:700;letter-spacing:.12em;margin-top:20px}
.scroll{margin-top:48px;font-size:14px;letter-spacing:.25em;border-bottom:1px solid #fff;padding-bottom:4px}

/* 在庫車 */
.s-stock{background:#f1ece2;color:#1a1a1a}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;max-width:1100px}
.photo{aspect-ratio:4/3;background:#d6d0c2;display:flex;align-items:center;justify-content:center;color:#8a8473;margin-bottom:14px}
.price{margin-top:6px;font-size:clamp(18px,2vw,24px);font-weight:800}

/* サービス */
.s-service{background:#d8301c;color:#fff}
.list{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;max-width:1100px}
.item{border-top:2px solid #fff;padding-top:18px}
.item p{margin-top:10px;line-height:1.9;font-size:15px}

/* お客様の声 */
.s-voice{background:#0f2a43;color:#fff}
.quotes{display:flex;flex-direction:column;gap:28px;max-width:900px}
.quote{font-size:clamp(18px,2.6vw,30px);font-weight:700;line-height:1.7}

/* お問い合わせ */
.s-contact{background:#f5c400;color:#111}
.contact-inner{text-align:center}
.contact-inner h2{margin-bottom:36px}
.btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap}
.btns a{display:inline-block;padding:16px 32px;background:#111;color:#fff;text-decoration:none;font-weight:700;letter-spacing:.06em;transition:transform .25s}
.btns a:hover{transform:translateY(-3px)}
.copy{margin-top:56px;font-size:13px}

@media (max-width:760px){
  .head{padding:16px 18px}
  .inner{padding:84px 22px 48px}
  .cards,.list{grid-template-columns:1fr;gap:20px}
  .cards .photo{aspect-ratio:16/7}
  h2{margin-bottom:24px}
  .dots{right:10px;gap:12px}
}
@media (prefers-reduced-motion:reduce){
  .rise,.slide.active .rise{transition:none;transition-delay:0s}
}
`;
