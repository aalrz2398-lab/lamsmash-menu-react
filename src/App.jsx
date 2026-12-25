import { useEffect, useMemo, useState } from 'react';
const IMG = 'https://aalrz2398-lab.github.io/LaMm/';
const WHATSAPP = '966580110139';
const store = { get(){ try { return localStorage.getItem('lam-lang'); } catch(e){ return null; } }, set(v){ try { localStorage.setItem('lam-lang', v); } catch(e){} } };
const menu = [
  { id:'lam', cat:'برجر', en:'LAM SMASH BURGER', ar:'برجر لام سماش', img:IMG+'sh.jpg', options:[{label:'وجبة',price:35},{label:'برقر',price:25}] },
  { id:'bacon', cat:'برجر', en:'LAM SMASH BACON BURGER', ar:'برجر لام سماش بيكن', img:IMG+'bk.jpg', options:[{label:'وجبة',price:36},{label:'برقر',price:27}] },
  { id:'maple', cat:'برجر', en:'MAPLE CHICKEN BURGER', ar:'برجر ميبل دجاج', img:IMG+'me.jpg', options:[{label:'وجبة',price:36},{label:'برقر',price:27}] },
  { id:'classic', cat:'برجر', en:'CLASSIC CHICKEN BURGER', ar:'برجر دجاج كلاسيك', img:IMG+'cl.jpg', options:[{label:'وجبة',price:30},{label:'برقر',price:20}] },
  { id:'steak', cat:'برجر', en:'STEAK SANDWICH', ar:'استيك', img:IMG+'steak.jpg', options:[{label:'وجبة',price:37},{label:'سندوتش',price:27}] },
  { id:'spiced', cat:'فرايز وإضافات', en:'SPICED FRIES', ar:'فرايز مبهر', img:IMG+'fr.jpg', options:[{label:'طلب',price:8}] },
  { id:'truffle', cat:'فرايز وإضافات', en:'TRUFFLE FRIES', ar:'فرايز ترافل', img:IMG+'tr.jpg', options:[{label:'طلب',price:26}] },
  { id:'parmesan', cat:'فرايز وإضافات', en:'PARMESAN FRIES', ar:'برميزان فرايز', img:IMG+'parmesan.jpg', options:[{label:'طلب',price:26}] },
  { id:'sauces', cat:'فرايز وإضافات', en:'LAM SMASH SAUCE + CLASSIC SAUCE', ar:'صوص لام سماش + صوص كلاسيك', img:IMG+'so.jpg', options:[{label:'طلب',price:3}] },
];
const T = {
  ar:{toggle:'English',notice:'🚫 لا يتوفر توصيل حالياً، لتأكيد الطلب يرجى الاتصال 📱 0580110139',hero:'منيو لام سماش الحديث — أضف أصنافك إلى السلة واطلب عبر واتساب',hours:'🕐 أوقات الدوام: من 1 ظهراً إلى 3 صباحاً',baconBtn:'🥓 تعرف وش الفرق بين البيكن ولام سماش؟',baconNote:'البيكن هو نفسه برجر لام سماش مع إضافة لحم مقدد (بيكن) وصوص مختلف يعطيه نكهة أغنى.',qrTitle:'📷 امسح رمز QR لفتح المنيو',qrSub:'وجّه كاميرا جوالك إلى الرمز لفتح موقع LAM SMASH مباشرة',qrDownload:'⬇ تحميل رمز QR',qrPrint:'🖨 طباعة رمز QR',cart:'🛒 السلة',call:'📱 0580110139',cartTitle:'سلة الطلب',order:'إرسال الطلب عبر واتساب 💬',add:'أضف',currency:'ر.س',empty:'السلة فارغة — أضف صنفاً من المنيو',total:'الإجمالي',cats:{'برجر':'برجر','فرايز وإضافات':'فرايز وإضافات'},labels:{'وجبة':'وجبة','برقر':'برقر','سندوتش':'سندوتش','طلب':'طلب'},added:(n,l)=>`أُضيف ${n} (${l}) إلى السلة 🛒`,waHead:'طلب جديد من منيو LAM SMASH 🍔',waTotal:'الإجمالي'},
  en:{toggle:'العربية',notice:'🚫 Delivery is not available currently. To confirm your order, please call 📱 0580110139',hero:'The modern LAM SMASH menu — add your items to the cart and order via WhatsApp',hours:'🕐 Opening hours: 1 PM to 3 AM',baconBtn:"🥓 What's the difference between Bacon and LAM SMASH?",baconNote:'The Bacon is the same LAM SMASH burger with added bacon and a different sauce for a richer flavour.',qrTitle:'📷 Scan the QR code to open the menu',qrSub:'Point your phone camera at the code to open the LAM SMASH site',qrDownload:'⬇ Download QR code',qrPrint:'🖨 Print QR code',cart:'🛒 Cart',call:'📱 0580110139',cartTitle:'Your cart',order:'Send order via WhatsApp 💬',add:'Add',currency:'SAR',empty:'Your cart is empty — add an item from the menu',total:'Total',cats:{'برجر':'Burgers','فرايز وإضافات':'Fries & Sides'},labels:{'وجبة':'Meal','برقر':'Burger','سندوتش':'Sandwich','طلب':'Order'},added:(n,l)=>`Added ${n} (${l}) to cart 🛒`,waHead:'New order from LAM SMASH menu 🍔',waTotal:'Total'}
};
const noticeStyle = { background:'#dc2626', color:'#fff', fontWeight:800, fontSize:18, textAlign:'center', padding:'14px 18px', borderRadius:14, marginBottom:22, boxShadow:'0 10px 26px rgba(220,38,38,.45)' };
function Card({ item, index, lang, onAdd }) {
  const t = T[lang];
  const name = lang === 'en' ? item.en : item.ar;
  return (<article className="card reveal" style={{ transitionDelay: `${(index % 3) * 90}ms` }}>
    <div className="img-wrap"><img src={item.img} alt={name} loading="lazy" /></div>
    <h3 className="notranslate" translate="no">{name}</h3>
    <div className="options">{item.options.map(opt => <button type="button" key={opt.label} className="add-btn" onClick={() => onAdd(item, opt)}><span>{t.labels[opt.label]} · {opt.price} {t.currency}</span><span className="plus">+ {t.add}</span></button>)}</div>
  </article>);
}
export default function App() {
  const [lang, setLang] = useState(() => store.get() === 'en' ? 'en' : 'ar');
  const [cart, setCart] = useState({});
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [showBacon, setShowBacon] = useState(false);
  const t = T[lang];
  useEffect(() => { store.set(lang); document.documentElement.lang = lang; document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl'; document.documentElement.setAttribute('translate','no'); }, [lang]);
  useEffect(() => { if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible')); return; } const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('visible')), { threshold: .12 }); document.querySelectorAll('.reveal').forEach(el => io.observe(el)); return () => io.disconnect(); }, [lang]);
  const nameOf = (id) => { const item = menu.find(m => m.id === id); return lang === 'en' ? item.en : item.ar; };
  const add = (item, opt) => { const key = `${item.id}-${opt.label}`; setCart(c => ({ ...c, [key]: { id:item.id, label:opt.label, price:opt.price, qty:(c[key]?.qty || 0) + 1 } })); setToast(t.added(lang === 'en' ? item.en : item.ar, t.labels[opt.label])); setTimeout(() => setToast(''), 1800); };
  const changeQty = (key, delta) => setCart(c => { const next = { ...c }; next[key] = { ...next[key], qty: next[key].qty + delta }; if (next[key].qty <= 0) delete next[key]; return next; });
  const lines = Object.entries(cart);
  const count = lines.reduce((s, [, v]) => s + v.qty, 0);
  const total = lines.reduce((s, [, v]) => s + v.qty * v.price, 0);
  const orderUrl = useMemo(() => { const text = [t.waHead, ...lines.map(([, v]) => `• ${nameOf(v.id)} (${t.labels[v.label]}) ×${v.qty} = ${v.qty * v.price} ${t.currency}`), `${t.waTotal}: ${total} ${t.currency}`].join('\n'); return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`; }, [cart, lang]);
  const cats = [...new Set(menu.map(m => m.cat))];
  return (<main className="page notranslate" translate="no">
    <div role="alert" style={noticeStyle}>{t.notice}</div>
    <header className="hero reveal visible"><button className="qr-btn notranslate" type="button" style={{ marginBottom: 14, position:'relative', zIndex:50, cursor:'pointer' }} onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>🌐 {t.toggle}</button><p className="menu-word">MENU</p><h1 className="notranslate" translate="no">LAM SMASH BURGER</h1><p>{t.hero}</p></header>
    {cats.map(cat => <section key={cat}><h2 className="section reveal">{t.cats[cat]}</h2><div className="grid">{menu.filter(m => m.cat === cat).map((item, i) => <Card key={item.id} item={item} index={i} lang={lang} onAdd={add} />)}</div></section>)}
    <section className="qr-section reveal visible" style={{ marginTop: 34 }}><h2>{t.hours}</h2><button className="qr-btn" type="button" aria-expanded={showBacon} style={{ fontSize: 18, cursor:'pointer' }} onClick={() => setShowBacon(!showBacon)}>{t.baconBtn}</button>{showBacon && <p style={{ fontSize: 18, lineHeight: 1.9, marginTop: 16 }}>{t.baconNote}</p>}</section>
    <section className="qr-section reveal" id="qr"><h2>{t.qrTitle}</h2><p>{t.qrSub}</p><a href="https://aalrz2398-lab.github.io/LaMm/"><img className="qr-img" src="https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=12&data=https%3A%2F%2Faalrz2398-lab.github.io%2FLaMm%2F" alt="QR LAM SMASH" /></a><p className="qr-url" dir="ltr">https://aalrz2398-lab.github.io/LaMm/</p><div className="qr-actions"><a className="qr-btn" href="https://api.qrserver.com/v1/create-qr-code/?size=600x600&margin=20&data=https%3A%2F%2Faalrz2398-lab.github.io%2FLaMm%2F" download="lamsmash-qr.png" target="_blank" rel="noreferrer">{t.qrDownload}</a><button className="qr-btn" type="button" onClick={() => window.print()}>{t.qrPrint}</button></div></section>
    <button type="button" className="cart-fab" onClick={() => setOpen(true)}>{t.cart}{count > 0 && <span className="cart-count">{count}</span>}</button>
    <a className="call" href="tel:0580110139" aria-label="0580110139">{t.call}</a>
    {toast && <div className="toast">{toast}</div>}
    {open && <div className="overlay" onClick={() => setOpen(false)}><aside className="drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><h2>{t.cartTitle}</h2><button type="button" className="close" onClick={() => setOpen(false)}>✕</button></div><div role="alert" style={{ ...noticeStyle, fontSize:16, padding:'12px 14px', marginBottom:14 }}>{t.notice}</div>{lines.length === 0 ? <p className="empty">{t.empty}</p> : <>{lines.map(([key, v]) => <div className="cart-line" key={key}><div><strong className="notranslate" translate="no">{nameOf(v.id)}</strong><small>{t.labels[v.label]} · {v.price} {t.currency}</small></div><div className="qty"><button type="button" onClick={() => changeQty(key, -1)}>−</button><b>{v.qty}</b><button type="button" onClick={() => changeQty(key, 1)}>+</button></div></div>)}<div className="total"><span>{t.total}</span><strong>{total} {t.currency}</strong></div><a className="order-btn" href={orderUrl} target="_blank" rel="noreferrer">{t.order}</a></>}</aside></div>}
  </main>);
}
