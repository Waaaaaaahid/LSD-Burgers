import { useEffect, useMemo, useState, type ReactNode, type ComponentType } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, Bot, Check, ChevronDown, ChevronRight, CircleHelp,
  Clock3, CreditCard, LayoutDashboard, LogOut, Menu, MessageCircle, MoreHorizontal,
  Package, Plus, Radio, Save, Settings, ShieldCheck, ShoppingBag, Smartphone,
  Sparkles, Table2, Trash2, Users, Workflow, X, Zap, Bell, Search, BarChart3,
  Store, Eye, GripVertical, Send, CheckCircle2, CalendarDays, Wallet
} from 'lucide-react';

type MenuButton = { id: number; label: string; enabled: boolean };
type Product = { id: number; name: string; category: string; price: number; available: boolean };

const initialButtons: MenuButton[] = [
  { id: 1, label: 'Book a table', enabled: true },
  { id: 2, label: 'Order food', enabled: true },
  { id: 3, label: 'Takeaway', enabled: true },
  { id: 4, label: 'Talk to staff', enabled: true },
];

const initialProducts: Product[] = [
  { id: 1, name: 'Classic Veg Burger', category: 'Burgers', price: 149, available: true },
  { id: 2, name: 'Crispy Chicken Burger', category: 'Burgers', price: 199, available: true },
  { id: 3, name: 'Farmhouse Pizza', category: 'Pizza', price: 299, available: true },
  { id: 4, name: 'Peri Peri Fries', category: 'Sides', price: 119, available: true },
  { id: 5, name: 'Cold Coffee', category: 'Beverages', price: 99, available: false },
];

const navGroups = [
  { title: 'WORKSPACE', items: [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'whatsapp', label: 'WhatsApp connection', icon: MessageCircle },
    { id: 'customizer', label: 'WhatsApp customizer', icon: Smartphone },
    { id: 'automation', label: 'Automation builder', icon: Workflow },
    { id: 'ai', label: 'AI assistant', icon: Bot },
  ]},
  { title: 'BUSINESS', items: [
    { id: 'menu', label: 'Menu & products', icon: Package },
    { id: 'tables', label: 'Tables & bookings', icon: Table2 },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ]},
  { title: 'ACCOUNT', items: [
    { id: 'billing', label: 'Plans & billing', icon: CreditCard },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]},
];

function Brand({ light = false }: { light?: boolean }) {
  return <div className="flex items-center gap-2.5">
    <div className="h-9 w-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-black text-lg">w.</div>
    <span className={`font-extrabold tracking-tight text-xl ${light ? 'text-white' : 'text-slate-950'}`}>wa<span className="text-emerald-500">flow</span></span>
  </div>;
}

function Pill({ children, green = false }: { children: ReactNode; green?: boolean }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${green ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>{children}</span>;
}

export function SaaSLandingPage() {
  const navigate = useNavigate();
  return <div className="min-h-screen bg-white text-slate-900">
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/"><Brand /></Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#features" className="hover:text-emerald-600">Features</a><a href="#how" className="hover:text-emerald-600">How it works</a><a href="#pricing" className="hover:text-emerald-600">Pricing</a><a href="#faq" className="hover:text-emerald-600">FAQs</a>
        </nav>
        <div className="flex items-center gap-2"><button onClick={() => navigate('/auth')} className="hidden px-4 py-2 text-sm font-semibold text-slate-700 sm:block">Log in</button><button onClick={() => navigate('/auth')} className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700">Explore dashboard <ArrowRight className="ml-1 inline h-4 w-4"/></button></div>
      </div>
    </header>

    <main>
      <section className="waflow-hero relative overflow-hidden bg-[#f7fbf9]">
        <div className="hero-orb hero-orb-one absolute -right-32 -top-24 h-[480px] w-[480px] rounded-full bg-emerald-200/40 blur-3xl"/><div className="hero-orb hero-orb-two absolute -bottom-48 left-[35%] h-[360px] w-[360px] rounded-full bg-teal-200/30 blur-3xl"/>
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <Pill green><Sparkles className="h-3.5 w-3.5"/> WhatsApp automation for hospitality</Pill>
            <h1 className="mt-6 max-w-2xl text-5xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-6xl">Turn WhatsApp chats into <span className="text-emerald-600">happy customers.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Let guests book tables, explore your menu and place orders on WhatsApp — while your team stays focused on service.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><button onClick={() => navigate('/auth')} className="rounded-xl bg-emerald-600 px-6 py-4 font-bold text-white shadow-xl shadow-emerald-600/20 hover:bg-emerald-700">Explore live dashboard <ArrowRight className="ml-2 inline h-4 w-4"/></button><a href="#how" className="rounded-xl border border-slate-200 bg-white px-6 py-4 text-center font-bold text-slate-700 hover:border-emerald-300">See how it works</a></div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500"><span><Check className="mr-1 inline h-4 w-4 text-emerald-600"/> No coding needed</span><span><Check className="mr-1 inline h-4 w-4 text-emerald-600"/> Your menu, your rules</span><span><Check className="mr-1 inline h-4 w-4 text-emerald-600"/> AI-assisted replies</span></div>
          </div>
          <div className="hero-device-wrap relative mx-auto w-full max-w-[480px]">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-emerald-200/40 blur-2xl"/>
            <div className="hero-device relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
              <div className="flex items-center gap-3 bg-[#075e54] px-5 py-4 text-white"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15"><Store className="h-5 w-5"/></div><div><p className="font-bold">The Green Fork Cafe</p><p className="text-xs text-emerald-100">business account · online</p></div><MoreHorizontal className="ml-auto h-5 w-5"/></div>
              <div className="space-y-4 bg-[#e9eee9] p-5">
                <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white p-4 text-sm shadow-sm"><p className="font-bold text-slate-800">Hey there! 👋 Welcome to The Green Fork.</p><p className="mt-2 text-slate-600">What would you like to do today?</p><div className="mt-3 space-y-2">{['Book a table','Order food','Takeaway','Talk to staff'].map(x=><div key={x} className="rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2 text-center font-semibold text-emerald-700">{x}</div>)}</div></div>
                <div className="ml-auto w-fit rounded-2xl rounded-tr-sm bg-[#d8fdd2] px-4 py-3 text-sm text-slate-700 shadow-sm">I'd like to book a table for 4 😊</div>
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">Of course! What date works best for you?</div>
              </div>
              <div className="flex items-center gap-2 border-t border-slate-100 bg-white p-3"><div className="flex-1 rounded-full bg-slate-100 px-4 py-3 text-xs text-slate-400">Type a message...</div><div className="rounded-full bg-emerald-600 p-3 text-white"><Send className="h-4 w-4"/></div></div>
            </div>
            <div className="absolute -bottom-6 -left-8 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:block"><div className="flex items-center gap-2 text-sm font-bold text-slate-800"><CheckCircle2 className="h-5 w-5 text-emerald-500"/> Booking confirmed</div><p className="mt-1 text-xs text-slate-500">Table for 4 · Today, 7:00 PM</p></div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-100 bg-white py-7"><div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-12 gap-y-4 px-5 text-sm font-semibold text-slate-400"><span>MADE FOR BUSY HOSPITALITY TEAMS</span><span className="text-slate-500">CAFÉS</span><span className="text-slate-500">RESTAURANTS</span><span className="text-slate-500">CLOUD KITCHENS</span><span className="text-slate-500">QUICK SERVICE</span></div></section>

      <section id="features" className="mx-auto max-w-7xl px-5 py-20 md:py-24"><div className="mx-auto max-w-2xl text-center"><Pill green>Everything in one place</Pill><h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Your WhatsApp, on autopilot.</h2><p className="mt-4 text-slate-600">A simple control room for conversations, bookings and orders — designed for real-world hospitality.</p></div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            [MessageCircle,'Interactive WhatsApp menus','Build welcome messages, quick replies and customer journeys without touching code.'],
            [Bot,'AI that understands guests','Understand natural messages about bookings, menu questions and orders.'],
            [CalendarDays,'Table reservations','Manage capacity, opening hours, available slots and booking confirmations.'],
            [ShoppingBag,'Orders & menu management','Keep products, prices, add-ons and availability up to date in one dashboard.'],
            [Workflow,'Visual automation builder','Map out what happens after each button, keyword or customer message.'],
            [BarChart3,'Business insights','See chats, bookings, orders and sales in a clear overview.'],
          ].map(([Icon,title,desc]: any)=><div key={title} className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-slate-900/5"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon className="h-6 w-6"/></div><h3 className="mt-5 text-lg font-extrabold">{title}</h3><p className="mt-2 leading-7 text-slate-600">{desc}</p></div>)}
        </div>
      </section>

      <section id="how" className="bg-slate-950 py-20 text-white"><div className="mx-auto max-w-7xl px-5"><div className="max-w-2xl"><Pill green>Simple setup</Pill><h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">From setup to first chat in three steps.</h2></div><div className="mt-12 grid gap-8 md:grid-cols-3">{[['01','Connect your WhatsApp','Connect your business number through the official WhatsApp onboarding flow.'],['02','Customize your experience','Add your welcome message, buttons, menu, timings and booking rules.'],['03','Let conversations flow','Customers interact on WhatsApp while your dashboard keeps everything organized.']].map(([n,t,d])=><div key={n} className="border-t border-white/15 pt-6"><span className="text-sm font-bold text-emerald-400">{n}</span><h3 className="mt-4 text-xl font-extrabold">{t}</h3><p className="mt-3 leading-7 text-slate-400">{d}</p></div>)}</div></div></section>

      <section id="pricing" className="mx-auto max-w-7xl px-5 py-20"><div className="mx-auto max-w-2xl text-center"><Pill green>Simple pricing</Pill><h2 className="mt-4 text-4xl font-black tracking-tight">Start small. Grow smoothly.</h2><p className="mt-3 text-slate-600">Choose a plan that fits your business. Plans shown here are prototype placeholders.</p></div><div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2"><div className="rounded-2xl border border-slate-200 p-8"><h3 className="text-xl font-extrabold">Starter</h3><p className="mt-2 text-sm text-slate-500">For a single location getting started.</p><p className="mt-6 text-4xl font-black">₹999<span className="text-sm font-medium text-slate-500"> / month</span></p><ul className="my-7 space-y-3 text-sm text-slate-600">{['WhatsApp menu and welcome flow','Bookings and order inbox','Basic automation settings'].map(x=><li key={x}><Check className="mr-2 inline h-4 w-4 text-emerald-600"/>{x}</li>)}</ul><button onClick={()=>navigate('/auth')} className="w-full rounded-xl border border-slate-300 px-5 py-3 font-bold">Explore dashboard</button></div><div className="rounded-2xl border-2 border-emerald-500 p-8 shadow-xl shadow-emerald-600/10"><Pill green>Popular</Pill><h3 className="mt-3 text-xl font-extrabold">Growth</h3><p className="mt-2 text-sm text-slate-500">For teams ready to automate more.</p><p className="mt-6 text-4xl font-black">₹1,499<span className="text-sm font-medium text-slate-500"> / month</span></p><ul className="my-7 space-y-3 text-sm text-slate-600">{['Everything in Starter','AI-assisted customer replies','Advanced flows and insights'].map(x=><li key={x}><Check className="mr-2 inline h-4 w-4 text-emerald-600"/>{x}</li>)}</ul><button onClick={()=>navigate('/dashboard')} className="w-full rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white hover:bg-emerald-700">Explore dashboard</button></div></div></section>

      <section id="faq" className="bg-[#f7fbf9] py-16"><div className="mx-auto max-w-3xl px-5"><h2 className="text-center text-3xl font-black">Frequently asked questions</h2><div className="mt-8 space-y-3">{[['Do I need technical skills?','No. The goal is to let you configure customer journeys, menu items and business rules from a visual dashboard.'],['Can I edit what customers see on WhatsApp?','Yes. The dashboard prototype includes a live preview for welcome messages and menu buttons.'],['Is WhatsApp already connected in this demo?','No. This is the frontend prototype. Official Meta WhatsApp onboarding and backend messaging will be integrated in a later phase.'],['Can I manage bookings and orders?','The dashboard includes prototype sections for bookings, orders, tables and customer management.']].map(([q,a])=><details key={q} className="rounded-xl border border-slate-200 bg-white p-5"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 text-sm leading-6 text-slate-600">{a}</p></details>)}</div></div></section>
    </main>
    <footer className="border-t border-slate-100 bg-white py-8"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row"><Brand/><p className="text-sm text-slate-500">© 2026 Waflow. Built for better conversations.</p><button onClick={()=>navigate('/dashboard')} className="text-sm font-bold text-emerald-700">Open dashboard <ArrowUpRight className="ml-1 inline h-4 w-4"/></button></div></footer>
  </div>;
}

export function SaaSDashboard() {
  const [active, setActive] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [welcome, setWelcome] = useState('Hey there! 👋 Welcome to The Green Fork Cafe. What would you like to do today?');
  const [buttons, setButtons] = useState<MenuButton[]>(initialButtons);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [businessName, setBusinessName] = useState('The Green Fork Cafe');
  const [saved, setSaved] = useState(true);
  const [newProduct, setNewProduct] = useState('');
  const [newPrice, setNewPrice] = useState('149');
  const [notice, setNotice] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const raw = localStorage.getItem('waflow-demo-config');
      if (raw) { const data = JSON.parse(raw); setWelcome(data.welcome ?? welcome); setButtons(data.buttons ?? initialButtons); setBusinessName(data.businessName ?? businessName); setProducts(data.products ?? initialProducts); }
    } catch { /* Ignore invalid local demo data. */ }
  }, []);

  const enabledButtons = useMemo(() => buttons.filter(b => b.enabled), [buttons]);
  const sectionTitle = navGroups.flatMap(g => g.items).find(i => i.id === active)?.label ?? 'Overview';
  const saveConfig = () => {
    localStorage.setItem('waflow-demo-config', JSON.stringify({ welcome, buttons, businessName, products }));
    setSaved(true); setNotice('Your demo changes have been saved on this device.'); window.setTimeout(() => setNotice(''), 3000);
  };
  const change = (fn: () => void) => { fn(); setSaved(false); };

  const statCards = [
    { label: 'Conversations', value: '1,284', delta: '+12.8%', icon: MessageCircle },
    { label: 'Orders received', value: '326', delta: '+8.2%', icon: ShoppingBag },
    { label: 'Bookings', value: '148', delta: '+18.4%', icon: CalendarDays },
    { label: 'Revenue tracked', value: '₹84,650', delta: '+10.6%', icon: Wallet },
  ];

  const page = () => {
    if (active === 'customizer') return <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6"><div className="flex items-start justify-between gap-4"><div><h3 className="text-lg font-extrabold">Welcome message</h3><p className="mt-1 text-sm text-slate-500">This is the first message customers see when they contact you.</p></div><Pill green>Editable</Pill></div><label className="mt-5 block text-xs font-bold uppercase tracking-wider text-slate-500">Business display name</label><input value={businessName} onChange={e=>change(()=>setBusinessName(e.target.value))} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"/><label className="mt-4 block text-xs font-bold uppercase tracking-wider text-slate-500">Welcome text</label><textarea value={welcome} onChange={e=>change(()=>setWelcome(e.target.value))} rows={4} className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"/></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6"><div className="flex items-center justify-between"><div><h3 className="text-lg font-extrabold">Main menu buttons</h3><p className="mt-1 text-sm text-slate-500">Enable, disable or rename the options customers can choose.</p></div><button onClick={()=>change(()=>setButtons([...buttons,{id:Date.now(),label:'New option',enabled:true}]))} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold"><Plus className="mr-1 inline h-4 w-4"/> Add button</button></div><div className="mt-5 space-y-3">{buttons.map((b,i)=><div key={b.id} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3"><GripVertical className="h-4 w-4 text-slate-300"/><input value={b.label} onChange={e=>change(()=>setButtons(buttons.map(x=>x.id===b.id?{...x,label:e.target.value}:x)))} className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500"/><button onClick={()=>change(()=>setButtons(buttons.map(x=>x.id===b.id?{...x,enabled:!x.enabled}:x)))} className={`rounded-full px-3 py-1.5 text-xs font-bold ${b.enabled?'bg-emerald-50 text-emerald-700':'bg-slate-100 text-slate-500'}`}>{b.enabled?'Enabled':'Disabled'}</button><button aria-label="Delete button" onClick={()=>change(()=>setButtons(buttons.filter(x=>x.id!==b.id)))} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4"/></button></div>)}</div></div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-50 p-4"><p className="text-sm text-emerald-800">Changes appear in the preview immediately.</p><button onClick={saveConfig} className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700"><Save className="mr-2 inline h-4 w-4"/> Save changes</button></div>
      </div>
      <PhonePreview name={businessName} welcome={welcome} buttons={enabledButtons}/>
    </div>;

    if (active === 'menu') return <div className="space-y-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-lg font-extrabold">Menu & products</h3><p className="text-sm text-slate-500">Manage the items available in your WhatsApp ordering flow.</p></div><Pill green>{products.length} products</Pill></div><div className="rounded-2xl border border-slate-200 bg-white p-5"><div className="grid gap-3 sm:grid-cols-[1fr_130px_auto]"><input value={newProduct} onChange={e=>setNewProduct(e.target.value)} placeholder="Product name" className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"/><input value={newPrice} onChange={e=>setNewPrice(e.target.value)} type="number" min="0" placeholder="Price ₹" className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"/><button onClick={()=>{if(newProduct.trim()){change(()=>setProducts([...products,{id:Date.now(),name:newProduct.trim(),category:'New category',price:Number(newPrice)||0,available:true}]));setNewProduct('');}}} className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white"><Plus className="mr-1 inline h-4 w-4"/> Add product</button></div></div><div className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><div className="grid grid-cols-[1fr_100px_100px] border-b border-slate-100 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-400"><span>Product</span><span>Price</span><span>Status</span></div>{products.map(p=><div key={p.id} className="grid grid-cols-[1fr_100px_100px] items-center border-b border-slate-50 px-5 py-4 text-sm last:border-0"><div><p className="font-bold text-slate-800">{p.name}</p><p className="text-xs text-slate-400">{p.category}</p></div><span className="font-semibold">₹{p.price}</span><button onClick={()=>change(()=>setProducts(products.map(x=>x.id===p.id?{...x,available:!x.available}:x)))} className={`w-fit rounded-full px-2.5 py-1 text-xs font-bold ${p.available?'bg-emerald-50 text-emerald-700':'bg-slate-100 text-slate-500'}`}>{p.available?'Available':'Hidden'}</button></div>)}</div><button onClick={saveConfig} className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white"><Save className="mr-2 inline h-4 w-4"/> Save menu</button></div>;

    if (active === 'whatsapp') return <div className="grid gap-6 lg:grid-cols-2"><div className="rounded-2xl border border-slate-200 bg-white p-6"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><MessageCircle className="h-6 w-6"/></div><h3 className="mt-4 text-xl font-extrabold">Connect your WhatsApp Business</h3><p className="mt-2 text-sm leading-6 text-slate-500">Connect through Meta's official onboarding so messages can be received and sent securely from your business number.</p><div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"><ShieldCheck className="mr-2 inline h-4 w-4"/> Live Meta connection is not enabled in this prototype.</div><button onClick={()=>setNotice('Meta onboarding will be enabled after backend credentials and webhook setup.')} className="mt-5 w-full rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white">WhatsApp connection coming soon</button></div><div className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-extrabold">What you’ll need</h3><ul className="mt-5 space-y-4 text-sm text-slate-600">{['A Meta Business Portfolio','A WhatsApp Business Account','A phone number that can receive verification','Business details for Meta review'].map(t=><li key={t} className="flex gap-3"><CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600"/>{t}</li>)}</ul></div></div>;

    if (active === 'automation') return <div className="rounded-2xl border border-slate-200 bg-white p-6"><div className="flex items-center justify-between"><div><h3 className="text-lg font-extrabold">Welcome journey</h3><p className="text-sm text-slate-500">A visual preview of your first customer flow.</p></div><Pill green>Draft flow</Pill></div><div className="mx-auto mt-8 max-w-xl space-y-3"><FlowNode icon={MessageCircle} title="Customer sends a message" detail="WhatsApp incoming message trigger"/><div className="ml-8 h-6 border-l-2 border-dashed border-emerald-300"/><FlowNode icon={Bot} title="Send welcome message" detail="Use your saved greeting and main menu"/><div className="ml-8 h-6 border-l-2 border-dashed border-emerald-300"/><div className="grid gap-3 sm:grid-cols-2">{enabledButtons.map(b=><div key={b.id} className="rounded-xl border border-emerald-200 bg-emerald-50 p-4"><p className="font-bold text-emerald-800">{b.label}</p><p className="mt-1 text-xs text-emerald-700">Customer selects this option</p></div>)}</div><div className="ml-8 h-6 border-l-2 border-dashed border-emerald-300"/><FlowNode icon={CheckCircle2} title="Continue to booking or order flow" detail="Validate business rules before confirming"/></div><p className="mt-8 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">Flow builder canvas is a prototype. Interactive node editing and publishing will be added with the automation engine.</p></div>;

    if (active === 'ai') return <div className="grid gap-6 lg:grid-cols-2"><div className="rounded-2xl border border-slate-200 bg-white p-6"><div className="flex items-center justify-between"><h3 className="font-extrabold">AI assistant</h3><Pill>Prototype</Pill></div><p className="mt-2 text-sm text-slate-500">Choose how your assistant should respond to customer messages.</p><label className="mt-6 block text-sm font-bold">Assistant personality</label><select className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"><option>Friendly and helpful</option><option>Professional and concise</option><option>Warm and casual</option></select><label className="mt-4 block text-sm font-bold">Business instructions</label><textarea rows={5} defaultValue="You are the helpful assistant for our cafe. Answer menu questions using the latest menu. Never confirm a booking or order until availability and details are validated." className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"/><button onClick={()=>setNotice('AI preferences saved in this demo session.')} className="mt-4 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white">Save AI settings</button></div><div className="rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white"><Bot className="h-8 w-8 text-emerald-400"/><h3 className="mt-4 text-xl font-extrabold">A helpful teammate, 24/7.</h3><p className="mt-2 text-sm leading-6 text-slate-400">AI can understand free-text requests, but the backend must verify live table slots, menu availability, pricing and order totals before sending confirmations.</p><div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 text-sm"><p className="text-slate-400">Example customer message</p><p className="mt-2 font-semibold">“4 people tomorrow around 7 pm, can we get a table?”</p><p className="mt-3 text-emerald-300">AI intent: table reservation · party size: 4 · date/time: extracted</p></div></div></div>;

    const placeholder = {
      tables: ['Tables & bookings','Set your seating capacity, booking slots, opening hours and reservation rules.','12 tables','8 upcoming bookings'],
      orders: ['Orders','View incoming WhatsApp orders and track each order through fulfilment.','24 new today','₹18,420 order value'],
      customers: ['Customers','A shared customer list for conversations, bookings and order history.','1,284 contacts','86 returning customers'],
      analytics: ['Analytics','Understand conversations, booking conversion and order trends.','1,284 conversations','326 orders'],
      billing: ['Plans & billing','Manage your subscription, invoices and usage.','Growth plan','Renews on 03 Jan 2027'],
      settings: ['Business settings','Update your business profile, team access and notification preferences.','Profile complete','2 team members'],
    } as Record<string,string[]>;
    const item = placeholder[active];
    return <div className="grid gap-5 md:grid-cols-2">{[0,1].map((n)=><div key={n} className="rounded-2xl border border-slate-200 bg-white p-6"><div className="flex items-center justify-between"><Pill>{n===0?'Workspace':'Quick insight'}</Pill><MoreHorizontal className="h-5 w-5 text-slate-400"/></div><h3 className="mt-5 text-xl font-extrabold">{item?.[n===0?0:2] ?? 'Business overview'}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{item?.[1] ?? 'Your activity and performance at a glance.'}</p><div className="mt-6 rounded-xl bg-emerald-50 p-4"><p className="text-2xl font-black text-emerald-800">{item?.[n===0?2:3] ?? 'All systems ready'}</p><p className="mt-1 text-xs text-emerald-700">Sample dashboard data</p></div></div>)}</div>;
  };

  return <div className="min-h-screen bg-[#f6f8f7] text-slate-900">
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${sidebarOpen?'translate-x-0':'-translate-x-full'}`}>
      <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5"><Link to="/"><Brand/></Link><button onClick={()=>setSidebarOpen(false)} className="rounded-lg p-2 text-slate-500 lg:hidden"><X className="h-5 w-5"/></button></div>
      <div className="border-b border-slate-100 p-4"><button className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-3 text-left"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 font-bold text-emerald-800">G</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{businessName}</p><p className="text-xs text-slate-500">Free demo workspace</p></div><ChevronDown className="h-4 w-4 text-slate-400"/></button></div>
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">{navGroups.map(group=><div key={group.title}><p className="px-3 text-[10px] font-extrabold tracking-[.16em] text-slate-400">{group.title}</p><div className="mt-2 space-y-1">{group.items.map(item=>{const Icon=item.icon;return <button key={item.id} onClick={()=>{setActive(item.id);setSidebarOpen(false);}} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${active===item.id?'bg-emerald-50 text-emerald-800':'text-slate-600 hover:bg-slate-50'}`}><Icon className="h-[18px] w-[18px]"/>{item.label}{item.id==='whatsapp'&&<span className="ml-auto h-2 w-2 rounded-full bg-amber-400"/>}</button>})}</div></div>)}</nav>
      <div className="border-t border-slate-100 p-4"><button onClick={()=>navigate('/')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 hover:bg-slate-50"><LogOut className="h-4 w-4"/> Back to website</button></div>
    </aside>
    {sidebarOpen&&<button aria-label="Close menu" onClick={()=>setSidebarOpen(false)} className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden"/>}
    <div className="lg:pl-64">
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl sm:px-7"><div className="flex items-center gap-3"><button onClick={()=>setSidebarOpen(true)} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"><Menu className="h-5 w-5"/></button><div><p className="text-sm font-extrabold">{sectionTitle}</p><p className="hidden text-xs text-slate-400 sm:block">Manage your customer conversations</p></div></div><div className="flex items-center gap-2"><button className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100"><Bell className="h-5 w-5"/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-emerald-500"/></button><div className="hidden h-8 w-px bg-slate-200 sm:block"/><div className="flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">GF</div><span className="hidden text-sm font-semibold sm:block">Cafe owner</span></div></div></header>
      <main className="mx-auto max-w-7xl p-4 sm:p-7">
        {notice&&<div className="mb-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">{notice}<button onClick={()=>setNotice('')}><X className="h-4 w-4"/></button></div>}
        {active==='overview'?<><div className="mb-7 flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-medium text-slate-500">Tuesday, 03 December 2026</p><h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Good evening 👋</h1><p className="mt-1 text-sm text-slate-500">Here’s what’s happening with your business today.</p></div><button onClick={()=>setActive('customizer')} className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700"><Sparkles className="mr-2 inline h-4 w-4"/> Customize WhatsApp</button></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{statCards.map(s=>{const Icon=s.icon;return <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-5"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-slate-500">{s.label}</span><div className="rounded-xl bg-emerald-50 p-2 text-emerald-700"><Icon className="h-5 w-5"/></div></div><p className="mt-4 text-3xl font-black tracking-tight">{s.value}</p><p className="mt-2 text-xs font-bold text-emerald-600">{s.delta} <span className="font-medium text-slate-400">vs last month</span></p></div>})}</div><div className="mt-6 grid gap-5 xl:grid-cols-[1.4fr_1fr]"><div className="rounded-2xl border border-slate-200 bg-white p-6"><div className="flex items-center justify-between"><div><h3 className="font-extrabold">Recent activity</h3><p className="mt-1 text-sm text-slate-500">Latest customer actions</p></div><Pill green>Live preview data</Pill></div><div className="mt-5 space-y-4">{[['New order received','Order #WF-1048 · ₹649','2 min ago'],['Table booking request','4 guests · Today at 7:00 PM','12 min ago'],['New WhatsApp conversation','Customer asked about vegan options','25 min ago']].map(([a,b,c])=><div key={a} className="flex items-center gap-3 border-b border-slate-50 pb-4 last:border-0 last:pb-0"><div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700"><MessageCircle className="h-5 w-5"/></div><div className="min-w-0 flex-1"><p className="text-sm font-bold">{a}</p><p className="truncate text-xs text-slate-500">{b}</p></div><span className="text-xs text-slate-400">{c}</span></div>)}</div></div><div className="rounded-2xl bg-slate-950 p-6 text-white"><div className="flex items-center gap-2 text-emerald-400"><Zap className="h-5 w-5"/><span className="text-sm font-bold">Setup checklist</span></div><h3 className="mt-3 text-xl font-extrabold">Get your WhatsApp ready</h3><p className="mt-2 text-sm leading-6 text-slate-400">Complete these steps before going live with customers.</p><div className="mt-5 space-y-3">{[['Business profile','done'],['Customize welcome menu','done'],['Connect WhatsApp number','pending'],['Publish first automation','pending']].map(([a,b])=><div key={a} className="flex items-center gap-3 text-sm"><span className={`flex h-5 w-5 items-center justify-center rounded-full ${b==='done'?'bg-emerald-500 text-white':'border border-slate-600 text-slate-500'}`}>{b==='done'?<Check className="h-3 w-3"/>:<span className="h-1.5 w-1.5 rounded-full bg-current"/>}</span><span className={b==='done'?'text-slate-300':'text-slate-400'}>{a}</span></div>)}</div><button onClick={()=>setActive('whatsapp')} className="mt-6 rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-900">Continue setup <ArrowRight className="ml-1 inline h-4 w-4"/></button></div></div></>:<><div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Workspace</p><h1 className="mt-1 text-2xl font-black tracking-tight">{sectionTitle}</h1></div>{active==='customizer'&&<div className="flex items-center gap-3"><span className="text-xs text-slate-500">{saved?'All changes saved':'Unsaved changes'}</span><button onClick={saveConfig} className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white"><Save className="mr-2 inline h-4 w-4"/> Save</button></div>}</div>{page()}</>}
        <p className="mt-8 text-center text-xs text-slate-400">Waflow prototype · Sample data only · WhatsApp, AI and payments are not connected yet.</p>
      </main>
    </div>
  </div>;
}

function PhonePreview({name,welcome,buttons}:{name:string;welcome:string;buttons:MenuButton[]}) {
  return <div className="h-fit overflow-hidden rounded-[2rem] border-[7px] border-slate-900 bg-white shadow-2xl"><div className="flex items-center gap-3 bg-[#075e54] px-4 py-4 text-white"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15"><Store className="h-4 w-4"/></div><div><p className="text-sm font-bold">{name||'Your business'}</p><p className="text-[10px] text-emerald-100">business account</p></div><MoreHorizontal className="ml-auto h-5 w-5"/></div><div className="min-h-[470px] space-y-4 bg-[#e9eee9] p-4"><div className="max-w-[95%] rounded-2xl rounded-tl-sm bg-white p-3 text-sm leading-6 text-slate-700 shadow-sm">{welcome||'Your welcome message will appear here.'}<div className="mt-3 space-y-2">{buttons.length?buttons.map(b=><div key={b.id} className="rounded-lg border border-emerald-100 px-3 py-2 text-center text-xs font-bold text-emerald-700">{b.label}</div>):<p className="text-xs text-slate-400">No active buttons</p>}</div></div></div><div className="bg-white p-3"><div className="rounded-full bg-slate-100 px-4 py-3 text-xs text-slate-400">Message</div></div></div>;
}

function FlowNode({icon:Icon,title,detail}:{icon:ComponentType<{className?:string}>;title:string;detail:string}) {
  return <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><div className="rounded-xl bg-emerald-50 p-3 text-emerald-700"><Icon className="h-5 w-5"/></div><div><p className="font-bold">{title}</p><p className="mt-1 text-xs text-slate-500">{detail}</p></div><ChevronRight className="ml-auto h-4 w-4 text-slate-300"/></div>;
}
