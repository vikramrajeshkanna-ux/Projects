import React, { useEffect, useMemo, useState } from 'react';

const photo = (id, width = 500) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

const categories = [
  { name: 'Fashion', count: '1,240+ picks', image: 'photo-1483985988355-763728e1935b', color: '#f3eafa' },
  { name: 'Electronics', count: '860+ picks', image: 'photo-1498049794561-7780e7231661', color: '#e9efff' },
  { name: 'Home', count: '920+ picks', image: 'photo-1616486338812-3dadae4b4ace', color: '#f8eee8' },
  { name: 'Beauty', count: '640+ picks', image: 'photo-1596462502278-27bfdc403348', color: '#fff0f3' },
  { name: 'Appliances', count: '390+ picks', image: 'photo-1570222094114-d054a817e56b', color: '#eaf4f1' },
  { name: 'Grocery', count: '2,100+ picks', image: 'photo-1542838132-92c53300491e', color: '#eef5e7' },
  { name: 'Sports', count: '510+ picks', image: 'photo-1517836357463-d25dfeac3438', color: '#f1efff' },
  { name: 'Footwear', count: '780+ picks', image: 'photo-1542291026-7eec264c27ff', color: '#fff4e8' },
];

const products = [
  { name: 'Everyday Cotton Kurta Set', category: 'Fashion', price: 899, old: 1499, off: 40, rating: '4.6', reviews: '2.4k', badge: 'BEST SELLER', tag: 'Best seller', img: 'photo-1583391733956-6c78276477e3' },
  { name: 'Noise Buds VS104 Max', category: 'Electronics', price: 1299, old: 3499, off: 63, rating: '4.4', reviews: '1.8k', badge: 'HOT DEAL', tag: 'Trending', img: 'photo-1606220945770-b5b6c2c55bf1' },
  { name: 'Glow Ritual Skincare Set', category: 'Beauty', price: 649, old: 999, off: 35, rating: '4.8', reviews: '986', badge: 'TOP RATED', tag: 'Trending', img: 'photo-1608248543803-ba4f8c70ae0b' },
  { name: 'CloudSoft Cushion Covers (Set of 2)', category: 'Home', price: 499, old: 899, off: 44, rating: '4.5', reviews: '742', badge: 'JUST IN', tag: 'Trending', img: 'photo-1584100936595-c0654b55a2e2' },
  { name: 'Stride Flex Running Shoes', category: 'Footwear', price: 1799, old: 2999, off: 40, rating: '4.3', reviews: '1.2k', badge: 'BEST SELLER', tag: 'Best seller', img: 'photo-1542291026-7eec264c27ff' },
  { name: 'Minimal Ceramic Table Lamp', category: 'Home', price: 1199, old: 1899, off: 37, rating: '4.7', reviews: '508', badge: 'STAFF PICK', tag: 'Trending', img: 'photo-1507473885765-e6ed057f782c' },
  { name: 'Classic Analog Watch', category: 'Fashion', price: 1499, old: 2499, off: 40, rating: '4.5', reviews: '2.1k', badge: 'GREAT VALUE', tag: 'Best seller', img: 'photo-1523275335684-37898b6baf30' },
  { name: 'Stainless Steel Cookware Set', category: 'Appliances', price: 2299, old: 3999, off: 43, rating: '4.6', reviews: '634', badge: 'HOT DEAL', tag: 'Trending', img: 'photo-1584990347449-a3b5f2f1b93c' },
  { name: 'Everyday Backpack 22L', category: 'Fashion', price: 799, old: 1299, off: 38, rating: '4.4', reviews: '1.1k', badge: 'BEST SELLER', tag: 'Best seller', img: 'photo-1553062407-98eeb64c6a62' },
  { name: 'Wireless Over-Ear Headphones', category: 'Electronics', price: 2199, old: 3999, off: 45, rating: '4.7', reviews: '893', badge: 'TOP RATED', tag: 'Trending', img: 'photo-1505740420928-5e560c06d30e' },
];

function Logo() {
  return <a className="brand" href="#" aria-label="DONkart home"><span className="brand-mark"><svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M5 8.5h3l2.3 13.2c.2 1.1 1.1 1.8 2.2 1.8h11.8c1 0 1.9-.7 2.2-1.7L29 12H10" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14 14.5v5m5-5v5m-2.5-10 4-4m-4 4-4-4" stroke="white" strokeWidth="2" strokeLinecap="round"/><circle cx="14" cy="27" r="1.6" fill="white"/><circle cx="23" cy="27" r="1.6" fill="white"/></svg></span><span className="brand-name">DON<span>kart</span></span></a>;
}

function SearchIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>; }

function Header({ cart, onCategory, query, setQuery }) {
  return <><div className="topline"><div className="wrap"><span>India’s everyday shopping destination <strong>· Free delivery on orders above ₹499</strong></span><div className="top-links"><a href="#">Sell on DONkart</a><a href="#">Help &amp; support</a></div></div></div>
    <header><div className="wrap head-main"><Logo /><label className="searchbox"><SearchIcon /><input id="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search for products, brands and more" autoComplete="off"/><span style={{ fontSize: 10, color: '#a09bab' }}>⌘ K</span></label><div className="head-actions"><a className="head-action account" href="#"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c.5-4 3.2-6 8-6s7.5 2 8 6"/></svg><span>Account</span></a><a className="head-action" href="#"><svg viewBox="0 0 24 24"><path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.3 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>Wishlist</span></a><a className="head-action bag" href="#products"><svg viewBox="0 0 24 24"><path d="M4 8h16l-1.2 13H5.2L4 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg><span>Cart</span><b className="bag-count">{cart}</b></a></div></div>
      <div className="navrow"><div className="wrap"><a className="active" href="#">Home</a>{['Fashion', 'Electronics', 'Home', 'Beauty', 'Appliances', 'Grocery'].map((cat, i) => <a key={cat} href="#products" onClick={() => onCategory(cat)}>{i === 2 ? 'Home & Living' : cat}</a>)}<a className="deals" href="#deals">⚡ Deals of the day</a><span className="location">⌖ Deliver to <b style={{ color: '#39344a' }}>Bengaluru 560001</b></span></div></div>
    </header></>;
}

function ProductCard({ product, onAdd, liked, onLike }) {
  return <article className="product"><div className="product-image"><img loading="lazy" src={photo(product.img)} alt={product.name}/><span className="badge">{product.badge}</span><button className={`heart${liked ? ' liked' : ''}`} aria-label="Toggle wishlist" onClick={onLike}>{liked ? '♥' : '♡'}</button></div><div className="product-info"><div className="product-category">{product.category}</div><div className="product-name">{product.name}</div><div className="rating"><span className="stars">★★★★★</span><b style={{ color: '#575267' }}>{product.rating}</b><span>({product.reviews})</span></div><div className="price-row"><span className="price">₹{product.price.toLocaleString('en-IN')}</span><span className="old-price">₹{product.old.toLocaleString('en-IN')}</span><span className="off">{product.off}% off</span></div><button className="add-button" onClick={onAdd}>Add to cart&nbsp; +</button></div></article>;
}

function App() {
  const [category, setCategory] = useState('all');
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState(0);
  const [liked, setLiked] = useState({});
  const [toast, setToast] = useState('');
  const [seconds, setSeconds] = useState(36);
  const shownProducts = useMemo(() => products.filter(p => (category === 'all' || p.category === category) && (filter === 'all' || p.tag === filter) && `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase())), [category, filter, query]);
  const heading = category !== 'all' ? `${category} picks` : filter === 'Trending' ? 'Trending finds' : filter === 'Best seller' ? 'Bestsellers you’ll love' : 'Popular right now';
  const notify = message => { setToast(message); window.clearTimeout(notify.timer); notify.timer = window.setTimeout(() => setToast(''), 2200); };
  const chooseCategory = value => { setCategory(value); setFilter('all'); };
  useEffect(() => { const timer = window.setInterval(() => setSeconds(s => s === 0 ? 59 : s - 1), 1000); return () => window.clearInterval(timer); }, []);
  useEffect(() => { const handler = e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); document.querySelector('#search')?.focus(); } }; document.addEventListener('keydown', handler); return () => document.removeEventListener('keydown', handler); }, []);

  return <><Header cart={cart} onCategory={chooseCategory} query={query} setQuery={setQuery}/>
    <main>
      <section className="hero wrap"><div className="hero-card"><div className="hero-copy"><div className="eyebrow"><i/> The great Indian shopping fest</div><h1>Good finds.<br/><span>Great prices.</span><br/>That’s DONkart.</h1><p>From everyday essentials to the little things you love — find it all, right here.</p><button className="primary-btn" onClick={() => document.querySelector('#products').scrollIntoView({ behavior: 'smooth' })}>Shop the collection&nbsp; →</button><span className="hero-note">Free delivery · Easy returns · Secure payments</span></div><div className="hero-art"><div className="hero-float float-a"><b>Up to 60% off</b><span style={{ color: '#817b90' }}>Style that feels like you</span></div><div className="hero-float float-b"><b>Made for every day ✨</b><span style={{ color: '#817b90' }}>Fresh picks just landed</span></div><span className="spark">✦</span><img className="hero-main-img" src={photo('photo-1490481651871-ab68de25d43d', 900)} alt="Colorful fashion collection"/></div></div></section>
      <div className="wrap trust-row"><div className="trust-item"><svg viewBox="0 0 24 24"><path d="M3 7h11v11H3zM14 11h4l3 3v4h-7z"/><circle cx="7.5" cy="19" r="2"/><circle cx="18" cy="19" r="2"/></svg>Free delivery over ₹499</div><div className="trust-item"><svg viewBox="0 0 24 24"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M6 9a7 7 0 0 1 12-2l2 5M4 12l2 5a7 7 0 0 0 12-2"/></svg>7-day easy returns</div><div className="trust-item"><svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/></svg>100% secure payments</div><div className="trust-item"><svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/></svg>Made for India</div></div>
      <section className="section wrap" id="categories"><div className="section-head"><div><h2 className="section-title">Shop by category</h2><div className="section-sub">A little something for every corner of your life</div></div><a href="#products" className="see-all">Explore all&nbsp; →</a></div><div className="category-grid">{categories.map(c => <button type="button" key={c.name} className={`category${category === c.name ? ' selected' : ''}`} onClick={() => { chooseCategory(c.name); document.querySelector('#products').scrollIntoView({ behavior: 'smooth' }); }}><div className="cat-art" style={{ background: c.color }}><img src={photo(c.image, 260)} alt=""/></div><span>{c.name === 'Home' ? 'Home & living' : c.name}</span><small>{c.count}</small></button>)}</div></section>
      <section className="wrap" id="deals"><div className="deal-banner"><div><h2>Deals that make your day ⚡</h2><p>Fresh markdowns on the things you’ve been eyeing.</p></div><div className="timer"><span className="timer-label">Ends in</span><span className="timebox">08<small>HRS</small></span><span>:</span><span className="timebox">24<small>MIN</small></span><span>:</span><span className="timebox">{String(seconds).padStart(2, '0')}<small>SEC</small></span><button className="deal-button" onClick={() => document.querySelector('#products').scrollIntoView({ behavior: 'smooth' })}>Shop deals&nbsp; →</button></div></div></section>
      <section className="section wrap product-section" id="products"><div className="section-head"><div><h2 className="section-title">{heading}</h2><div className="section-sub">Handpicked favourites, just for you</div></div><div className="filters">{[['all', 'All picks'], ['Trending', 'Trending'], ['Best seller', 'Best sellers']].map(([value, label]) => <button key={value} className={`filter${filter === value ? ' active' : ''}`} onClick={() => { setFilter(value); setCategory('all'); }}>{label}</button>)}</div></div><div className="products">{shownProducts.length ? shownProducts.map(p => <ProductCard key={p.name} product={p} liked={!!liked[p.name]} onAdd={() => { setCart(c => c + 1); notify('Added to your cart'); }} onLike={() => { const next = !liked[p.name]; setLiked(prev => ({ ...prev, [p.name]: next })); notify(next ? 'Saved to your wishlist' : 'Removed from wishlist'); }}/>) : <div className="empty">No finds here just yet. Try another search or category.</div>}</div></section>
      <section className="wrap promo-row"><div className="promo one"><h3>Little upgrades, big comfort</h3><p>Make your space feel more like you.</p><a href="#products" onClick={() => chooseCategory('Home')}>Explore home&nbsp; →</a><img src={photo('photo-1616486338812-3dadae4b4ace', 400)} alt="A cozy modern living room"/></div><div className="promo two"><h3>Your tech, your way</h3><p>Smart picks. Seriously good prices.</p><a href="#products" onClick={() => chooseCategory('Electronics')}>Explore electronics&nbsp; →</a><img src={photo('photo-1505740420928-5e560c06d30e', 400)} alt="Wireless headphones"/></div></section>
      <section className="newsletter"><div className="wrap news-inner"><div><h3>Good things, straight to your inbox.</h3><p>New finds, special deals, and a little DONkart love. No spam, ever.</p></div><form className="subscribe" onSubmit={e => { e.preventDefault(); notify('You’re on the list. Welcome to DONkart!'); e.currentTarget.reset(); }}><input type="email" required placeholder="Your email address"/><button>Count me in&nbsp; →</button></form></div></section>
    </main>
    <footer><div className="wrap"><div className="footer-grid"><div className="footer-brand"><Logo/><p>Discover more. Shop smarter. Your favourite finds, thoughtfully brought together for every Indian home.</p></div><div className="footer-col"><h4>Shop</h4><a href="#categories">Fashion</a><a href="#categories">Electronics</a><a href="#categories">Home &amp; living</a><a href="#categories">Beauty &amp; wellness</a></div><div className="footer-col"><h4>Help</h4><a href="#">Track your order</a><a href="#">Returns &amp; refunds</a><a href="#">Shipping information</a><a href="#">Contact us</a></div><div className="footer-col"><h4>DONkart</h4><a href="#">Our story</a><a href="#">Careers</a><a href="#">Sell with us</a><a href="#">Privacy policy</a></div></div><div className="copyright"><span>© 2025 DONkart. Made with care in India 🇮🇳</span><span>🇮🇳 &nbsp; India&nbsp;&nbsp; | &nbsp;&nbsp;English&nbsp;&nbsp; | &nbsp;&nbsp;₹ INR</span></div></div></footer>
    <div className={`toast${toast ? ' show' : ''}`}>{toast}</div>
  </>;
}

export default App;
