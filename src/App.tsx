import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Utensils, 
  ReceiptText, 
  ScanQrCode, 
  User, 
  ChevronRight, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowLeft, 
  Bell, 
  ShoppingBag,
  Clock,
  CheckCircle2,
  Zap,
  Coffee,
  Cake,
  Palette,
  Check
} from "lucide-react";
import { Screen, MenuItem, CartItem, MENU_ITEMS, CATEGORIES, THEMES, ThemeType, Avatar } from "./types";

// --- Components ---

const TableBadge = () => (
  <div className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-container px-4 py-1.5 rounded-full mb-6">
    <Zap size={14} className="fill-current" />
    <span className="font-headline font-bold text-[10px] tracking-widest uppercase">🎋 T-03 · Main Hall</span>
  </div>
);

const BottomNav = ({ activeScreen, setScreen, cartCount }: { activeScreen: Screen, setScreen: (s: Screen) => void, cartCount: number }) => {
  const navItems = [
    { id: "MENU", label: "Menu", icon: Utensils },
    { id: "STATUS", label: "Orders", icon: ReceiptText },
    { id: "CART", label: "Cart", icon: ShoppingBag, badge: cartCount },
    { id: "PROFILE", label: "Profile", icon: User },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-50 rounded-full bg-surface/80 backdrop-blur-xl shadow-[0_20px_40px_rgba(26,28,27,0.06)] flex justify-around items-center px-4 py-2 border border-white/20">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeScreen === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setScreen(item.id as Screen)}
            className={`relative flex flex-col items-center justify-center p-3 transition-all duration-300 active:scale-90 ${
              isActive ? "bg-primary text-white rounded-full px-5" : "text-on-surface-variant hover:text-primary"
            }`}
          >
            <Icon size={20} className={isActive ? "fill-current" : ""} />
            <span className="font-headline text-[10px] font-bold uppercase tracking-widest mt-0.5">
              {item.label}
            </span>
            {item.badge !== undefined && item.badge > 0 && !isActive && (
              <span className="absolute top-1 right-2 bg-tertiary text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-surface">
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
};

// --- Screens ---

const HomeScreen = ({ onBrowse, avatar }: { onBrowse: () => void, avatar: Avatar, key?: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      <header className="relative bg-gradient-to-br from-primary to-primary-container min-h-[397px] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute w-64 h-64 -top-20 -left-20 bg-white/10 rounded-full blur-[40px]" />
        <div className="absolute w-48 h-48 top-40 -right-10 bg-white/10 rounded-full blur-[40px]" />
        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-4 relative">
             <img src={avatar.image} alt={avatar.name} className="w-24 h-24 rounded-full border-4 border-white/30 shadow-xl" />
             <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-md">
               <img 
                 src="https://i.ibb.co/NgnZVY3R/Untitled.png" 
                 alt="Konoha Cafe Logo" 
                 className="w-6 h-6 object-contain"
                 referrerPolicy="no-referrer"
               />
             </div>
          </div>
          <img 
            src="https://i.ibb.co/NgnZVY3R/Untitled.png" 
            alt="Konoha Cafe Logo" 
            className="h-[120px] w-[240px] object-contain mb-2"
            referrerPolicy="no-referrer"
          />
          <p className="font-headline text-white/80 font-semibold tracking-wide text-sm uppercase">Konoha Cafe · Dehradun</p>
        </div>
      </header>

      <main className="relative z-20 -mt-16 px-6 pb-32 max-w-lg mx-auto">
        <div className="bg-surface-container-lowest rounded-3xl shadow-[0_20px_40px_rgba(26,28,27,0.06)] p-8 flex flex-col items-center text-center">
          <TableBadge />
          <h2 className="font-headline font-extrabold text-3xl text-on-surface mb-3">Welcome, {avatar.name}! 🙏</h2>
          <div className="bg-surface-container-low border border-outline-variant/10 rounded-2xl p-4 mb-8 w-full">
            <p className="text-on-surface-variant font-medium text-sm leading-relaxed">
              <span className="font-bold text-primary italic">Itadakimasu! 🙏</span> — Scan, order & pay right from your table for a seamless dining experience.
            </p>
          </div>
          <div className="w-full space-y-4">
            <button 
              onClick={onBrowse}
              className="w-full bg-gradient-to-br from-primary to-primary-container text-white py-5 rounded-2xl font-headline font-bold text-lg flex items-center justify-center gap-3 shadow-lg shadow-primary/20 active:scale-95 transition-transform"
            >
              <span>🍜 Browse Menu</span>
            </button>
            <button className="w-full bg-surface-container-lowest border-2 border-outline-variant/30 text-on-surface py-4 rounded-2xl font-headline font-semibold text-base active:scale-95 transition-transform">
              📅 Make a Reservation
            </button>
          </div>
          <button className="mt-8 text-primary font-bold text-sm flex items-center gap-1 hover:underline group">
            Track my order 
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <section className="mt-12">
          <div className="flex items-baseline justify-between mb-6">
            <h3 className="font-headline font-bold text-xl text-on-surface">Today's Specials</h3>
            <span className="text-primary font-bold text-xs uppercase tracking-widest">View All</span>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <div className="relative overflow-hidden rounded-3xl bg-surface-container-low aspect-[16/10] group">
              <img 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaQVJfJ1OizkJkxfbEnnvyOYIBSqIzG6gOaKARh8ee5uK19YsspUq2R3Bc04XuFzx3N-eQ41wtlIv-5YLjbAMCbDBpU1JUW4N_vIJIC1F7u6F-clDiBRxG6pY62OsuSBUgRNQCbr9DieEiA9dQDm8-DSXmjTngG6H09ORIB8j5pE0VynZH5orJaqUEyakbfl1ynLAyHIb2fYZcNfQwMtQKzhQHJkoAgQe58LAGebx1yAAH9pfOR4phcAOd45KLDKVQKmy41GatTikM" 
                alt="Signature Ramen"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <span className="bg-tertiary text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded mb-2 inline-block">Chef's Kiss</span>
                <h4 className="font-headline font-bold text-xl">Signature Shoyu Ramen</h4>
                <p className="text-white/80 text-xs font-medium">12-hour braised broth</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </motion.div>
  );
};

const ProfileScreen = ({ 
  currentTheme, 
  setTheme, 
  currentAvatar, 
  setAvatar 
}: { 
  currentTheme: ThemeType, 
  setTheme: (t: ThemeType) => void, 
  currentAvatar: Avatar, 
  setAvatar: (a: Avatar) => void,
  key?: string
}) => {
  const activeThemeConfig = THEMES.find(t => t.id === currentTheme)!;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 0.95 }}
      className="min-h-screen pt-24 px-6 pb-32 max-w-2xl mx-auto"
    >
      <header className="fixed top-0 left-0 w-full z-50 glass-header flex items-center justify-between px-6 h-16 border-b border-outline-variant/10">
        <h1 className="font-headline font-bold text-lg">My Profile</h1>
        <button className="text-primary"><User size={24} /></button>
      </header>

      <section className="flex flex-col items-center mb-10">
        <div className="relative mb-4">
          <img src={currentAvatar.image} alt={currentAvatar.name} className="w-32 h-32 rounded-full border-4 border-primary shadow-2xl" />
          <div className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg">
            <Palette size={16} />
          </div>
        </div>
        <h2 className="font-headline font-bold text-2xl">{currentAvatar.name}</h2>
        <p className="text-on-surface-variant font-medium">Konoha Cafe Enthusiast</p>
      </section>

      <section className="space-y-8">
        <div>
          <h3 className="font-headline font-bold text-sm uppercase tracking-widest text-on-surface-variant mb-4 px-2">Choose Theme</h3>
          <div className="grid grid-cols-1 gap-3">
            {THEMES.map(theme => (
              <button
                key={theme.id}
                onClick={() => {
                  setTheme(theme.id);
                  setAvatar(theme.avatars[0]);
                }}
                className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                  currentTheme === theme.id 
                    ? "border-primary bg-primary/5 shadow-sm" 
                    : "border-outline-variant/20 bg-surface-container-lowest hover:border-outline-variant/50"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: theme.primary }}>
                    <Palette size={20} className="text-white" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold">{theme.name}</p>
                    <p className="text-xs text-on-surface-variant">Custom colors & avatars</p>
                  </div>
                </div>
                {currentTheme === theme.id && <Check className="text-primary" size={20} />}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-headline font-bold text-sm uppercase tracking-widest text-on-surface-variant mb-4 px-2">Select Avatar</h3>
          <div className="grid grid-cols-3 gap-4">
            {activeThemeConfig.avatars.map(avatar => (
              <button
                key={avatar.id}
                onClick={() => setAvatar(avatar)}
                className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all ${
                  currentAvatar.id === avatar.id 
                    ? "border-primary bg-primary/5" 
                    : "border-transparent bg-surface-container-low hover:bg-surface-container-high"
                }`}
              >
                <img src={avatar.image} alt={avatar.name} className="w-16 h-16 rounded-full shadow-sm" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-center">{avatar.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-surface-container-low rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ReceiptText size={20} className="text-on-surface-variant" />
              <span className="font-bold">Order History</span>
            </div>
            <ChevronRight size={20} className="text-on-surface-variant" />
          </div>
          <div className="h-px bg-outline-variant/10" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell size={20} className="text-on-surface-variant" />
              <span className="font-bold">Notifications</span>
            </div>
            <div className="w-10 h-6 bg-primary rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

// ... Menu, Cart, Status screens remain similar but use dynamic colors ...
// (I'll update them to ensure they use the Tailwind classes which are now dynamic)

const MenuScreen = ({ onAddToCart, cart }: { onAddToCart: (item: MenuItem) => void, cart: CartItem[], key?: string }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen pt-40 px-6 pb-32 max-w-2xl mx-auto"
    >
      <header className="fixed top-0 left-0 w-full z-50 glass-header shadow-sm flex justify-between items-center px-6 py-2">
        <div className="flex items-center gap-3">
          <img 
            src="https://i.ibb.co/4w4qTJNB/Untitled-design-2-1.png" 
            alt="Konoha Cafe Logo" 
            className="h-[50px] w-[100px] object-contain"
            referrerPolicy="no-referrer"
          />
          <div className="ml-2 px-3 py-0.5 bg-primary-container text-white text-[10px] font-bold rounded-full tracking-wider uppercase">T-03</div>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors">
          <Search className="text-on-surface-variant" size={20} />
        </button>
      </header>

      <section className="mb-8">
        <div className="relative group">
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-14 pl-12 pr-6 bg-surface-container border-none rounded-2xl focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all duration-300 placeholder:text-on-surface-variant/50" 
            placeholder="Search dishes..." 
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60" size={20} />
        </div>
      </section>

      <nav className="flex gap-3 overflow-x-auto no-scrollbar mb-10 -mx-6 px-6">
        {CATEGORIES.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2.5 rounded-full font-semibold text-sm whitespace-nowrap transition-all ${
              activeCategory === cat 
                ? "bg-primary text-white shadow-md shadow-primary/10" 
                : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"
            }`}
          >
            {cat}
          </button>
        ))}
      </nav>

      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-headline font-bold text-2xl tracking-tight text-on-surface">{activeCategory}</h2>
          <span className="h-[1px] flex-grow ml-4 bg-outline-variant/30"></span>
        </div>
        <div className="grid gap-8">
          {filteredItems.map(item => {
            const cartItem = cart.find(ci => ci.id === item.id);
            return (
              <motion.div 
                layout
                key={item.id} 
                className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[0_20px_40px_rgba(26,28,27,0.04)] group"
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    src={item.image} 
                    alt={item.name}
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-2 py-2 rounded-full flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full border border-white ${item.isVeg ? "bg-green-600" : "bg-red-600"}`}></div>
                  </div>
                  {item.prepTime && (
                    <div className="absolute bottom-4 right-4 bg-black/40 backdrop-blur text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <Clock size={12} /> ~{item.prepTime}
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-headline font-bold text-xl">{item.name}</h3>
                    <span className="font-headline font-bold text-lg text-primary">₹{item.price}</span>
                  </div>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-6">{item.description}</p>
                  <div className="flex items-center gap-4">
                    {cartItem ? (
                      <div className="w-full flex items-center justify-between bg-surface-container rounded-full px-4 py-2">
                        <button onClick={() => onAddToCart({ ...item, quantity: -1 } as any)} className="p-2 text-primary"><Minus size={20} /></button>
                        <span className="font-bold">{cartItem.quantity}</span>
                        <button onClick={() => onAddToCart(item)} className="p-2 text-primary"><Plus size={20} /></button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => onAddToCart(item)}
                        className="w-full py-3.5 rounded-full bg-gradient-to-r from-primary to-primary-container text-white font-bold tracking-widest text-xs uppercase shadow-lg shadow-primary/20 active:scale-95 transition-transform"
                      >
                        ADD
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
};

const CartScreen = ({ cart, onUpdateQuantity, onPlaceOrder }: { cart: CartItem[], onUpdateQuantity: (id: string, delta: number) => void, onPlaceOrder: () => void, key?: string }) => {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }} 
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen pt-20 px-6 pb-32 max-w-md mx-auto subtle-dot-grid"
    >
      <header className="fixed top-0 left-0 w-full z-50 glass-header flex justify-between items-center px-6 h-16">
        <button onClick={() => window.history.back()} className="text-primary"><ArrowLeft size={24} /></button>
        <h1 className="font-headline font-bold tracking-tight text-lg">Your Cart</h1>
        <div className="px-3 py-1 rounded-full bg-primary-container text-white font-headline text-xs font-bold tracking-widest uppercase">T-03</div>
      </header>

      <section className="bg-secondary-container/30 border border-secondary-container/20 rounded-3xl p-4 flex items-center gap-3 mb-8">
        <span className="text-xl">🎋</span>
        <div className="flex flex-col">
          <span className="font-headline font-bold text-on-secondary-container text-sm">T-03 · Main Hall</span>
          <span className="font-body text-xs text-on-surface-variant">Reserved for 4 seats</span>
        </div>
      </section>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <ShoppingBag size={64} className="text-surface-container-highest mb-4" />
          <h2 className="font-headline font-bold text-xl mb-2">Your cart is empty</h2>
          <p className="text-on-surface-variant">Add some delicious items to get started!</p>
        </div>
      ) : (
        <>
          <section className="space-y-6 mb-8">
            {cart.map(item => (
              <div key={item.id} className="flex gap-4 items-start bg-surface-container-low rounded-3xl p-4 relative group transition-all duration-300">
                <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="font-headline font-bold text-on-surface">{item.name}</h3>
                  <p className="text-xs text-on-surface-variant mb-3 line-clamp-1">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center bg-primary rounded-full p-1 gap-4">
                      <button onClick={() => onUpdateQuantity(item.id, -1)} className="w-6 h-6 flex items-center justify-center text-white hover:opacity-80"><Minus size={14} /></button>
                      <span className="text-white font-bold text-sm">{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.id, 1)} className="w-6 h-6 flex items-center justify-center text-white hover:opacity-80"><Plus size={14} /></button>
                    </div>
                    <span className="font-headline font-bold text-primary">₹{item.price * item.quantity}</span>
                  </div>
                </div>
                <button onClick={() => onUpdateQuantity(item.id, -item.quantity)} className="absolute top-4 right-4 text-outline-variant hover:text-tertiary transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </section>

          <section className="space-y-3 mb-8">
            <label className="font-headline font-bold text-sm px-2 text-on-surface">Order Notes</label>
            <textarea 
              className="w-full bg-surface-container-low border-none rounded-2xl p-4 text-sm focus:ring-1 focus:ring-primary/20 transition-all resize-none min-h-[100px] placeholder:text-on-surface-variant/50" 
              placeholder="Any special requests for the kitchen..."
            />
          </section>

          <section className="bg-surface-container-lowest rounded-3xl p-6 shadow-[0_20px_40px_rgba(26,28,27,0.06)] space-y-4 mb-8">
            <div className="flex justify-between items-center">
              <span className="text-on-surface-variant font-body">Subtotal</span>
              <span className="font-headline font-bold">₹{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-on-surface-variant font-body">Tax (5%)</span>
              <span className="font-headline font-bold">₹{tax.toLocaleString()}</span>
            </div>
            <div className="h-px dashed-line w-full"></div>
            <div className="flex justify-between items-center pt-2">
              <span className="font-headline font-bold text-lg">Total</span>
              <span className="font-headline font-extrabold text-2xl text-primary">₹{total.toLocaleString()}</span>
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <button 
              onClick={onPlaceOrder}
              className="w-full bg-gradient-to-br from-primary to-primary-container text-white py-4 rounded-full font-headline font-bold text-lg shadow-lg hover:opacity-95 transition-all active:scale-95"
            >
              🍜 Place Order · ₹{total.toLocaleString()}
            </button>
            <button className="w-full border-2 border-primary/20 text-primary py-4 rounded-full font-headline font-bold hover:bg-primary/5 transition-all flex items-center justify-center gap-2">
              <Zap size={20} />
              Pay via Razorpay
            </button>
          </section>
        </>
      )}
    </motion.div>
  );
};

const StatusScreen = ({ cart }: { cart: CartItem[], key?: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 px-6 pb-32 max-w-2xl mx-auto space-y-8"
    >
      <header className="fixed top-0 left-0 w-full z-50 glass-header flex items-center justify-between px-6 h-16">
        <div className="flex items-center gap-4">
          <button className="text-primary"><ArrowLeft size={24} /></button>
          <div className="flex flex-col">
            <h1 className="font-headline font-bold tracking-tight text-lg">Order Status</h1>
            <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Order #ITK-882</span>
          </div>
        </div>
      </header>

      <section className="bg-surface-container-lowest rounded-3xl p-8 shadow-[0_20px_40px_rgba(26,28,27,0.04)] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <Utensils size={120} />
        </div>
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-tertiary rounded-full pulse-dot"></div>
            <h2 className="font-headline font-bold text-xl text-tertiary">Preparing Your Order</h2>
          </div>
          <div className="space-y-2">
            <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-primary-container w-1/2 rounded-full"></div>
            </div>
            <div className="flex justify-between text-xs font-bold text-on-surface-variant">
              <span>EST. 12 MINS LEFT</span>
              <span>50% COMPLETE</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pl-4">
        <div className="space-y-8 relative">
          <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-surface-container-high"></div>
          
          <div className="flex items-start gap-6 relative">
            <div className="z-10 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white">
              <CheckCircle2 size={14} />
            </div>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-on-surface">Order Placed</span>
              <span className="text-xs text-on-surface-variant">6:30 PM • Successfully received</span>
            </div>
          </div>

          <div className="flex items-start gap-6 relative">
            <div className="z-10 w-6 h-6 rounded-full bg-tertiary-fixed border-4 border-surface flex items-center justify-center">
              <div className="w-2 h-2 bg-tertiary rounded-full"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-tertiary">Preparing</span>
              <span className="text-xs text-tertiary font-medium">Chef Hiro is crafting your meal</span>
            </div>
          </div>

          <div className="flex items-start gap-6 relative opacity-40">
            <div className="z-10 w-6 h-6 rounded-full bg-surface-container-high border-4 border-surface"></div>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-on-surface">Ready to Serve</span>
              <span className="text-xs text-on-surface-variant">Waiting on the pass</span>
            </div>
          </div>

          <div className="flex items-start gap-6 relative opacity-40">
            <div className="z-10 w-6 h-6 rounded-full bg-surface-container-high border-4 border-surface"></div>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-on-surface">Served</span>
              <span className="text-xs text-on-surface-variant">Enjoy your Konoha Cafe moment</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm p-6">
        <h3 className="font-headline font-extrabold text-lg mb-6">Your Order</h3>
        <div className="space-y-6">
          {cart.map(item => (
            <div key={item.id} className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-low overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold text-on-surface">{item.quantity}× {item.name}</p>
                  <p className="text-xs text-on-surface-variant line-clamp-1">{item.description}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="font-bold text-on-surface">₹{item.price * item.quantity}</span>
                <span className="text-[9px] font-bold px-2 py-0.5 bg-primary-container/10 text-primary-container rounded-full tracking-wider uppercase">PAID</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="bg-tertiary-fixed rounded-3xl p-4 flex gap-4 items-center">
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-tertiary shrink-0">
          <Zap size={20} className="fill-current" />
        </div>
        <p className="text-sm font-semibold text-on-tertiary-fixed leading-tight">
          Staff added 1 new item! Pay for the extension below.
        </p>
      </div>

      <section className="space-y-4">
        <button className="w-full py-5 rounded-full bg-gradient-to-br from-tertiary to-tertiary-container text-white font-headline font-bold text-lg shadow-lg active:scale-95 transition-transform">
          Pay for new items · ₹280
        </button>
        <button className="w-full py-4 rounded-full border border-outline-variant bg-white text-on-surface font-headline font-bold active:scale-95 transition-transform flex items-center justify-center gap-2">
          <Bell size={20} />
          Call Waiter
        </button>
        <button className="w-full py-2 text-primary font-bold flex items-center justify-center gap-1 hover:opacity-80 transition-opacity">
          <Plus size={16} />
          Add More Items
        </button>
      </section>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>("HOME");
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // Persistence
  const [theme, setTheme] = useState<ThemeType>(() => {
    const saved = localStorage.getItem("konoha-cafe-theme");
    return (saved as ThemeType) || "ZEN";
  });
  
  const [avatar, setAvatar] = useState<Avatar>(() => {
    const saved = localStorage.getItem("konoha-cafe-avatar");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return THEMES[0].avatars[0];
      }
    }
    return THEMES[0].avatars[0];
  });

  useEffect(() => {
    localStorage.setItem("konoha-cafe-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("konoha-cafe-avatar", JSON.stringify(avatar));
  }, [avatar]);

  useEffect(() => {
    const config = THEMES.find(t => t.id === theme)!;
    const root = document.documentElement;
    
    // Helper to darken a color slightly for containers
    const darken = (hex: string, amount: number) => {
      return hex; // Simple for now, could use a library
    };

    root.style.setProperty('--primary', config.primary);
    root.style.setProperty('--primary-container', config.primary); // Simplified
    root.style.setProperty('--secondary', config.secondary);
    root.style.setProperty('--secondary-container', `${config.primary}20`); // 20% opacity
    root.style.setProperty('--on-secondary-container', config.primary);
    root.style.setProperty('--surface', config.background);
    root.style.setProperty('--surface-container-low', `${config.onSurface}05`);
    root.style.setProperty('--surface-container', `${config.onSurface}10`);
    root.style.setProperty('--surface-container-high', `${config.onSurface}15`);
    root.style.setProperty('--surface-container-highest', `${config.onSurface}20`);
    root.style.setProperty('--surface-container-lowest', config.surface);
    root.style.setProperty('--on-surface', config.onSurface);
    root.style.setProperty('--on-surface-variant', `${config.onSurface}80`);
  }, [theme]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(ci => ci.id === item.id);
      if (existing) {
        const newQuantity = existing.quantity + ( (item as any).quantity || 1);
        if (newQuantity <= 0) return prev.filter(ci => ci.id !== item.id);
        return prev.map(ci => ci.id === item.id ? { ...ci, quantity: newQuantity } : ci);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen pb-24">
      <AnimatePresence mode="wait">
        {screen === "HOME" && <HomeScreen key="home" onBrowse={() => setScreen("MENU")} avatar={avatar} />}
        {screen === "MENU" && <MenuScreen key="menu" cart={cart} onAddToCart={addToCart} />}
        {screen === "CART" && <CartScreen key="cart" cart={cart} onUpdateQuantity={updateQuantity} onPlaceOrder={() => setScreen("STATUS")} />}
        {screen === "STATUS" && <StatusScreen key="status" cart={cart} />}
        {screen === "PROFILE" && (
          <ProfileScreen 
            key="profile" 
            currentTheme={theme} 
            setTheme={setTheme} 
            currentAvatar={avatar} 
            setAvatar={setAvatar} 
          />
        )}
      </AnimatePresence>

      <BottomNav activeScreen={screen} setScreen={setScreen} cartCount={cartCount} />

      <footer className="w-full py-20 px-8 flex flex-col items-center gap-4 text-center bg-surface-container-low">
        <div className="flex items-center gap-6 mb-4">
          <button className="text-xs text-on-surface-variant hover:text-primary underline">Privacy</button>
          <button className="text-xs text-on-surface-variant hover:text-primary underline">Terms</button>
          <button className="text-xs text-on-surface-variant hover:text-primary underline">Support</button>
        </div>
        <div className="flex flex-col items-center gap-2 mt-4">
          <span className="text-xs text-on-surface-variant/60 font-bold tracking-widest uppercase">Powered by</span>
          <img 
            src="https://i.ibb.co/ksSHJMbj/Serve-Os-logo-removebg-preview.png" 
            alt="ServeOS Logo" 
            className="h-12 object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
      </footer>
    </div>
  );
}
