import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { RestaurantProvider } from '@/context/RestaurantContext';
import { ToastProvider } from '@/context/ToastContext';
import { Layout } from '@/components/Layout';
import { Home } from '@/pages/Home';
import { Menu } from '@/pages/Menu';
import { Auth } from '@/pages/Auth';
import { Checkout } from '@/pages/Checkout';
import { Orders } from '@/pages/Orders';
import { Account } from '@/pages/Account';
import { Privacy, Terms } from '@/pages/Static';
import { AdminLayout } from '@/admin/AdminLayout';
import { AdminDashboard } from '@/admin/AdminDashboard';
import { AdminOrders } from '@/admin/AdminOrders';
import { AdminMenu } from '@/admin/AdminMenu';
import { AdminSettings } from '@/admin/AdminSettings';
import { SaaSLandingPage, SaaSDashboard } from '@/pages/WhatsAppSaaS';

function ProtectedSaaSDashboard() {
  const { session, profile, loading } = useAuth();
  if (loading) return <div className="min-h-screen grid place-items-center bg-slate-950 text-white"><div className="text-center"><div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-emerald-400 border-t-transparent"/><p className="mt-4 text-sm text-slate-300">Verifying your workspace access...</p></div></div>;
  if (!session || !profile) return <Navigate to="/auth" replace />;
  if (!profile.is_admin && profile.subscription_status !== 'active') return <div className="min-h-screen grid place-items-center bg-slate-950 px-5 text-white"><div className="max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 text-center shadow-2xl"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-400/15 text-emerald-300 text-2xl">🔒</div><h1 className="mt-5 text-2xl font-black">Workspace locked</h1><p className="mt-3 leading-7 text-slate-300">Dashboard access is reserved for active Waflow subscribers. Sign in with an account that has an active plan, or contact the administrator.</p><button onClick={() => { localStorage.removeItem('lsd-auth-token'); window.location.href='/auth'; }} className="mt-6 rounded-xl bg-emerald-500 px-5 py-3 font-bold text-white">Back to sign in</button><button onClick={() => window.location.href='/'} className="mt-3 block w-full text-sm text-slate-400">Back to website</button></div></div>;
  return <SaaSDashboard />;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <RestaurantProvider>
          <ToastProvider>
            <CartProvider>
              <Routes>
                {/* New WhatsApp automation SaaS */}
                <Route path="/" element={<SaaSLandingPage />} />
                <Route path="/dashboard/*" element={<ProtectedSaaSDashboard />} />
                <Route path="/auth" element={<Auth />} />

                {/* Original LSD Burgers storefront is preserved */}
                <Route path="/restaurant" element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="menu" element={<Menu />} />
                  <Route path="checkout" element={<Checkout />} />
                  <Route path="orders" element={<Orders />} />
                  <Route path="account" element={<Account />} />
                  <Route path="privacy" element={<Privacy />} />
                  <Route path="terms" element={<Terms />} />
                </Route>

                {/* Original restaurant admin is preserved */}
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="orders" element={<AdminOrders />} />
                  <Route path="menu" element={<AdminMenu />} />
                  <Route path="settings" element={<AdminSettings />} />
                </Route>
              </Routes>
            </CartProvider>
          </ToastProvider>
        </RestaurantProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
