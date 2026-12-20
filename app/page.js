"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

/* ───────── トップのスライド（背景色が切り替わる） ───────── */
const SLIDES = [
  { word: "SMILE", caption: "納車の日の、この笑顔。", color: "#e3a6a0" },
  { word: "ENGINE", caption: "自社ローン、ご相談ください。", color: "#a8d1b0" },
  { word: "FAMILY", caption: "家族に、うれしい一台を。", color: "#a9c7e3" },
  { word: "DRIVE", caption: "週末が、もっと楽しみに。", color: "#e8b33a" },
];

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

const MENU = [
  { label: "トップ", id: "top" },
  { label: "在庫車", id: "stock" },
  { label: "サービス", id: "service" },
  { label: "お客様の声", id: "voice" },
  { label: "お問い合わせ", id: "contact" },
];

/* ───────── 演出の設定 ───────── */
const AUTO_MS = 4500; // 自動で次へ進む間隔
const STRIP_MS = 1000; // 帯が走る時間
const STRIP_STAGGER = 70; // 帯ごとのずれ
const SWAP_MS = 615; // 帯が画面を覆いきった瞬間に中身を入れ替える
const SHADES = [55, 70, 85, 100]; // 帯の色の濃さ（暗い→新しい背景色）

// 真ん中から逆三角形（上が広く、下が頂点）に広がる
const TRI_START = "polygon(50% 55%, 50% 55%, 50% 55%)";
const TRI_END = "polygon(-150% -100%, 250% -100%, 50% 200%)";

export default function Home() {
  const [index, setIndex] = useState(0);
  const [menu, setMenu] = useState(false);
  const indexRef = useRef(0);
  const busy = useRef(false);
  const first = useRef(true);
  const imgs = useRef([]);
  const strips = useRef([]);

  const reduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const go = useCallback((n) => {
    const total = SLIDES.length;
    const next = ((n % total) + total) % total;
    if (busy.current || next === indexRef.current) return;
    busy.current = true;

    if (reduced()) {
      indexRef.current = next;
      setIndex(next);
      busy.current = false;
      return;
    }

    // 帯の色を、次のスライドの背景色に合わせて濃淡をつける
    strips.current.forEach((el, i) => {
      if (!el) return;
      const c = SLIDES[next].color;
      el.style.background =
        SHADES[i] === 100 ? c : `color-mix(in srgb, ${c} ${SHADES[i]}%, #000)`;
      el.animate(
        [
          { transform: "translateX(100%)", easing: "cubic-bezier(.7,0,.3,1)" },
          { transform: "translateX(0)", offset: 0.4 },
          { transform: "translateX(0)", offset: 0.62, easing: "cubic-bezier(.7,0,.3,1)" },
          { transform: "translateX(-100%)" },
        ],
        {
          duration: STRIP_MS,
          delay: i * STRIP_STAGGER,
          fill: "both",
        }
      );
    });

    setTimeout(() => {
      indexRef.current = next;
      setIndex(next);
    }, SWAP_MS);
    setTimeout(() => {
      busy.current = false;
    }, STRIP_MS + STRIP_STAGGER * (SHADES.length - 1) + 50);
  }, []);

  // 切り替わったスライドの画像を、真ん中から逆三角形に広げて見せる
  useLayoutEffect(() => {
    const el = imgs.current[index];
    if (!el || reduced()) return;
    const isFirst = first.current;
    first.current = false;
    el.animate([{ clipPath: TRI_START }, { clipPath: TRI_END }], {
      duration: 1000,
      delay: isFirst ? 150 : 380,
      easing: "cubic-bezier(.22,.7,.2,1)",
      fill: "backwards",
    });
  }, [index]);

  // 自動で次のスライドへ
  useEffect(() => {
    if (menu) return;
    const t = setTimeout(() => {
      if (!document.hidden) go(indexRef.current + 1);
    }, AUTO_MS);
    return () => clearTimeout(t);
  }, [index, menu, go]);

  // 左右スワイプで切り替え
  const touch = useRef(0);
  const onTouchStart = (e) => (touch.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    const dx = touch.current - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 50) go(indexRef.current + (dx > 0 ? 1 : -1));
  };

  const jump = (id) => {
    setMenu(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main>
      <style>{css}</style>

      {/* ───── トップ ───── */}
      <section id="top" className="hero" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {SLIDES.map((s, i) => (
          <div
            key={s.word}
            className={`slide ${i === index ? "active" : ""}`}
            style={{ background: s.color }}
            aria-hidden={i !== index}
          >
            <p className="ghost">{s.word}</p>
            <img
              ref={(el) => (imgs.current[i] = el)}
              className="photo"
              src="/hero.png"
              alt=""
            />
            <p className="caption">{s.caption}</p>
          </div>
        ))}

        {/* 切り替えの帯 */}
        <div className="strips" aria-hidden="true">
          {SHADES.map((_, i) => (
            <div
              key={i}
              ref={(el) => (strips.current[i] = el)}
              className="strip"
              style={{ zIndex: SHADES.length - i }}
            />
          ))}
        </div>

        <header className="head">
          <div className="logo">
            <strong>ENGINE</strong>
            <span>USED CAR DEALER</span>
          </div>
          <button className="menuBtn" onClick={() => setMenu((v) => !v)} aria-expanded={menu}>
            <i />
            <i />
            <i />
            <span>{menu ? "close" : "menu"}</span>
          </button>
        </header>

        <div className="dots">
          {SLIDES.map((s, i) => (
            <button
              key={s.word}
              className={i === index ? "on" : ""}
              onClick={() => go(i)}
              aria-label={s.word}
            />
          ))}
        </div>
        <button className="scrollBtn" onClick={() => jump("stock")}>
          scroll ↓
        </button>

        <nav className={`menu ${menu ? "open" : ""}`}>
          {MENU.map((m) => (
            <button key={m.id} onClick={() => jump(m.id)} tabIndex={menu ? 0 : -1}>
              {m.label}
            </button>
          ))}
        </nav>
      </section>

      {/* ───── 在庫車 ───── */}
      <section id="stock" className="block b-stock">
        <p className="label">STOCK</p>
        <h2>在庫車</h2>
        <div className="grid">
          {CARS.map((c) => (
            <article key={c.name} className="card">
              <div className="ph">写真</div>
              <h3>{c.name}</h3>
              <p className="price">{c.price}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ───── サービス ───── */}
      <section id="service" className="block b-service">
        <p className="label">SERVICE</p>
        <h2>サービス</h2>
        <div className="grid">
          {SERVICES.map((s) => (
            <div key={s.title} className="item">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───── お客様の声 ───── */}
      <section id="voice" className="block b-voice">
        <p className="label">VOICE</p>
        <h2>お客様の声</h2>
        <div className="quotes">
          {VOICES.map((v) => (
            <p key={v} className="quote">{v}</p>
          ))}
        </div>
      </section>

      {/* ───── お問い合わせ ───── */}
      <section id="contact" className="block b-contact">
        <h2>車のこと、お気軽にどうぞ。</h2>
        <div className="btns">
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
        <p className="copy">© 株式会社エンジン</p>
      </section>
    </main>
  );
}

const css = `
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic",Meiryo,sans-serif;-webkit-font-smoothing:antialiased;background:#f1ece2}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
a{color:inherit}

/* ───── トップ ───── */
.hero{position:relative;height:100svh;min-height:560px;overflow:hidden;color:#222;touch-action:pan-y}
.slide{position:absolute;inset:0;opacity:0;visibility:hidden}
.slide.active{opacity:1;visibility:visible}

.ghost{position:absolute;left:0;right:0;top:44%;text-align:center;font-family:"Times New Roman","Hiragino Mincho ProN","Yu Mincho",serif;font-size:clamp(88px,26vmin,300px);line-height:1;color:#fff;opacity:.6;letter-spacing:.01em;white-space:nowrap;pointer-events:none}
.slide.active .ghost{animation:ghostIn 1.1s .45s cubic-bezier(.22,.7,.2,1) both}
@keyframes ghostIn{from{opacity:0;transform:translateY(24px) scale(.96)}to{opacity:.6;transform:none}}

.photo{position:absolute;left:50%;bottom:7%;height:78%;width:min(100%,900px);transform:translateX(-50%);object-fit:contain;object-position:center bottom;user-select:none;-webkit-user-drag:none}
.slide.active .photo{animation:float 6s 1.4s ease-in-out infinite alternate}
@keyframes float{from{transform:translateX(-50%) translateY(0)}to{transform:translateX(-50%) translateY(-8px)}}

.caption{position:absolute;left:0;right:0;bottom:calc(7% - 26px);text-align:center;font-family:"Hiragino Mincho ProN","Yu Mincho","Times New Roman",serif;font-size:clamp(13px,1.6vw,18px);letter-spacing:.14em;color:#fff}
.slide.active .caption{animation:capIn .9s .9s ease both}
@keyframes capIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}

/* 切り替えの帯 */
.strips{position:absolute;inset:0;z-index:20;pointer-events:none;overflow:hidden}
.strip{position:absolute;inset:0;transform:translateX(100%)}

/* ヘッダー */
.head{position:absolute;top:0;left:0;right:0;z-index:30;display:flex;justify-content:space-between;align-items:flex-start;padding:20px 24px;pointer-events:none}
.head>*{pointer-events:auto}
.logo{display:flex;flex-direction:column;line-height:1.15}
.logo strong{font-size:22px;letter-spacing:.14em}
.logo span{font-size:9px;letter-spacing:.22em;font-weight:700}
.menuBtn{display:flex;flex-direction:column;align-items:flex-end;gap:4px;padding:4px 0}
.menuBtn i{display:block;width:22px;height:2px;background:#222}
.menuBtn i:nth-child(2){width:16px}
.menuBtn span{font-size:10px;letter-spacing:.18em;margin-top:2px}

.dots{position:absolute;left:24px;bottom:22px;z-index:30;display:flex;gap:14px}
.dots button{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.7);transition:transform .3s,background .3s}
.dots button.on{background:#fff;transform:scale(1.6)}
.scrollBtn{position:absolute;right:24px;bottom:16px;z-index:30;font-size:12px;letter-spacing:.14em;color:#fff;padding:8px 0}

/* メニュー（真ん中から逆三角形に広がる） */
.menu{position:absolute;inset:0;z-index:40;background:#1b1b1b;color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:6px;padding:0 10vw;clip-path:polygon(50% 55%,50% 55%,50% 55%);visibility:hidden;transition:clip-path .7s cubic-bezier(.77,0,.18,1),visibility 0s .7s}
.menu.open{clip-path:polygon(-150% -100%,250% -100%,50% 200%);visibility:visible;transition:clip-path .7s cubic-bezier(.77,0,.18,1),visibility 0s}
.menu button{font-size:clamp(26px,6vw,48px);font-weight:700;padding:6px 0;text-align:left}
.menu button:hover{opacity:.6}

/* ───── 下のコンテンツ ───── */
.block{padding:clamp(64px,10vw,120px) 8vw}
.label{font-size:13px;letter-spacing:.25em;margin-bottom:10px;opacity:.75}
h2{font-size:clamp(32px,5.5vw,60px);font-weight:800;letter-spacing:.04em;margin-bottom:40px;line-height:1.25}
h3{font-size:clamp(16px,1.6vw,20px);font-weight:700;line-height:1.5}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;max-width:1100px}

.b-stock{background:#f1ece2;color:#1a1a1a}
.ph{aspect-ratio:4/3;background:#d6d0c2;display:flex;align-items:center;justify-content:center;color:#8a8473;margin-bottom:14px}
.price{margin-top:6px;font-size:clamp(18px,2vw,24px);font-weight:800}

.b-service{background:#d8301c;color:#fff}
.item{border-top:2px solid #fff;padding-top:18px}
.item p{margin-top:10px;line-height:1.9;font-size:15px}

.b-voice{background:#0f2a43;color:#fff}
.quotes{display:flex;flex-direction:column;gap:28px;max-width:900px}
.quote{font-size:clamp(18px,2.6vw,30px);font-weight:700;line-height:1.7}

.b-contact{background:#f5c400;color:#111;text-align:center}
.btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap}
.btns a{display:inline-block;padding:16px 32px;background:#111;color:#fff;text-decoration:none;font-weight:700;letter-spacing:.06em;transition:transform .25s}
.btns a:hover{transform:translateY(-3px)}
.copy{margin-top:56px;font-size:13px}

@media (max-width:760px){
  .head{padding:16px 18px}
  .dots{left:18px}
  .scrollBtn{right:18px}
  .photo{height:70%;bottom:9%}
  .ghost{top:46%}
  .caption{bottom:calc(9% - 28px)}
  .grid{grid-template-columns:1fr;gap:24px}
  .ph{aspect-ratio:16/8}
}
@media (prefers-reduced-motion:reduce){
  .slide.active .ghost,.slide.active .caption,.slide.active .photo{animation:none}
  .strips{display:none}
}
`;
