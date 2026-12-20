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
  {
    en: "SALES",
    title: "販売",
    text: "お問い合わせから納車まで、理想に近い車探しをお手伝いします。",
    color: SLIDES[0].color,
  },
  {
    en: "LOAN",
    title: "自社ローン",
    text: "ローンのことも、お気軽にご相談ください。",
    color: SLIDES[1].color,
  },
  {
    en: "REPAIR",
    title: "整備・板金塗装",
    text: "自動車修理から板金塗装まで、分かりやすい説明と明朗会計で。",
    color: SLIDES[2].color,
  },
  {
    en: "ROAD SERVICE",
    title: "レッカー・ロードサービス",
    text: "事故やトラブルに対応。田んぼへの転落や雪道でもご相談ください。",
    color: SLIDES[3].color,
  },
];

const VOICES = [
  "「長崎県まで親切に届けてくれて感謝してます」",
  "「遠方にもかかわらずアフターフォローにも完璧な対応です！」",
];

const NAV = [
  { label: "ABOUT", id: "about" },
  { label: "STOCK", id: "stock" },
  { label: "SERVICE", id: "service" },
  { label: "CONTACT", id: "contact" },
];

/* ───────── 演出の設定 ───────── */
const AUTO_MS = 4500;
const STRIP_MS = 1000;
const STRIP_STAGGER = 70;
const SWAP_MS = 615;
const SHADES = [55, 70, 85, 100];

// 画面の真ん中から逆三角形（上が広く、下が頂点）に広がる
const TRI_START = "polygon(50% 55%, 50% 55%, 50% 55%)";
const TRI_END = "polygon(-150% -100%, 250% -100%, 50% 200%)";

export default function Home() {
  const [index, setIndex] = useState(0);
  const [menu, setMenu] = useState(false);
  const [solid, setSolid] = useState(false);
  const [ready, setReady] = useState(false);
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
        { duration: STRIP_MS, delay: i * STRIP_STAGGER, fill: "both" }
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

  // 切り替え後、写真が画面中央から逆三角形に広がる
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

  // ヘッダーの切り替え・スクロールで要素がふわっと出る
  useEffect(() => {
    setReady(true);
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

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
    <main className={ready ? "ready" : ""}>
      <style>{css}</style>

      {/* ───── ヘッダー（スクロール後は白い帯になる） ───── */}
      <header className={`head ${solid ? "solid" : ""}`}>
        <button className="logo" onClick={() => jump("top")}>
          <strong>ENGINE</strong>
          <span>USED CAR DEALER</span>
        </button>
        <nav className="gnav">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => jump(n.id)}>
              {n.label}
            </button>
          ))}
        </nav>
        <button className="menuBtn" onClick={() => setMenu((v) => !v)} aria-expanded={menu}>
          <i />
          <i />
          <i />
          <span>{menu ? "close" : "menu"}</span>
        </button>
      </header>

      {/* メニュー（真ん中から逆三角形に広がる） */}
      <div className={`menu ${menu ? "open" : ""}`}>
        <div className="menuIn">
          <p className="mh">Company</p>
          {NAV.map((n) => (
            <button key={n.id} onClick={() => jump(n.id)} tabIndex={menu ? 0 : -1}>
              {n.label}
            </button>
          ))}
          <p className="mh">Service</p>
          <div className="msub">
            {SERVICES.map((s) => (
              <button key={s.en} onClick={() => jump("service")} tabIndex={menu ? 0 : -1}>
                {s.title}
              </button>
            ))}
          </div>
        </div>
      </div>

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
        <button className="scrollBtn" onClick={() => jump("about")}>
          scroll ↓
        </button>
      </section>

      {/* ───── ABOUT ───── */}
      <section id="about" className="about">
        <i className="blob b1" />
        <i className="blob b2" />
        <i className="blob b3" />
        <div className="aboutIn">
          <p className="bigword rv">ABOUT</p>
          <p className="lead rv">
            車選びの先にある、
            <br />
            納車の日の笑顔まで。
          </p>
          <p className="body rv">
            お問い合わせから納車、整備、
            <br />
            万が一のトラブルまで。
            <br />
            遠方のお客様にも、
            <br />
            ひとつひとつ丁寧にお届けします。
            <br />
            <br />
            長くお付き合いできる車屋として、
            <br />
            家族みんなの「うれしい一台」を探します。
          </p>
        </div>
      </section>

      {/* ───── STOCK ───── */}
      <section id="stock" className="block b-stock">
        <div className="head2 rv">
          <h2>STOCK</h2>
          <p>在庫車のご紹介です。</p>
        </div>
        <div className="grid3">
          {CARS.map((c, i) => (
            <article key={c.name} className="card rv" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="ph">写真</div>
              <h3>{c.name}</h3>
              <p className="price">{c.price}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ───── SERVICE ───── */}
      <section id="service" className="block b-service">
        <div className="head2 rv">
          <h2>OUR SERVICE</h2>
          <p>
            車を選ぶところから、
            <br />
            乗り続けるところまで。
          </p>
        </div>
        {SERVICES.map((s, i) => (
          <article key={s.en} className={`svc ${i % 2 ? "rev" : ""}`}>
            <div className="svcImg rv" style={{ background: s.color }}>
              <span>{s.en}</span>
            </div>
            <div className="svcTxt rv">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <a
                className="pill"
                href="https://lin.ee/cBVKx5I"
                target="_blank"
                rel="noopener noreferrer"
              >
                LINEで相談する
              </a>
            </div>
          </article>
        ))}
      </section>

      {/* ───── VOICE ───── */}
      <section id="voice" className="block b-voice">
        <div className="head2 rv">
          <h2>VOICE</h2>
          <p>お客様の声</p>
        </div>
        <ul className="vlist">
          {VOICES.map((v) => (
            <li key={v} className="rv">
              {v}
            </li>
          ))}
        </ul>
      </section>

      {/* ───── CONTACT ───── */}
      <section id="contact" className="contact">
        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[...SLIDES, ...SLIDES, ...SLIDES, ...SLIDES].map((s, i) => (
              <div key={i} className="tile" style={{ background: s.color }}>
                <img src="/hero.png" alt="" />
              </div>
            ))}
          </div>
        </div>
        <h2 className="rv">
          車のこと、
          <br />
          お気軽にどうぞ。
        </h2>
        <div className="btns rv">
          <a className="pill dark" href="https://lin.ee/cBVKx5I" target="_blank" rel="noopener noreferrer">
            LINEで相談する
          </a>
          <a
            className="pill dark"
            href="https://www.instagram.com/motorsengine383"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagramを見る
          </a>
        </div>
      </section>

      {/* ───── フッター ───── */}
      <footer className="foot">
        <div className="fcols">
          <div className="fbrand">
            <strong>ENGINE</strong>
            <span>USED CAR DEALER</span>
          </div>
          <div>
            <p className="fh">Company</p>
            {NAV.map((n) => (
              <button key={n.id} onClick={() => jump(n.id)}>
                {n.label}
              </button>
            ))}
          </div>
          <div>
            <p className="fh">Service</p>
            {SERVICES.map((s) => (
              <button key={s.en} onClick={() => jump("service")}>
                {s.title}
              </button>
            ))}
          </div>
        </div>
        <button className="pageTop" onClick={() => jump("top")}>
          Page Top ↑
        </button>
        <p className="copy">© 株式会社エンジン</p>
      </footer>
    </main>
  );
}

const css = `
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic",Meiryo,sans-serif;-webkit-font-smoothing:antialiased;background:#fff;color:#222}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-align:left}
a{color:inherit}
ul{list-style:none}
main{overflow-x:hidden}
.serif{font-family:"Times New Roman","Hiragino Mincho ProN","Yu Mincho",serif}

/* ふわっと出る（JSが動いている時だけ隠す） */
.ready .rv{opacity:0;transform:translateY(24px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.7,.2,1)}
.ready .rv.in{opacity:1;transform:none}

/* ───── ヘッダー ───── */
.head{position:fixed;top:0;left:0;right:0;z-index:60;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:18px 24px;color:#222;transition:background .4s,box-shadow .4s,padding .4s}
.head.solid{background:rgba(255,255,255,.94);box-shadow:0 1px 0 rgba(0,0,0,.08);padding:12px 24px}
.logo{display:flex;flex-direction:column;line-height:1.15}
.logo strong{font-size:22px;letter-spacing:.14em}
.logo span{font-size:9px;letter-spacing:.22em;font-weight:700}
.gnav{display:none;margin-left:auto;gap:32px}
.gnav button{font-size:13px;letter-spacing:.16em;font-weight:700}
.gnav button:hover{opacity:.55}
.menuBtn{display:flex;flex-direction:column;align-items:flex-end;gap:4px;padding:4px 0}
.menuBtn i{display:block;width:22px;height:2px;background:#222;transition:background .3s}
.menuBtn i:nth-child(2){width:16px}
.menuBtn span{font-size:10px;letter-spacing:.18em;margin-top:2px}
@media (min-width:900px){.gnav{display:flex}}

/* メニュー */
.menu{position:fixed;inset:0;z-index:55;background:#1b1b1b;color:#fff;clip-path:polygon(50% 55%,50% 55%,50% 55%);visibility:hidden;transition:clip-path .7s cubic-bezier(.77,0,.18,1),visibility 0s .7s;overflow-y:auto}
.menu.open{clip-path:polygon(-150% -100%,250% -100%,50% 200%);visibility:visible;transition:clip-path .7s cubic-bezier(.77,0,.18,1),visibility 0s}
.menuIn{min-height:100%;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:4px;padding:90px 10vw 40px}
.menuIn>button{font-size:clamp(26px,6vw,46px);font-weight:700;padding:4px 0}
.menuIn button:hover{opacity:.6}
.mh{font-size:12px;letter-spacing:.25em;opacity:.55;margin:22px 0 6px}
.msub{display:flex;flex-direction:column;gap:6px}
.msub button{font-size:16px;opacity:.85}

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
.strips{position:absolute;inset:0;z-index:20;pointer-events:none;overflow:hidden}
.strip{position:absolute;inset:0;transform:translateX(100%)}
.dots{position:absolute;left:24px;bottom:22px;z-index:30;display:flex;gap:14px}
.dots button{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.7);transition:transform .3s,background .3s}
.dots button.on{background:#fff;transform:scale(1.6)}
.scrollBtn{position:absolute;right:24px;bottom:16px;z-index:30;font-size:12px;letter-spacing:.14em;color:#fff;padding:8px 0}

/* ───── ABOUT ───── */
.about{position:relative;background:#fbf6ee;padding:clamp(90px,14vw,180px) 8vw;overflow:hidden}
.aboutIn{position:relative;z-index:1;max-width:1000px;margin:0 auto}
.bigword{font-family:"Times New Roman","Hiragino Mincho ProN",serif;font-size:clamp(60px,14vw,170px);line-height:1;color:#e3a6a0;opacity:.85;letter-spacing:.02em;margin-bottom:24px}
.lead{font-size:clamp(22px,3.4vw,40px);font-weight:800;line-height:1.6;margin-bottom:32px}
.body{font-size:clamp(14px,1.5vw,17px);line-height:2.2}
.blob{position:absolute;border-radius:50%;opacity:.55;animation:blob 9s ease-in-out infinite alternate}
.b1{width:22vmax;height:22vmax;right:-6vmax;top:8%;background:#a9c7e3}
.b2{width:12vmax;height:12vmax;left:6%;bottom:10%;background:#e8b33a;animation-delay:-3s}
.b3{width:8vmax;height:8vmax;right:22%;bottom:6%;background:#a8d1b0;animation-delay:-6s}
@keyframes blob{from{transform:translateY(0)}to{transform:translateY(-26px)}}

/* ───── 共通ブロック ───── */
.block{padding:clamp(70px,10vw,130px) 8vw}
.head2{margin-bottom:48px}
.head2 h2{font-family:"Times New Roman","Hiragino Mincho ProN",serif;font-size:clamp(38px,7vw,84px);font-weight:400;letter-spacing:.03em;line-height:1.1;margin-bottom:12px}
.head2 p{font-size:clamp(13px,1.4vw,16px);line-height:1.9;opacity:.85}
h3{font-size:clamp(17px,1.8vw,22px);font-weight:700;line-height:1.5}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;max-width:1100px}
.pill{display:inline-block;margin-top:22px;padding:12px 26px;border:1.5px solid currentColor;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:.08em;text-decoration:none;transition:background .3s,color .3s}
.pill:hover{background:#222;color:#fff;border-color:#222}
.pill.dark{background:#111;color:#fff;border-color:#111;padding:16px 34px;margin-top:0}
.pill.dark:hover{background:transparent;color:#111}

/* STOCK */
.b-stock{background:#fff}
.ph{aspect-ratio:4/3;background:#e7e2d6;display:flex;align-items:center;justify-content:center;color:#8a8473;margin-bottom:14px;border-radius:6px}
.price{margin-top:6px;font-size:clamp(18px,2vw,24px);font-weight:800}

/* SERVICE（左右交互） */
.b-service{background:#f1ece2}
.svc{display:flex;gap:6vw;align-items:center;margin-bottom:clamp(48px,8vw,100px);max-width:1100px}
.svc.rev{flex-direction:row-reverse;margin-left:auto}
.svcImg{flex:1.1;aspect-ratio:4/3;border-radius:8px;display:flex;align-items:center;justify-content:center;overflow:hidden}
.svcImg span{font-family:"Times New Roman",serif;font-size:clamp(28px,5vw,60px);color:#fff;opacity:.85;text-align:center;padding:0 12px}
.svcTxt{flex:1}
.svcTxt p{margin-top:12px;font-size:clamp(14px,1.4vw,16px);line-height:2}

/* VOICE */
.b-voice{background:#0f2a43;color:#fff}
.vlist{max-width:900px}
.vlist li{padding:26px 0;border-top:1px solid rgba(255,255,255,.3);font-size:clamp(17px,2.4vw,28px);font-weight:700;line-height:1.7}
.vlist li:last-child{border-bottom:1px solid rgba(255,255,255,.3)}

/* CONTACT */
.contact{background:#f5c400;padding:0 0 clamp(70px,10vw,130px);text-align:center;overflow:hidden}
.marquee{overflow:hidden;margin-bottom:clamp(50px,8vw,100px)}
.track{display:flex;gap:16px;width:max-content;animation:run 40s linear infinite}
.tile{width:clamp(150px,22vw,260px);aspect-ratio:3/4;border-radius:8px;overflow:hidden;flex:none;display:flex;align-items:flex-end}
.tile img{width:100%;height:80%;object-fit:contain;object-position:center bottom}
@keyframes run{to{transform:translateX(calc(-100% / 2))}}
.contact h2{font-size:clamp(28px,5vw,56px);font-weight:800;line-height:1.4;margin-bottom:36px;padding:0 8vw}
.btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;padding:0 8vw}

/* ───── フッター ───── */
.foot{background:#1b1b1b;color:#fff;padding:60px 8vw 28px}
.fcols{display:flex;gap:8vw;flex-wrap:wrap;margin-bottom:40px}
.fbrand{display:flex;flex-direction:column;line-height:1.2;margin-right:auto}
.fbrand strong{font-size:24px;letter-spacing:.14em}
.fbrand span{font-size:10px;letter-spacing:.22em}
.fh{font-size:12px;letter-spacing:.2em;opacity:.55;margin-bottom:12px}
.fcols button{display:block;font-size:14px;padding:5px 0;opacity:.9}
.fcols button:hover{opacity:.55}
.pageTop{font-size:13px;letter-spacing:.14em;border-bottom:1px solid #fff;padding-bottom:3px;margin-bottom:36px}
.copy{font-size:12px;opacity:.6}

@media (max-width:760px){
  .head{padding:14px 18px}
  .head.solid{padding:10px 18px}
  .dots{left:18px}
  .scrollBtn{right:18px}
  .photo{height:70%;bottom:9%}
  .ghost{top:46%}
  .caption{bottom:calc(9% - 28px)}
  .grid3{grid-template-columns:1fr;gap:28px}
  .ph{aspect-ratio:16/8}
  .svc,.svc.rev{flex-direction:column;align-items:stretch;gap:20px}
}
@media (prefers-reduced-motion:reduce){
  .slide.active .ghost,.slide.active .caption,.slide.active .photo,.blob,.track{animation:none}
  .strips{display:none}
  .ready .rv{opacity:1;transform:none;transition:none}
}
`;
