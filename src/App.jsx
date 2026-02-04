import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation
} from 'react-router-dom';
import {
  Shield,
  Activity,
  Menu,
  Bell,
  Search,
  User,
  X,
  Newspaper,
  LayoutDashboard,
  Terminal,
  ShieldCheck
} from 'lucide-react';
import ThreatMap from './components/ThreatMap';
import StatCard from './components/StatCard';
import NewsFeed from './components/NewsFeed';
import NewsPage from './pages/NewsPage';

function AppContent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex min-h-screen bg-deep text-text-primary selection:bg-accent-cyan/30 overflow-x-hidden font-sans">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 border-r border-border bg-dark/95 backdrop-blur-xl transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-8 flex items-center justify-between">
          <Link to="/" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-accent-blue to-accent-cyan flex items-center justify-center shadow-lg shadow-accent-blue/20">
              <Shield className="text-white" size={24} />
            </div>
            <span className="font-bold text-xl tracking-tighter text-gradient leading-none">SENTINEL</span>
          </Link>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-text-secondary hover:text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <NavItem icon={LayoutDashboard} label="Ana Panel" to="/" active={location.pathname === '/'} onClick={() => setIsSidebarOpen(false)} />
          <NavItem icon={Newspaper} label="Haberler" to="/news" active={location.pathname === '/news'} onClick={() => setIsSidebarOpen(false)} />
        </nav>

        <div className="p-6 mt-auto">
          <div className="glass-card p-4 rounded-2xl border-accent-cyan/20 overflow-hidden relative group">
            <div className="text-[10px] mono mb-2 text-text-secondary uppercase">İstihbarat Durumu</div>
            <div className="text-accent-green font-bold text-sm flex items-center gap-2 mono">
              <ShieldCheck size={16} />
              GÜVENLİ_AKTI
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-20 transition-opacity">
              <Terminal size={64} />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen max-w-full">
        {/* Header */}
        <header className="h-20 border-b border-border px-4 md:px-8 flex items-center justify-between bg-dark/20 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-4 text-center">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-colors">
              <Menu size={24} />
            </button>
            <div className="flex lg:hidden items-center gap-2">
              <Shield className="text-accent-cyan" size={24} />
              <span className="font-bold text-lg text-gradient leading-none">SENTINEL</span>
            </div>
          </div>

          <div className="hidden md:flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-2 w-64 xl:w-96 group focus-within:border-accent-cyan/50 transition-all font-bold">
            <Search size={18} className="text-text-secondary group-focus-within:text-accent-cyan" />
            <input
              type="text"
              placeholder="Tehdit veritabanında ara..."
              className="bg-transparent border-none outline-none ml-2 w-full text-sm font-medium focus:ring-0"
            />
          </div>

          <div className="flex items-center gap-2 md:gap-6">
            <div className="hidden xl:flex flex-col items-end mr-4">
              <span className="text-[10px] mono text-text-secondary">{currentTime.toLocaleDateString('tr-TR')}</span>
              <span className="text-xs font-bold mono text-accent-cyan">{currentTime.toLocaleTimeString()}</span>
            </div>
            <button className="relative p-2 text-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-colors">
              <Bell size={22} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-accent-red rounded-full border-2 border-deep"></span>
            </button>
            <div className="h-8 w-[1px] bg-border hidden sm:block"></div>
            <div className="flex items-center gap-3 cursor-pointer group p-1.5 rounded-full hover:bg-white/5 transition-all">
              <div className="text-right hidden sm:block">
                <div className="text-[10px] font-bold font-mono tracking-tighter">ZEKERİYA_ADM</div>
                <div className="text-[9px] text-accent-cyan uppercase">DOĞRULANMIŞ</div>
              </div>
              <div className="w-9 h-9 rounded-full border border-accent-cyan/30 p-0.5 group-hover:border-accent-cyan transition-colors">
                <div className="w-full h-full rounded-full bg-accent-blue/20 flex items-center justify-center">
                  <User size={18} className="text-accent-cyan" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard/Sayfa İçeriği */}
        <div className="flex-1 p-4 md:p-8 space-y-8 overflow-x-hidden">
          <Routes>
            <Route path="/" element={<DashboardView />} />
            <Route path="/news" element={<NewsPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

const DashboardView = () => (
  <div className="space-y-8">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 animate-in fade-in duration-700">
      <div>
        <h1 className="text-2xl md:text-4xl font-black mb-1 tracking-tight">İstihbarat Merkezi</h1>
        <p className="text-text-secondary text-xs md:text-sm max-w-lg">Dünya genelindeki siber saldırıları ve tehditleri anlık olarak takip edin. <span className="text-accent-cyan font-bold">SENTINEL</span> ile güvendesiniz.</p>
      </div>
      <div className="flex gap-2">
        <div className="glass-card px-4 py-2 flex items-center gap-2 border-accent-cyan/20 shadow-lg shadow-accent-cyan/5">
          <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse"></div>
          <span className="text-[10px] font-bold mono">SİSTEM: GÜVENLİ</span>
        </div>
      </div>
    </div>

    {/* İstatistikler */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      <StatCard icon={Shield} title="Korunan Altyapı" value="1.4M" change="+205" color="#00f2ff" />
      <StatCard icon={Activity} title="Günlük Saldırı" value="2.4k" change="+42" color="#ff3366" />
      <StatCard icon={Newspaper} title="Yeni Haberler" value="15" change="+3" color="#00ff99" />
      <StatCard icon={Bell} title="Aktif Uyarılar" value="02" change="-5" color="#ff6600" />
    </div>

    {/* Ana İçerik Grafiği */}
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2 w-full min-w-0">
        <ThreatMap />
      </div>
      <div className="w-full">
        <NewsFeed />
      </div>
    </div>
  </div>
);

const NavItem = ({ icon: Icon, label, to, active = false, onClick }) => (
  <Link to={to} onClick={onClick} className={`
    flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-300 group
    ${active
      ? 'bg-accent-blue/10 text-accent-cyan border border-accent-cyan/20 shadow-lg shadow-accent-cyan/5'
      : 'text-text-secondary hover:bg-white/5 hover:text-white'}
  `}>
    <Icon size={18} className={`${active ? 'text-accent-cyan' : 'group-hover:text-accent-cyan transition-colors'}`} />
    <span className="font-bold text-sm tracking-tight">{label}</span>
    {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-[0_0_8px_rgba(0,242,255,1)]"></div>}
  </Link>
);

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
