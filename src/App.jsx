import { useEffect, useMemo, useState } from 'react';

// صور الأصناف من مستودع المنيو الأصلي LaMm، وصورة الاستيك من public/steak.jpg
const IMG = 'https://aalrz2398-lab.github.io/LaMm/';
const WHATSAPP = '966580110139'; // 0580110139

const menu = [
  { id: 'lam', cat: 'برجر', en: 'LAM SMASH BURGER', ar: 'برجر لام سماش', img: IMG + 'sh.jpg', options: [{ label: 'وجبة', price: 35 }, { label: 'برقر', price: 25 }] },
  { id: 'bacon', cat: 'برجر', en: 'LAM SMASH BACON BURGER', ar: 'برجر لام سماش بيكن', img: IMG + 'bk.jpg', options: [{ label: 'وجبة', price: 36 }, { label: 'برقر', price: 27 }] },
  { id: 'maple', cat: 'برجر', en: 'MAPLE CHICKEN BURGER', ar: 'برجر ميبل دجاج', img: IMG + 'me.jpg', options: [{ label: 'وجبة', price: 36 }, { label: 'برقر', price: 27 }] },
  { id: 'classic', cat: 'برجر', en: 'CLASSIC CHICKEN BURGER', ar: 'برجر دجاج كلاسيك', img: IMG + 'cl.jpg', options: [{ label: 'وجبة', price: 30 }, { label: 'برقر', price: 20 }] },
  { id: 'steak', cat: 'برجر', en: 'Steak', ar: 'استيك | Steak', img: '/steak.jpg', options: [{ label: 'وجبة', price: 37 }, { label: 'سندوتش', price: 27 }] },
  { id: 'spiced', cat: 'فرايز وإضافات', en: 'SPICED FRIES', ar: 'فرايز مبهر', img: IMG + 'fr.jpg', options: [{ label: 'طلب', price: 8 }] },
  { id: 'truffle', cat: 'فرايز وإضافات', en: 'TRUFFLE FRIES', ar: 'فرايز ترافل', img: IMG + 'tr.jpg', options: [{ label: 'طلب', price: 26 }] },
  { id: 'parmesan', cat: 'فرايز وإضافات', en: 'PARMESAN', ar: 'برميزان', img: null, options: [{ label: 'طلب', price: 26 }] },
  { id: 'sauces', cat: 'فرايز وإضافات', en: 'SAUCES', ar: 'صوص لام سماش + صوص كلاسيك', img: IMG + 'so.jpg', options: [{ label: 'طلب', price: 3 }] },
];

function Card({ item, index, onAdd }) {
  return (
    <article className="card reveal" style={{ transitionDelay: `${(index % 3) * 90}ms` }}>
      {item.img ? <div className="img-wrap"><img src={item.img} alt={item.en} loading="lazy" /></div> : <div className="no-img">🧀<span>{item.ar}</span></div>}
      <h3>{item.en}</h3>
      <h4>{item.ar}</h4>
      <div className="options">
        {item.options.map(opt => (
          <button key={opt.label} className="add-btn" onClick={() => onAdd(item, opt)}>
            <span>{opt.label} · {opt.price} ر.س</span><span className="plus">+ أضف</span>
          </button>
        ))}
      </div>
    </article>
  );
}

export default function App() {
  const [cart, setCart] = useState({});
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  const add = (item, opt) => {
    const key = `${item.id}-${opt.label}`;
    setCart(c => ({ ...c, [key]: { name: item.ar, label: opt.label, price: opt.price, qty: (c[key]?.qty || 0) + 1 } }));
    setToast(`أُضيف ${item.ar} (${opt.label}) إلى السلة 🛒`);
    setTimeout(() => setToast(''), 1800);
  };
  const changeQty = (key, delta) => setCart(c => {
    const next = { ...c };
    next[key] = { ...next[key], qty: next[key].qty + delta };
    if (next[key].qty <= 0) delete next[key];
    return next;
  });
  const lines = Object.entries(cart);
  const count = lines.reduce((s, [, v]) => s + v.qty, 0);
  const total = lines.reduce((s, [, v]) => s + v.qty * v.price, 0);
  const orderUrl = useMemo(() => {
    const text = ['طلب جديد من منيو LAM SMASH 🍔', ...lines.map(([, v]) => `• ${v.name} (${v.label}) × ${v.qty} = ${v.qty * v.price} ر.س`), `الإجمالي: ${total} ر.س`].join('\n');
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  }, [cart, total]);
  const cats = [...new Set(menu.map(m => m.cat))];
  return (
    <main className="page">
      <header className="hero reveal visible">
        <p className="menu-word">MENU</p>
        <h1>LAM SMASH BURGER</h1>
        <p>منيو لام سماش الحديث — أضف أصنافك إلى السلة واطلب عبر واتساب</p>
      </header>
      {cats.map(cat => (
        <section key={cat}>
          <h2 className="section reveal">{cat}</h2>
          <div className="grid">{menu.filter(m => m.cat === cat).map((item, i) => <Card key={item.id} item={item} index={i} onAdd={add} />)}</div>
        </section>
      ))}
      <button className="cart-fab" onClick={() => setOpen(true)}>🛒 السلة{count > 0 && <span className="cart-count">{count}</span>}</button>
      <a className="call" href="tel:0580110139">📞 اتصل الحين</a>
      {toast && <div className="toast">{toast}</div>}
      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <aside className="drawer" onClick={e => e.stopPropagation()}>
            <div className="drawer-head"><h2>🛒 سلة الطلب</h2><button className="close" onClick={() => setOpen(false)}>✕</button></div>
            {lines.length === 0 ? <p className="empty">السلة فارغة — أضف صنفاً من المنيو</p> : (
              <>
                {lines.map(([key, v]) => (
                  <div className="cart-line" key={key}>
                    <div><strong>{v.name}</strong><small>{v.label} · {v.price} ر.س</small></div>
                    <div className="qty">
                      <button onClick={() => changeQty(key, 1)}>+</button><span>{v.qty}</span><button onClick={() => changeQty(key, -1)}>−</button>
                    </div>
                    <strong>{v.qty * v.price} ر.س</strong>
                  </div>
                ))}
                <div className="total"><span>الإجمالي</span><strong>{total} ر.س</strong></div>
                <a className="order-btn" href={orderUrl} target="_blank" rel="noreferrer">طلب عبر واتساب 💬</a>
              </>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
// زر طلب واتساب يفتح: https://wa.me/966580110139 مع نص الطلب من السلة
