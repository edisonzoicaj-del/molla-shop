import React from 'react'
import { createRoot } from 'react-dom/client'
import { ShoppingBag, Menu, Star, ShieldCheck, Truck, RefreshCcw, Lock, ArrowRight, Instagram } from 'lucide-react'
import './styles.css'

const products = [
  { name: 'Essential Oversized Tee', price: '€49', tag: 'NEW DROP', img: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80' },
  { name: 'Premium Heavy Hoodie', price: '€119', tag: 'BESTSELLER', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80' },
  { name: 'Minimal Cargo Pants', price: '€139', tag: 'LIMITED', img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80' },
  { name: 'Signature Cap', price: '€39', tag: 'LOW STOCK', img: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=80' }
]

function Header() {
  return <header className="header">
    <a className="logo" href="#">MOLLA</a>
    <nav className="nav"><a href="#collection">Collection</a><a href="#story">Story</a><a href="#reviews">Reviews</a><a href="#contact">Contact</a></nav>
    <div className="icons"><ShoppingBag size={21}/><Menu className="mobile-menu" size={24}/></div>
  </header>
}

function Hero() {
  return <section className="hero">
    <div className="hero-copy">
      <p className="eyebrow">Premium Drop 2026</p>
      <h1>Minimal essentials. Maximum presence.</h1>
      <p className="hero-text">Elevated everyday pieces crafted with premium materials, modern silhouettes and a clean visual identity.</p>
      <div className="hero-actions"><a className="btn dark" href="#collection">Shop Collection</a><a className="btn light" href="#story">Discover MOLLA</a></div>
    </div>
    <div className="hero-image"><img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85" alt="MOLLA premium fashion editorial"/></div>
  </section>
}

function TrustBar() {
  const items = [[Truck,'Fast shipping'],[RefreshCcw,'Easy returns'],[ShieldCheck,'Premium quality'],[Lock,'Secure checkout']]
  return <section className="trustbar">{items.map(([Icon,text])=><div key={text}><Icon size={20}/><span>{text}</span></div>)}</section>
}

function ProductCard({p}) {
  return <article className="product-card">
    <div className="product-img"><span>{p.tag}</span><img src={p.img} alt={p.name}/><button>Quick Add</button></div>
    <div className="product-info"><h3>{p.name}</h3><p>{p.price}</p></div>
  </article>
}

function Collection() {
  return <section id="collection" className="section collection">
    <div className="section-head"><p className="eyebrow">Featured Collection</p><h2>Designed to be worn daily. Built to be remembered.</h2></div>
    <div className="grid products">{products.map(p=><ProductCard key={p.name} p={p}/>)}</div>
  </section>
}

function Story() {
  return <section id="story" className="story">
    <div><p className="eyebrow">Brand Philosophy</p><h2>Quiet luxury, sharper attitude.</h2></div>
    <p>MOLLA is built around essential silhouettes, tactile materials and a direct visual language. No excess. No noise. Just pieces with presence, created for a modern wardrobe.</p>
  </section>
}

function FeatureSplit() {
  return <section className="split">
    <img src="https://images.unsplash.com/photo-1506629905607-d9e297d8f5f4?auto=format&fit=crop&w=1200&q=85" alt="Premium product detail"/>
    <div className="split-copy"><p className="eyebrow">Material Focus</p><h2>Clean cuts. Heavy feel. Premium finish.</h2><p>Every product page should tell the product story through fabric, fit, detail, lifestyle and trust. This section is ready to become your strongest conversion block.</p><a className="text-link" href="#collection">View products <ArrowRight size={16}/></a></div>
  </section>
}

function Reviews() {
  return <section id="reviews" className="section reviews">
    <div className="section-head"><p className="eyebrow">Social Proof</p><h2>Trusted by early customers.</h2></div>
    <div className="grid review-grid">{['Premium feel from the first touch.','Minimal, clean and very wearable.','Fast delivery and beautiful packaging.'].map(t=><div className="review" key={t}><div>{[...Array(5)].map((_,i)=><Star key={i} size={15} fill="currentColor"/>)}</div><p>“{t}”</p></div>)}</div>
  </section>
}

function Newsletter() {
  return <section className="newsletter"><p className="eyebrow">Private Access</p><h2>Get early access to new drops.</h2><form><input placeholder="Email address"/><button>Unlock Access</button></form></section>
}

function Footer() {
  return <footer id="contact" className="footer"><div><h2>MOLLA</h2><p>Premium essentials for modern presence.</p></div><div><a href="#">Shipping</a><a href="#">Returns</a><a href="#">Privacy</a><a href="#"><Instagram size={18}/> Instagram</a></div></footer>
}

function App(){return <><Header/><Hero/><TrustBar/><Collection/><Story/><FeatureSplit/><Reviews/><Newsletter/><Footer/></>}

createRoot(document.getElementById('root')).render(<App />)
