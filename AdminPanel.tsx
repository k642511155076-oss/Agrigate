import React, { useState, useEffect } from 'react';
import { Users, AlertTriangle, FileText, Lock, Unlock, CheckSquare, Plus, Eye, Send, ShieldAlert, Check } from 'lucide-react';
import { Account, Dispute, NewsPost } from '../types';

interface AdminPanelProps {
  accounts: Account[];
  onToggleAccountLock: (id: number) => void;
  disputes: Dispute[];
  onResolveDispute: (id: string, resolution: string) => void;
  onPublishNews: (newsItem: NewsPost) => void;
  triggerToast: (text: string, type?: 'success' | 'warn' | 'error') => void;
  initialTab?: 'accounts' | 'disputes' | 'news';
}

export default function AdminPanel({
  accounts,
  onToggleAccountLock,
  disputes,
  onResolveDispute,
  onPublishNews,
  triggerToast,
  initialTab
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'accounts' | 'disputes' | 'news'>(initialTab || 'accounts');

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Fields for composing news
  const [newsTitle, setNewsTitle] = useState('');
  const [newsSummary, setNewsSummary] = useState('');
  const [newsCategory, setNewsCategory] = useState('Tiêu chuẩn xuất khẩu');
  const [newsParagraph1, setNewsParagraph1] = useState('');
  const [newsParagraph2, setNewsParagraph2] = useState('');
  const [newsAuthor, setNewsAuthor] = useState('Ban Quản Trị Hệ Thống');

  // Fields for resolving dispute modal
  const [activeDisputeResolveId, setActiveDisputeResolveId] = useState<string | null>(null);
  const [disputeResolutionText, setDisputeResolutionText] = useState('');

  const handleResolveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDisputeResolveId) return;
    if (!disputeResolutionText.trim()) {
      triggerToast('Bà con KCS vui lòng nêu rõ nguyên cớ phán xử mổ sẻ!', 'warn');
      return;
    }

    onResolveDispute(activeDisputeResolveId, `Admin phán quyết: ${disputeResolutionText}`);
    setActiveDisputeResolveId(null);
    setDisputeResolutionText('');
    triggerToast('Đã ban hành sắc lệnh phán xử tranh cấp hoàn tất!', 'success');
  };

  const handlePublishNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsTitle.trim() || !newsSummary.trim() || !newsParagraph1.trim()) {
      triggerToast('Vui lòng hoàn thiện tối thiểu tiêu đề, tóm lược và đoạn văn 1!', 'warn');
      return;
    }

    const newPost: NewsPost = {
      id: Math.floor(100 + Math.random() * 900),
      title: newsTitle,
      summary: newsSummary,
      content: [newsParagraph1, newsParagraph2].filter(Boolean),
      image: "https://images.unsplash.com/photo-1543132220-4bf3ec62657e?w=800&auto=format&fit=crop",
      tag: newsCategory,
      date: new Date().toISOString().split('T')[0],
      author: newsAuthor,
      views: 12
    };

    onPublishNews(newPost);
    
    // reset form fields
    setNewsTitle('');
    setNewsSummary('');
    setNewsParagraph1('');
    setNewsParagraph2('');
    
    triggerToast('Đã thông cáo phát hành tin lành mới lên trang báo chí nông trại thành công!', 'success');
  };

  return (
    <div id="view-admin-control" className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 select-none font-medium">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Upper admin banner title details */}
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-bold text-slate-100 flex items-center justify-center sm:justify-start gap-2">
              <ShieldAlert className="w-6 h-6 text-emerald-400" />
              Tổng Hành Dinh Quản Trị Hệ Thống (Admin Control)
            </h3>
            <p className="text-xs text-slate-400 font-semibold">
              Ký duyệt hồ sơ cá nông hộ, lập hội đồng phán xử tranh chấp hàng lột bao nát, soạn thảo bản tin thông cáo bách hóa.
            </p>
          </div>

          {/* Core admin sub tabs */}
          <div className="p-1 px-1.5 rounded-xl bg-slate-950 border border-slate-800 flex gap-1 flex-shrink-0">
            <button
              id="subtab-admin-accounts"
              onClick={() => setActiveTab('accounts')}
              className={`px-3 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${
                activeTab === 'accounts' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              Mục Tài Khoản ({accounts.length})
            </button>
            <button
              id="subtab-admin-disputes"
              onClick={() => setActiveTab('disputes')}
              className={`px-3 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${
                activeTab === 'disputes' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              Sự Tranh Chấp ({disputes.filter(d => d.status === 'pending').length} Chờ)
            </button>
            <button
              id="subtab-admin-news"
              onClick={() => setActiveTab('news')}
              className={`px-3 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${
                activeTab === 'news' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Đăng Thông Cáo
            </button>
          </div>
        </div>

        {/* 1. SUBSECTION TAB: MANAGE ACCOUNTS (20 elements) */}
        {activeTab === 'accounts' && (
          <div id="panel-admin-accounts" className="bg-white rounded-3xl border border-slate-105 shadow-sm overflow-hidden p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 select-none">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Users className="w-4.5 h-4.5 text-emerald-600" />
                Danh bạ đăng kiểm thành viên app (20 Tài Khoản Dữ Liệu)
              </h4>
              <span className="text-[10px] font-black uppercase text-slate-400 py-1 px-2.5 rounded-full bg-slate-50 border">
                Liên minh sản xuất Việt Nam
              </span>
            </div>

            {/* Structured Table listing accounts data */}
            <div className="overflow-x-auto rounded-2xl border border-slate-100 shadow-sm">
              <table id="accounts-admin-table" className="w-full text-xs text-left text-slate-650 min-w-[700px]">
                <thead className="bg-slate-50 uppercase text-[10px] font-bold text-slate-400 tracking-wider">
                  <tr>
                    <th scope="col" className="px-5 py-3">Danh xưng thành viên</th>
                    <th scope="col" className="px-5 py-3">Địa chỉ thư liên thoại</th>
                    <th scope="col" className="px-5 py-3">Vai trò</th>
                    <th scope="col" className="px-5 py-3">Gia nhập ngày</th>
                    <th scope="col" className="px-5 py-3">Khai báo năng suất</th>
                    <th scope="col" className="px-5 py-3 text-center">Tình trạng</th>
                    <th scope="col" className="px-5 py-3 text-center">Thực thi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
                  {accounts.map((user) => {
                    const isLocked = user.status === 'locked';
                    return (
                      <tr key={user.id} id={`tr-user-${user.id}`} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">
                              {user.role === 'admin' ? '⚙️' : user.role === 'factory' ? '🏭' : '🧑🌾'}
                            </span>
                            <div>
                              <p className="font-extrabold text-slate-800 leading-none">{user.name}</p>
                              <p className="text-[9px] text-slate-400 font-bold mt-1">MÃ ID: ACC-0{user.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-slate-500">
                          <p className="font-mono">{user.email}</p>
                          <p className="text-[10px] text-slate-450 mt-1">{user.phone}</p>
                        </td>
                        <td className="px-5 py-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                            user.role === 'admin' ? 'bg-red-50 text-red-700 border-red-250' :
                            user.role === 'factory' ? 'bg-amber-50 text-amber-700 border-amber-250' : 'bg-emerald-55 bg-emerald-50 text-emerald-800'
                          }`}>
                            {user.role.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-slate-500">{user.joinedDate}</td>
                        <td className="px-5 py-3 truncate max-w-[150px] text-[11px] text-slate-500" title={user.details}>
                          {user.details || "Chưa thiết lập cơ sở"}
                        </td>
                        <td className="px-5 py-3 text-center">
                          <span className={`px-2 py-0.5 inline-flex text-[9px] font-extrabold rounded-full ${
                            isLocked 
                              ? 'bg-red-50 border border-red-200 text-red-800' 
                              : 'bg-emerald-50 border border-emerald-250 text-emerald-800'
                          }`}>
                            {isLocked ? '🚫 LOCK' : '✓ KHẢ DỤNG'}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-center">
                          {user.role === 'admin' ? (
                            <span className="text-slate-400 font-bold text-[10px]">HỆ THỐNG</span>
                          ) : (
                            <button
                              id={`btn-toggle-lock-${user.id}`}
                              type="button"
                              onClick={() => {
                                const confirmAction = window.confirm(`Bạn có chắc chắn muốn ${isLocked ? 'KÍCH HOẠT LẠI' : 'KHÓA VĨNH VIỄN'} tài khoản của ${user.name}?`);
                                if (confirmAction) {
                                  onToggleAccountLock(user.id);
                                  triggerToast(`Đã ${isLocked ? 'MỞ KHÓA' : 'KHÓA'} thành viên ${user.name}!`, "success");
                                }
                              }}
                              className={`px-3 py-1 text-[10px] font-black rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1 mx-auto ${
                                isLocked 
                                  ? 'bg-emerald-55 bg-emerald-50 text-emerald-800 hover:bg-emerald-600 hover:text-white border' 
                                  : 'bg-red-50 text-red-800 hover:bg-red-650 hover:text-white border'
                              }`}
                            >
                              {isLocked ? (
                                <>
                                  <Unlock className="w-3 h-3" />
                                  Mở khóa
                                </>
                              ) : (
                                <>
                                  <Lock className="w-3 h-3" />
                                  Khóa ví
                                </>
                              )}
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 2. SUBSECTION TAB: MANAGE DISPUTES (6 Conflicts) */}
        {activeTab === 'disputes' && (
          <div id="panel-admin-disputes" className="space-y-4">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider pl-1 select-none">
              Hòa giải tranh chấp phân cấp chất lượng nông sản (6 Vụ việc)
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {disputes.map((dsp) => {
                const isResolved = dsp.status === 'resolved';
                return (
                  <div
                    key={dsp.id}
                    id={`dispute-card-admin-${dsp.id}`}
                    className="p-5.5 bg-white border border-slate-100 rounded-2xl shadow-sm space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      {/* dispute head lines */}
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-extrabold text-slate-800 text-sm">{dsp.id} • ĐƠN: {dsp.orderId}</span>
                        <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full ${
                          isResolved 
                            ? 'bg-emerald-50 text-emerald-850 border border-emerald-200' 
                            : 'bg-rose-50 text-rose-800 border-red-200'
                        }`}>
                          {isResolved ? '✓ ĐÃ PHÁN XỬ' : '⚠️ CHỜ HÒA GIẢI'}
                        </span>
                      </div>

                      <div className="p-3 bg-red-50/50 rounded-xl border border-red-50 text-xs text-slate-700 font-semibold space-y-1">
                        <p>🧑🌾 Nhà Nông: <strong>{dsp.farmerName}</strong></p>
                        <p>🏭 Thương Lái: <strong>{dsp.factoryName}</strong></p>
                        <p>🚨 Nguyên đơn phát đơn: <strong className="uppercase text-rose-700">{dsp.complainant === 'farmer' ? 'NHÀ NÔNG' : 'NHÀ MÁY'}</strong></p>
                      </div>

                      <div className="text-xs">
                        <span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px] mb-0.5">Lý do cốt cớ khiếu nại:</span>
                        <p className="text-slate-705 italic">"{dsp.reason}"</p>
                      </div>

                      {/* Financial specs */}
                      <div className="flex justify-between items-center py-2 border-t border-b border-slate-100 text-xs">
                        <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Tiền bảo lưu tranh tối:</span>
                        <span className="font-bold text-rose-600 text-sm">{dsp.amount.toLocaleString('vi-VN')} đ 💸</span>
                      </div>

                      {/* Display Judgment Resolution */}
                      {isResolved && dsp.resolution && (
                        <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-155 text-xs text-emerald-990 font-bold">
                          {dsp.resolution}
                        </div>
                      )}
                    </div>

                    {/* Actions button resolve */}
                    {!isResolved && (
                      <button
                        id={`btn-open-resolve-${dsp.id}`}
                        type="button"
                        onClick={() => {
                          setActiveDisputeResolveId(dsp.id);
                          setDisputeResolutionText(`Khấu trừ ${dsp.amount.toLocaleString()}đ chuyển bồi hoàn cho bên bị thiệt hại.`);
                        }}
                        className="w-full py-2 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1 border border-emerald-555"
                      >
                        <CheckSquare className="w-3.5 h-3.5" />
                        Soạn văn đề phán xử sự vụ
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. SUBSECTION TAB: MANAGE NEWS WRITER (Post Publisher) */}
        {activeTab === 'news' && (
          <div id="panel-admin-news" className="bg-white rounded-3xl border border-slate-105 shadow-sm p-6 space-y-4 max-w-2xl mx-auto">
            <div className="border-b border-slate-100 pb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              <h4 className="text-sm font-extrabold uppercase tracking-widest text-slate-700">
                Lập thông cáo nông sản bách khoa thư mới
              </h4>
            </div>

            <form onSubmit={handlePublishNewsSubmit} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">Tiêu đề bài viết bản tin *</label>
                <input
                  type="text"
                  placeholder="Ví dụ: Quy định mới nhất về mã số vùng trồng xoài năm 2026..."
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-205 rounded-xl text-xs font-semibold block bg-white text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">Tag phân cấp thư mục</label>
                  <select
                    value={newsCategory}
                    onChange={(e) => setNewsCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-205 rounded-xl text-xs font-bold bg-white"
                  >
                    <option value="Tiêu chuẩn xuất khẩu">Tiêu chuẩn xuất khẩu</option>
                    <option value="Biến động thị trường">Biến động thị trường</option>
                    <option value="Thị trường thế giới">Thị trường thế giới</option>
                    <option value="Kỹ thuật nông nghiệp">Kỹ thuật nông nghiệp</option>
                    <option value="Chuyển đổi số">Chuyển đổi số</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">Ban biên tập đại diện</label>
                  <input
                    type="text"
                    value={newsAuthor}
                    onChange={(e) => setNewsAuthor(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-205 rounded-xl text-xs font-semibold block bg-white text-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">Đoạn tóm gọn trích lục *</label>
                <textarea
                  rows={2}
                  placeholder="Bà con tóm lược súc tích 2-3 câu ngắn chứa mấu chốt sự vụ của tin tức..."
                  value={newsSummary}
                  onChange={(e) => setNewsSummary(e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-800 border border-slate-205 rounded-xl block bg-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">Đoạn văn chi tiết 1 *</label>
                <textarea
                  rows={3}
                  placeholder="Nội dung chuyên sâu đoạn một..."
                  value={newsParagraph1}
                  onChange={(e) => setNewsParagraph1(e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-800 border border-slate-205 rounded-xl block bg-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1 font-sans">Đoạn văn chi tiết 2 (Tùy chọn)</label>
                <textarea
                  rows={2}
                  placeholder="Nội dung bồi đệm bách khoa đoạn hai..."
                  value={newsParagraph2}
                  onChange={(e) => setNewsParagraph2(e.target.value)}
                  className="w-full px-3 py-2 text-xs text-slate-800 border border-slate-205 rounded-xl block bg-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-50 flex justify-end">
                <button
                  id="btn-news-submit"
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-md border border-emerald-555 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  PHÁT HÀNH BẢN TIN
                </button>
              </div>

            </form>
          </div>
        )}

      </div>

      {/* DISPUTE JUDGEMENT DECISION POP WINDOW MODAL OVERLAY */}
      {activeDisputeResolveId && (
        <div id="resolve-dispute-modal-backdrop" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 select-none">
          <div id="resolve-dispute-modal" className="w-full max-w-md bg-white rounded-3xl border border-slate-100 shadow-2xl p-6 relative font-medium">
            
            <h4 className="text-base font-extrabold text-slate-805 tracking-tight flex items-center gap-1.5 mb-3">
              ⚖️ Ban hành phán quyết sự án: {activeDisputeResolveId}
            </h4>

            <form onSubmit={handleResolveSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-450 uppercase tracking-widest mb-1">
                  Đề xuất chiêu thức hòa giải tối hậu *
                </label>
                <textarea
                  id="textarea-court-verdict"
                  rows={4}
                  value={disputeResolutionText}
                  onChange={(e) => setDisputeResolutionText(e.target.value)}
                  placeholder="Phân chia tiền ký quỹ hoàn dỡ ra sao, lỗi bên nào gánh chịu dứt điểm nọc nọc..."
                  className="w-full p-3 text-xs text-slate-800 border border-slate-205 rounded-xl block bg-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-slate-105 justify-end">
                <button
                  id="btn-court-cancel"
                  type="button"
                  onClick={() => setActiveDisputeResolveId(null)}
                  className="px-3 py-2 rounded-xl border border-slate-205 text-xs font-bold text-slate-500 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Thôi bỏ
                </button>
                <button
                  id="btn-court-publish"
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 border border-emerald-555 cursor-pointer shadow-md"
                >
                  <Check className="w-3.5 h-3.5" />
                  KÝ DUYỆT BAN HÀNH
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
