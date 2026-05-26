import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Toast, { ToastMessage } from './components/Toast';

// Views
import Login from './views/Login';
import Register from './views/Register';
import FarmerSearch from './views/FarmerSearch';
import FarmerDetail from './views/FarmerDetail';
import OrderTracking from './views/OrderTracking';
import ExportHandbook from './views/ExportHandbook';
import Support from './views/Support';
import NewsHandbook from './views/NewsHandbook';
import Profile from './views/Profile';
import AdminPanel from './views/AdminPanel';
import FactoryPanel from './views/FactoryPanel';

// Data & Types
import { Account, Farmer, Order, Dispute, NewsPost, FAQ } from './types';
import { 
  MOCK_FARMERS, 
  MOCK_ORDERS, 
  MOCK_NEWS, 
  MOCK_FAQS, 
  INITIAL_ACCOUNTS, 
  INITIAL_DISPUTES 
} from './data';

export default function App() {
  // Toasts State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Trigger toast helper
  const triggerToast = (text: string, type: 'success' | 'warn' | 'error' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, text, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Main Persistent States inside localStorage Cache (offline-safe first)
  const [currentUser, setCurrentUser] = useState<Account | null>(() => {
    const cached = localStorage.getItem('agri_user');
    return cached ? JSON.parse(cached) : null;
  });

  const [currentView, setCurrentView] = useState<string>(() => {
    const cachedUser = localStorage.getItem('agri_user');
    if (cachedUser) {
      const u: Account = JSON.parse(cachedUser);
      return u.role === 'admin' ? 'admin-accounts' : 'farmer-search';
    }
    return 'login';
  });

  // Business States
  const [farmers, setFarmers] = useState<Farmer[]>(() => {
    const cached = localStorage.getItem('agri_farmers');
    return cached ? JSON.parse(cached) : MOCK_FARMERS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const cached = localStorage.getItem('agri_orders');
    return cached ? JSON.parse(cached) : MOCK_ORDERS;
  });

  const [disputes, setDisputes] = useState<Dispute[]>(() => {
    const cached = localStorage.getItem('agri_disputes');
    return cached ? JSON.parse(cached) : INITIAL_DISPUTES;
  });

  const [news, setNews] = useState<NewsPost[]>(() => {
    const cached = localStorage.getItem('agri_news');
    return cached ? JSON.parse(cached) : MOCK_NEWS;
  });

  const [accounts, setAccounts] = useState<Account[]>(() => {
    const cached = localStorage.getItem('agri_accounts');
    return cached ? JSON.parse(cached) : INITIAL_ACCOUNTS;
  });

  // Selected Farmer details view
  const [selectedFarmerId, setSelectedFarmerId] = useState<number | null>(null);

  // Sync state with localStorage
  useEffect(() => {
    localStorage.setItem('agri_farmers', JSON.stringify(farmers));
  }, [farmers]);

  useEffect(() => {
    localStorage.setItem('agri_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('agri_disputes', JSON.stringify(disputes));
  }, [disputes]);

  useEffect(() => {
    localStorage.setItem('agri_news', JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem('agri_accounts', JSON.stringify(accounts));
  }, [accounts]);

  // Auth Operations
  const handleLogin = (email: string, roleName: 'farmer' | 'factory' | 'admin') => {
    // Check if account status is locked
    const matchedAccount = accounts.find(a => a.email.toLowerCase() === email.toLowerCase() && a.role === roleName);
    
    if (matchedAccount && matchedAccount.status === 'locked') {
      triggerToast('Tài khoản này hiện đang bị khoá do vi phạm bảo mật hoặc tranh chấp!', 'error');
      return;
    }

    const finalAccount = matchedAccount || {
      id: Math.floor(100 + Math.random() * 900),
      name: roleName === 'farmer' ? "Nguyễn Văn Dân" : roleName === 'factory' ? "Nhà Máy Thu Mua Lộc Trời" : "Ban Quản Trị Hệ Thống",
      email: email,
      phone: roleName === 'farmer' ? "090-9123-456" : "091-8877-334",
      role: roleName,
      joinedDate: new Date().toISOString().split('T')[0],
      status: 'active',
      details: roleName === 'farmer' ? "Diện tích: 4.5 hecta, ST25 hữu cơ" : "Công suất chế biến dỡ: 120 tấn/ngày"
    };

    // If it's a completely new account, save it into accounts registry
    if (!matchedAccount) {
      setAccounts(prev => [finalAccount as Account, ...prev]);
    }

    setCurrentUser(finalAccount as Account);
    localStorage.setItem('agri_user', JSON.stringify(finalAccount));

    // Initial role-based routing
    if (roleName === 'admin') {
      setCurrentView('admin-accounts');
    } else {
      setCurrentView('farmer-search');
    }
    
    setSelectedFarmerId(null);
    triggerToast(`Đăng nhập thành công với chức danh ${roleName.toUpperCase()}`, 'success');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('agri_user');
    setCurrentView('login');
    setSelectedFarmerId(null);
    triggerToast('Đã đăng xuất tài khoản an toàn!', 'success');
  };

  const handleNavigateToRegister = () => {
    setCurrentView('register');
  };

  const handleNavigateToLogin = () => {
    setCurrentView('login');
  };

  // State modifiers
  const handleUpdateProfile = (updatedAccount: Account) => {
    setCurrentUser(updatedAccount);
    localStorage.setItem('agri_user', JSON.stringify(updatedAccount));
    setAccounts(prev => prev.map(a => a.id === updatedAccount.id ? updatedAccount : a));
  };

  const handleToggleAccountLock = (id: number) => {
    setAccounts(prev => prev.map(a => {
      if (a.id === id) {
        const nextStatus = a.status === 'locked' ? 'active' : 'locked';
        return { ...a, status: nextStatus };
      }
      return a;
    }));
  };

  const handleResolveDispute = (id: string, resolution: string) => {
    setDisputes(prev => prev.map(d => {
      if (d.id === id) {
        return { ...d, status: 'resolved', resolution };
      }
      return d;
    }));
  };

  const handlePublishNews = (newsItem: NewsPost) => {
    setNews(prev => [newsItem, ...prev]);
  };

  const handleAddOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    // increment completed count or trigger logistics automatically
    triggerToast(`Đã ghi nhận đơn bốc mua ${order.productName} của nông hộ ${order.farmerName}`, 'success');
  };

  const handleUpdateOrderStatus = (id: string, step: number, status: Order['status'], progress: number) => {
    setOrders(prev => prev.map(o => {
      if (o.id === id) {
        // dynamic delivery expected strings
        let deliveryStr = o.expectedDelivery;
        if (step === 2) deliveryStr = "Hàng đang được đóng bao sọt rơm tại ruộng bãi";
        if (step === 3) deliveryStr = "Xe tải lăn bánh di chuyển lộ thông";
        if (step === 4) deliveryStr = "Mẫu KCS đạt chuẩn, dỡ cảng giải ngân 100%";
        return { 
          ...o, 
          trackingStep: step, 
          status, 
          progressPercent: progress,
          expectedDelivery: deliveryStr
        };
      }
      return o;
    }));
  };

  // Routing Switchboard view-render
  const renderCurrentView = () => {
    // If not logged in, force Login or Register Wizards
    if (!currentUser) {
      if (currentView === 'register') {
        return <Register onNavigateToLogin={handleNavigateToLogin} triggerToast={triggerToast} />;
      }
      return <Login onLogin={handleLogin} onNavigateToRegister={handleNavigateToRegister} triggerToast={triggerToast} />;
    }

    // Check if account was locked while active in session
    const checkState = accounts.find(a => a.id === currentUser.id);
    if (checkState && checkState.status === 'locked') {
      handleLogout();
      return <Login onLogin={handleLogin} onNavigateToRegister={handleNavigateToRegister} triggerToast={triggerToast} />;
    }

    switch (currentView) {
      case 'farmer-search':
        if (selectedFarmerId !== null) {
          const matchedFarmer = farmers.find((f) => f.id === selectedFarmerId);
          if (matchedFarmer) {
            return (
              <FarmerDetail
                farmer={matchedFarmer}
                onBack={() => setSelectedFarmerId(null)}
                onAddOrder={handleAddOrder}
                triggerToast={triggerToast}
                currentUser={currentUser}
              />
            );
          }
        }
        return (
          <FarmerSearch
            farmers={farmers}
            onSelectFarmer={(id) => setSelectedFarmerId(id)}
            triggerToast={triggerToast}
          />
        );

      case 'order-tracking':
        return <OrderTracking triggerToast={triggerToast} />;

      case 'export-handbook':
        return <ExportHandbook triggerToast={triggerToast} />;

      case 'support':
        return <Support faqList={MOCK_FAQS} triggerToast={triggerToast} />;

      case 'news':
        return <NewsHandbook news={news} triggerToast={triggerToast} />;

      case 'profile':
        return (
          <Profile
            currentUser={currentUser}
            onUpdateProfile={handleUpdateProfile}
            triggerToast={triggerToast}
          />
        );

      // Admin tabs
      case 'admin-accounts':
        return (
          <AdminPanel
            accounts={accounts}
            onToggleAccountLock={handleToggleAccountLock}
            disputes={disputes}
            onResolveDispute={handleResolveDispute}
            onPublishNews={handlePublishNews}
            triggerToast={triggerToast}
            initialTab="accounts"
          />
        );
      case 'admin-disputes':
        return (
          <AdminPanel
            accounts={accounts}
            onToggleAccountLock={handleToggleAccountLock}
            disputes={disputes}
            onResolveDispute={handleResolveDispute}
            onPublishNews={handlePublishNews}
            triggerToast={triggerToast}
            initialTab="disputes"
          />
        );
      case 'admin-news':
        return (
          <AdminPanel
            accounts={accounts}
            onToggleAccountLock={handleToggleAccountLock}
            disputes={disputes}
            onResolveDispute={handleResolveDispute}
            onPublishNews={handlePublishNews}
            triggerToast={triggerToast}
            initialTab="news"
          />
        );

      // Factory options
      case 'factory-orders':
        return (
          <FactoryPanel
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            triggerToast={triggerToast}
            initialTab="orders"
          />
        );
      case 'factory-quality':
        return (
          <FactoryPanel
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            triggerToast={triggerToast}
            initialTab="quality"
          />
        );

      default:
        return (
          <FarmerSearch
            farmers={farmers}
            onSelectFarmer={(id) => setSelectedFarmerId(id)}
            triggerToast={triggerToast}
          />
        );
    }
  };

  // Breadcrumbs title maps based on view ID
  const getViewTitleBreadcrumb = () => {
    if (selectedFarmerId !== null && currentView === 'farmer-search') {
      const f = farmers.find(farm => farm.id === selectedFarmerId);
      return `Hành trình liên thông / Nông sản sạch / ${f ? f.name : 'Chi tiết nông hộ'}`;
    }

    switch (currentView) {
      case 'farmer-search':
        return "Bản đồ nông hộ / Tìm kiếm ranh giới vùng trồng";
      case 'order-tracking':
        return "Logistics vệ tinh / Bản đồ 3D GPS Tracking";
      case 'export-handbook':
        return "Cẩm nang KCS / Tiêu chuẩn dư lượng xuất khẩu";
      case 'support':
        return "Trung tâm giải trợ / Hỏi đáp & Soạn phiếu sự vụ";
      case 'news':
        return "Báo chí nông nghiệp / Thông cáo bách hóa thư";
      case 'profile':
        return "Hồ sơ cá nhân / Cấu hình bảo chứng sinh trắc";
      case 'admin-accounts':
        return "Admin / Quản lý tài khoản đăng ký";
      case 'admin-disputes':
        return "Admin / Hòa giải phân cấp tranh chấp chất lượng";
      case 'admin-news':
        return "Admin / Đăng thông cáo nông nghiệp";
      case 'factory-orders':
        return "Nhà máy / Sổ tay theo dõi dỡ hàng";
      case 'factory-quality':
        return "Nhà máy / Thẩm định chỉ số KCS đóng bao";
      default:
        return "Hợp tác xã nông sản sạch";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans tracking-tight antialiased">
      
      {/* If logged in, show Layout frame with Sidebar and unified top stats breadcrumbs header */}
      {currentUser ? (
        <div id="agri-app-layout" className="flex h-screen overflow-hidden">
          
          <Sidebar
            currentView={currentView}
            setView={(view) => setCurrentView(view)}
            currentUser={currentUser}
            onLogout={handleLogout}
          />

          <div className="flex-grow flex flex-col min-w-0 h-full overflow-hidden">
            
            {/* Unified Top Header Bar */}
            <header className="h-20 bg-white border-b border-slate-205 flex items-center justify-between px-6 flex-shrink-0 select-none">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block leading-none">
                  {getViewTitleBreadcrumb()}
                </span>
                <h2 className="text-sm font-extrabold text-slate-800 leading-none">
                  {currentView === 'farmer-search' && selectedFarmerId !== null 
                    ? `Chi tiết nông trại #${selectedFarmerId}` 
                    : currentView === 'farmer-search' 
                      ? 'Khám phá ranh giới vùng nguyên liệu Sông Cửu Long' 
                      : currentView.startsWith('admin') 
                        ? 'Tổng hành dinh quản trị hành chính' 
                        : currentView.startsWith('factory') 
                          ? 'Đài quan sát chế biến đóng mẻ kho cảng' 
                          : 'Hệ thống Tra cứu & Liên thông bền vững'}
                </h2>
              </div>

              {/* Status Indicator */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-500">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Mạng Lưới Khả Dụng
                </div>
              </div>
            </header>

            {/* Dynamic Content Frame scroll area window viewport */}
            <div className="flex-grow overflow-y-auto relative">
              {renderCurrentView()}
            </div>

          </div>

        </div>
      ) : (
        /* Fullscreen authentication portal view window */
        <div id="full-auth-portal-wrapper" className="w-full min-h-screen bg-slate-50">
          {renderCurrentView()}
        </div>
      )}

      {/* Floating Dynamic Toasts Portal stack */}
      <Toast toasts={toasts} removeToast={removeToast} />

    </div>
  );
}
