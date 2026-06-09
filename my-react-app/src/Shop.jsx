import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ShopEasy() {
  useEffect(() => {
    gsap.fromTo(
      ".hero",
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    // Stats animation (fixing the .stat-item / .stat naming mismatch)
    gsap.fromTo(
      ".stat",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, stagger: 0.2, duration: 0.8, delay: 0.3, ease: "power2.out" }
    );

    // Products scroll animation
    gsap.fromTo(
      ".product-card",
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        stagger: 0.1,
        duration: 0.6,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".products",
          start: "top 80%",
        },
      }
    );

    // Features scroll animation
    gsap.fromTo(
      ".feature-card",
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".features",
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <div className="font-sans bg-[#f0f0f0] min-w-[1100px] pb-10">
      { }
      <div className="bg-[#e63946] text-white text-center py-2 text-[13px]">
        <p className="m-0">
          FREE SHIPPING on orders over $50 &nbsp;|&nbsp; Code: <strong>SAVE10</strong> for 10% off &nbsp;|&nbsp;{' '}
          <a href="#" className="text-white font-bold hover:underline">Learn More</a>
        </p>
      </div>

      { }
      <div className="bg-[#1a1a2e] text-white py-3 px-5 flex items-center justify-between h-[60px]">
        <div className="w-[180px] flex flex-col justify-center">
          <h1 className="m-0 text-[26px] font-bold text-[#e2b714] leading-none">ShopEasy</h1>
          <span className="text-[11px] text-[#aaa] mt-1 leading-none">Your one-stop shop</span>
        </div>

        <div className="flex w-[340px]">
          <input
            type="text"
            placeholder="Search for products..."
            className="bg-white w-[270px] py-2 px-3 border-none text-[14px] text-black outline-none"
          />
          <button className="py-2 px-4 bg-[#e2b714] text-[#1a1a2e] border-none font-bold cursor-pointer hover:bg-yellow-500 transition-colors">
            Search
          </button>
        </div>

        <div className="text-right flex flex-col items-end">
          <nav className="mb-1 flex space-x-4">
            <a href="#" className="text-[#ccc] no-underline text-[14px] hover:text-[#e2b714]">Home</a>
            <a href="#" className="text-[#ccc] no-underline text-[14px] hover:text-[#e2b714]">Products</a>
            <a href="#" className="text-[#ccc] no-underline text-[14px] hover:text-[#e2b714]">Deals</a>
            <a href="#" className="text-[#ccc] no-underline text-[14px] hover:text-[#e2b714]">About</a>
            <a href="#" className="text-[#ccc] no-underline text-[14px] hover:text-[#e2b714]">Contact</a>
          </nav>
          <div className="flex space-x-3">
            <a href="#" className="text-[#aaa] no-underline text-[13px] hover:text-white">Wishlist (0)</a>
            <a href="#" className="text-[#e2b714] font-bold no-underline text-[13px] hover:text-yellow-400">Cart (0)</a>
            <a href="#" className="text-[#aaa] no-underline text-[13px] hover:text-white">Sign In</a>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="hero bg-gradient-to-br from-[#1a1a2e] to-[#0f3460] text-white py-[70px] px-10 text-center w-[1060px] mx-auto mt-6 shadow-lg">
        <div className="mb-[50px]">
          <p className="inline-block bg-[#e2b714] text-[#1a1a2e] text-[13px] font-bold py-1 px-3 rounded-full mb-4">
            Summer Sale — Up to 60% Off
          </p>
          <h2 className="text-[42px] m-0 mb-3.5 leading-[1.2] font-bold">
            Everything you need,<br />delivered fast.
          </h2>
          <p className="text-[16px] text-[#ccc] mb-7">
            Shop thousands of products at unbeatable prices. New arrivals every week.
          </p>
          <div className="w-[340px] mx-auto flex justify-center space-x-2.5">
            <button className="bg-[#e2b714] text-[#1a1a2e] border-none py-3.5 px-[30px] text-[16px] font-bold cursor-pointer hover:bg-yellow-500 transition-colors">
              Shop Now
            </button>
            <button className="bg-transparent text-white border-2 border-white py-3.5 px-[30px] text-[16px] cursor-pointer hover:bg-white hover:text-[#1a1a2e] transition-colors">
              View Deals
            </button>
          </div>
        </div>

        <div className="hero-stats border-t border-white/15 pt-[30px] w-[600px] mx-auto flex justify-between">
          <div className="stat w-[120px] text-center">
            <span className="text-[28px] font-bold text-[#e2b714] block">50K+</span>
            <span className="text-[13px] text-[#aaa] mt-1 block">Products</span>
          </div>
          <div className="stat w-[120px] text-center">
            <span className="text-[28px] font-bold text-[#e2b714] block">1M+</span>
            <span className="text-[13px] text-[#aaa] mt-1 block">Happy Customers</span>
          </div>
          <div className="stat w-[120px] text-center">
            <span className="text-[28px] font-bold text-[#e2b714] block">4.8</span>
            <span className="text-[13px] text-[#aaa] mt-1 block">Avg Rating</span>
          </div>
          <div className="stat w-[120px] text-center">
            <span className="text-[28px] font-bold text-[#e2b714] block">24/7</span>
            <span className="text-[13px] text-[#aaa] mt-1 block">Support</span>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="categories bg-white py-10 px-5 text-center w-[1060px] mx-auto mt-6 shadow-sm">
        <h3 className="text-[24px] mb-6 text-[#1a1a2e] mt-0 font-bold">Shop by Category</h3>
        <div className="flex justify-center flex-wrap gap-3 max-w-[950px] mx-auto">
          {[
            { icon: '🎧', name: 'Electronics', count: '500+ items' },
            { icon: '👗', name: 'Fashion', count: '1200+ items' },
            { icon: '🏡', name: 'Home & Garden', count: '800+ items' },
            { icon: '🏊', name: 'Sports', count: '350+ items' },
            { icon: '📚', name: 'Books', count: '2000+ items' },
            { icon: '🍕', name: 'Grocery', count: '600+ items' },
          ].map((cat, idx) => (
            <div key={idx} className="bg-[#f9f9f9] border border-[#e0e0e0] p-6 w-[120px] cursor-pointer hover:shadow-md transition-shadow">
              <div className="text-[36px] mb-2.5">{cat.icon}</div>
              <h4 className="m-0 mb-1 text-[14px] text-[#1a1a2e] font-semibold">{cat.name}</h4>
              <p className="m-0 text-[12px] text-[#888]">{cat.count}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Products */}
      <div className="products py-10 px-5 bg-[#f5f5f5] w-[1060px] mx-auto mt-6">
        <div className="flex justify-between items-end mb-5">
          <h3 className="text-[24px] m-0 text-[#1a1a2e] font-bold">Featured Products</h3>
          <a href="#" className="text-[#4a90d9] no-underline text-[14px] font-bold hover:underline">View All &rarr;</a>
        </div>

        <div className="grid grid-cols-4 gap-[18px]">
          {/* Note: Standardized 'product-img' class and fixed the 'add-to-cart' vs 'cart-btn' CSS trap */}
          {[
            { badge: 'Best Seller', badgeColor: 'bg-[#e63946]', img: '1505740420928-5e560c06d30e', title: 'Wireless Headphones', desc: 'Noise cancelling, 30hr battery', price: '$49.99', orig: '$79.99', reviews: 128, stars: 5 },
            { badge: 'New', badgeColor: 'bg-[#2a9d8f]', img: '1542291026-7eec264c27ff', title: 'Running Shoes', desc: 'Lightweight, breathable design', price: '$79.99', reviews: 94, stars: 4 },
            { img: '1587829741301-dc798b83add3', title: 'Mechanical Keyboard', desc: 'RGB backlit, tactile switches', price: '$99.99', orig: '$139.99', reviews: 211, stars: 5 },
            { img: '1609091839311-d5365f9ff1c5', title: 'Portable Charger', desc: '20000mAh, dual USB ports', price: '$29.99', reviews: 76, stars: 4 },
            { badge: 'Sale', badgeColor: 'bg-[#e76f51]', img: '1523275335684-37898b6baf30', title: 'Smart Watch', desc: 'Heart rate monitor, GPS, waterproof', price: '$149.99', orig: '$199.99', reviews: 340, stars: 5 },
            { img: '1500634245200-e5245c7574ef', title: 'Instant Camera', desc: 'Retro design, prints instantly', price: '$69.99', reviews: 55, stars: 4 }, // Fixed '99z' typo in image hash
            { badge: 'Best Seller', badgeColor: 'bg-[#e63946]', img: '1585386959984-a4155224a1ad', title: 'Skincare Gift Set', desc: 'Moisturizer, serum & eye cream', price: '$44.99', orig: '$65.00', reviews: 182, stars: 5 },
            { badge: 'New', badgeColor: 'bg-[#2a9d8f]', img: '1491553895911-0055eca6402d', title: 'Premium Yoga Mat', desc: 'Non-slip, eco-friendly material', price: '$34.99', reviews: 67, stars: 4 },
          ].map((prod, idx) => (
            <div key={idx} className="product-card bg-white border border-[#e0e0e0] p-4 text-center relative">
              {prod.badge && (
                <div className={`absolute top-2.5 left-2.5 ${prod.badgeColor} text-white text-[11px] font-bold py-1 px-2 rounded-sm`}>
                  {prod.badge}
                </div>
              )}
              <img
                src={`https://images.unsplash.com/photo-${prod.img}?w=200&h=200&fit=crop`}
                alt={prod.title}
                className="w-[140px] h-[140px] object-cover block mx-auto mb-3 rounded-md"
              />
              <div className="text-[#e2b714] text-[14px] mb-1.5">
                {'★'.repeat(prod.stars)}{'☆'.repeat(5 - prod.stars)} <span className="text-[#888] text-[12px]">({prod.reviews})</span>
              </div>
              <h4 className="m-0 mb-1 text-[15px] text-[#1a1a2e] font-semibold">{prod.title}</h4>
              <p className="text-[#666] text-[13px] m-0 mb-2.5 h-[38px]">{prod.desc}</p>
              <div className="mb-3 text-center">
                <span className="text-[20px] font-bold text-[#e63946]">{prod.price}</span>
                {prod.orig && <span className="text-[14px] text-[#aaa] line-through ml-2">{prod.orig}</span>}
              </div>
              <button className="bg-[#1a1a2e] text-white border-none py-2 px-5 text-[13px] cursor-pointer w-full hover:bg-[#4a90d9] transition-colors rounded-sm">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Deals Table */}
      <div className="deals bg-[#1a1a2e] text-white py-10 px-5 w-[1060px] mx-auto mt-6 shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[24px] text-[#e2b714] m-0 font-bold">Flash Deals</h3>
          <span className="text-[#e63946] text-[15px]">Ends in: <strong>04:32:18</strong></span>
        </div>
        <table className="w-full border-collapse mt-4 text-left">
          <thead>
            <tr className="bg-[#e2b714]">
              {['Product', 'Original Price', 'Sale Price', 'Discount', 'Stock Left', 'Action'].map(header => (
                <th key={header} className="text-[#1a1a2e] py-3 px-3.5 text-[14px] font-bold">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { name: 'Bluetooth Speaker', orig: '$59.99', sale: '$29.99', disc: '50% OFF', stock: 30 },
              { name: 'Laptop Stand', orig: '$45.00', sale: '$22.50', disc: '50% OFF', stock: 55, alt: true },
              { name: 'Stainless Water Bottle', orig: '$28.00', sale: '$14.99', disc: '46% OFF', stock: 10 },
              { name: 'Wireless Mouse', orig: '$39.99', sale: '$19.99', disc: '50% OFF', stock: 72, alt: true },
              { name: 'Desk Lamp (LED)', orig: '$34.99', sale: '$17.99', disc: '49% OFF', stock: 20 },
            ].map((deal, idx) => (
              <tr key={idx} className={deal.alt ? "bg-white/5" : ""}>
                <td className="py-3 px-3.5 border-b border-white/10 text-[14px] text-[#ddd]">{deal.name}</td>
                <td className="py-3 px-3.5 border-b border-white/10 text-[14px] text-[#ddd]"><s>{deal.orig}</s></td>
                <td className="py-3 px-3.5 border-b border-white/10 font-bold text-[#e2b714] text-[16px]">{deal.sale}</td>
                <td className="py-3 px-3.5 border-b border-white/10 text-[14px]">
                  <span className="bg-[#e63946] text-white py-1 px-2 text-[12px] font-bold rounded-sm">{deal.disc}</span>
                </td>
                <td className="py-3 px-3.5 border-b border-white/10 text-[14px] text-[#ddd] flex items-center gap-2 h-[50px]">
                  <progress value={deal.stock} max="100" className="w-16 h-3"></progress> {deal.stock} left
                </td>
                <td className="py-3 px-3.5 border-b border-white/10 text-[14px]">
                  <button className="bg-[#e63946] text-white border-none py-1.5 px-4 cursor-pointer text-[13px] font-bold rounded-sm hover:bg-red-700 transition-colors">
                    Grab Deal
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Features */}
      <div className="features bg-white py-12 px-5 text-center w-[1060px] mx-auto mt-6 shadow-sm">
        <h3 className="text-[24px] mb-8 text-[#1a1a2e] font-bold">Why Shop with ShopEasy?</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            { icon: '🚛', title: 'Fast Delivery', desc: 'Get your orders in 2-3 business days with our express shipping network across the country.' },
            { icon: '🔒', title: 'Secure Payments', desc: 'All transactions are encrypted and protected. We support Visa, Mastercard, PayPal, and more.' },
            { icon: '🔄', title: 'Easy Returns', desc: 'Not satisfied? Return any item within 30 days, no questions asked. Full refund guaranteed.' },
            { icon: '🌟', title: 'Top Quality', desc: 'Every product is vetted by our team. We only list items with a minimum 4-star rating.' },
            { icon: '📞', title: '24/7 Support', desc: 'Our customer support team is always available via chat, email, or phone to help you.' },
            { icon: '🎁', title: 'Loyalty Rewards', desc: 'Earn points on every purchase and redeem them for discounts on future orders.' },
          ].map((feat, idx) => (
            <div key={idx} className="feature-card bg-[#f9f9f9] border border-[#e0e0e0] p-7 w-[220px] text-left">
              <div className="text-[36px] mb-3">{feat.icon}</div>
              <h4 className="text-[#1a1a2e] m-0 mb-2 text-[16px] font-bold">{feat.title}</h4>
              <p className="text-[#666] text-[13px] m-0 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="reviews bg-[#f5f5f5] py-12 px-5 text-center w-[1060px] mx-auto mt-6">
        <h3 className="text-[24px] mb-8 text-[#1a1a2e] font-bold">What Our Customers Say</h3>
        <div className="flex justify-center gap-5 items-stretch">
          {[
            { stars: 5, text: '"Absolutely love this store! The products are high quality and shipping was super fast. Will definitely shop again!"', name: 'Sarah M.' },
            { stars: 5, text: '"Great prices, easy checkout, and the customer support team helped me track my package immediately. 10/10!"', name: 'James T.' },
            { stars: 4, text: '"The wireless headphones I bought are incredible for the price. Battery lasts all day. Highly recommend!"', name: 'Priya K.' },
            { stars: 5, text: '"I returned an item hassle-free and got my refund within 3 days. That\'s the kind of service that builds trust!"', name: 'Leo B.' },
          ].map((review, idx) => (
            <div key={idx} className="bg-white border border-[#e0e0e0] p-6 w-[210px] text-left shadow-sm flex flex-col">
              <div className="text-[#e2b714] text-[18px] mb-2.5">
                {'★'.repeat(review.stars)}{'☆'.repeat(5 - review.stars)}
              </div>
              <p className="text-[#444] text-[14px] leading-[1.6] m-0 mb-4 italic flex-grow">{review.text}</p>
              <div className="mt-auto">
                <strong className="block text-[#1a1a2e] text-[14px]">{review.name}</strong>
                <span className="text-[12px] text-[#2a9d8f] font-semibold">Verified Buyer</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="newsletter bg-gradient-to-br from-[#4a90d9] to-[#1a1a2e] text-white py-[60px] px-5 text-center w-[1060px] mx-auto mt-6 shadow-md rounded-sm">
        <div className="w-[700px] mx-auto">
          <h3 className="text-[28px] mb-2.5 font-bold">Stay in the Loop</h3>
          <p className="text-[#ccc] text-[15px] mb-6">Subscribe to our newsletter and get exclusive deals, new arrivals, and tips straight to your inbox.</p>
          <form className="mb-3 flex justify-center items-center gap-2">
            <input type="text" placeholder="Your Name" className="bg-white py-[11px] px-3.5 text-[14px] border-none w-[180px] text-black outline-none rounded-sm" />
            <input type="email" placeholder="Your Email Address" className="bg-white py-[11px] px-3.5 text-[14px] border-none w-[180px] text-black outline-none rounded-sm" />
            <select className="py-[11px] px-3.5 text-[14px] border-none text-black outline-none rounded-sm bg-white cursor-pointer w-[150px]">
              <option value="">Interested in...</option>
              <option value="electronics">Electronics</option>
              <option value="fashion">Fashion</option>
              <option value="sports">Sports</option>
              <option value="home">Home & Garden</option>
              <option value="all">Everything!</option>
            </select>
            <button type="submit" className="bg-[#e2b714] text-[#1a1a2e] border-none py-[11px] px-[24px] text-[14px] font-bold cursor-pointer hover:bg-yellow-500 transition-colors rounded-sm">
              Subscribe
            </button>
          </form>
          <p className="text-[12px] text-[#aaa] m-0">No spam, ever. Unsubscribe anytime.</p>
        </div>
      </div>
      {/* Footer */}
      <div className="bg-[#111] text-[#aaa] w-[1060px] mx-auto mt-6">
        <div className="px-[30px] pt-[50px] pb-[30px] flex justify-between">
          <div className="w-[175px]">
            <h4 className="text-white text-[15px] m-0 mb-3.5 border-b border-[#333] pb-2">ShopEasy</h4>
            <p className="text-[13px] leading-[1.7] m-0 mb-2">Your trusted online marketplace since 2020. Quality products, fast delivery, and unbeatable prices.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { name: 'Facebook', icon: <svg className="w-3.5 h-3.5 mr-1.5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.324V1.325C24 .597 23.403 0 22.675 0z" /></svg> },
                { name: 'Twitter', icon: <svg className="w-3.5 h-3.5 mr-1.5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" /></svg> },
                { name: 'Instagram', icon: <svg className="w-3.5 h-3.5 mr-1.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg> },
                { name: 'YouTube', icon: <svg className="w-3.5 h-3.5 mr-1.5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg> }
              ].map(social => (
                <a key={social.name} href="#" className="flex items-center justify-center text-[#aaa] no-underline text-[12px] bg-[#222] py-1.5 px-3 hover:bg-[#e2b714] hover:text-[#1a1a2e] transition-colors rounded-sm">
                  {social.icon}
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          <div className="w-[175px]">
            <h4 className="text-white text-[15px] m-0 mb-3.5 border-b border-[#333] pb-2">Quick Links</h4>
            <ul className="list-none p-0 m-0 space-y-2">
              {['Home', 'Products', 'Flash Deals', 'New Arrivals', 'Best Sellers'].map(link => (
                <li key={link}><a href="#" className="text-[#aaa] no-underline text-[13px] hover:text-[#e2b714]">{link}</a></li>
              ))}
            </ul>
          </div>

          <div className="w-[175px]">
            <h4 className="text-white text-[15px] m-0 mb-3.5 border-b border-[#333] pb-2">Customer Service</h4>
            <ul className="list-none p-0 m-0 space-y-2">
              {['My Account', 'Track My Order', 'Returns & Refunds', 'FAQs', 'Contact Support'].map(link => (
                <li key={link}><a href="#" className="text-[#aaa] no-underline text-[13px] hover:text-[#e2b714]">{link}</a></li>
              ))}
            </ul>
          </div>

          <div className="w-[175px]">
            <h4 className="text-white text-[15px] m-0 mb-3.5 border-b border-[#333] pb-2">Company</h4>
            <ul className="list-none p-0 m-0 space-y-2">
              {['About Us', 'Careers', 'Press', 'Blog', 'Affiliate Program'].map(link => (
                <li key={link}><a href="#" className="text-[#aaa] no-underline text-[13px] hover:text-[#e2b714]">{link}</a></li>
              ))}
            </ul>
          </div>

          <div className="w-[175px]">
            <h4 className="text-white text-[15px] m-0 mb-3.5 border-b border-[#333] pb-2">Contact Us</h4>
            <p className="text-[13px] leading-[1.7] m-0 mb-1">123 Market Street<br />San Francisco, CA 94105</p>
            <p className="text-[13px] leading-[1.7] m-0 mb-1">Phone: (555) 123-4567</p>
            <p className="text-[13px] leading-[1.7] m-0 mb-1">Email: support@shopeasy.com</p>
            <p className="text-[13px] leading-[1.7] m-0">Hours: Mon–Fri, 9am–6pm PST</p>
          </div>
        </div>

        <div className="border-t border-[#222] py-4 px-[30px] flex justify-between items-center">
          <p className="m-0 text-[12px]">&copy; 2024 WebdevBootCamp. All rights reserved.</p>
          <div className="space-x-4">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Sitemap'].map(link => (
              <a key={link} href="#" className="text-[#777] no-underline text-[12px] hover:text-[#e2b714]">{link}</a>
            ))}
          </div>
        </div>
      </div>
    </div >
  );
}