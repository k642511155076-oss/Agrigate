import { useState, useEffect } from 'react';
import { ShoppingBag, CheckSquare, Search, ClipboardList, Printer, ShieldCheck, HelpCircle, Truck, RefreshCw } from 'lucide-react';
import { Order, QualityChecklistItem } from '../types';
import { MOCK_QUALITY_CHECKLIST_TEMPLATE } from '../data';

interface FactoryPanelProps {
  orders: Order[];
  onUpdateOrderStatus: (id: string, step: number, status: Order['status'], progress: number) => void;
  triggerToast: (text: string, type?: 'success' | 'warn' | 'error') => void;
  initialTab?: 'orders' | 'quality';
}

export default function FactoryPanel({ orders, onUpdateOrderStatus, triggerToast, initialTab }: FactoryPanelProps) {
  const [activeTab, setActiveTab] = useState<'orders' | 'quality'>(initialTab || 'orders');

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);
  const [orderSearchText, setOrderSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('Tất cả');

  // Interactive 20 quality items check state
  const [evaluationItems, setEvaluationItems] = useState<QualityChecklistItem[]>(MOCK_QUALITY_CHECKLIST_TEMPLATE);
  const [batchId, setBatchId] = useState('BCH-2026-6701');
  const [productType, setProductType] = useState('Gạo nàng thơm - Chợ Đào');

  // Dynamic calculations of quality scoring metrics
  const passedCount = evaluationItems.filter(item => item.checked).length;
  const scorePercent = Math.round((passedCount / evaluationItems.length) * 100);

  const handleToggleQualityItem = (id: string) => {
    setEvaluationItems(prev => 
      prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item)
    );
  };

  const handlePrintCertificate = () => {
    triggerToast(`Đang trích xuất tệp hóa đơn, căn chỉnh biểu đồ chứng thư nông sản mã lô ${batchId}...`, "success");
    
    setTimeout(() => {
      // Create text blob download representing KCS printout
      const contents = `PHIẾU ĐÁNH GIÁ CHẤT LƯỢNG KCS NÔNG SẢN LIÊN THÔNG\n` +
                       `Mã số lô hàng: ${batchId}\n` +
                       `Chủng loại giống: ${productType}\n` +
                       `Ngày kiểm thử: ${new Date().toISOString().split('T')[0]}\n` +
                       `Tỷ lệ vượt chỉ tiêu đạt chuẩn: ${scorePercent}% (${passedCount}/20 chỉ mục đạt)\n\n` +
                       `Kết luận phân hạng: ${scorePercent >= 85 ? 'HẠNG ƯU (Đủ chuẩn xuất khẩu Âu Mỹ)' : 'HẠNG CHỢ (Tiêu thụ nội địa)'}\n\n` +
                       `Các chỉ mục đã đạt đạt yêu cầu lý sinh hóa phẩm:\n` +
                       evaluationItems.filter(i => i.checked).map(i => ` - [X] [${i.category}] ${i.text}`).join('\n') +
                       `\n\nPhát hành tự động bởi App Nông Sản Sạch – Kết Nối Bền Vững.`;

      const blob = new Blob([contents], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `chung-nhan-kcs-batch-${batchId}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      triggerToast(`Đã xuất và tải về mẫu chứng chỉ KCS của lô ${batchId}!`, "success");
    }, 1200);
  };

  const handleUpdateNextStep = (order: Order) => {
    let nextStep = order.trackingStep + 1;
    let nextStatus = order.status;
    let nextProgress = order.progressPercent + 25;

    if (nextStep === 2) {
      nextStatus = 'processing';
      nextProgress = 30;
      triggerToast(`Đã xác nhận đơn hàng mẫu ${order.id}! Đóng bao rơm bắt đầu bốc dỡ`, 'success');
    } else if (nextStep === 3) {
      nextStatus = 'shipping';
      nextProgress = 60;
      triggerToast(`Đội xe tải đang lăn bánh vận tải đơn ${order.id}! Theo dõi radar vệ tinh.`, 'success');
    } else if (nextStep === 4) {
      nextStatus = 'completed';
      nextProgress = 100;
      triggerToast(`Đơn ${order.id} bàn giao kho dỡ hoàn tất! Sẵn sàng giải ngân ký quỹ`, 'success');
    } else {
      triggerToast(`Đơn hàng đã hoàn tất toàn quy trình giao thương.`, 'warn');
      return;
    }

    onUpdateOrderStatus(order.id, nextStep, nextStatus, nextProgress);
  };

  // Filter accounts orders
  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.farmerName.toLowerCase().includes(orderSearchText.toLowerCase()) ||
                          o.productName.toLowerCase().includes(orderSearchText.toLowerCase()) ||
                          o.id.toLowerCase().includes(orderSearchText.toLowerCase());

    const matchesStatus = filterStatus === 'Tất cả' || 
                          (filterStatus === 'Mới' && o.status === 'pending') ||
                          (filterStatus === 'Đang vận tải' && o.status === 'shipping') ||
                          (filterStatus === 'Hoàn tất' && o.status === 'completed');

    return matchesSearch && matchesStatus;
  });

  return (
    <div id="view-factory-ops" className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 select-none font-medium">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Upper Factory Welcome and top sub-tabs */}
        <div className="p-6 bg-emerald-900 border border-emerald-800 rounded-3xl text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-extrabold text-slate-100 flex items-center justify-center sm:justify-start gap-2 select-none">
              <ClipboardList className="w-5.5 h-5.5 text-emerald-300 animate-pulse" />
              Tổng Kho & Cảng KCS Thu Mua
            </h3>
            <p className="text-xs text-slate-205 font-semibold">
              Tra cứu sọt gạo đóng bao dỡ dọn đơn đặt sắm liên thông, quản định quy chuẩn KCS rà soát vòi xả dư lượng.
            </p>
          </div>

          <div className="p-1 px-1.5 rounded-xl bg-emerald-950 border border-emerald-850 flex gap-1 flex-shrink-0 select-none">
            <button
              id="subtab-factory-orders"
              onClick={() => setActiveTab('orders')}
              className={`px-3 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${
                activeTab === 'orders' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Đơn thu mua ({filteredOrders.length})
            </button>
            <button
              id="subtab-factory-quality"
              onClick={() => setActiveTab('quality')}
              className={`px-3 py-2 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${
                activeTab === 'quality' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <CheckSquare className="w-3.5 h-3.5" />
              Thẩm Định KCS (20 Chỉ Mục)
            </button>
          </div>
        </div>

        {/* 1. SUBSECTION TAB: SÉT ORDER REGISTERS */}
        {activeTab === 'orders' && (
          <div id="panel-factory-orders" className="space-y-4">
            
            {/* Search filter bars */}
            <div className="p-5 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-3.5">
              <div className="relative flex-grow text-xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </div>
                <input
                  id="search-factory-orders-input"
                  type="text"
                  placeholder="Tìm theo mã đơn hàng, sản vật hay chủ nông trại..."
                  value={orderSearchText}
                  onChange={(e) => setOrderSearchText(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-slate-200 text-slate-800 rounded-xl focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Status selectors list */}
              <div className="flex gap-2 text-xs">
                {['Tất cả', 'Mới', 'Đang vận tải', 'Hoàn tất'].map((st) => (
                  <button
                    key={st}
                    id={`btn-order-status-filter-${st}`}
                    onClick={() => setFilterStatus(st)}
                    className={`px-3.5 py-2 hover:bg-slate-50 transition-colors font-bold rounded-xl border ${
                      filterStatus === st
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Orders listing items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((ord) => {
                  return (
                    <div
                      key={ord.id}
                      id={`factory-order-row-${ord.id}`}
                      className="p-5.5 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-extrabold text-slate-800 text-md">{ord.id}</span>
                          <span className="text-slate-400">{ord.date}</span>
                        </div>

                        {/* Title descriptions */}
                        <div className="space-y-1 text-xs">
                          <h5 className="font-extrabold text-slate-800 text-base">{ord.productName}</h5>
                          <p className="text-slate-500">Khối lượng: <strong className="text-slate-805 text-sm">{ord.quantity} {ord.unit}</strong></p>
                          <p className="text-slate-500">Nông hộ khởi tạo gieo bán: <strong>{ord.farmerName}</strong></p>
                          <p className="text-slate-500">Người mua/Nhà máy: <strong>{ord.factoryName}</strong></p>
                        </div>

                        {/* Financial calculations */}
                        <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl flex justify-between items-center text-xs">
                          <span className="text-emerald-990 font-bold uppercase tracking-wider text-[10px]">Thanh toán bảo chứng:</span>
                          <span className="font-extrabold text-emerald-700 text-sm">{ord.totalPrice.toLocaleString('vi-VN')} đ 💸</span>
                        </div>

                        {/* Status tracking steps */}
                        <div className="space-y-1.5 pt-1.5 border-t border-slate-100">
                          <div className="flex justify-between text-[10px] font-bold text-slate-450 uppercase tracking-wider">
                            <span>Lộ trình: {ord.shippingRoute}</span>
                            <span>Bước {ord.trackingStep} / 4 ({ord.progressPercent}%)</span>
                          </div>
                          
                          {/* Progress slider bar */}
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-emerald-500 rounded-full" 
                              style={{ width: `${ord.progressPercent}%` }}
                            />
                          </div>

                          <p className="text-[11px] font-bold text-slate-500 bg-slate-50/80 p-2 rounded-lg italic">
                            ⏱️ Trọng điểm dự kiến: {ord.expectedDelivery}
                          </p>
                        </div>
                      </div>

                      {/* Manual update progression triggers */}
                      {ord.trackingStep < 4 ? (
                        <button
                          id={`btn-proceed-order-${ord.id}`}
                          type="button"
                          onClick={() => handleUpdateNextStep(ord)}
                          className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1 border border-slate-800"
                        >
                          <Truck className="w-3.5 h-3.5 text-emerald-400" />
                          TIẾP THEO: {ord.trackingStep === 1 ? "Xác nhận & KCS đóng bao" : ord.trackingStep === 2 ? "Phát hành đội xe lăn cảng" : "Dỡ hàng dứt điểm & Giải ngân"} →
                        </button>
                      ) : (
                        <span className="w-full py-2 bg-emerald-50 text-emerald-800 text-center rounded-xl text-[11px] font-black tracking-wider uppercase border border-emerald-250 block">
                          🚀 ✓ ĐÃ BÀN GIAO THU THỦ KHẨU NHÀ MÁY
                        </span>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="sm:col-span-2 text-center py-20 text-slate-400 text-xs font-bold uppercase">
                  Không tìm thấy đơn hàng thu mua nào phù hợp bộ lọc!
                </div>
              )}
            </div>
          </div>
        )}

        {/* 2. SUBSECTION TAB: INTERACTIVE 20 QUALITY CHECKLIST */}
        {activeTab === 'quality' && (
          <div id="panel-factory-quality" className="bg-white rounded-3xl border border-slate-105 p-6 shadow-sm space-y-6">
            
            {/* Metadata parameter inputs for batch */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-slate-100 pb-5 text-xs select-none">
              <div>
                <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1">Mã số lô hàng bến (Batch ID) *</label>
                <input
                  type="text"
                  value={batchId}
                  onChange={(e) => setBatchId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-205 rounded-xl block bg-white text-slate-800 font-bold focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1">Chủng loại nông sản xét mẫu *</label>
                <input
                  type="text"
                  value={productType}
                  onChange={(e) => setProductType(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-205 rounded-xl block bg-white text-slate-800 font-bold focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Live Quality scoring meter gauge */}
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-white flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-xl shadow font-black">
                  {scorePercent}%
                </div>
                <div>
                  <h5 className="text-[10px] font-black uppercase tracking-wider text-emerald-400">Tỷ lệ đạt KCS</h5>
                  <p className="text-slate-300 font-bold text-xs mt-0.5 mt-1">{passedCount} / 20 chỉ số đạt chuẩn</p>
                </div>
              </div>
            </div>

            {/* Checklist items block 20 options with responsive columns layout */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="block font-bold text-slate-800 uppercase tracking-wider font-sans">
                  Danh mục 20 tiêu chuẩn lý sinh - an toàn hóa học (KCS)
                </span>
                <span className="text-[10px] font-extrabold text-slate-450 uppercase">Bà con nhấn tick chọn chỉ mục đạt kiểm</span>
              </div>

              <div id="quality-20-checks-grid" className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {evaluationItems.map((item) => (
                  <div
                    key={item.id}
                    id={`kcs-item-${item.id}`}
                    onClick={() => handleToggleQualityItem(item.id)}
                    className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer hover:bg-slate-50 transition-colors select-none ${
                      item.checked 
                        ? 'bg-emerald-50/15 border-emerald-250 text-emerald-990 line-through-none' 
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={() => {}} // handled by parent div tap onClick
                      className="w-4.5 h-4.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 mt-0.5 cursor-pointer flex-shrink-0"
                    />
                    <div className="text-xs">
                      <span className="px-1.5 py-0.5 text-[9px] font-extrabold text-slate-400 bg-slate-50 border rounded uppercase tracking-wider block w-max mb-1">
                        {item.category}
                      </span>
                      <p className="font-extrabold text-slate-750 text-slate-800 leading-snug">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit and prints checks certificate file TXT download */}
            <div className="pt-5 border-t border-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-slate-400 font-semibold max-w-md">
                Ý kiến kết luận: {scorePercent >= 85 
                  ? '🏅 Lô hàng đạt HẠNG ƯU xuất cảng tuyệt hảo!' 
                  : '⚠️ Lô hàng cần phơi khô bổ sung để hạ độ ẩm và dọn sỏi đá.'}
              </div>

              <button
                id="btn-print-kcs-report"
                type="button"
                onClick={handlePrintCertificate}
                className="px-6 py-2.5 bg-gradient-to-r from-slate-900 to-slate-800 hover:from-slate-800 text-white rounded-xl text-xs font-black tracking-wide shadow-md flex items-center justify-center gap-1.5 border border-slate-800 cursor-pointer"
              >
                <Printer className="w-4 h-4 text-emerald-400" />
                XUẤT & IN PHIẾU CHỨNG CHỈ LÔ {batchId}
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
