import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Mail, Phone, ShoppingBag, ArrowRight } from 'lucide-react';
import { Account } from '../types';

interface LoginProps {
  onLogin: (email: string, roleName: 'farmer' | 'factory' | 'admin') => void;
  onNavigateToRegister: () => void;
  triggerToast: (text: string, type?: 'success' | 'warn' | 'error') => void;
}

export default function Login({ onLogin, onNavigateToRegister, triggerToast }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Field errors for validation
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const tempErrors: { email?: string; password?: string } = {};
    if (!email) {
      tempErrors.email = 'Vui lòng nhập email hoặc số điện thoại của bạn';
    } else if (email.includes('@') && !/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Email không hợp lệ (Ví dụ: farmer@demo.vn)';
    }
    
    if (!password) {
      tempErrors.password = 'Vui lòng nhập mật khẩu';
    } else if (password.length < 6) {
      tempErrors.password = 'Mật khẩu phải chứa ít nhất 6 ký tự';
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      triggerToast('Vui lòng hoàn thành form đăng nhập một cách chính xác', 'warn');
      return;
    }

    // Checking exact demo credentials
    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail === 'farmer@demo.vn' && password === '123456') {
      onLogin('farmer@demo.vn', 'farmer');
    } else if (cleanEmail === 'factory@demo.vn' && password === '123456') {
      onLogin('factory@demo.vn', 'factory');
    } else if (cleanEmail === 'admin@demo.vn' && password === '123456') {
      onLogin('admin@demo.vn', 'admin');
    } else {
      triggerToast('Tài khoản hoặc mật khẩu không chính xác. Hãy nhấp chọn các tài khoản có sẵn để trải nghiệm nhanh!', 'error');
    }
  };

  const handleDemoClick = (demoEmail: string, role: 'farmer' | 'factory' | 'admin') => {
    setEmail(demoEmail);
    setPassword('123456');
    setErrors({});
    triggerToast(`Đã tự động điền thông tin demo: ${role.toUpperCase()}`, 'success');
  };

  return (
    <div id="login-fullscreen" className="min-h-screen bg-gradient-to-br from-emerald-900 via-green-800 to-emerald-950 flex flex-col justify-center items-center p-6 select-none relative overflow-hidden">
      
      {/* Background Decorative Circles */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] rounded-full bg-green-400/10 blur-3xl pointer-events-none" />

      {/* Brand Launcher Logo */}
      <div className="text-center mb-8 z-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-xl shadow-green-950/40 mb-3 border border-emerald-100">
          <span className="text-4xl">🌾</span>
        </div>
        <h2 id="login-welcome-title" className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Nông Sản Sạch
        </h2>
        <p className="text-sm font-semibold text-emerald-200 mt-1 italic tracking-wide">
          Kết Nối Bền Vững - Bản đồ Canh Tác Nông Nghiệp Việt Nam
        </p>
      </div>

      {/* Login Card */}
      <div id="login-auth-card" className="w-full max-w-md bg-white rounded-2xl border border-slate-100 shadow-2xl p-8 z-10 relative overflow-hidden">
        <h3 className="text-xl font-bold text-slate-800 tracking-tight text-center mb-6">
          ĐĂNG NHẬP HỆ THỐNG
        </h3>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email / SĐT Input */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
              Email hoặc Số điện thoại *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                id="input-login-email"
                type="text"
                placeholder="Nhập email (ví dụ: farmer@demo.vn)"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                className={`block w-full pl-10 pr-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-base transition-all ${
                  errors.email 
                    ? 'border-red-500 focus:ring-red-200' 
                    : 'border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 text-slate-800'
                }`}
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs font-semibold text-red-500 pl-1">{errors.email}</p>
            )}
          </div>

          {/* Password Input */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">
                Mật khẩu *
              </label>
              <button
                type="button"
                id="btn-forgot-password"
                onClick={() => triggerToast('Chức năng cấp lặp lại mật khẩu hiện chưa mở. Vui lòng đăng nhập bằng tài khoản Demo để nghiệm thu ngay!', 'warn')}
                className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 cursor-pointer"
              >
                Quên mật khẩu?
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                id="input-login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Nhập mật khẩu 6 kí tự (123456)"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                }}
                className={`block w-full pl-10 pr-10 py-3 rounded-xl text-sm border focus:outline-none focus:ring-base transition-all ${
                  errors.password 
                    ? 'border-red-500 focus:ring-red-200' 
                    : 'border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 text-slate-800'
                }`}
              />
              <button
                type="button"
                id="btn-toggle-show-password"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs font-semibold text-red-500 pl-1">{errors.password}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            id="btn-login-submit"
            type="submit"
            className="w-full py-3 px-4 rounded-xl text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/10 transition-all flex items-center justify-center gap-2 cursor-pointer border border-emerald-550"
          >
            ĐĂNG NHẬP
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center justify-between text-xs text-slate-400 font-medium">
          <div className="h-px bg-slate-100 flex-grow" />
          <span className="px-3 uppercase tracking-wider text-[10px] font-bold">Hoặc truy cập nhanh</span>
          <div className="h-px bg-slate-100 flex-grow" />
        </div>

        {/* Quick Login Demos Container */}
        <div id="login-demo-actions" className="grid grid-cols-3 gap-2.5">
          <button
            id="btn-demo-farmer"
            type="button"
            onClick={() => handleDemoClick('farmer@demo.vn', 'farmer')}
            className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-emerald-50 hover:border-emerald-200 transition-all text-center cursor-pointer"
          >
            <span className="text-xl">🧑🌾</span>
            <span className="text-[10px] font-bold text-slate-700 leading-none">Nông Dân</span>
            <span className="text-[8px] text-slate-400 leading-none">farmer@</span>
          </button>

          <button
            id="btn-demo-factory"
            type="button"
            onClick={() => handleDemoClick('factory@demo.vn', 'factory')}
            className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-emerald-50 hover:border-emerald-200 transition-all text-center cursor-pointer"
          >
            <span className="text-xl">🏭</span>
            <span className="text-[10px] font-bold text-slate-700 leading-none">Nhà Máy</span>
            <span className="text-[8px] text-slate-400 leading-none">factory@</span>
          </button>

          <button
            id="btn-demo-admin"
            type="button"
            onClick={() => handleDemoClick('admin@demo.vn', 'admin')}
            className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-emerald-50 hover:border-emerald-200 transition-all text-center cursor-pointer"
          >
            <span className="text-xl">⚙️</span>
            <span className="text-[10px] font-bold text-slate-700 leading-none">Quản Trị</span>
            <span className="text-[8px] text-slate-400 leading-none">admin@</span>
          </button>
        </div>

        {/* Footer Area */}
        <div className="mt-8 text-center">
          <button
            id="btn-go-to-register"
            onClick={onNavigateToRegister}
            className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 hover:underline cursor-pointer"
          >
            Chưa có tài khoản? Đăng ký ngay nét wizard 4 bước →
          </button>
        </div>
      </div>
    </div>
  );
}
