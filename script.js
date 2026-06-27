const categories = ["All","Phones","Laptops","Audio","Tablets","Gaming","TVs","Cameras","Wearables"];

// ✅ PRODUCTS - Local images se
const ALL_PRODUCTS = [
  {
    _id: '1',
    name: 'Apple AirPods Pro',
    price: 45000,
    category: 'Audio',
    badge: 'Best Seller',
    rating: 4.8,
    reviews: 124,
    images: ['airbuds1.jpg', 'airbuds2.jpg']
  },
  {
    _id: '2',
    name: 'iPhone 15 Pro Max',
    price: 320000,
    category: 'Phones',
    badge: 'New',
    rating: 4.9,
    reviews: 89,
    images: ['iphone1.jpg', 'iphone2.jpg']
  },
  {
    _id: '3',
    name: 'MacBook Pro Laptop',
    price: 280000,
    category: 'Laptops',
    badge: 'Hot Deal',
    rating: 4.7,
    reviews: 56,
    images: ['laptop1.jpg', 'laptop2.jpg']
  },
  {
    _id: '4',
    name: 'Samsung Galaxy S24',
    price: 180000,
    category: 'Phones',
    badge: 'Popular',
    rating: 4.6,
    reviews: 203,
    images: ['samsung1.jpg', 'samsung2.jpg']
  },
  {
    _id: '5',
    name: 'Smart LED TV 55"',
    price: 95000,
    category: 'TVs',
    badge: 'Sale',
    rating: 4.5,
    reviews: 78,
    images: ['tv1.jpg', 'tv2.jpg']
  },
  {
    _id: '6',
    name: 'Smart Watch Series 9',
    price: 65000,
    category: 'Wearables',
    badge: 'New',
    rating: 4.7,
    reviews: 145,
    images: ['watch1.jpg', 'watch2.jpg']
  },
  {
    _id: '7',
    name: 'Smart Watch Ultra',
    price: 85000,
    category: 'Wearables',
    badge: 'Premium',
    rating: 4.9,
    reviews: 67,
    images: ['watch(1)1.jpg', 'watch(1)2.jpg']
  }
];

function fmt(p) { return "Rs " + p.toLocaleString(); }

// ============================================================
// IMAGE SLIDER COMPONENT
// ============================================================
function ImageSlider({ images, name }) {
  const [idx, setIdx] = React.useState(0);

  if (!images || images.length === 0)
    return React.createElement('div', {
      className: 'img-slider',
      style: { display:'flex', alignItems:'center', justifyContent:'center', fontSize:'40px' }
    }, '📦');

  const prev = (e) => { e.stopPropagation(); setIdx(i => (i - 1 + images.length) % images.length); };
  const next = (e) => { e.stopPropagation(); setIdx(i => (i + 1) % images.length); };

  return React.createElement('div', { className: 'img-slider' },
    images.map((src, i) =>
      React.createElement('img', { key: i, src, alt: name, className: i === idx ? 'active' : '' })
    ),
    images.length > 1 && React.createElement('button', { className: 'slide-arrow left', onClick: prev },
      React.createElement('i', { className: 'ti ti-chevron-left' })
    ),
    images.length > 1 && React.createElement('button', { className: 'slide-arrow right', onClick: next },
      React.createElement('i', { className: 'ti ti-chevron-right' })
    ),
    React.createElement('div', { className: 'slide-dots' },
      images.map((_, i) =>
        React.createElement('div', { key: i, className: 'dot ' + (i === idx ? 'active' : '') })
      )
    )
  );
}

// ============================================================
// AUTH MODAL
// ============================================================
function AuthModal({ onClose, onLogin }) {
  const [isLogin, setIsLogin] = React.useState(true);
  const [form, setForm] = React.useState({ name:'', email:'', password:'', phone:'' });
  const [error, setError] = React.useState('');

  const handle = () => {
    if (!form.email || !form.password) { setError('Email aur password zaroor bharein'); return; }
    const user = { name: form.name || form.email.split('@')[0], email: form.email };
    localStorage.setItem('tz_user', JSON.stringify(user));
    onLogin(user);
    onClose();
  };

  return React.createElement('div', { className: 'modal-bg', onClick: onClose },
    React.createElement('div', { className: 'modal', onClick: e => e.stopPropagation() },
      React.createElement('button', { className: 'modal-close', onClick: onClose }, '×'),
      React.createElement('h2', null, isLogin ? '🔐 Login Karein' : '📝 Account Banayein'),
      error && React.createElement('div', { className: 'error-msg' }, error),
      !isLogin && React.createElement('input', {
        placeholder: 'Aapka naam', value: form.name,
        onChange: e => setForm({...form, name: e.target.value})
      }),
      React.createElement('input', {
        placeholder: 'Email', type: 'email', value: form.email,
        onChange: e => setForm({...form, email: e.target.value})
      }),
      React.createElement('input', {
        placeholder: 'Password', type: 'password', value: form.password,
        onChange: e => setForm({...form, password: e.target.value})
      }),
      !isLogin && React.createElement('input', {
        placeholder: 'Phone (optional)', value: form.phone,
        onChange: e => setForm({...form, phone: e.target.value})
      }),
      React.createElement('button', { className: 'modal-btn', onClick: handle }, isLogin ? 'Login' : 'Account Banao'),
      React.createElement('div', { className: 'modal-switch' },
        isLogin
          ? React.createElement('span', null, 'Account nahi hai? ', React.createElement('span', { onClick: () => setIsLogin(false) }, 'Sign Up'))
          : React.createElement('span', null, 'Pehle se account hai? ', React.createElement('span', { onClick: () => setIsLogin(true) }, 'Login'))
      )
    )
  );
}

// ============================================================
// ORDER MODAL
// ============================================================
function OrderModal({ cart, total, onClose, onSuccess }) {
  const [form, setForm] = React.useState({ name:'', phone:'', address:'', city:'' });
  const [error, setError] = React.useState('');

  const placeOrder = () => {
    if (!form.name || !form.phone || !form.address || !form.city) {
      setError('Sab fields zaroor bharein'); return;
    }
    // WhatsApp pe order send karo
    let msg = 'Assalam o Alaikum! Mujhe order karna hai:\n\n';
    cart.forEach(i => { msg += '• ' + i.name + ' x' + i.qty + ' = ' + fmt(i.price * i.qty) + '\n'; });
    msg += '\n💰 Total: ' + fmt(total);
    msg += '\n\n📍 Delivery Details:\nNaam: ' + form.name + '\nPhone: ' + form.phone + '\nAddress: ' + form.address + '\nCity: ' + form.city;
    window.open('https://wa.me/923001234567?text=' + encodeURIComponent(msg), '_blank');
    onSuccess();
  };

  return React.createElement('div', { className: 'modal-bg', onClick: onClose },
    React.createElement('div', { className: 'modal', onClick: e => e.stopPropagation() },
      React.createElement('button', { className: 'modal-close', onClick: onClose }, '×'),
      React.createElement('h2', null, '📦 Order Place Karein'),
      error && React.createElement('div', { className: 'error-msg' }, error),
      React.createElement('div', { className: 'order-form' },
        React.createElement('input', { placeholder: 'Aapka naam', value: form.name, onChange: e => setForm({...form, name: e.target.value}) }),
        React.createElement('input', { placeholder: 'Phone number', value: form.phone, onChange: e => setForm({...form, phone: e.target.value}) }),
        React.createElement('input', { placeholder: 'Ghar ka address', value: form.address, onChange: e => setForm({...form, address: e.target.value}) }),
        React.createElement('input', { placeholder: 'Shehar (City)', value: form.city, onChange: e => setForm({...form, city: e.target.value}) })
      ),
      React.createElement('div', { style: { display:'flex', justifyContent:'space-between', fontWeight:'600', marginBottom:'12px', fontSize:'15px' } },
        React.createElement('span', null, 'Total:'),
        React.createElement('span', { style:{ color:'#185FA5' } }, fmt(total))
      ),
      React.createElement('button', { className: 'modal-btn', onClick: placeOrder }, 'Order Confirm Karein ✓')
    )
  );
}

// ============================================================
// PRODUCT CARD
// ============================================================
function ProductCard({ product, onAdd, added, cardQty, onInc, onDec }) {
  const waMsg = encodeURIComponent(
    'Assalam o Alaikum! Mujhe yeh order karna hai:\n\n📦 ' +
    product.name + '\n💰 ' + fmt(product.price) + '\n\nTechZone'
  );

  return React.createElement('div', { className: 'product-card' },
    React.createElement(ImageSlider, { images: product.images, name: product.name }),
    React.createElement('div', { className: 'card-body' },
      product.badge && React.createElement('span', { className: 'badge' }, product.badge),
      React.createElement('p', { className: 'product-name' }, product.name),
      React.createElement('p', { className: 'product-price' }, fmt(product.price)),
      React.createElement('p', { className: 'product-rating' }, '★ ' + product.rating + ' (' + product.reviews + ' reviews)'),
      React.createElement('div', { className: 'card-actions' },
        cardQty > 0 && React.createElement('div', { className: 'qty-control' },
          React.createElement('button', { className: 'qty-btn', onClick: onDec }, '−'),
          React.createElement('div', { className: 'qty-num' }, cardQty),
          React.createElement('button', { className: 'qty-btn', onClick: onInc }, '+')
        ),
        React.createElement('button', {
          className: 'add-btn ' + (added ? 'added' : ''), onClick: onAdd
        }, added ? '✓ Added' : cardQty > 0 ? 'Add More' : 'Add to Cart')
      ),
      React.createElement('a', {
        href: 'https://wa.me/923001234567?text=' + waMsg,
        target: '_blank', className: 'wa-btn',
        onClick: e => e.stopPropagation()
      },
        React.createElement('i', { className:'ti ti-brand-whatsapp', style:{fontSize:'16px'} }),
        ' Order on WhatsApp'
      )
    )
  );
}

// ============================================================
// MAIN APP
// ============================================================
function App() {
  const [cart, setCart] = React.useState([]);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [activeCategory, setActiveCategory] = React.useState("All");
  const [search, setSearch] = React.useState("");
  const [addedIds, setAddedIds] = React.useState({});
  const [showAuth, setShowAuth] = React.useState(false);
  const [showOrder, setShowOrder] = React.useState(false);
  const [user, setUser] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('tz_user')); } catch(e) { return null; }
  });
  const [orderSuccess, setOrderSuccess] = React.useState(false);

  // Filter products
  const products = ALL_PRODUCTS.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const addToCart = (product) => {
    setCart(prev => {
      const ex = prev.find(i => i._id === product._id);
      if (ex) return prev.map(i => i._id === product._id ? {...i, qty: i.qty+1} : i);
      return [...prev, {...product, qty: 1}];
    });
    setAddedIds(prev => ({...prev, [product._id]: true}));
    setTimeout(() => setAddedIds(prev => ({...prev, [product._id]: false})), 1200);
  };

  const changeQty = (id, delta) => {
    setCart(prev =>
      prev.map(i => i._id === id ? {...i, qty: Math.max(0, i.qty+delta)} : i).filter(i => i.qty > 0)
    );
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i._id !== id));
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const getCartQty = (id) => { const item = cart.find(i => i._id === id); return item ? item.qty : 0; };

  const logout = () => { localStorage.removeItem('tz_user'); setUser(null); };

  const handleCheckout = () => {
    if (!user) { setShowAuth(true); return; }
    setCartOpen(false); setShowOrder(true);
  };

  const waCheckout = () => {
    if (cart.length === 0) return;
    let msg = 'Assalam o Alaikum! Mujhe order karna hai:\n\n';
    cart.forEach(i => { msg += '• ' + i.name + ' x' + i.qty + ' = ' + fmt(i.price * i.qty) + '\n'; });
    msg += '\n💰 Total: ' + fmt(total);
    window.open('https://wa.me/923001234567?text=' + encodeURIComponent(msg), '_blank');
  };

  const handleOrderSuccess = () => {
    setShowOrder(false); setCart([]); setOrderSuccess(true);
    setTimeout(() => setOrderSuccess(false), 4000);
  };

  return React.createElement(React.Fragment, null,

    // OVERLAY
    React.createElement('div', { className: 'overlay '+(cartOpen?'show':''), onClick: () => setCartOpen(false) }),

    // AUTH MODAL
    showAuth && React.createElement(AuthModal, { onClose: () => setShowAuth(false), onLogin: (u) => setUser(u) }),

    // ORDER MODAL
    showOrder && React.createElement(OrderModal, { cart, total, onClose: () => setShowOrder(false), onSuccess: handleOrderSuccess }),

    // ORDER SUCCESS TOAST
    orderSuccess && React.createElement('div', {
      style: { position:'fixed', top:'70px', left:'50%', transform:'translateX(-50%)', background:'#3B6D11', color:'white', padding:'12px 24px', borderRadius:'12px', zIndex:999, fontWeight:'600', fontSize:'14px' }
    }, '🎉 Order place ho gaya! Jald contact karenge۔'),

    // NAVBAR
    React.createElement('nav', { className: 'navbar' },
      React.createElement('div', { className: 'logo' },
        React.createElement('i', { className:'ti ti-bolt' }), 'TechZone'
      ),
      React.createElement('div', { className: 'search-bar' },
        React.createElement('i', { className:'ti ti-search' }),
        React.createElement('input', { placeholder: 'Search products...', value: search, onChange: e => setSearch(e.target.value) })
      ),
      React.createElement('div', { className: 'nav-actions' },
        user
          ? React.createElement(React.Fragment, null,
              React.createElement('span', { className:'user-info' }, React.createElement('i', {className:'ti ti-user'}), user.name.split(' ')[0]),
              React.createElement('button', { className:'icon-btn', onClick: logout }, React.createElement('i', {className:'ti ti-logout'}))
            )
          : React.createElement('button', { className:'icon-btn', onClick: () => setShowAuth(true) },
              React.createElement('i', {className:'ti ti-user'}), ' Login'
            ),
        React.createElement('button', { className:'icon-btn', onClick: () => setCartOpen(true) },
          React.createElement('i', {className:'ti ti-shopping-cart'}),
          cartCount > 0 && React.createElement('span', {className:'cart-badge'}, cartCount)
        )
      )
    ),

    // HERO
    React.createElement('div', { className:'hero' },
      React.createElement('h1', null, 'Best Deals on Electronics'),
      React.createElement('p', null, 'Top brands. Latest models. Delivered fast.'),
      React.createElement('button', { className:'hero-btn', onClick: () => setActiveCategory('All') }, 'Shop Now →')
    ),

    // CATEGORIES
    React.createElement('div', { className:'categories' },
      categories.map(cat =>
        React.createElement('button', {
          key: cat,
          className: 'cat-btn ' + (activeCategory === cat ? 'active' : ''),
          onClick: () => setActiveCategory(cat)
        }, cat)
      )
    ),

    // PRODUCTS GRID
    React.createElement('main', { className:'main' },
      React.createElement('p', { className:'section-title' },
        products.length + ' products' + (activeCategory !== 'All' ? ' in ' + activeCategory : '')
      ),
      products.length === 0
        ? React.createElement('div', { className:'loading' }, '😕 Koi product nahi mila')
        : React.createElement('div', { className:'products-grid' },
            products.map(product =>
              React.createElement(ProductCard, {
                key: product._id, product,
                added: addedIds[product._id],
                cardQty: getCartQty(product._id),
                onAdd: () => addToCart(product),
                onInc: () => changeQty(product._id, 1),
                onDec: () => changeQty(product._id, -1),
              })
            )
          )
    ),

    // WHATSAPP FLOATING BUTTON
    React.createElement('a', {
      href: 'https://wa.me/923001234567?text=' + encodeURIComponent('Assalam o Alaikum! TechZone se kuch puchna tha.'),
      target: '_blank',
      className: 'wa-float'
    },
      React.createElement('i', { className:'ti ti-brand-whatsapp' }),
      ' WhatsApp'
    ),

    // CART PANEL
    React.createElement('div', { className:'cart-panel '+(cartOpen?'open':'') },
      React.createElement('div', { className:'cart-header' },
        React.createElement('h2', { style:{fontSize:'16px',fontWeight:'600'} }, 'Cart ('+cartCount+')'),
        React.createElement('button', { className:'icon-btn', onClick: () => setCartOpen(false) },
          React.createElement('i', {className:'ti ti-x'})
        )
      ),
      cart.length === 0
        ? React.createElement('p', { className:'empty-cart' }, '🛒 Cart empty hai')
        : cart.map(item =>
            React.createElement('div', { key:item._id, className:'cart-item' },
              React.createElement('img', { className:'cart-item-img', src:item.images?.[0]||'', alt:item.name }),
              React.createElement('div', { className:'cart-item-info' },
                React.createElement('p', { className:'cart-item-name' }, item.name),
                React.createElement('p', { className:'cart-item-price' }, fmt(item.price * item.qty)),
                React.createElement('div', { className:'cart-qty-row' },
                  React.createElement('button', { className:'cqty-btn', onClick: () => changeQty(item._id,-1) }, '−'),
                  React.createElement('span', { className:'cqty-num' }, item.qty),
                  React.createElement('button', { className:'cqty-btn', onClick: () => changeQty(item._id,1) }, '+')
                )
              ),
              React.createElement('button', { className:'remove-btn', onClick: () => removeFromCart(item._id) },
                React.createElement('i', {className:'ti ti-trash'})
              )
            )
          ),
      React.createElement('div', { className:'cart-footer' },
        cart.length > 0 && React.createElement('div', { className:'cart-total' },
          React.createElement('span', null, 'Total'),
          React.createElement('span', null, fmt(total))
        ),
        React.createElement('button', { className:'checkout-btn', onClick: handleCheckout },
          cart.length === 0 ? 'Shopping Karein' : '✓ Order Place Karein'
        ),
        cart.length > 0 && React.createElement('button', { className:'wa-checkout-btn', onClick: waCheckout },
          React.createElement('i', {className:'ti ti-brand-whatsapp', style:{fontSize:'18px'}}),
          ' WhatsApp Order'
        )
      )
    )
  );
}

ReactDOM.render(React.createElement(App), document.getElementById('root'));