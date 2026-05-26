import { useState } from 'react';
import { Search, Star, Award, CheckCircle, SlidersHorizontal, MapPin, Grid, Layers, RefreshCw } from 'lucide-react';
import { Farmer } from '../types';
import MapComponent, { FARMER_MAP_URL } from '../components/MapComponent';

interface FarmerSearchProps {
  farmers: Farmer[];
  onSelectFarmer: (id: number) => void;
  triggerToast: (text: string, type?: 'success' | 'warn' | 'error') => void;
}

export default function FarmerSearch({ farmers, onSelectFarmer, triggerToast }: FarmerSearchProps) {
  // Filters state
  const [searchText, setSearchText] = useState('');
  const [selectedCrops, setSelectedCrops] = useState<string[]>([]);
  const [selectedProvince, setSelectedProvince] = useState('Tất cả');
  const [selectedCert, setSelectedCert] = useState('Tất cả');
  const [minRating, setMinRating] = useState(3);
  const [sortBy, setSortBy] = useState('rating-desc'); // rating-desc, member-asc, orders-desc

  // Crop options
  const CROPS_OPTIONS = [
    { label: "Gạo/Lúa", value: "Gạo" },
    { label: "Cà phê", value: "Cà phê" },
    { label: "Hồ tiêu", value: "tiêu" },
    { label: "Trái cây", value: "Xoài" },
    { label: "Thanh long", value: "Thanh long" },
    { label: "Sầu riêng", value: "Sầu riêng" },
    { label: "Rau củ", value: "Rau" },
    { label: "Dừa", value: "Dừa" },
    { label: "Thủy sản/Cá/Tôm", value: "Cá" }
  ];

  const PROVINCES = [
    "Tất cả", "Cần Thơ", "Tiền Giang", "Bến Tre", "Đồng Tháp", "An Giang", "Sóc Trăng", "Đắk Lắk", "Lâm Đồng", "Bình Thuận", "Kiên Giang"
  ];

  // Toggle crop select
  const handleCropToggle = (cropValue: string) => {
    setSelectedCrops((prev) =>
      prev.includes(cropValue) ? prev.filter((c) => c !== cropValue) : [...prev, cropValue]
    );
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchText('');
    setSelectedCrops([]);
    setSelectedProvince('Tất cả');
    setSelectedCert('Tất cả');
    setMinRating(3);
    setSortBy('rating-desc');
    triggerToast('Đã đặt lại các bộ lọc tìm kiếm!', 'success');
  };

  // Filter application helper
  const filteredFarmers = farmers.filter((farmer) => {
    const matchesSearch = farmer.name.toLowerCase().includes(searchText.toLowerCase()) ||
                          farmer.province.toLowerCase().includes(searchText.toLowerCase()) ||
                          farmer.district.toLowerCase().includes(searchText.toLowerCase());

    const matchesProvince = selectedProvince === 'Tất cả' || farmer.province === selectedProvince;

    const matchesCert = selectedCert === 'Tất cả' || farmer.certifications.includes(selectedCert);

    const matchesRating = farmer.rating >= minRating;

    // Check crop match: If no crops selected, match all.
    // Else check if farmer offers any product whose name includes a selected crop keyword.
    const matchesCrops = selectedCrops.length === 0 || selectedCrops.some((cropKeyword) => {
      // Find matches in products array
      return farmer.products.some((prod) => 
        prod.name.toLowerCase().includes(cropKeyword.toLowerCase())
      );
    });

    return matchesSearch && matchesProvince && matchesCert && matchesRating && matchesCrops;
  });

  // Sorting
  const sortedFarmers = [...filteredFarmers].sort((a, b) => {
    if (sortBy === 'rating-desc') {
      return b.rating - a.rating; // Đánh giá cao nhất
    }
    if (sortBy === 'orders-desc') {
      return b.completedOrders - a.completedOrders; // Nhiều đơn hàng nhất
    }
    if (sortBy === 'member-desc') {
      // Sắp xếp gần đây
      return b.id - a.id;
    }
    return 0;
  });

  return (
    <div id="view-farmer-search" className="h-[calc(100vh-80px)] overflow-hidden flex flex-col sm:flex-row bg-slate-50 relative">
      
      {/* LEFT FILTER + RESULT LIST LIST SECTION (60% width) */}
      <section id="farmer-search-list-panel" className="w-full sm:w-[60%] h-full flex flex-col border-r border-slate-205">
        
        {/* Filters Top Bar Form Box */}
        <div className="p-5 bg-white border-b border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search inputs */}
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4.5 h-4.5" />
              </div>
              <input
                id="search-farmer-input"
                type="text"
                placeholder="Tìm kiếm nông dân, huyện xã, tỉnh thành..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500 text-slate-800"
              />
            </div>

            {/* Select Sort */}
            <div className="flex gap-2">
              <select
                id="search-farmer-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3.5 py-2 border border-slate-200 text-sm font-semibold rounded-xl bg-white text-slate-700 outline-none"
              >
                <option value="rating-desc">⭐ Đánh giá cao nhất</option>
                <option value="orders-desc">📦 Đơn hàng nhiều nhất</option>
                <option value="member-desc">🆕 Mới cập nhật gần đây</option>
              </select>

              <button
                id="btn-reset-filters"
                type="button"
                onClick={resetFilters}
                title="Đặt lại bộ lọc"
                className="p-2 border border-slate-200 rounded-xl bg-white text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Advanced filter parameters fold */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-1 border-t border-slate-100">
            {/* Province drop */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Tỉnh / Thành</label>
              <select
                id="filter-province-select"
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                className="w-full px-2 py-1.5 border border-slate-202 text-xs font-semibold rounded-lg bg-white"
              >
                {PROVINCES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            {/* Certification dropdown */}
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Chứng chỉ</label>
              <select
                id="filter-cert-select"
                value={selectedCert}
                onChange={(e) => setSelectedCert(e.target.value)}
                className="w-full px-2 py-1.5 border border-slate-202 text-xs font-semibold rounded-lg bg-white"
              >
                <option value="Tất cả">Tất cả chứng chỉ</option>
                <option value="VietGAP">VietGAP</option>
                <option value="GlobalGAP">GlobalGAP</option>
                <option value="Organic">Organic</option>
              </select>
            </div>

            {/* Min Rating Slider */}
            <div className="sm:col-span-2">
              <div className="flex justify-between items-center mb-1">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Đánh giá tối thiểu</label>
                <span className="text-xs font-extrabold text-emerald-600">{minRating} ★ trở lên</span>
              </div>
              <input
                id="filter-stars-slider"
                type="range"
                min="3"
                max="5"
                step="0.1"
                value={minRating}
                onChange={(e) => setMinRating(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>
          </div>

          {/* Crops multi-select button tags list */}
          <div className="space-y-1.5">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lọc nhanh theo loại nông sản</span>
            <div className="flex flex-wrap gap-1.5">
              {CROPS_OPTIONS.map((cropOption) => {
                const isSelected = selectedCrops.includes(cropOption.value);
                return (
                  <button
                    key={cropOption.value}
                    type="button"
                    id={`filter-crop-badge-${cropOption.value}`}
                    onClick={() => handleCropToggle(cropOption.value)}
                    className={`px-2.5 py-1 text-xs rounded-lg transition-colors border cursor-pointer font-medium ${
                      isSelected
                        ? 'bg-emerald-600 border-emerald-600 text-white font-bold'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {cropOption.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic header listing count */}
        <div className="px-5 py-2.5 bg-slate-100/60 border-b border-slate-200 flex justify-between items-center">
          <span className="text-xs font-bold text-slate-500">
            Tìm thấy <strong className="text-emerald-700">{sortedFarmers.length}</strong> nông dân phù hợp bộ lọc
          </span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mùa gối đầu 2026</span>
        </div>

        {/* Scrollable list card farmer */}
        <div id="farmers-scroll-container" className="flex-grow p-4 space-y-3 overflow-y-auto">
          {sortedFarmers.length > 0 ? (
            sortedFarmers.map((farmer) => (
              <div
                key={farmer.id}
                id={`farmer-card-${farmer.id}`}
                onClick={() => onSelectFarmer(farmer.id)}
                className="p-5 bg-white border border-slate-100 rounded-2xl hover:border-emerald-300 hover:shadow-lg transition-all duration-200 cursor-pointer flex gap-4 pr-3 sm:pr-5 select-none relative"
              >
                {/* Farmer Left side Avatar */}
                <div className="flex-shrink-0 relative">
                  <img
                    src={farmer.avatar}
                    alt={farmer.name}
                    className="w-16 h-16 rounded-2xl bg-slate-100 object-cover border border-slate-100 shadow-sm"
                  />
                  {farmer.verified && (
                    <span 
                      title="Nông hộ đã xác minh chụp mặt CCCD thật" 
                      className="absolute -bottom-1.5 -right-1.5 bg-emerald-500 text-white rounded-full p-0.5 border-2 border-white flex items-center justify-center shadow-sm"
                    >
                      <CheckCircle className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                  )}
                </div>

                {/* Farmer Main Content */}
                <div className="flex-grow min-w-0 space-y-1.5">
                  <div className="flex items-center gap-2 justify-between">
                    <h4 className="font-bold text-slate-800 text-base leading-tight truncate">
                      {farmer.name}
                    </h4>
                    
                    {/* Verified stamp button text */}
                    {farmer.verified && (
                      <span className="px-2 py-0.5 text-[9px] font-extrabold bg-emerald-50 border border-emerald-200 text-emerald-800 uppercase rounded-md tracking-wider flex-shrink-0">
                        ✓ Đã xác minh
                      </span>
                    )}
                  </div>

                  {/* Province detail specs */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span className="truncate">{farmer.district}, {farmer.province}</span>
                  </div>

                  {/* Ratings */}
                  <div className="flex items-center gap-1">
                    <div className="flex text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3.5 h-3.5 ${i < Math.floor(farmer.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-xs font-extrabold text-slate-700 ml-1">{farmer.rating}</span>
                    <span className="text-xs text-slate-400">({farmer.reviewCount} đánh giá)</span>
                  </div>

                  {/* Products Catalog tag pills */}
                  <div className="pt-1.5">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Nông sản bán lẻ:</span>
                    <div className="flex flex-wrap gap-1">
                      {farmer.products.map((prod) => (
                        <span 
                          key={prod.name} 
                          className="px-2 py-0.5 text-[11px] font-extrabold rounded-lg bg-slate-50 border border-slate-200 text-slate-700"
                        >
                          {prod.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* More specs logs */}
                  <div className="flex items-center gap-4 pt-1.5 border-t border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                    <div>
                      Sản lượng: <span className="text-slate-800 font-extrabold normal-case">{farmer.capacity}</span>
                    </div>
                    <div>
                      Hạn mức: <span className="text-slate-800 font-extrabold normal-case">{farmer.area} ha</span>
                    </div>
                    {farmer.certifications.length > 0 && (
                      <div className="text-emerald-700 max-w-[120px] truncate">
                        🏅 {farmer.certifications.join(', ')}
                      </div>
                    )}
                  </div>
                </div>

                {/* Arrow right actions */}
                <div className="flex flex-col justify-between items-end pl-2">
                  <div className="text-slate-300">
                    <ChevronRightMock />
                  </div>
                  <span className="px-3 py-1.5 text-xs font-bold bg-slate-100 hover:bg-emerald-600 hover:text-white transition-colors rounded-xl text-slate-700 flex items-center justify-center">
                    Coi hồ sơ
                  </span>
                </div>
              </div>
            ))
          ) : (
            /* EMPTY FILTERED STATE */
            <div id="search-empty-state" className="text-center py-20 space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
                <SlidersHorizontal className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h5 className="text-sm font-bold text-slate-800 uppercase">Không tìm thấy nông dân phù hợp</h5>
                <p className="text-xs text-slate-400 max-w-sm font-semibold">
                  Bà con hãy thử đặt lại thanh trượt sao đánh giá hoặc tắt bớt các thẻ lọc nông sản để cập nhật thêm danh sách.
                </p>
              </div>
              <button
                id="btn-empty-reset"
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-xs font-bold text-white transition-colors cursor-pointer border border-emerald-555"
              >
                Đặt lại các bộ lọc
              </button>
            </div>
          )}
        </div>
      </section>

      {/* RIGHT FULLSCREEN MAP SECTION (40% width) */}
      <section id="farmer-search-map-panel" className="hidden sm:block sm:w-[40%] h-full bg-slate-100 relative">
        <MapComponent src={FARMER_MAP_URL} />
        
        {/* Floating marker summary panel layout */}
        <div className="absolute bottom-5 left-5 right-5 bg-slate-900/95 backdrop-blur-md rounded-2xl p-4 border border-slate-850 text-white shadow-xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-xl shadow-lg shadow-emerald-950/40">
            📍
          </div>
          <div className="flex-grow min-w-0">
            <h5 className="text-xs font-bold uppercase text-emerald-400 tracking-widest leading-none">Bản đồ vệ tinh canh tác</h5>
            <p className="text-xs text-slate-300 font-semibold mt-1 truncate">
              Hiển thị vị trí phân bổ 63 tỉnh Việt Nam - Vùng nguyên liệu sông Mekong
            </p>
          </div>
          <div className="flex-shrink-0">
            <span className="px-2 py-0.5 text-[9px] font-bold rounded bg-slate-804 border border-slate-703 text-slate-302">ACTIVE</span>
          </div>
        </div>
      </section>
    </div>
  );
}

// Chevron component simulator inside JSX
function ChevronRightMock() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>
  );
}
