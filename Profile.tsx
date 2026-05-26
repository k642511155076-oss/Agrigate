import React, { useState } from 'react';
import { User, Shield, Phone, Mail, Award, MapPin, Save, Landmark, HelpCircle } from 'lucide-react';
import { Account } from '../types';

interface ProfileProps {
  currentUser: Account;
  onUpdateProfile: (updated: Account) => void;
  triggerToast: (text: string, type?: 'success' | 'warn' | 'error') => void;
}

export default function Profile({ currentUser, onUpdateProfile, triggerToast }: ProfileProps) {
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [details, setDetails] = useState(currentUser.details || '');
  
  // Custom mock farming fields
  const [certVietGAP, setCertVietGAP] = useState(true);
  const [certGlobalGAP, setCertGlobalGAP] = useState(false);
  const [certOrganic, setCertOrganic] = useState(false);
  const [harvestAddress, setHarvestAddress] = useState('Thới Lai, Cần Thơ');

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      triggerToast('Vui lòng không để trống các trường họ tên, email hay SĐT!', 'warn');
      return;
    }

    const updatedAccount: Account = {
      ...currentUser,
      name,
      email,
      phone,
      details: details || `Canh tác tại: ${harvestAddress}`
    };

    onUpdateProfile(updatedAccount);
    triggerToast('Đã lưu cấu hình hồ sơ cá nhân thành công!', 'success');
  };

  const currentRoleName = currentUser.role === 'admin' ? '⚙️ Quản Trị Hệ Thống' :
                          currentUser.role === 'factory' ? '🏭 Nhà Máy / Thương Lái' : '🧑🌾 Nông Hộ Canh Tác';

  return (
    <div id="view-profile-page" className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 select-none">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Profile Card Header Title */}
        <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center gap-5 select-none relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl" />
          <img 
            src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${currentUser.name}`}
            alt={currentUser.name} 
            className="w-20 h-20 rounded-2xl bg-slate-100 border-2 border-slate-50 Shadow object-cover" 
          />
          <div className="text-center sm:text-left space-y-1 flex-grow">
            <span className="px-2.5 py-0.5 text-[9px] font-extrabold rounded-md bg-emerald-55 text-emerald-800 border border-emerald-200 uppercase tracking-widest bg-emerald-50">
              {currentRoleName}
            </span>
            <h3 className="text-xl font-extrabold text-slate-805 tracking-tight">{name}</h3>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              Khởi tạo tài khoản: {currentUser.joinedDate} • Trạng thái: {currentUser.status.toUpperCase()}
            </p>
          </div>
        </div>

        {/* Form edits cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* LEFT COLUMN: Read-only credential specifications (1 block) */}
          <div className="md:col-span-1 space-y-4">
            <div className="bg-slate-900 text-white rounded-3xl border p-5 space-y-4 shadow-sm border-slate-850">
              <h4 className="text-xs font-black uppercase tracking-wider text-emerald-400">Chứng thư bảo mật app</h4>
              
              <div className="space-y-3.5 text-xs font-medium">
                <div>
                  <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Độ tin cậy:</span>
                  <span className="font-bold text-slate-100">Cấp bậc 3 • Đã xác thực sinh trắc</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Địa chỉ IP ID:</span>
                  <span className="font-mono text-slate-350">172.22.40.10</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Hạn đăng kiểm:</span>
                  <span className="font-bold text-emerald-400">Vô thời hạn (Vĩnh viễn)</span>
                </div>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 text-[10px] text-slate-400 font-semibold leading-relaxed">
                Khi cần thay đổi sang số Căn Cước Công Dân (CCCD/CMND) mới hơn, vui lòng dọn hồ sơ gửi ban nạp hòa giải của Admin.
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive forms edit submit (2 blocks) */}
          <div className="md:col-span-2 bg-white rounded-3xl border border-slate-105 p-6 shadow-sm space-y-5">
            <div className="border-b border-slate-100 pb-3 flex items-center gap-2">
              <User className="w-5 h-5 text-emerald-600" />
              <h4 className="text-sm font-extrabold uppercase tracking-widest text-slate-700">Chi tiết thông tin liên hệ</h4>
            </div>

            <form onSubmit={handleSaveSubmit} className="space-y-4 text-xs font-semibold">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">Họ và tên *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium bg-white text-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">Số điện thoại di động *</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium bg-white text-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">Địa chỉ hòm thư điện tử *</label>
                <input
                  type="email"
                  value={email}
                  disabled
                  title="Không thể đổi email demo"
                  className="w-full px-3 py-2 border border-slate-100 text-slate-400 bg-slate-50 rounded-xl text-xs font-medium cursor-not-allowed"
                />
                <span className="block text-[10px] text-slate-400 mt-1 pl-0.5">Địa chỉ email là cố định làm mốc để xác minh tài khoản demo.</span>
              </div>

              {/* Conditional options shown to farmers */}
              {currentUser.role === 'farmer' && (
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-3.5">
                  <h5 className="text-xs font-black uppercase tracking-wider text-slate-650 flex items-center gap-1">
                    <Award className="w-4 h-4 text-emerald-600" />
                    Khai báo quy trình canh tác
                  </h5>

                  <div>
                    <label className="block text-slate-400 font-bold tracking-wide text-[10px] uppercase mb-1">Tọa độ vùng rẫy / Vườn nhà nông</label>
                    <input
                      type="text"
                      value={harvestAddress}
                      onChange={(e) => setHarvestAddress(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium bg-white text-slate-800 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  {/* Cert checklists */}
                  <div className="space-y-2">
                    <span className="block text-[10px] text-slate-400 uppercase font-black tracking-wider">Nêu các chứng từ đạt kiểm hữu hiệu:</span>
                    
                    <div className="flex gap-2">
                      <button
                        type="button"
                        id="toggle-p-vietgap"
                        onClick={() => setCertVietGAP(!certVietGAP)}
                        className={`px-3 py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors ${
                          certVietGAP ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        🏅 VietGAP ({certVietGAP ? 'CÓ' : 'KHÔNG'})
                      </button>

                      <button
                        type="button"
                        id="toggle-p-globalgap"
                        onClick={() => setCertGlobalGAP(!certGlobalGAP)}
                        className={`px-3 py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors ${
                          certGlobalGAP ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        🏅 GlobalGAP ({certGlobalGAP ? 'CÓ' : 'KHÔNG'})
                      </button>

                      <button
                        type="button"
                        id="toggle-p-organic"
                        onClick={() => setCertOrganic(!certOrganic)}
                        className={`px-3 py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors ${
                          certOrganic ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        ☘️ Organic ({certOrganic ? 'CÓ' : 'KHÔNG'})
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Rich bio descriptive block */}
              <div>
                <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">Mô tả tiểu sử tóm tắt cơ ngơi</label>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Giới thiệu đôi nét truyền thống làm ruộng vườn, bãi sấy thóc hoặc thương lái thu gom của quý vị..."
                  className="w-full px-3 py-2.5 border border-slate-200 text-slate-800 rounded-xl text-xs font-medium focus:outline-none focus:border-emerald-500 bg-white"
                />
              </div>

              <div className="pt-3 border-t border-slate-50 flex justify-end">
                <button
                  id="btn-save-profile"
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-md border border-emerald-555 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  CẬP NHẬT HỒ SƠ
                </button>
              </div>

            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
