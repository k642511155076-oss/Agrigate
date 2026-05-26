import { 
  Search, ShieldCheck, MapPin, Truck, Award, HelpCircle, 
  Newspaper, User, LogOut, Users, AlertTriangle, FileText, 
  CheckSquare, ShoppingCart, BookOpen
} from 'lucide-react';
import { Account } from '../types';

interface SidebarProps {
  currentView: string;
  setView: (view: string, params?: any) => void;
  currentUser: Account | null;
  onLogout: () => void;
}

export default function Sidebar({ currentView, setView, currentUser, onLogout }: SidebarProps) {
  if (!currentUser) return null;

  // Navigation Links based on role
  const getNavLinks = () => {
    const generalLinks = [
      { id: 'news', label: 'Tin tức nông nghiệp', icon: Newspaper },
      { id: 'export-handbook', label: 'Cẩm nang xuất khẩu', icon: BookOpen },
      { id: 'support', label: 'Hỗ trợ & Trả lời', icon: HelpCircle },
      { id: 'profile', label: 'Hồ sơ cá nhân', icon: User },
    ];

    if (currentUser.role === 'admin') {
      return [
        { id: 'admin-accounts', label: 'Quản lý tài khoản', icon: Users },
        { id: 'admin-disputes', label: 'Giải quyết tranh chấp', icon: AlertTriangle },
        { id: 'admin-news', label: 'Đăng tin nông sản', icon: FileText },
        ...generalLinks
      ];
    }

    if (currentUser.role === 'factory') {
      return [
        { id: 'farmer-search', label: 'Tìm kiếm nông dân', icon: Search },
        { id: 'order-tracking', label: 'Bản đồ 3D GPS Tracking', icon: Truck },
        { id: 'factory-orders', label: 'Quản lý đơn thu mua', icon: ShoppingCart },
        { id: 'factory-quality', label: 'Đánh giá chất lượng', icon: CheckSquare },
        ...generalLinks
      ];
    }

    // Role is farmer
    return [
      { id: 'farmer-search', label: 'Vùng canh tác miền Tây', icon: Search },
      { id: 'factory-orders', label: 'Quản lý đơn bán hàng', icon: ShoppingCart },
      { id: 'factory-quality', label: 'Tự đánh giá VietGAP', icon: CheckSquare },
      { id: 'admin-disputes', label: 'Khiếu nại tranh chấp', icon: AlertTriangle },
      ...generalLinks
    ];
  };

  const menuItems = getNavLinks();

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return { emoji: '⚙️', label: 'Admin Hệ thống', color: 'bg-red-100 text-red-800 border-red-200' };
      case 'factory':
        return { emoji: '🏭', label: 'Nhà máy / Thương lái', color: 'bg-amber-100 text-amber-800 border-amber-200' };
      default:
        return { emoji: '🧑🌾', label: 'Nông dân sạch', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' };
    }
  };

  const badge = getRoleBadge(currentUser.role);

  return (
    <aside id="sidebar-navigation" className="w-80 h-screen bg-slate-900 text-white flex flex-col border-r border-slate-800 flex-shrink-0 z-30">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800 flex flex-col items-start gap-1">
        <div className="flex items-center gap-2">
          <span className="text-3xl">🌾</span>
          <h1 id="app-branded-title" className="text-xl font-bold tracking-tight text-emerald-400">
            Nông Sản Sạch
          </h1>
        </div>
        <p className="text-xs text-slate-400 font-medium tracking-wide italic">
          Kết nối bền vững thu hoạch Việt
        </p>
      </div>

      {/* Navigation Items */}
      <nav id="sidebar-menu-list" className="flex-grow p-4 space-y-1 overflow-y-auto">
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest pl-3 mb-2">
          Chức năng chính
        </p>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView.split(':')[0] === item.id;
          return (
            <button
              key={item.id}
              id={`sidebar-link-${item.id}`}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/30 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span className="truncate">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              )}
            </button>
          );
        })}
      </nav>

      {/* User Session Info Bottom */}
      <div id="sidebar-user-session" className="p-4 border-t border-slate-800 bg-slate-950/40">
        <div className="flex flex-col gap-3 p-3 bg-slate-850 rounded-xl border border-slate-800/60 shadow-sm">
          <div className="flex items-center gap-3">
            <img 
              src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${currentUser.name}`}
              alt={currentUser.name} 
              className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 object-cover"
            />
            <div className="flex-grow overflow-hidden">
              <h4 className="text-sm font-bold text-slate-100 truncate flex items-center gap-1">
                {currentUser.name}
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              </h4>
              <p className="text-xs text-slate-400 truncate mt-0.5">{currentUser.email}</p>
            </div>
          </div>

          <div className={`p-2 rounded-lg border text-center text-xs font-semibold ${badge.color}`}>
            {badge.emoji} {badge.label}
          </div>

          <button
            id="btn-logout"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-2 mt-1 rounded-lg text-xs font-semibold bg-slate-805 hover:bg-red-950 hover:text-red-300 hover:border-red-900/50 border border-slate-750 text-slate-300 cursor-pointer transition-all duration-200"
          >
            <LogOut className="w-3.5 h-3.5" />
            Đăng xuất hệ thống
          </button>
        </div>
      </div>
    </aside>
  );
}
