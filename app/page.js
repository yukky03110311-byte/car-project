"use client";
import { useEffect, useState } from "react";

const slides = [
  { bg: "#e8a09a", word: "SMILE", cap: "納車の日の、この笑顔。" },
  { bg: "#a9cdb0", word: "ENGINE", cap: "自社ローン、ご相談ください。" },
  { bg: "#a9c8e8", word: "FAMILY", cap: "家族に、うれしい一台を。" },
  { bg: "#efd58a", word: "SERVICE", cap: "整備もレッカーも、おまかせ。" },
];
const cars = [
  { x: 2, y: 14, w: 26, r: -4, c: "#d9453d" }, { x: 36, y: 20, w: 24, r: 3, c: "#d9453d" },
  { x: 62, y: 9, w: 34, r: -3, c: "#2f5fa8" }, { x: -3, y: 34, w: 26, r: 4, c: "#2f5fa8" },
  { x: 28, y: 40, w: 20, r: -2, c: "#2f5fa8" }, { x: 76, y: 34, w: 26, r: 3, c: "#d9453d" },
];
const stock = [
  ["レクサス RX 200t Fスポーツ", "￥3,198,000"],
  ["メルセデス・ベンツ C200 AMGライン", "￥2,415,000"],
  ["マツダ CX-5 XD Lパッケージ", "￥1,003,000"],
];
const services = [
  ["販売", "お問い合わせから納車まで、理想に近い車探しをお手伝いします。"],
  ["整備・板金塗装", "自動車修理から板金塗装まで、分かりやすい説明と明朗会計で。"],
  ["レッカー・ロードサービス", "事故やトラブルに対応。田んぼへの転落や雪道でもご相談ください。"],
];

function Van({ c }) {
  return (
    <svg viewBox="0 0 200 110" width="100%" aria-hidden="true">
      <path d="M10 80V50q0-10 12-12l38-24q6-4 14-4h66q10 0 16 8l24 28q10 4 10 14v20q0 6-6 6H16q-6 0-6-6z" fill={c} />
      <path d="M66 20h30v26H48zM104 20h38l20 26h-58z" fill="#fff" opacity=".65" />
      <circle cx="55" cy="88" r="17" fill="#2a2a2a" /><circle cx="145" cy="88" r="17" fill="#2a2a2a" />
      <circle cx="55" cy="88" r="7" fill="#ccc" /><circle cx="145" cy="88" r="7" fill="#ccc" />
    </svg>
  );
}

export default function Page() {
  const [i, setI] = useState(0);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 4800);
    return () => clearInterval(t);
  }, []);
  const s = slides[i];
  return (
    <div className="root">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;600&family=Zen+Kaku+Gothic+New:wght@400;700;900&display=swap" />
      <style>{css}</style>
      <section className="hero" style={{ background: s.bg }}>
        <header>
          <div><b className="logo">ENGINE</b><small>USED CAR DEALER</small></div>
          <button className="menu" onClick={() => setMenu(!menu)}><i /><i />menu</button>
        </header>
        <div key={"w" + i} className="word">{s.word}</div>
        {cars.map((c, k) => (
          <div key={k} className="car" style={{ left: c.x + "%", top: c.y + "%", width: c.w + "%", rotate: c.r + "deg", animationDelay: -k * 0.9 + "s" }}>
            <Van c={c.c} />
          </div>
        ))}
        <div className="stage" />
        <img className="hero-img" src="/hero.png" alt="" onError={(e) => (e.currentTarget.style.display = "none")} />
        <p key={"c" + i} className="cap">{s.cap}</p>
        <div className="dots">{slides.map((_, k) => <button key={k} aria-label={"slide " + (k + 1)} className={k === i ? "on" : ""} onClick={() => setI(k)} />)}</div>
        <a className="scroll" href="#stock">scroll ↓</a>
      </section>
      {menu && (
        <nav className="overlay" onClick={() => setMenu(false)}>
          {[["在庫車", "#stock"], ["サービス", "#service"], ["お客様の声", "#voice"], ["お問い合わせ", "#contact"]].map(([t, h]) => <a key={h} href={h}>{t}</a>)}
        </nav>
      )}
      <section id="stock" className="sec"><div className="bg">STOCK</div><h2>在庫車</h2>
        <div className="grid">{stock.map(([n, p]) => <div key={n} className="card"><div className="ph">写真</div><h3>{n}</h3><b>{p}</b></div>)}</div>
      </section>
      <section id="service" className="sec alt"><div className="bg">SERVICE</div><h2>サービス</h2>
        <div className="grid">{services.map(([n, d]) => <div key={n} className="card line"><h3>{n}</h3><p>{d}</p></div>)}</div>
      </section>
      <section id="voice" className="sec"><div className="bg">VOICE</div><h2>お客様の声</h2>
        <p className="q">「長崎県まで親切に届けてくれて感謝してます」</p>
        <p className="q">「遠方にもかかわらずアフターフォローにも完璧な対応です！」</p>
      </section>
      <section id="contact" className="sec cta"><h2>車のこと、お気軽にどうぞ。</h2>
        <div className="btns"><a className="b1" href="https://lin.ee/cBVKx5I">LINEで相談する</a><a className="b2" href="https://www.instagram.com/motorsengine383">Instagramを見る</a></div>
      </section>
      <footer>© 株式会社エンジン</footer>
    </div>
  );
}

const css = `
body{margin:0}.root{font-family:'Zen Kaku Gothic New',sans-serif;color:#2a2a2a;background:#faf6f1;line-height:1.8}
a{color:inherit;text-decoration:none}.serif,h2,.word,.cap,.q{font-family:'Shippori Mincho',serif}
.hero{position:relative;height:100svh;min-height:560px;overflow:hidden;transition:background 1.2s}
header{position:absolute;inset:0 0 auto;display:flex;justify-content:space-between;padding:22px 5%;z-index:9}
.logo{font-size:26px;letter-spacing:.12em;display:block;line-height:1.2}small{font-size:10px;letter-spacing:.14em}
.menu{background:none;border:0;font:inherit;font-family:'Shippori Mincho',serif;cursor:pointer;text-align:right}
.menu i{display:block;width:34px;height:1px;background:#2a2a2a;margin:0 0 6px auto}
.word{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:clamp(80px,21vw,300px);line-height:1;color:rgba(255,255,255,.55);z-index:1;white-space:nowrap}
.car{position:absolute;z-index:2;filter:drop-shadow(0 18px 14px rgba(0,0,0,.18))}
.stage{position:absolute;left:50%;bottom:12%;width:min(70%,560px);height:90px;translate:-50% 0;border-radius:50%;background:rgba(0,0,0,.12);box-shadow:inset 0 10px 0 rgba(255,255,255,.35);z-index:2}
.hero-img{position:absolute;left:50%;bottom:15%;translate:-50% 0;height:56%;max-width:90%;object-fit:contain;z-index:3}
.cap{position:absolute;bottom:13%;left:0;right:0;text-align:center;font-size:clamp(18px,2.4vw,28px);z-index:4;margin:0}
.dots{position:absolute;bottom:5%;left:5%;display:flex;gap:14px;z-index:5}
.dots button{width:9px;height:9px;border-radius:50%;border:0;padding:0;background:rgba(0,0,0,.25);cursor:pointer}.dots .on{background:#2a2a2a}
.scroll{position:absolute;bottom:5%;right:5%;z-index:5;font-family:'Shippori Mincho',serif}
.overlay{position:fixed;inset:0;z-index:20;background:rgba(250,246,241,.96);display:flex;flex-direction:column;justify-content:center;align-items:center;gap:28px;font-size:28px;font-family:'Shippori Mincho',serif}
.sec{position:relative;padding:120px 5%;overflow:hidden}.sec.alt{background:#fff}
.bg{position:absolute;top:40px;left:3%;font-family:'Shippori Mincho',serif;font-size:clamp(70px,16vw,220px);color:rgba(0,0,0,.05);line-height:1}
h2{position:relative;margin:0 0 48px;font-size:clamp(30px,4vw,48px);font-weight:600}
.grid{position:relative;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:32px}
.card h3{margin:14px 0 0;font-size:19px}.card b{font-size:26px}.card p{margin:0}
.ph{aspect-ratio:4/3;background:#e6dfd6;border-radius:16px;display:flex;align-items:center;justify-content:center;transition:scale .5s}.card:hover .ph{scale:1.03}
.card.line{border-top:4px solid #e8a09a;padding-top:12px}
.q{position:relative;font-size:clamp(22px,3vw,34px);max-width:900px;margin:0 0 28px}
.cta{background:#efd58a}.btns{display:flex;flex-wrap:wrap;gap:16px;font-weight:700}
.b1{background:#2a2a2a;color:#fff;padding:14px 36px;border-radius:99px}.b2{border:2px solid #2a2a2a;padding:12px 36px;border-radius:99px}
.btns a{transition:translate .25s}.btns a:hover{translate:0 -4px}
footer{background:#2a2a2a;color:#fff;padding:28px 5%}
@media (prefers-reduced-motion:no-preference){
html{scroll-behavior:smooth}
@keyframes float{50%{transform:translateY(-14px)}}@keyframes wordin{from{opacity:0;transform:translateX(8%)}}
@keyframes up{from{opacity:0;transform:translateY(24px)}}@keyframes rise{from{opacity:0;transform:translateY(48px)}}
.car{animation:float 5s ease-in-out infinite}.word{animation:wordin 1.4s cubic-bezier(.2,.7,.2,1)}.cap{animation:up 1s .3s backwards}
@supports (animation-timeline:view()){h2,.card,.q{animation:rise linear both;animation-timeline:view();animation-range:entry 0% entry 60%}}
}`;
