import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { HiOutlineHome, HiHome, HiOutlineMagnifyingGlass, HiMagnifyingGlass, HiOutlineChatBubbleLeftRight, HiChatBubbleLeftRight, HiOutlineBuildingOffice2, HiBuildingOffice2, HiOutlineUser, HiUser, HiOutlineArrowRightOnRectangle, HiOutlineMap, HiMap } from 'react-icons/hi2';

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const path = location.pathname;

  const hideShell = path.startsWith('/app/chat/') || path === '/app/dashboard';

  if (hideShell) {
    return <div className="h-full bg-bg"><Outlet /></div>;
  }

  return (
    <div className="h-full flex bg-bg">
      {/* ===== DESKTOP LEFT SIDEBAR ===== */}
      <aside className="hidden lg:flex w-[260px] shrink-0 flex-col h-full bg-surface border-r border-border sticky top-0">
        {/* Brand */}
        <div className="px-5 pt-5 pb-4">
          <div className="flex items-center gap-2.5">
            <img src="/logo.png" alt="ZONERR" className="w-9 h-9 rounded-lg object-cover" />
            <span className="text-xl font-bold text-text tracking-tight">ZONERR</span>
          </div>
        </div>

        {/* User card */}
        <button onClick={() => navigate('/app/profile')}
          className="mx-3 mb-3 flex items-center gap-3 p-3 rounded-xl hover:bg-bg transition-colors text-left">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
            <span className="text-white font-semibold text-sm">{user?.firstName?.[0]}{user?.lastName?.[0]}</span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-text truncate">{user?.firstName} {user?.lastName}</p>
            <p className="text-xs text-text-3">{user?.role === 'BUSINESS' ? 'Business' : 'Client'}</p>
          </div>
        </button>

        {/* Nav */}
        <nav className="px-3 flex-1 space-y-0.5">
          <SidebarLink icon="home" label="Accueil" active={path === '/app'} onClick={() => navigate('/app')} />
          <SidebarLink icon="search" label="Recherche" active={path.startsWith('/app/search')} onClick={() => navigate('/app/search')} />
          <SidebarLink icon="map" label="Ma Carte" active={path.startsWith('/app/mymap')} onClick={() => navigate('/app/mymap')} />
          <SidebarLink icon="chat" label="Messages" active={path.startsWith('/app/chat')} onClick={() => navigate('/app/chat')} />
          {user?.role === 'BUSINESS' && (
            <SidebarLink icon="business" label="Mon Business" active={path === '/app/dashboard'} onClick={() => navigate('/app/dashboard')} />
          )}
          <SidebarLink icon="profile" label="Profil" active={path === '/app/profile'} onClick={() => navigate('/app/profile')} />
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-border">
          <button onClick={async () => { await logout(); navigate('/landing'); }}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-text-3 hover:bg-rose-light hover:text-rose transition-colors text-left">
            <HiOutlineArrowRightOnRectangle className="w-[18px] h-[18px]" />
            <span className="text-sm">Se déconnecter</span>
          </button>
        </div>
      </aside>

      {/* ===== MAIN ===== */}
      <main className="flex-1 h-full overflow-y-auto">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-40 bg-surface border-b border-border h-14 flex items-center justify-between px-4">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('/app')}>
            <img src="/logo.png" alt="ZONERR" className="w-8 h-8 rounded-lg object-cover" />
            <span className="text-lg font-bold text-text">ZONERR</span>
          </div>
          <div className="flex items-center gap-2">
            {user?.role === 'BUSINESS' && (
              <button onClick={() => navigate('/app/dashboard')}
                className="px-2.5 py-1 rounded-full bg-primary-50 text-primary text-[11px] font-medium">
                Business
              </button>
            )}
            <button onClick={() => navigate('/app/profile')}
              className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-white font-semibold text-xs">{user?.firstName?.[0]}{user?.lastName?.[0]}</span>
            </button>
          </div>
        </header>

        <div className="min-h-full pb-[72px] lg:pb-0">
          <Outlet />
        </div>
      </main>

      {/* ===== MOBILE BOTTOM NAV ===== */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-surface border-t border-border safe-bottom">
        <div className="max-w-lg mx-auto flex items-center h-[60px]">
          <MobileTab icon="home" label="Accueil" active={path === '/app'} onClick={() => navigate('/app')} />
          <MobileTab icon="search" label="Recherche" active={path.startsWith('/app/search')} onClick={() => navigate('/app/search')} />
          <MobileTab icon="map" label="Ma Carte" active={path.startsWith('/app/mymap')} onClick={() => navigate('/app/mymap')} />
          <MobileTab icon="chat" label="Messages" active={path.startsWith('/app/chat')} onClick={() => navigate('/app/chat')} />
          <MobileTab icon="profile" label="Profil" active={path === '/app/profile'} onClick={() => navigate('/app/profile')} />
        </div>
      </nav>
    </div>
  );
}

function SidebarLink({ icon, label, active, onClick }: { icon: string; label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors text-left ${
        active ? 'bg-primary-50 text-primary font-medium' : 'text-text-2 hover:bg-bg'
      }`}>
      <NavIcon name={icon} active={active} />
      <span className="text-sm">{label}</span>
    </button>
  );
}

function MobileTab({ icon, label, active, onClick }: { icon: string; label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex-1 flex flex-col items-center justify-center gap-0.5 h-full">
      <NavIcon name={icon} active={active} />
      <span className={`text-[10px] ${active ? 'text-primary font-medium' : 'text-text-3'}`}>{label}</span>
    </button>
  );
}

function NavIcon({ name, active }: { name: string; active: boolean }) {
  const cls = `w-5 h-5 ${active ? 'text-primary' : 'text-text-3'}`;
  switch (name) {
    case 'home': return active ? <HiHome className={cls} /> : <HiOutlineHome className={cls} />;
    case 'search': return active ? <HiMagnifyingGlass className={cls} /> : <HiOutlineMagnifyingGlass className={cls} />;
    case 'chat': return active ? <HiChatBubbleLeftRight className={cls} /> : <HiOutlineChatBubbleLeftRight className={cls} />;
    case 'business': return active ? <HiBuildingOffice2 className={cls} /> : <HiOutlineBuildingOffice2 className={cls} />;
    case 'map': return active ? <HiMap className={cls} /> : <HiOutlineMap className={cls} />;
    case 'profile': return active ? <HiUser className={cls} /> : <HiOutlineUser className={cls} />;
    default: return null;
  }
}
