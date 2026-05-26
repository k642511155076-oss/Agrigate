import { useState } from 'react';
import { Truck, Map, Compass, Search, Phone, Eye, Layers, Battery, Signal } from 'lucide-react';
import MapComponent, { TRACKING_MAP_URL, SATELLITE_TRACKING_MAP_URL, FARMER_MAP_URL } from '../components/MapComponent';

interface OrderTrackingProps {
  triggerToast: (text: string, type?: 'success' | 'warn' | 'error') => void;
}

export default function OrderTracking({ triggerToast }: OrderTrackingProps) {
  const [mapSource, setMapSource] = useState(SATELLITE_TRACKING_MAP_URL);
  const [isSatellite, setIsSatellite] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Transport fleets custom data list
  const fleetData = [
    {
      id: "XE-001",
      orderId: "DH-2024-001",
      route: "📍 Cần Thơ → TP.HCM",
      percent: 75,
      eta: "14:30 hôm nay",
      driver: "Nguyễn Văn B",
      driverPhone: "0901 845 233",
      cargo: "Gạo ST25 • 5 tấn",
      status: "Di chuyển ổn định",
      speed: "65 km/h",
      mapUrl: TRACKING_MAP_URL,
      satUrl: SATELLITE_TRACKING_MAP_URL
    },
    {
      id: "XE-002",
      orderId: "DH-2024-002",
      route: "📍 Đắk Lắk → Bình Dương",
      percent: 40,
      eta: "17:00 hôm nay",
      driver: "Lê Văn Tám",
      driverPhone: "0982 174 912",
      cargo: "Cà phê Robusta • 8 tấn",
      status: "Nghỉ dừng đỗ trạm xăng",
      speed: "0 km/h",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d3929000!2d107.5!3d11.5!2m3!1f0!2f45!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x3171f76bce0e4b7d%3A0x6e2c3fc3752e25ea!2zRGFrIExhaA!3m2!1d12.6!2d108.0!4m5!1s0x3174d19f01000001%3A0x2!2zQsOsbmggRMaw%C6%A1bmc!3m2!1d10.9804!2d106.6519!5e1!3m2!1svi!2svn!4v1710000000000!5m2!1svi!2svn",
      satUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d3929000!2d107.5!3d11.5!2m3!1f45!2f45!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x3171f76bce0e4b7d%3A0x6e2c3fc3752e25ea!2zRGFrIExhaA!3m2!1d12.6!2d108.0!4m5!1s0x3174d19f01000001%3A0x2!2zQsOsbmggRMaw%C6%A1bmc!3m2!1d10.9804!2d106.6519!5e1!3m2!1svi!2svn!4v1710000000000!5m2!1svi!2svn"
    },
    {
      id: "XE-003",
      orderId: "DH-2024-004",
      route: "📍 Bình Thuận → TP.HCM",
      percent: 15,
      eta: "08:00 ngày mai",
      driver: "Vũ Quốc Tuấn",
      driverPhone: "0909 334 112",
      cargo: "Thanh long ruột đỏ • 15 tấn",
      status: "Chờ kiểm định tại trạm cân",
      speed: "12 km/h",
      mapUrl: TRACKING_MAP_URL,
      satUrl: SATELLITE_TRACKING_MAP_URL
    },
    {
      id: "XE-004",
      orderId: "DH-2024-007",
      route: "📍 An Giang → Bình Dương",
      percent: 30,
      eta: "13:00 ngày mai",
      driver: "Phạm Hùng Sơn",
      driverPhone: "0913 772 881",
      cargo: "Cá tra phi lê • 12 tấn",
      status: "Di chuyển ổn định",
      speed: "58 km/h",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d501000!2d106.0!3d10.6!2m3!1f45!2f30!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x31a0459a47add3c5%3A0x1!2zQW4gR2lhbmc!3m2!1d10.5216!2d105.1259!4m5!1s0x3174d19f01000001%3A0x2!2zQsOsbmggRMaw%C6%A1bmc!3m2!1d10.9804!2d106.6519!5e1!3m2!1svi!2svn!4v1710000000000!5m2!1svi!2svn",
      satUrl: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d501000!2d106.0!3d10.6!2m3!1f45!2f30!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x31a0459a47add3c5%3A0x1!2zQW4gR2lhbmc!3m2!1d10.5216!2d105.1259!4m5!1s0x3174d19f01000001%3A0x2!2zQsOsbmggRMaw%C6%A1bmc!3m2!1d10.9804!2d106.6519!5e1!3m2!1svi!2svn!4v1710000000000!5m2!1svi!2svn"
    },
    {
      id: "XE-005",
      orderId: "DH-2024-006",
      route: "📍 Bến Tre → TP.HCM",
      percent: 5,
      eta: "10:30 ngày mai",
      driver: "Nguyễn Hoàng Hải",
      driverPhone: "0972 555 123",
      cargo: "Dừa xiêm xanh • 7 tấn",
      status: "Đang xếp bốc hàng bờ",
      speed: "0 km/h",
      mapUrl: TRACKING_MAP_URL,
      satUrl: SATELLITE_TRACKING_MAP_URL
    }
  ];

  const handleToggleView = (satellite: boolean) => {
    setIsSatellite(satellite);
    setMapSource(satellite ? SATELLITE_TRACKING_MAP_URL : TRACKING_MAP_URL);
    triggerToast(satellite ? "Đã chuyển đổi sang chế độ Bản đồ Vệ tinh 3D Tilt!" : "Đã chuyển đổi sang Bản đồ số tiêu chuẩn!", "success");
  };

  const handleResetToVN = () => {
    setMapSource(FARMER_MAP_URL);
    triggerToast("Đã thu phóng góc nhìn bao quanh Bản đồ Việt Nam!", "success");
  };

  const handleCallDriver = (driver: string, sdt: string) => {
    triggerToast(`Đang liên thông cuộc gọi VoIP tới tài xế ${driver} (${sdt})...`, "success");
  };

  const handleFocusVehicle = (v: typeof fleetData[0]) => {
    setMapSource(isSatellite ? v.satUrl : v.mapUrl);
    triggerToast(`Đang thu phóng định vị xe ${v.id} trên luồng hành trình ${v.route}!`, "success");
  };

  const filteredFleet = fleetData.filter(v => 
    v.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    v.orderId.toLowerCase().includes(searchQuery.toLowerCase()) || 
    v.driver.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.cargo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="view-map3d-tracking" className="h-[calc(100vh-80px)] overflow-hidden flex flex-col md:flex-row bg-slate-900 select-none">
      
      {/* LEFT MAP PLACEHOLDER SECTION (65% width) */}
      <section id="map3d-embed-area" className="w-full md:w-[65%] h-full flex flex-col relative">
        
        {/* UPPER MAP TOOLBAR */}
        <div className="absolute top-4 left-4 right-4 z-20 flex flex-col sm:flex-row items-center gap-2">
          {/* Quick toggle View Satellite / Map */}
          <div className="bg-slate-950/90 backdrop-blur-md p-1.5 rounded-xl border border-slate-800 flex gap-1 shadow-2xl">
            <button
              id="btn-map-sat"
              onClick={() => handleToggleView(true)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${
                isSatellite 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🛰️ Vệ tinh
            </button>
            <button
              id="btn-map-road"
              onClick={() => handleToggleView(false)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer ${
                !isSatellite 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🗺️ Bản đồ
            </button>
          </div>

          <button
            id="btn-map-reset-vn"
            onClick={handleResetToVN}
            className="px-4 py-2 bg-slate-950/90 hover:bg-slate-900 backdrop-blur-md rounded-xl text-xs font-black text-white border border-slate-800 shadow-xl cursor-pointer flex items-center gap-1 transition-colors"
          >
            <Compass className="w-4 h-4 text-emerald-400" />
            📍 Về Việt Nam
          </button>

          {/* Inline search box with filter input */}
          <div className="bg-slate-950/90 backdrop-blur-md rounded-xl border border-slate-800 pl-3 pr-2 py-1 flex items-center gap-2 shadow-xl flex-grow max-w-sm sm:ml-auto">
            <Search className="w-4 h-4 text-slate-500" />
            <input
              id="input-map-search"
              type="text"
              placeholder="Tìm hành trình xe..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none text-xs text-white focus:outline-none w-full"
            />
          </div>
        </div>

        {/* Embedded Dynamic Iframe */}
        <div className="flex-grow w-full h-full relative z-10">
          <MapComponent src={mapSource} />
        </div>
      </section>

      {/* RIGHT PANEL SECTION (35% width) */}
      <section id="map3d-fleet-panel" className="w-full md:w-[35%] h-full flex flex-col bg-slate-950 text-slate-100 border-l border-slate-850">
        
        {/* Panel Header */}
        <div className="p-5 border-b border-slate-850 bg-slate-950/60">
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-emerald-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Đội xe vận chuyên nông sản
          </h4>
          <p className="text-xs text-slate-400 mt-1">Giám sát tọa độ GPS vĩ độ & hành trình container đông lạnh</p>
        </div>

        {/* Fleet scroll logger cards */}
        <div id="fleet-list-container" className="flex-grow p-4 space-y-3.5 overflow-y-auto">
          {filteredFleet.length > 0 ? (
            filteredFleet.map((v) => (
              <div
                key={v.id}
                id={`fleet-item-${v.id}`}
                className="p-4 rounded-2xl bg-slate-900/40 border border-slate-850 hover:bg-slate-900 hover:border-slate-700 transition-all space-y-3"
              >
                {/* Truck Code Title with Route */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-850 pb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-900 flex items-center justify-center text-xs font-black">
                      🚛
                    </div>
                    <div>
                      <h5 className="text-xs font-black text-slate-100">{v.id} • {v.orderId}</h5>
                      <span className="text-[9px] text-slate-450 font-semibold">{v.route}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/55 px-2 py-0.5 rounded border border-emerald-900">
                    {v.speed}
                  </span>
                </div>

                {/* Progress parameters and slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    <span>Tiến độ giao nhận</span>
                    <span className="text-emerald-400">{v.percent}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 rounded-full" 
                      style={{ width: `${v.percent}%` }}
                    />
                  </div>
                </div>

                {/* Cargo and telemetry drivers notes */}
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-slate-350">
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold block">Hàng hóa vận tải:</span>
                    <span className="font-semibold text-slate-100">{v.cargo}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold block">Thời gian cập cảng (ETA):</span>
                    <span className="font-semibold text-amber-400">{v.eta}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold block">Tài xế cầm lái:</span>
                    <span className="font-semibold text-slate-100">{v.driver}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold block">Trạng thái phát tín:</span>
                    <span id={`status-signal-${v.id}`} className="font-semibold text-slate-300 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {v.status}
                    </span>
                  </div>
                </div>

                {/* Action CTA triggers */}
                <div className="pt-2 border-t border-slate-852/40 grid grid-cols-2 gap-2">
                  <button
                    id={`btn-focus-car-${v.id}`}
                    type="button"
                    onClick={() => handleFocusVehicle(v)}
                    className="py-1.5 rounded-lg bg-slate-850 hover:bg-slate-800 text-[10px] font-bold tracking-wide text-center text-slate-100 border border-slate-750 cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Eye className="w-3 h-3 text-emerald-400" />
                    Định vị GPS
                  </button>
                  <button
                    id={`btn-call-car-${v.id}`}
                    type="button"
                    onClick={() => handleCallDriver(v.driver, v.driverPhone)}
                    className="py-1.5 rounded-lg bg-slate-850 hover:bg-slate-800 text-[10px] font-bold tracking-wide text-center text-slate-100 border border-slate-750 cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Phone className="w-3 h-3 text-emerald-400" />
                    Gọi tài xế
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-slate-500 text-center py-10 text-xs">
              Mọi xe cộ rời cảng đều hiển thị định danh. Không tìm thấy mã kho xe của bạn!
            </div>
          )}
        </div>

        {/* PANEL FOOTER: Stats nhanh */}
        <div id="fleet-stats-footer" className="p-4 border-t border-slate-850 bg-slate-950/80 space-y-3">
          <div className="grid grid-cols-3 gap-2 text-center select-none">
            
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-850">
              <span className="text-lg font-black text-emerald-400 block">🚛 5</span>
              <span className="text-[9px] text-slate-400 uppercase tracking-tight block mt-0.5">Xe đang chạy</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-850">
              <span className="text-lg font-black text-emerald-400 block">📦 47 Tấn</span>
              <span className="text-[9px] text-slate-400 uppercase tracking-tight block mt-0.5">Hàng trên lộ</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-850">
              <span className="text-lg font-black text-amber-400 block">⏱️ 14:30</span>
              <span className="text-[9px] text-slate-400 uppercase tracking-tight block mt-0.5">ETA Gần nhất</span>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
