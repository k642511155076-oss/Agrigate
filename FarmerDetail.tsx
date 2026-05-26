import React, { useState } from 'react';
import { ArrowLeft, Star, CheckCircle, Phone, ShoppingCart, Award, Calendar, CheckSquare, Shield, HelpCircle, Send } from 'lucide-react';
import { Farmer, Order } from '../types';
import { MOCK_REVIEWS } from '../data';

interface FarmerDetailProps {
  farmer: Farmer;
  onBack: () => void;
  onAddOrder: (order: Order) => void;
  triggerToast: (text: string, type?: 'success' | 'warn' | 'error') => void;
  currentUser: any;
}

export default function FarmerDetail({ farmer, onBack, onAddOrder, triggerToast, currentUser }: FarmerDetailProps) {
  // Modal for placing an order
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(farmer.products[0]);
  const [orderQuantity, setOrderQuantity] = useState('5');
  const [agreeKýQuỹ, setAgreeKýQuỹ] = useState(false);

  const handleOpenBuyModal = (product: typeof farmer.products[0]) => {
    setSelectedProduct(product);
    setOrderQuantity('5');
    setAgreeKýQuỹ(false);
    setIsBuyModalOpen(true);
  };

  const handlePlaceOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseFloat(orderQuantity);
    if (!orderQuantity || isNaN(qty) || qty <= 0) {
      triggerToast('Vui lòng điền sản lượng thu mua lớn hơn 0', 'warn');
      return;
    }
    if (qty > selectedProduct.stock) {
      triggerToast(`Nông hộ chỉ còn lại ${selectedProduct.stock} tấn sản phẩm này. Hãy nhập số bé hơn hoặc bằng!`, 'warn');
      return;
    }
    if (!agreeKýQuỹ) {
      triggerToast('Bà con vui lòng xác nhận đồng ý thủ tục ký quỹ bảo dưỡng đơn hàng', 'warn');
      return;
    }

    // Dynamic math
    const basePrice = selectedProduct.price; // ví dụ 15,000đ/kg
    const totalVND = qty * 1000 * basePrice; // chuyển tấn thành kg rồi nhân

    const newOrder: Order = {
      id: `DH-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      farmerId: farmer.id,
      farmerName: farmer.name,
      factoryName: currentUser?.name || "Nhà máy thu mua liên kết",
      productName: selectedProduct.name,
      quantity: qty,
      unit: "tấn",
      totalPrice: totalVND,
      status: "pending",
      date: new Date().toISOString().split('T')[0],
      trackingStep: 1,
      expectedDelivery: "Đang đợi nhà nông xác nhận đơn",
      progressPercent: 5,
      shippingRoute: `${farmer.province} → Hố Nai, Đồng Nai`,
      paymentStatus: "unpaid"
    };

    onAddOrder(newOrder);
    setIsBuyModalOpen(false);
    triggerToast(`Đã nộp đơn đặt mua tủ gạo ${selectedProduct.name} thành công!`, 'success');
  };

  return (
    <div id={`farmer-detail-page-${farmer.id}`} className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Nav Header breadcrumb and back */}
        <div className="flex items-center justify-between">
          <button
            id="btn-detail-back"
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-bold text-slate-650 hover:text-slate-800 bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại tìm kiếm
          </button>
          <div className="text-xs text-slate-400 font-semibold uppercase tracking-widest bg-slate-100 p-2 rounded-lg">
            HỒ SƠ NÔNG HỘ: #{farmer.id}
          </div>
        </div>

        {/* 1. MAIN CARD PROFILE HEADER BOX */}
        <div id="farmer-profile-card-header" className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-6 relative overflow-hidden select-none">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
          
          {/* Avatar Area (100px) */}
          <div className="flex-shrink-0 flex items-center justify-center md:justify-start">
            <div className="relative">
              <img
                src={farmer.avatar}
                alt={farmer.name}
                className="w-28 h-28 rounded-2xl bg-slate-50 border-2 border-slate-100 object-cover shadow-md"
              />
              {farmer.verified && (
                <span className="absolute -bottom-2 -right-2 bg-emerald-500 text-white rounded-full p-1 border-2 border-white shadow-md flex items-center justify-center" title="Đã xác minh thật">
                  <CheckCircle className="w-4.5 h-4.5 stroke-[3]" />
                </span>
              )}
            </div>
          </div>

          {/* Core Info */}
          <div className="flex-grow space-y-2.5 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-2 justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight flex items-center justify-center md:justify-start gap-2.5">
                  {farmer.name}
                  {farmer.verified && (
                    <span className="px-2.5 py-0.5 text-[9px] font-extrabold rounded-md bg-emerald-100 border border-emerald-200 text-emerald-800 tracking-wider uppercase">
                      ✓ ĐÃ XÁC MINH CCCD
                    </span>
                  )}
                </h3>
                <p className="text-sm font-semibold text-slate-500 mt-0.5">📍 Cư trú: Thới Lai, {farmer.province}</p>
              </div>
              
              {/* Stars rating stats */}
              <div className="flex flex-col items-center md:items-end">
                <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-100 px-3 py-1 rounded-xl">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-black text-amber-900">{farmer.rating} / 5</span>
                </div>
                <p className="text-xs text-slate-400 font-bold mt-1">({farmer.reviewCount} lượt đánh giá thực tế)</p>
              </div>
            </div>

            <p className="text-xs font-semibold text-slate-450 uppercase tracking-widest flex items-center justify-center md:justify-start gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              Thành viên từ: {farmer.memberSince} • Khả năng năng suất: {farmer.capacity}
            </p>

            <p className="text-sm text-slate-600 font-medium leading-relaxed max-w-2xl py-1">
              {farmer.description}
            </p>

            {/* Quick CTAs */}
            <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-2.5">
              <button
                id="btn-profile-contact"
                type="button"
                onClick={() => triggerToast(`Số điện thoại liên lạc của nông dân: ${farmer.id === 1 ? '090-9123-456' : '091-8877-334'}. Hệ thống đang liên thông gọi thoại dỡ dọn!`, 'success')}
                className="px-5 py-2.5 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-sm cursor-pointer transition-all flex items-center gap-2 border border-slate-800"
              >
                <Phone className="w-4 h-4" />
                Liên hệ ngay
              </button>

              <button
                id="btn-profile-buy-main"
                type="button"
                onClick={() => handleOpenBuyModal(farmer.products[0])}
                className="px-5 py-2.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md cursor-pointer transition-all flex items-center gap-2 border border-emerald-555"
              >
                <ShoppingCart className="w-4 h-4" />
                Đặt mua nông sản
              </button>
            </div>
          </div>
        </div>

        {/* 2. SECTION: NÔNG SẢN ĐANG BÁN */}
        <section id="section-detail-products" className="space-y-3">
          <h4 className="text-base font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2 pl-1 select-none">
            <span className="text-xl">🌾</span> Nông Sản Đang Chờ Bách Hóa
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {farmer.products.map((prod) => (
              <div
                key={prod.name}
                id={`product-cell-${prod.name}`}
                className="p-5 bg-white border border-slate-100 rounded-2xl flex flex-col justify-between gap-4 hover:shadow-md transition-shadow relative overflow-hidden"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="px-2.5 py-0.5 text-[10px] font-black uppercase rounded-lg bg-emerald-50 text-emerald-800">
                      CÓ TRONG KHO
                    </span>
                    <span className="text-xs font-extrabold text-slate-400">Đơn vị: {prod.unit}</span>
                  </div>
                  <h5 className="font-extrabold text-slate-800 text-base">{prod.name}</h5>
                  
                  {/* Prices tags */}
                  <div className="space-y-0.5">
                    <span className="block text-2xl font-black text-emerald-600">
                      {prod.price.toLocaleString('vi-VN')} đ <span className="text-xs font-bold normal-case text-slate-500 text-slate-450 font-sans">/ kg</span>
                    </span>
                    <span className="block text-xs font-semibold text-slate-450">
                      Sản lượng sẵn có: <strong className="text-slate-700 font-extrabold">{prod.stock} {prod.unit}</strong>
                    </span>
                  </div>
                </div>

                <button
                  id={`btn-product-buy-${prod.name}`}
                  type="button"
                  onClick={() => handleOpenBuyModal(prod)}
                  className="w-full py-2.5 text-xs font-bold bg-emerald-50 border border-emerald-250 text-emerald-800 hover:bg-emerald-600 hover:text-white rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  Đặt Mua
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 3. SECTION: THÔNG TIN CANH TÁC */}
        <section id="section-detail-farming" className="space-y-3">
          <h4 className="text-base font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2 pl-1 select-none">
            <span className="text-xl">📋</span> Quy trình kỹ thuật & Cơ giới hóa
          </h4>
          <div className="p-6 bg-white border border-slate-100 rounded-3xl text-sm text-slate-650 space-y-4 shadow-sm select-none">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-1">Quy trình gieo bón</span>
                <p className="font-medium text-slate-800">{farmer.farming.method}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-1">Nguồn nước chính</span>
                <p className="font-medium text-slate-800">{farmer.farming.water}</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-1">Diện tích vùng rẫy</span>
                <p className="font-medium text-slate-800">{farmer.area} hecta canh tác an toàn</p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-1">Mùa vụ thu hoạch</span>
                <p className="font-medium text-slate-800">{farmer.farming.seasons.join(', ')}</p>
              </div>
              <div className="sm:col-span-2">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-1">Máy móc & Cơ sở hạ tầng cơ giới</span>
                <p className="font-medium text-slate-800">{farmer.farming.equipment}</p>
              </div>
              {farmer.certifications.length > 0 && (
                <div className="sm:col-span-2 p-3.5 bg-emerald-50/50 rounded-xl border border-emerald-100 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold">
                    🏅
                  </div>
                  <div className="text-xs">
                    <p className="font-extrabold text-emerald-850">Chứng chỉ chất lượng đã đăng kiểm: {farmer.certifications.join(', ')}</p>
                    <p className="text-slate-500 font-semibold mt-0.5">Số hiệu văn bằng: VG-2023-CTH-0142, hiệu lực đăng kiểm kéo dài đến 12/2025.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 4. SECTION: THỐNG KÊ GIAO DỊCH */}
        <section id="section-detail-stats" className="space-y-3">
          <h4 className="text-base font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2 pl-1 select-none">
            <span className="text-xl">📊</span> Kết Quả Giao Thương Tích Lũy
          </h4>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-5.5 bg-white border border-slate-100 rounded-2xl shadow-sm">
              <span className="text-2xl sm:text-3xl font-black text-emerald-600 block">{farmer.completedOrders}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1.5 block">Đơn Hoàn Thành</span>
            </div>
            <div className="p-5.5 bg-white border border-slate-100 rounded-2xl shadow-sm">
              <span className="text-2xl sm:text-3xl font-black text-rose-500 block">{farmer.disputes}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1.5 block">Số Lần Tranh Chấp</span>
            </div>
            <div className="p-5.5 bg-white border border-slate-100 rounded-2xl shadow-sm">
              <span className="text-2xl sm:text-3xl font-black text-amber-500 block">✦ {farmer.rating}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1.5 block">Sao Tín Nhiệm</span>
            </div>
          </div>
        </section>

        {/* 5. SECTION: ĐÁNH GIÁ TỪ NHÀ MÁY (5 reviews fully rendered) */}
        <section id="section-detail-reviews" className="space-y-3 text-slate-650">
          <h4 className="text-base font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2 pl-1 select-none">
            <span className="text-xl">⭐</span> Đánh Giá Sát Sườn Từ Nhà Máy
          </h4>
          
          <div className="space-y-4">
            {MOCK_REVIEWS.map((review) => {
              // Ensure that we show matching products bought or standard tag
              return (
                <div 
                  key={review.id}
                  id={`review-card-item-${review.id}`}
                  className="p-5.5 bg-white border border-slate-100 rounded-2xl shadow-sm space-y-3"
                >
                  {/* Top line author details */}
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={review.buyerAvatar} 
                        alt={review.buyerName} 
                        className="w-10 h-10 rounded-xl object-cover bg-slate-50 border border-slate-100" 
                      />
                      <div>
                        <h5 className="text-xs font-extrabold text-slate-800 leading-tight">{review.buyerName}</h5>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
                          Đã mua: <strong className="text-emerald-700">{review.productBought || "Nông sản sạch"}</strong>
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">{review.date}</span>
                  </div>

                  {/* Rating Stars render */}
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star 
                        key={idx} 
                        className={`w-3.5 h-3.5 ${idx < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-100'}`} 
                      />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-sm text-slate-650 leading-relaxed font-medium">
                    "{review.comment}"
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* PLACING AN ORDER MODAL OVERLAY */}
      {isBuyModalOpen && (
        <div id="buy-order-modal-backdrop" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div id="buy-order-modal-box" className="w-full max-w-lg bg-white rounded-3xl border border-slate-100 shadow-2xl p-7 relative">
            
            <h4 className="text-lg font-extrabold text-slate-800 tracking-tight flex items-center gap-2 mb-2 pr-6">
              🛒 Đặt mua từ nông trại: {farmer.name}
            </h4>
            <p className="text-xs text-slate-500 font-semibold mb-5 pb-3 border-b border-slate-100">
              Nhập số lượng tấn thu hoạch bến và xác nhận ký quỹ giao dịch
            </p>

            <form onSubmit={handlePlaceOrderSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                  Mặt hàng nông sản chọn mua
                </label>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center text-sm font-bold text-slate-800">
                  <span>{selectedProduct.name}</span>
                  <span className="text-emerald-600">{selectedProduct.price.toLocaleString('vi-VN')} đ / kg</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 flex justify-between">
                  <span>Sản lượng đặt mua (tấn) *</span>
                  <span className="text-[10px] text-slate-400 normal-case font-semibold">Tồn kho sẵn có: {selectedProduct.stock} tấn</span>
                </label>
                <div className="relative">
                  <input
                    id="input-buy-qty"
                    type="number"
                    min="1"
                    max={selectedProduct.stock}
                    value={orderQuantity}
                    onChange={(e) => setOrderQuantity(e.target.value)}
                    className="block w-full px-4 py-2.5 border border-slate-200 text-sm font-bold text-slate-800 rounded-xl focus:outline-none focus:border-emerald-500 text-slate-800"
                  />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 font-bold text-xs pointer-events-none">
                    TẤN
                  </div>
                </div>
              </div>

              {/* Dynamic math formula calculations preview box */}
              {orderQuantity && parseFloat(orderQuantity) > 0 && (
                <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 text-xs text-slate-700 space-y-2 font-medium">
                  <div className="flex justify-between">
                    <span>Tổng trọng lượng quy đổi (kg):</span>
                    <span className="font-bold">{(parseFloat(orderQuantity) * 1000).toLocaleString('vi-VN')} kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Đơn giá niêm yết:</span>
                    <span className="font-bold">{selectedProduct.price.toLocaleString('vi-VN')}đ / kg</span>
                  </div>
                  <div className="flex justify-between text-sm pt-2 border-t border-emerald-200/50 mt-1 uppercase text-emerald-900 font-extrabold">
                    <span>Tổng thanh toán bảo chứng:</span>
                    <span>{(parseFloat(orderQuantity) * 1000 * selectedProduct.price).toLocaleString('vi-VN')} đ</span>
                  </div>
                </div>
              )}

              {/* Ký quỹ protection notice check */}
              <div className="flex items-start gap-2.5 pt-1 text-xs">
                <input
                  id="checkbox-ky-quy"
                  type="checkbox"
                  checked={agreeKýQuỹ}
                  onChange={(e) => setAgreeKýQuỹ(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-350 text-emerald-600 focus:ring-emerald-500 mt-0.5 cursor-pointer"
                />
                <label htmlFor="checkbox-ky-quy" className="text-slate-500 font-medium leading-relaxed">
                  Tôi đồng ý <strong>ký quỹ bảo lĩnh 50%</strong> vào ví bảo hộ liên thông của app. Tiền này sẽ được sác nhập giải ngân dứt điểm cho nông dân khi đội xe KCS nhận đủ hàng.
                </label>
              </div>

              {/* Actions submit */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100 justify-end">
                <button
                  id="btn-buy-cancel"
                  type="button"
                  onClick={() => setIsBuyModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-205 text-xs font-bold text-slate-500 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Đóng/Hủy
                </button>

                <button
                  id="btn-buy-submit"
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-xs font-extrabold text-white transition-all shadow-md cursor-pointer flex items-center gap-1.5 border border-emerald-555"
                >
                  <Send className="w-3.5 h-3.5" />
                  XÁC NHẬN ĐƠN MUA
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
