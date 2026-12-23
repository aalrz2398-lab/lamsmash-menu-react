import { useEffect } from 'react';

// الصور نفسها من مستودع المنيو الأصلي LaMm
const IMG = 'https://aalrz2398-lab.github.io/LaMm/';
const burgers = [
  { en: 'LAM SMASH BURGER', ar: 'برجر لام سماش', img: 'sh.jpg', prices: ['وجبة 35 ر.س', 'برقر 25 ر.س'] },
  { en: 'LAM SMASH BACON BURGER', ar: 'برجر لام سماش بيكن', img: 'bk.jpg', prices: ['وجبة 36 ر.س', 'برقر 27 ر.س'] },
  { en: 'MAPLE CHICKEN BURGER', ar: 'برجر ميبل دجاج', img: 'me.jpg', prices: ['وجبة 36 ر.س', 'برقر 27 ر.س'] },
  { en: 'CLASSIC CHICKEN BURGER', ar: 'برجر دجاج كلاسيك', img: 'cl.jpg', prices: ['وجبة 30 ر.س', 'برقر 20 ر.س'] },
  { en: 'Steak', ar: 'استيك | Steak', img: null, prices: ['وجبة 35 ر.س', 'سندوتش 25 ر.س'] },
];
const sides = [
  { en: 'SPICED FRIES', ar: 'فرايز مبهر', img: 'fr.jpg', prices: ['8 ر.س'] },
  { en: 'TRUFFLE FRIES', ar: 'فرايز ترافل', img: 'tr.jpg', prices: ['26 ر.س'] },
  { en: 'CHOCO CRUMBLE', ar: 'شوكو كرمبل', img: 'ha.jpg', prices: ['26 ر.س'] },
  { en: 'SAUCES', ar: 'صوص لام سماش + صوص كلاسيك', img: 'so.jpg', prices: ['3 ر.س'] },
];

function Card({ item, index }) {
  return (
    <article className="card reveal" style={{ transitionDelay: `${(index % 3) * 90}ms` }}>
      {item.img ? <img src={IMG + item.img} alt={item.en} loading="lazy" /> : <div className="no-img">🥩</div>}
      <h3>{item.en}</h3>
      <h4>{item.ar}</h4>
      <div className="prices">{item.prices.map(p => <span key={p}>{p}</span>)}</div>
    </article>
  );
}

export default function App() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <main className="page">
      <header className="hero reveal visible">
        <p className="menu-word">MENU</p>
        <h1>LAM SMASH BURGER</h1>
        <p>منيو لام سماش — اختر صنفك واتصل للطلب</p>
      </header>
      <section className="grid">{burgers.map((item, i) => <Card key={item.en} item={item} index={i} />)}</section>
      <h2 className="section reveal">FRIES فرايز</h2>
      <section className="grid">{sides.map((item, i) => <Card key={item.en} item={item} index={i} />)}</section>
      <a className="call" href="tel:0580110139">📞 اتصل الحين</a>
    </main>
  );
}
