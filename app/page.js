"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

/* ═════════ 中身（ここを書き換えれば文言・車が変わります） ═════════ */

const OLD_SITE = "https://www.enjin-motors.com";

const SLIDES = [
  { word: "SMILE", caption: "納車の日の、この笑顔。", color: "#e3a6a0" },
  { word: "ENGINE", caption: "自社ローン、ご相談ください。", color: "#a8d1b0" },
  { word: "FAMILY", caption: "家族に、うれしい一台を。", color: "#a9c7e3" },
  { word: "DRIVE", caption: "週末が、もっと楽しみに。", color: "#e8b33a" },
];

const CARS = [
  { name: "マツダ CX-5 2.2 ディーゼルターボ XD Lパッケージ", price: "￥1,003,000", path: "/product-page/マツダ-cx5-2-2ディーゼルターボxd-lパッケージ" },
  { name: "マツダ CX-3 1.5 XD プロアクティブ ディーゼルターボ", price: "￥999,000", path: "/product-page/マツダ-cx-3-1-5-xd-プロアクティブ-ディーゼルターボ" },
  { name: "マツダ CX-3 1.5 XD ツーリング ディーゼルターボ", price: "￥1,189,000", path: "/product-page/マツダ-cx-3-1-5-xd-ツーリング-ディーゼルターボ" },
  { name: "レクサス RX 200t Fスポーツ", price: "￥3,198,000", path: "/product-page/レクサス-rx-200t-fスポーツ" },
  { name: "メルセデス・ベンツ Cクラス C200 アバンギャルド AMGライン", price: "￥2,415,000", path: "/product-page/メルセデス-ベンツ-cクラス-c200アバンギャルド-amgライン" },
  { name: "トヨタ アルファード ハイブリッド 2.5 エグゼクティブ ラウンジ S E-Four 4WD", price: "￥4,799,000", path: "/product-page/トヨタ-アルファード-ハイブリッド-2-5-エグゼクティブ-ラウンジ-s-e-four-4wd" },
  { name: "ダイハツ ハイゼットトラック", price: "￥450,000", path: "/product-page/ダイハツ-ハイゼットトラック" },
  { name: "ホンダ フィットハイブリッド", price: "￥493,000", path: "/product-page/ホンダ-フィットハイブリッド" },
  { name: "日産 デイズ ハイウェイスターGターボ", price: "在庫なし", path: "/product-page/日産-デイズ-ハイウェイスターgターボ", sold: true },
  { name: "トヨタ ヴェルファイア ハイブリッド 2.5 Zプレミア", price: "在庫なし", path: "/product-page/ベンツ-eクラスの複製", sold: true },
];

const SERVICES = [
  {
    en: "SALES",
    title: "販売",
    text: "「車両のお問い合わせ」から「納車」まで、お客様の理想に近い一台探しをお手伝いします。世界中の数多くのクルマの中から、ライフスタイルや買い替え時期に合った一台をご紹介します。",
    color: SLIDES[0].color,
  },
  {
    en: "LOAN",
    title: "自社ローン",
    text: "お客様のご負担がかからないよう、できる限りサービス利用のお手伝いをしています。ローンのことも、お気軽にご相談ください。",
    color: SLIDES[1].color,
  },
  {
    en: "REPAIR",
    title: "整備・板金塗装",
    text: "自動車修理から板金塗装まで対応します。安心の明朗会計と、分かりやすい説明を心がけています。",
    color: SLIDES[2].color,
  },
  {
    en: "ROAD SERVICE",
    title: "レッカー・ロードサービス",
    text: "事故やトラブルに備え、常に対応できる体制を整えています。田んぼへの転落から雪道のトラブルまで、地元警察やパートナー企業と協力して対応。個人のご依頼もお受けします。",
    color: SLIDES[3].color,
  },
];

const VOICES = [
  {
    text: "遠方でしたので、現車確認しないままの購入でしたが、不安材料などは密にメールにて連絡いただきました。遠方にもかかわらずアフターフォローにも完璧な対応です！是非ともおすすめしたいお店でした。今後もお世話になりますがよろしくお願いします。",
  },
  {
    text: "夫婦の結婚記念日に1番欲しかったナビを、フルラグジュアリーな最高な状態で届けて頂きありがとうございました。アメ車＝壊れやすいという概念を覆す最高の車を提供して頂き感謝です。トップセールスマンの人柄、トップメカニックの腕とお店、人望と凄いです。このお店を本当に推奨します。",
  },
  {
    text: "長崎県まで親切に届けてくれて感謝してます。とても親切に対応して、親身にいろんな相談して頂きありがとうございます。大切に乗ります。",
  },
];

const MESSAGE = [
  "はじめまして。株式会社エンジン（エンジンオートサービス）です。この度は当社のホームページをご覧いただきまして誠にありがとうございます。",
  "私達が長年蓄積してきた様々な知識、経験、ノウハウを活かし、より多くの方にクルマの素晴らしさをお伝えしてまいりたいと考えております。",
  "思えば、物心ついたときから私のそばには常にクルマがありました。どんなクルマにも数えきれないほどたくさんの思い出がありますし、クルマを通じて様々なお客様との出会いがあり、そしていろいろなことを学ばせてもらいました。",
  "クルマのことなら、お気軽に何でも当社にお任せください。皆様からのお問合せやご来訪を心よりお待ちしております。",
];

const SNS = [
  { label: "LINEで相談する", href: "https://lin.ee/cBVKx5I" },
  { label: "Instagram", href: "https://www.instagram.com/motorsengine383" },
  { label: "TikTok", href: "https://www.tiktok.com/@engine383bunbun" },
];

const NAV = [
  { label: "ABOUT", id: "about" },
  { label: "STOCK", id: "stock" },
  { label: "SERVICE", id: "service" },
  { label: "VOICE", id: "voice" },
  { label: "CONTACT", id: "contact" },
];

/* ═════════ 浮かぶ車（中心から外へ、逆三角形に広がる） ═════════
   画像を使う場合は public/cars/car-1.png 〜 car-12.png（背景透明のPNG）を置く。
   画像がない番号は、代わりに簡単な車のイラストが出ます。 */
const SPRITES = [
  { x: 12, y: 21, s: 20, r: 4, bt: 4.6, c: "#d9382c" },
  { x: 37, y: 19, s: 21, r: 3, bt: 5.4, c: "#2f5fa8" },
  { x: 63, y: 19, s: 21, r: 4, bt: 4.2, c: "#f4f1ea" },
  { x: 88, y: 21, s: 20, r: 3, bt: 5.8, c: "#d9382c" },
  { x: 23, y: 34, s: 19, r: 5, bt: 5.0, c: "#2f5fa8" },
  { x: 50, y: 33, s: 22, r: 3, bt: 4.8, c: "#d9382c" },
  { x: 77, y: 34, s: 19, r: 5, bt: 5.6, c: "#f4f1ea" },
  { x: 36, y: 46, s: 17, r: 4, bt: 4.4, c: "#f4f1ea" },
  { x: 64, y: 46, s: 17, r: 4, bt: 5.2, c: "#2f5fa8" },
];

function CarSvg({ color }) {
  return (
    <svg viewBox="0 0 120 60" width="100%" aria-hidden="true">
      <path d="M8 40Q8 30 20 28L34 14Q38 10 44 10H78Q84 10 88 14L100 28Q112 30 112 40V46H8Z" fill={color} />
      <path d="M38 17L28 28H58V14H44Q41 14 38 17Z" fill="#fff" opacity=".8" />
      <path d="M62 14V28H92L82 17Q80 14 77 14Z" fill="#fff" opacity=".8" />
      <circle cx="32" cy="46" r="9" fill="#222" />
      <circle cx="32" cy="46" r="4" fill="#ccc" />
      <circle cx="88" cy="46" r="9" fill="#222" />
      <circle cx="88" cy="46" r="4" fill="#ccc" />
    </svg>
  );
}

function CarSprite({ p, k }) {
  const [fail, setFail] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFail(true);
  }, []);
  const style = {
    left: `${p.x}%`,
    top: `${p.y}%`,
    width: `${p.s}vmin`,
    "--dx": `${50 - p.x}vw`,
    "--dy": `${58 - p.y}svh`,
    "--sr": `${(k % 2 ? 1 : -1) * (28 + ((k * 17) % 40))}deg`,
    "--d": `${k * 0.025}s`,
    "--bt": `${p.bt}s`,
    "--r0": `${p.r}deg`,
    "--r1": `${-p.r}deg`,
  };
  const inner = {
    filter: `${p.blur ? `blur(${p.blur}px) ` : ""}drop-shadow(0 8px 10px rgba(0,0,0,.18))`,
  };
  return (
    <div className="sp" style={style}>
      <div className="spi" style={inner}>
        {fail ? (
          <CarSvg color={p.c} />
        ) : (
          <img
            ref={ref}
            src={`/cars/car-${k + 1}.png`}
            alt=""
            draggable={false}
            onError={() => setFail(true)}
          />
        )}
      </div>
    </div>
  );
}

/* ═════════ 演出の設定 ═════════ */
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
  const [heroOk, setHeroOk] = useState(false);
  useEffect(() => {
    const im = new Image();
    im.onload = () => setHeroOk(true);
    im.src = "/hero.png";
  }, []);
  const [intro, setIntro] = useState(true);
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
      setIntro(false);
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
      setIntro(false);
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
      { threshold: 0.12 }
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

      {/* ───── ヘッダー ───── */}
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
          <p className="mh">Menu</p>
          {NAV.map((n) => (
            <button key={n.id} onClick={() => jump(n.id)} tabIndex={menu ? 0 : -1}>
              {n.label}
            </button>
          ))}
          <p className="mh">Follow</p>
          <div className="msub">
            {SNS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" tabIndex={menu ? 0 : -1}>
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ───── トップ ───── */}
      <section id="top" className={`hero ${intro ? "intro" : ""}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {SLIDES.map((s, i) => (
          <div
            key={s.word}
            className={`slide ${i === index ? "active" : ""}`}
            style={{ background: s.color }}
            aria-hidden={i !== index}
          >
            <p className="ghost">{s.word}</p>
            <div className="sprites" aria-hidden="true">
              {SPRITES.map((p, k) => (
                <CarSprite key={k} p={p} k={k} />
              ))}
            </div>
            {heroOk && (
              <img
                ref={(el) => (imgs.current[i] = el)}
                className="photo"
                src="/hero.png"
                alt=""
              />
            )}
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

      {/* ───── ABOUT：弊社が選ばれる理由 ───── */}
      <section id="about" className="about">
        <i className="blob b1" />
        <i className="blob b2" />
        <i className="blob b3" />
        <div className="aboutIn">
          <p className="bigword rv">ABOUT</p>
          <p className="lead rv">
            あなたのライフスタイルに合う、
            <br />
            最適な一台を。
          </p>
          <p className="body rv">
            これから初めてクルマに乗る方から、何台も乗り継いでこられたクルマ好きの方まで、
            ご満足いただける車種展開を心がけています。
            <br />
            <br />
            クルマは、家族構成やライフスタイル、趣味によって、その時期に合う車種が変わっていきます。
            トレンドや相場、買い替え時期も踏まえて、世界中の数多くのクルマの中から、
            お客様に最適な一台をご紹介します。
            <br />
            <br />
            他店にはない豊富なラインナップで、お越しをお待ちしています。
          </p>
        </div>
      </section>

      {/* ───── STOCK ───── */}
      <section id="stock" className="block b-stock">
        <div className="head2 rv">
          <h2>STOCK LIST</h2>
          <p>最新在庫情報</p>
        </div>
        <div className="grid">
          {CARS.map((c, i) => (
            <a
              key={c.name}
              className={`card rv ${c.sold ? "sold" : ""}`}
              style={{ transitionDelay: `${(i % 3) * 0.1}s` }}
              href={OLD_SITE + c.path}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="ph">
                <span>写真</span>
                {c.sold && <em>SOLD OUT</em>}
              </div>
              <h3>{c.name}</h3>
              <p className="price">{c.price}</p>
            </a>
          ))}
        </div>
        <a className="pill rv" href={OLD_SITE + "/category/all-products"} target="_blank" rel="noopener noreferrer">
          and more...
        </a>
      </section>

      {/* ───── SERVICE ───── */}
      <section id="service" className="block b-service">
        <div className="head2 rv">
          <h2>OUR SERVICE</h2>
          <p>
            弊社だから提供できる、
            <br />
            安心をあなたに。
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
              <a className="pill" href={SNS[0].href} target="_blank" rel="noopener noreferrer">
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
          <p>お客様の声。嬉しいお声を頂戴しました。</p>
        </div>
        <ul className="vlist">
          {VOICES.map((v, i) => (
            <li key={i} className="rv">
              {v.text}
            </li>
          ))}
        </ul>
      </section>

      {/* ───── MESSAGE：代表挨拶 ───── */}
      <section id="message" className="block b-message">
        <div className="head2 rv">
          <h2>MESSAGE</h2>
          <p>代表挨拶</p>
        </div>
        <div className="msg">
          {MESSAGE.map((t, i) => (
            <p key={i} className="rv">
              {t}
            </p>
          ))}
          <p className="sign rv">株式会社エンジン（エンジンオートサービス）</p>
        </div>
      </section>

      {/* ───── CONTACT ───── */}
      <section id="contact" className="contact">
        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[...SLIDES, ...SLIDES, ...SLIDES, ...SLIDES].map((s, i) => (
              <div key={i} className="tile" style={{ background: s.color }}>
                {heroOk && <img src="/hero.png" alt="" />}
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
          {SNS.map((s, i) => (
            <a
              key={s.label}
              className={`pill ${i === 0 ? "dark" : "line"}`}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {s.label}
            </a>
          ))}
        </div>
      </section>

      {/* ───── フッター ───── */}
      <footer className="foot">
        <div className="fcols">
          <div className="fbrand">
            <strong>ENGINE</strong>
            <span>USED CAR DEALER</span>
            <small>株式会社エンジン【公式】福岡県</small>
          </div>
          <div>
            <p className="fh">Menu</p>
            {NAV.map((n) => (
              <button key={n.id} onClick={() => jump(n.id)}>
                {n.label}
              </button>
            ))}
          </div>
          <div>
            <p className="fh">Follow</p>
            {SNS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <button className="pageTop" onClick={() => jump("top")}>
          Page Top ↑
        </button>
        <p className="copy">Copyright © 株式会社エンジン【公式】. All Rights Reserved.</p>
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

.ready .rv{opacity:0;transform:translateY(24px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.7,.2,1)}
.ready .rv.in{opacity:1;transform:none}

/* ───── ヘッダー ───── */
.head{position:fixed;top:0;left:0;right:0;z-index:60;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:18px 24px;color:#222;transition:background .4s,box-shadow .4s,padding .4s}
.head.solid{background:rgba(255,255,255,.94);box-shadow:0 1px 0 rgba(0,0,0,.08);padding:12px 24px}
.logo{display:flex;flex-direction:column;line-height:1.15}
.logo strong{font-size:22px;letter-spacing:.14em}
.logo span{font-size:9px;letter-spacing:.22em;font-weight:700}
.gnav{display:none;margin-left:auto;gap:30px}
.gnav button{font-size:13px;letter-spacing:.16em;font-weight:700}
.gnav button:hover{opacity:.55}
.menuBtn{display:flex;flex-direction:column;align-items:flex-end;gap:4px;padding:4px 0}
.menuBtn i{display:block;width:22px;height:2px;background:#222}
.menuBtn i:nth-child(2){width:16px}
.menuBtn span{font-size:10px;letter-spacing:.18em;margin-top:2px}
@media (min-width:980px){.gnav{display:flex}}

.menu{position:fixed;inset:0;z-index:55;background:#1b1b1b;color:#fff;clip-path:polygon(50% 55%,50% 55%,50% 55%);visibility:hidden;transition:clip-path .7s cubic-bezier(.77,0,.18,1),visibility 0s .7s;overflow-y:auto}
.menu.open{clip-path:polygon(-150% -100%,250% -100%,50% 200%);visibility:visible;transition:clip-path .7s cubic-bezier(.77,0,.18,1),visibility 0s}
.menuIn{min-height:100%;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:4px;padding:90px 10vw 40px}
.menuIn>button{font-size:clamp(26px,6vw,46px);font-weight:700;padding:4px 0}
.menuIn button:hover{opacity:.6}
.mh{font-size:12px;letter-spacing:.25em;opacity:.55;margin:22px 0 6px}
.msub{display:flex;flex-direction:column;gap:6px}
.msub a{font-size:16px;opacity:.85;text-decoration:none}

/* ───── トップ ───── */
.hero{position:relative;height:100svh;min-height:560px;overflow:hidden;color:#222;touch-action:pan-y}
.slide{position:absolute;inset:0;opacity:0;visibility:hidden}
.slide.active{opacity:1;visibility:visible}
.ghost{position:absolute;left:0;right:0;top:44%;text-align:center;font-family:"Times New Roman","Hiragino Mincho ProN","Yu Mincho",serif;font-size:clamp(88px,26vmin,300px);line-height:1;color:#fff;opacity:.6;letter-spacing:.01em;white-space:nowrap;pointer-events:none}
.slide.active .ghost{animation:ghostIn 1.1s .45s cubic-bezier(.22,.7,.2,1) both}
@keyframes ghostIn{from{opacity:0;transform:translateY(24px) scale(.96)}to{opacity:.6;transform:none}}
.sprites{position:absolute;inset:0;pointer-events:none}
.sp{position:absolute;translate:-50% -50%}
.spi img{display:block;width:100%;height:auto;user-select:none;-webkit-user-drag:none}
.hero{--base:.78s}
.hero.intro{--base:.2s}
.slide.active .sp{animation:toss 1.15s calc(var(--base) + var(--d)) cubic-bezier(.1,.85,.25,1) both}
.slide.active .spi{animation:bob var(--bt) calc(var(--base) + 1.3s) ease-in-out infinite alternate}
@keyframes toss{from{transform:translate(var(--dx),var(--dy)) scale(.22) rotate(var(--sr))}to{transform:none}}
@keyframes bob{from{transform:translateY(0) rotate(var(--r0))}to{transform:translateY(-8px) rotate(var(--r1))}}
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
.body{font-size:clamp(14px,1.5vw,17px);line-height:2.2;max-width:760px}
.blob{position:absolute;border-radius:50%;opacity:.55;animation:blob 9s ease-in-out infinite alternate}
.b1{width:22vmax;height:22vmax;right:-6vmax;top:8%;background:#a9c7e3}
.b2{width:12vmax;height:12vmax;left:6%;bottom:10%;background:#e8b33a;animation-delay:-3s}
.b3{width:8vmax;height:8vmax;right:22%;bottom:6%;background:#a8d1b0;animation-delay:-6s}
@keyframes blob{from{transform:translateY(0)}to{transform:translateY(-26px)}}

/* ───── 共通 ───── */
.block{padding:clamp(70px,10vw,130px) 8vw}
.head2{margin-bottom:48px}
.head2 h2{font-family:"Times New Roman","Hiragino Mincho ProN",serif;font-size:clamp(38px,7vw,84px);font-weight:400;letter-spacing:.03em;line-height:1.1;margin-bottom:12px}
.head2 p{font-size:clamp(13px,1.4vw,16px);line-height:1.9;opacity:.85}
h3{font-size:clamp(15px,1.6vw,19px);font-weight:700;line-height:1.6}
.pill{display:inline-block;margin-top:22px;padding:12px 26px;border:1.5px solid currentColor;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:.08em;text-decoration:none;transition:background .3s,color .3s}
.pill:hover{background:#222;color:#fff;border-color:#222}
.pill.dark{background:#111;color:#fff;border-color:#111;padding:16px 34px;margin-top:0}
.pill.dark:hover{background:transparent;color:#111}
.pill.line{padding:16px 34px;margin-top:0;border-color:#111;color:#111}
.pill.line:hover{background:#111;color:#fff}

/* STOCK */
.b-stock{background:#fff}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:36px 28px;max-width:1200px}
.card{display:block;text-decoration:none;color:inherit}
.ph{position:relative;aspect-ratio:4/3;background:#e7e2d6;display:flex;align-items:center;justify-content:center;color:#8a8473;margin-bottom:14px;border-radius:6px;overflow:hidden;transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.card:hover .ph{transform:scale(1.02)}
.ph em{position:absolute;inset:0;background:rgba(0,0,0,.55);color:#fff;font-style:normal;font-size:18px;letter-spacing:.2em;display:flex;align-items:center;justify-content:center}
.card.sold h3,.card.sold .price{opacity:.5}
.price{margin-top:6px;font-size:clamp(17px,1.9vw,22px);font-weight:800}

/* SERVICE */
.b-service{background:#f1ece2}
.svc{display:flex;gap:6vw;align-items:center;margin-bottom:clamp(48px,8vw,100px);max-width:1100px}
.svc.rev{flex-direction:row-reverse;margin-left:auto}
.svcImg{flex:1.1;aspect-ratio:4/3;border-radius:8px;display:flex;align-items:center;justify-content:center;overflow:hidden}
.svcImg span{font-family:"Times New Roman",serif;font-size:clamp(28px,5vw,60px);color:#fff;opacity:.85;text-align:center;padding:0 12px}
.svcTxt{flex:1}
.svcTxt h3{font-size:clamp(20px,2.4vw,28px)}
.svcTxt p{margin-top:12px;font-size:clamp(14px,1.4vw,16px);line-height:2}

/* VOICE */
.b-voice{background:#0f2a43;color:#fff}
.vlist{max-width:900px}
.vlist li{padding:30px 0;border-top:1px solid rgba(255,255,255,.3);font-size:clamp(15px,1.8vw,20px);font-weight:600;line-height:2}
.vlist li:last-child{border-bottom:1px solid rgba(255,255,255,.3)}

/* MESSAGE */
.b-message{background:#fbf6ee}
.msg{max-width:760px}
.msg p{font-size:clamp(14px,1.5vw,17px);line-height:2.2;margin-bottom:20px}
.msg .sign{margin-top:32px;font-weight:700}

/* CONTACT */
.contact{background:#f5c400;padding:0 0 clamp(70px,10vw,130px);text-align:center;overflow:hidden}
.marquee{overflow:hidden;margin-bottom:clamp(50px,8vw,100px)}
.track{display:flex;gap:16px;width:max-content;animation:run 40s linear infinite}
.tile{width:clamp(150px,22vw,260px);aspect-ratio:3/4;border-radius:8px;overflow:hidden;flex:none;display:flex;align-items:flex-end}
.tile img{width:100%;height:80%;object-fit:contain;object-position:center bottom}
@keyframes run{to{transform:translateX(-50%)}}
.contact h2{font-size:clamp(28px,5vw,56px);font-weight:800;line-height:1.4;margin-bottom:36px;padding:0 8vw}
.btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;padding:0 8vw}

/* ───── フッター ───── */
.foot{background:#1b1b1b;color:#fff;padding:60px 8vw 28px}
.fcols{display:flex;gap:8vw;flex-wrap:wrap;margin-bottom:40px}
.fbrand{display:flex;flex-direction:column;line-height:1.2;margin-right:auto}
.fbrand strong{font-size:24px;letter-spacing:.14em}
.fbrand span{font-size:10px;letter-spacing:.22em}
.fbrand small{margin-top:12px;font-size:12px;opacity:.7}
.fh{font-size:12px;letter-spacing:.2em;opacity:.55;margin-bottom:12px}
.fcols button,.fcols a{display:block;font-size:14px;padding:5px 0;opacity:.9;text-decoration:none}
.fcols button:hover,.fcols a:hover{opacity:.55}
.pageTop{font-size:13px;letter-spacing:.14em;border-bottom:1px solid #fff;padding-bottom:3px;margin-bottom:36px}
.copy{font-size:12px;opacity:.6}

@media (max-width:900px){.grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:760px){
  .head{padding:14px 18px}
  .head.solid{padding:10px 18px}
  .dots{left:18px}
  .scrollBtn{right:18px}
  .photo{height:70%;bottom:9%}
  .ghost{top:46%}
  .caption{bottom:calc(9% - 28px)}
  .grid{grid-template-columns:1fr;gap:28px}
  .ph{aspect-ratio:16/8}
  .svc,.svc.rev{flex-direction:column;align-items:stretch;gap:20px}
}
@media (prefers-reduced-motion:reduce){
  .slide.active .ghost,.slide.active .caption,.slide.active .photo,.slide.active .sp,.slide.active .spi,.blob,.track{animation:none}
  .strips{display:none}
  .ready .rv{opacity:1;transform:none;transition:none}
}
`;
