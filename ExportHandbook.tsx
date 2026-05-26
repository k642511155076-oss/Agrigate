import { useState } from 'react';
import { Award, CheckSquare, Download, Globe, ShieldAlert, CheckCircle2, ChevronRight, BookOpen } from 'lucide-react';
import { MarketStandard } from '../types';
import { MOCK_MARKETS } from '../data';

interface ExportHandbookProps {
  triggerToast: (text: string, type?: 'success' | 'warn' | 'error') => void;
}

export default function ExportHandbook({ triggerToast }: ExportHandbookProps) {
  const [selectedMarketId, setSelectedMarketId] = useState('CN');
  
  // Keep local checklist checked states
  const [marketsData, setMarketsData] = useState<MarketStandard[]>(MOCK_MARKETS);

  const selectedMarket = marketsData.find(m => m.id === selectedMarketId) || marketsData[0];

  const handleToggleCheck = (marketId: string, checkId: string) => {
    setMarketsData(prev => 
      prev.map(m => {
        if (m.id === marketId) {
          return {
            ...m,
            checklists: m.checklists.map(c => 
              c.id === checkId ? { ...c, checked: !c.checked } : c
            )
          };
        }
        return m;
      })
    );
  };

  const handleDownloadPDF = () => {
    triggerToast(`Đang lập văn bản, thiết lập sơ đồ tiêu chuẩn chất lượng xuất cảng ${selectedMarket.country}...`, "success");
    
    setTimeout(() => {
      // Simulate file trigger click
      const content = `CẨM NANG CHẤT LƯỢNG NÔNG SẢN - THỊ TRƯỜNG ${selectedMarket.country.toUpperCase()}\n\n` +
                      `Tiêu chuẩn dư lượng chất BVTV:\n ${selectedMarket.standards.pesticide}\n\n` +
                      `Quy cách đóng gói:\n ${selectedMarket.standards.packaging}\n\n` +
                      `Kiểm dịch thực vật:\n ${selectedMarket.standards.quarantine}\n\n` +
                      `Chứng chỉ tối thiểu:\n ${selectedMarket.standards.certifications.join(', ')}\n\n` +
                      `Khuyến cáo thiết kế trạm KCS đạt chuẩn Hải Quan Việt Nam.`;
                      
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `cam-nang-kcs-xuat-khau-${selectedMarket.id}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      triggerToast(`Đã tải xuống thành công tài liệu Quy Chuẩn ${selectedMarket.country}!`, "success");
    }, 1500);
  };

  // Math calculated checklist percentages
  const checkedCount = selectedMarket.checklists.filter(c => c.checked).length;
  const progressPercent = Math.round((checkedCount / selectedMarket.checklists.length) * 100);

  return (
    <div id="view-export-handbook" className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 select-none">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Banner with header */}
        <div className="p-6 bg-gradient-to-r from-emerald-850 to-green-700 rounded-3xl text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md bg-emerald-800">
          <div className="space-y-1">
            <h3 id="handbook-welcome-title" className="text-xl sm:text-2xl font-extrabold tracking-tight flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-emerald-300" />
              Cẩm Nang Xuất Khẩu Nông Sản Sạch
            </h3>
            <p className="text-xs text-emerald-100 font-semibold">
              Tra cứu bộ tiêu chuẩn thông hành, dư lượng trừ sâu của các nước nhập sỉ.
            </p>
          </div>
          
          <button
            id="btn-download-pdf-market"
            type="button"
            onClick={handleDownloadPDF}
            className="flex-shrink-0 px-5 py-2.5 rounded-xl bg-white text-emerald-800 font-extrabold text-xs tracking-wide shadow-sm hover:bg-emerald-50 cursor-pointer flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-4 h-4 text-emerald-700" />
            Tải mẫu kiểm KCS (PDF)
          </button>
        </div>

        {/* Dynamic Nav grids for selected market */}
        <div id="market-country-grid" className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
          {marketsData.map((market) => {
            const isSelected = market.id === selectedMarketId;
            return (
              <button
                key={market.id}
                id={`btn-select-market-${market.id}`}
                onClick={() => setSelectedMarketId(market.id)}
                className={`p-4 rounded-2xl border-2 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-1.5 ${
                  isSelected
                    ? 'border-emerald-500 bg-white shadow-md font-bold'
                    : 'border-slate-200/80 hover:border-slate-300 bg-white/40'
                }`}
              >
                <span className="text-3xl">{market.flag}</span>
                <span className="text-xs font-black text-slate-800 leading-none">{market.country}</span>
              </button>
            );
          })}
        </div>

        {/* Splitting standard matrix blocks layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* LEFT COLUMNS (Standards grids - 2 cols width) */}
          <div id="market-standards-table" className="md:col-span-2 space-y-4">
            
            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4">
              <div className="border-b border-hover-block border-slate-100 pb-3 flex items-center gap-2">
                <Globe className="w-5 h-5 text-emerald-600" />
                <h4 className="text-sm font-extrabold uppercase tracking-widest text-slate-700">
                  Pháp chế & Rào cản kỹ thật: {selectedMarket.country}
                </h4>
              </div>

              {/* Data matrix lists */}
              <div className="space-y-4 text-xs font-medium">
                
                {/* 1. Pesticide residuals limit */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100/60">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Dư lượng thuốc thử trừ sâu (MRLs):
                  </span>
                  <p className="text-slate-700 text-sm font-semibold">{selectedMarket.standards.pesticide}</p>
                </div>

                {/* 2. Packaging standard packing boxes */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100/60">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Quy chuẩn đóng gói thùng bao bì hộp hộp carton:
                  </span>
                  <p className="text-slate-700 text-sm font-semibold">{selectedMarket.standards.packaging}</p>
                </div>

                {/* 3. Phytosanitary quarantine process */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100/60">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Yêu cầu kiểm dịch, diệt sinh vật gây hại (SPS):
                  </span>
                  <p className="text-slate-700 text-sm font-semibold">{selectedMarket.standards.quarantine}</p>
                </div>

                {/* Minimal cert badges */}
                <div className="pt-2">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Các chứng nhận cần có:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedMarket.standards.certifications.map((c) => (
                      <span 
                        key={c}
                        className="px-3 py-1 text-xs font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-250 rounded-xl"
                      >
                        🏅 {c}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* General exporter warning notes */}
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-2xl flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
              <div className="text-xs">
                <p className="font-extrabold text-orange-800">Cơ chế tự động phòng ngừa cảnh báo rủi ro</p>
                <p className="text-orange-700 mt-0.5 font-semibold">
                  Tại các thị trường khó tính, việc vi phạm một chỉ tiêu kim hại MRLs có thể xếp toàn vùng canh tác vào danh sách đen hạn chế bốc dỡ của hải cảng kéo dài tới 12 tháng liên tục.
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT CHECKLIST SLIDER (Interactive checks list) */}
          <div id="market-checklist-section" className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <CheckSquare className="w-4.5 h-4.5 text-emerald-600" />
                  Checklist KCS Tự Kiểm
                </h4>
                <span className="px-2 py-0.5 text-[9px] font-bold rounded-full bg-slate-150 text-slate-500">
                  {selectedMarket.checklists.length} mục
                </span>
              </div>

              <p className="text-xs text-slate-450 font-semibold">
                Nông dân bốc hàng hãy đánh dấu tick tích lựa để xem % đạt chuẩn chất lượng cho mẻ hàng đi {selectedMarket.country} này:
              </p>

              {/* Checkboxes scroll list layout */}
              <div id="market-checkbox-items" className="space-y-2.5 pt-2">
                {selectedMarket.checklists.map((chk) => (
                  <div 
                    key={chk.id}
                    id={`market-chk-${chk.id}`}
                    onClick={() => handleToggleCheck(selectedMarket.id, chk.id)}
                    className={`p-3 rounded-xl border flex items-start gap-2.5 cursor-pointer hover:bg-slate-50 transition-colors ${
                      chk.checked 
                        ? 'bg-emerald-50/20 border-emerald-250' 
                        : 'bg-white border-slate-150'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={chk.checked}
                      onChange={() => {}} // toggled by outer div tap
                      className="w-4.5 h-4.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 mt-0.5 cursor-pointer"
                    />
                    <span className="text-xs font-semibold text-slate-750 leading-relaxed leading-snug">
                      {chk.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Progress scoring footer circle widget */}
            <div className="pt-6 border-t border-slate-100 mt-6 text-center space-y-2.5">
              <div className="flex items-center justify-between text-xs font-black">
                <span className="text-slate-500 font-bold uppercase tracking-wider">Hạn mức đạt mẻ hàng:</span>
                <span className="text-emerald-700">{progressPercent}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 rounded-full transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {progressPercent === 100 ? (
                <p className="text-[11px] font-bold text-emerald-700 bg-emerald-50 py-1.5 rounded-lg flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Mẫu hàng tự kiểm 100% đạt chuẩn thông quan!
                </p>
              ) : (
                <p className="text-[10px] text-slate-400 font-semibold">
                  Tích chọn hoàn thành tất cả các ô để tải phiếu PDF chứng từ hoàn mỹ nhất.
                </p>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
