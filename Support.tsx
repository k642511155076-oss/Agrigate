import React, { useState } from 'react';
import { HelpCircle, MessageSquarePlus, ChevronDown, ChevronUp, Mail, Phone, Clock, FileCheck, Send, BookmarkCheck } from 'lucide-react';
import { FAQ } from '../types';

interface SupportProps {
  faqList: FAQ[];
  triggerToast: (text: string, type?: 'success' | 'warn' | 'error') => void;
}

export interface SupportTicket {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  date: string;
  status: 'pending' | 'answered';
}

export default function Support({ faqList, triggerToast }: SupportProps) {
  // Configured states
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Đóng gói & Phân cấp chất lượng');
  const [message, setMessage] = useState('');

  // Submitted ticket lists inside client memory
  const [ticketsList, setTicketsList] = useState<SupportTicket[]>([
    {
      id: "TKT-8451",
      fullName: "Nguyễn Văn An",
      email: "farmer@demo.vn",
      phone: "0909123456",
      topic: "Đăng ký mã vùng trồng xuất khẩu sầu riêng",
      message: "Hợp tác xã đã có đầy đủ hồ sơ gửi kiểm duyệt ranh giới đất đỏ đất sỏi, nhờ ban quản lý tư vấn cử chuyên viên kết nạp đối chiếu thực địa.",
      date: "2026-05-24",
      status: "answered"
    }
  ]);

  const [activeTab, setActiveTab] = useState<'faq' | 'ticket'>('faq');

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      triggerToast('Vui lòng hoàn thành mọi trường đánh dấu sao đỏ (*)', 'warn');
      return;
    }

    const newTicket: SupportTicket = {
      id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName,
      email,
      phone,
      topic,
      message,
      date: new Date().toISOString().split('T')[0],
      status: 'pending'
    };

    setTicketsList((prev) => [newTicket, ...prev]);
    setFullName('');
    setEmail('');
    setPhone('');
    setMessage('');
    
    triggerToast('Đã phát hành phiếu hỗ trợ thành công. Đội trung hòa đang phân tích nội dung vụ việc!', 'success');
  };

  return (
    <div id="view-support" className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 select-none">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Support welcome banners */}
        <div className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm text-center space-y-3 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl" />
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl" />

          <div className="inline-flex w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 items-center justify-center text-xl text-emerald-600">
            🙋
          </div>
          <h2 id="support-heading" className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight">
            Liên hệ Hỗ trợ & Giải đáp thắc mắc
          </h2>
          <p className="text-xs text-slate-400 font-semibold max-w-lg mx-auto">
            Hòa giải tranh chấp, tư vấn thủ tục VietGAP/GlobalGAP, chỉ dẫn bốc dỡ xe và liên thông đăng ký mã vùng trồng xuất khẩu sầu riêng, gạo.
          </p>

          {/* Tab selector */}
          <div className="pt-4 flex justify-center gap-2">
            <button
              id="btn-tab-faq"
              type="button"
              onClick={() => setActiveTab('faq')}
              className={`px-4.5 py-2.5 text-xs font-extrabold rounded-lg border-2 transition-all cursor-pointer ${
                activeTab === 'faq'
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-md'
                  : 'bg-white border-slate-205 text-slate-600 hover:bg-slate-100'
              }`}
            >
              📖 Thư viện 10 Câu FAQ Trả Lời
            </button>
            <button
              id="btn-tab-ticket"
              type="button"
              onClick={() => setActiveTab('ticket')}
              className={`px-4.5 py-2.5 text-xs font-extrabold rounded-lg border-2 transition-all cursor-pointer ${
                activeTab === 'ticket'
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-md'
                  : 'bg-white border-slate-205 text-slate-600 hover:bg-slate-100'
              }`}
            >
              ✏️ Nộp phiếu Yêu Cầu Hỗ Trợ
            </button>
          </div>
        </div>

        {/* Tab content 1: FAQ accordions list */}
        {activeTab === 'faq' && (
          <div id="faq-accordions" className="space-y-3">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider pl-1 font-sans">
              Thắc mắc thường gặp của Nông Hộ • Nhà máy
            </h4>
            
            <div className="space-y-3">
              {faqList.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    id={`faq-item-${index}`}
                    className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm transition-all"
                  >
                    <button
                      id={`faq-btn-${index}`}
                      type="button"
                      onClick={() => handleToggleFaq(index)}
                      className="w-full text-left p-5 flex justify-between items-center gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-extrabold text-slate-800 leading-snug">
                        {faq.question}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      )}
                    </button>
                    
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-sm text-slate-650 leading-relaxed font-semibold border-t border-slate-50">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab content 2: Support tickets form */}
        {activeTab === 'ticket' && (
          <div id="support-ticket-views" className="grid grid-cols-1 md:grid-cols-5 gap-6">
            
            {/* Left columns submit form block */}
            <div className="md:col-span-3 bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4">
              <div className="border-b border-slate-100 pb-3 flex items-center gap-2">
                <MessageSquarePlus className="w-5 h-5 text-emerald-600" />
                <h4 className="text-sm font-extrabold uppercase tracking-widest text-slate-700">Gửi phiếu vụ việc KCS mới</h4>
              </div>

              <form onSubmit={handleTicketSubmit} className="space-y-4 text-xs font-semibold">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">Họ và tên *</label>
                    <input
                      id="ticket-fullname"
                      type="text"
                      placeholder="Người cần hỗ trợ"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-205 rounded-xl block bg-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">Số điện thoại *</label>
                    <input
                      id="ticket-phone"
                      type="text"
                      placeholder="SĐT liên hệ trực tiếp"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-205 rounded-xl block bg-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">Địa chỉ Email *</label>
                  <input
                    id="ticket-email"
                    type="email"
                    placeholder="mail@demo.vn"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-205 rounded-xl block bg-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">Chủ đề mong muốn cần giải quyết</label>
                  <select
                    id="ticket-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-250 bg-white font-bold rounded-xl"
                  >
                    <option value="Đóng gói & Phân cấp chất lượng">🌾 Đóng gói & Phân cấp chất lượng</option>
                    <option value="Quy chuẩn đăng ký mã vùng trồng (PUC)">🏅 Quy chuẩn đăng ký mã vùng trồng (PUC)</option>
                    <option value="Hòa giải khiếu nại tranh chấp dỡ hàng">⚖️ Hòa giải khiếu nại tranh chấp dỡ hàng</option>
                    <option value="Ký quỹ & Rút thanh khoản ngân hàng">💳 Ký quỹ & Rút thanh khoản ngân hàng</option>
                    <option value="Khác">💡 Vụ việc phát sinh khác</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-500 font-bold uppercase tracking-wider mb-1">Hàm ý mô tả sự vụ chi tiết *</label>
                  <textarea
                    id="ticket-message"
                    rows={4}
                    placeholder="Mô tả cụ thể sự việc rách tai hay hỏng dập nát, khối lượng bao sọt bị nhũng dập để admin có cơ sở liên hệ xử trí..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs text-slate-800 border border-slate-205 rounded-xl block bg-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <button
                  id="btn-ticket-submit"
                  type="submit"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer flex items-center justify-center gap-1.5 border border-emerald-555"
                >
                  <Send className="w-3.5 h-3.5" />
                  GỬI PHIẾU HỖ TRỢ
                </button>
              </form>
            </div>

            {/* Right columns listing published issues logs within local storage memory */}
            <div className="md:col-span-2 space-y-4">
              <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">
                Lịch sử xử lý sự vụ
              </h5>

              <div className="space-y-3">
                {ticketsList.map((ticket) => (
                  <div
                    key={ticket.id}
                    id={`ticket-log-${ticket.id}`}
                    className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-2 text-xs font-medium"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-extrabold text-slate-800">{ticket.id}</span>
                      <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full ${
                        ticket.status === 'answered'
                          ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                          : 'bg-amber-50 border border-amber-200 text-amber-800'
                      }`}>
                        {ticket.status === 'answered' ? '✓ Đã giải đáp' : '⏳ Chờ phản hồi'}
                      </span>
                    </div>

                    <div>
                      <span className="block text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-0.5">Vấn đề:</span>
                      <p className="font-bold text-slate-700">{ticket.topic}</p>
                    </div>

                    <p className="text-slate-500 italic">
                      "{ticket.message}"
                    </p>

                    <div className="pt-1.5 border-t border-slate-50 text-[10px] font-bold text-slate-400 flex justify-between items-center">
                      <span>Người gửi: {ticket.fullName}</span>
                      <span>{ticket.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
