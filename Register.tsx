import React, { useState, useRef } from 'react';
import { ArrowLeft, ArrowRight, UserCheck, Check, Upload, Clock } from 'lucide-react';

interface RegisterProps {
  onNavigateToLogin: () => void;
  triggerToast: (text: string, type?: 'success' | 'warn' | 'error') => void;
}

export default function Register({ onNavigateToLogin, triggerToast }: RegisterProps) {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form states
  const [role, setRole] = useState<'farmer' | 'factory'>('farmer');

  // Basic Info (Step 2)
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Farmer Verify Info (Step 3A)
  const [cccd, setCccd] = useState('');
  const [cccdFront, setCccdFront] = useState<string | null>(null);
  const [cccdBack, setCccdBack] = useState<string | null>(null);
  const [farmProvince, setFarmProvince] = useState('Cần Thơ');
  const [farmDistrict, setFarmDistrict] = useState('');
  const [farmArea, setFarmArea] = useState('');
  const [farmCrops, setFarmCrops] = useState<string[]>([]);
  const [farmCerts, setFarmCerts] = useState<string[]>([]);

  // Factory Verify Info (Step 3B)
  const [businessName, setBusinessName] = useState('');
  const [taxCode, setTaxCode] = useState('');
  const [businessLicense, setBusinessLicense] = useState<string | null>(null);
  const [factoryAddress, setFactoryAddress] = useState('');
  const [factoryProvince, setFactoryProvince] = useState('Cần Thơ');
  const [factoryCapacity, setFactoryCapacity] = useState('');
  const [factoryCrops, setFactoryCrops] = useState<string[]>([]);

  // Step 4 Accord Agree
  const [isAgreeTerms, setIsAgreeTerms] = useState(false);

  // Error handles
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Elements refs
  const fileRefFront = useRef<HTMLInputElement>(null);
  const fileRefBack = useRef<HTMLInputElement>(null);
  const fileRefLicense = useRef<HTMLInputElement>(null);

  // Crop check list choices
  const CROPS_OPTIONS = [
    { id: 'rice', label: '🌾 Lúa gạo' },
    { id: 'coffee', label: '☕ Cà phê' },
    { id: 'pepper', label: '🌶 Hồ tiêu' },
    { id: 'fruits', label: '🥭 Trái cây' },
    { id: 'vegetables', label: '🥬 Rau củ' },
    { id: 'seafood', label: '🦐 Thủy sản' },
    { id: 'cashew', label: '🫚 Điều' },
    { id: 'cocoa', label: '🍫 Ca cao' },
    { id: 'other', label: 'Khác' }
  ];

  // Vietnamese provinces
  const VIETNAMESE_PROVINCES = [
    "Cần Thơ", "Tiền Giang", "Bến Tre", "Đồng Tháp", "An Giang", "Sóc Trăng", "Đắk Lắk", "Lâm Đồng", 
    "Bình Thuận", "Kiên Giang", "Hồ Chí Minh", "Bình Dương", "Long An", "Vĩnh Long", "Hà Nội", "Hải Phòng"
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'front' | 'back' | 'license') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (target === 'front') setCccdFront(reader.result as string);
        if (target === 'back') setCccdBack(reader.result as string);
        if (target === 'license') setBusinessLicense(reader.result as string);
        triggerToast('Tải tài liệu lên thành công!', 'success');
      };
      reader.readAsDataURL(file);
    }
  };

  const validateStep = () => {
    const tempErrors: Record<string, string> = {};

    if (step === 2) {
      if (!fullName.trim()) tempErrors.fullName = 'Họ và tên là bắt buộc';
      
      const phoneRegex = /^0\d{9}$/;
      if (!phone) {
        tempErrors.phone = 'Số điện thoại là bắt buộc';
      } else if (!phoneRegex.test(phone)) {
        tempErrors.phone = 'SĐT phải có đúng 10 số và bắt đầu bằng số 0';
      }

      if (!email.trim()) {
        tempErrors.email = 'Email là bắt buộc';
      } else if (!email.includes('@') || !/\S+@\S+\.\S+/.test(email)) {
        tempErrors.email = 'Địa chỉ email không đúng định dạng';
      }

      if (!password) {
        tempErrors.password = 'Mật khẩu là bắt buộc';
      } else if (password.length < 8) {
        tempErrors.password = 'Mật khẩu phải tối thiểu 8 ký tự';
      }

      if (password !== confirmPassword) {
        tempErrors.confirmPassword = 'Mật khẩu xác nhận không trùng khớp';
      }
    }

    if (step === 3 && role === 'farmer') {
      const cccdRegex = /^\d{12}$/;
      if (!cccd) {
        tempErrors.cccd = 'Số căn cước công dân là bắt buộc';
      } else if (!cccdRegex.test(cccd)) {
        tempErrors.cccd = 'CCCD phải chứa chính xác 12 chữ số';
      }

      if (!cccdFront) tempErrors.cccdFront = 'Vui lòng upload ảnh mặt trước CCCD';
      if (!cccdBack) tempErrors.cccdBack = 'Vui lòng upload ảnh mặt sau CCCD';
      if (!farmDistrict.trim()) tempErrors.farmDistrict = 'Huyện/xã là bắt buộc';
      
      if (!farmArea) {
        tempErrors.farmArea = 'Diện tích canh tác là bắt buộc';
      } else if (parseFloat(farmArea) <= 0) {
        tempErrors.farmArea = 'Diện tích canh tác phải lớn hơn 0';
      }

      if (farmCrops.length === 0) {
        tempErrors.farmCrops = 'Vui lòng chọn ít nhất một loại nông sản đang canh tác';
      }
    }

    if (step === 3 && role === 'factory') {
      if (!businessName.trim()) tempErrors.businessName = 'Tên doanh nghiệp là bắt buộc';
      
      const taxRegex = /^\d{10,13}$/;
      if (!taxCode) {
        tempErrors.taxCode = 'Mã số thuế là bắt buộc';
      } else if (!taxRegex.test(taxCode)) {
        tempErrors.taxCode = 'Mã số thuế phải có từ 10 đến 13 chữ số';
      }

      if (!businessLicense) tempErrors.businessLicense = 'Vui lòng upload Giấy phép đăng ký kinh doanh';
      if (!factoryAddress.trim()) tempErrors.factoryAddress = 'Địa chỉ nhà máy là bắt buộc';
      
      if (!factoryCapacity) {
        tempErrors.factoryCapacity = 'Công suất chế biến là bắt buộc';
      } else if (parseFloat(factoryCapacity) <= 0) {
        tempErrors.factoryCapacity = 'Công suất phải lớn hơn 0';
      }

      if (factoryCrops.length === 0) {
        tempErrors.factoryCrops = 'Vui lòng chọn ít nhất một mục nông sản muốn thu mua';
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
      window.scrollTo(0, 0);
    } else {
      triggerToast('Vui lòng kiểm tra và hoàn tất đầy đủ các trường đánh dấu sao đỏ (*)', 'warn');
    }
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
    window.scrollTo(0, 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAgreeTerms) {
      triggerToast('Bà con vui lòng đồng ý với Điều khoản sử dụng để gửi hồ sơ xét duyệt!', 'warn');
      return;
    }

    triggerToast('Hệ thống đang tiến hành nộp hồ sơ...', 'success');
    setIsSubmitted(true);
  };

  const handleCropToggle = (cropLabel: string, type: 'farm' | 'factory') => {
    if (type === 'farm') {
      setFarmCrops((prev) =>
        prev.includes(cropLabel) ? prev.filter((c) => c !== cropLabel) : [...prev, cropLabel]
      );
    } else {
      setFactoryCrops((prev) =>
        prev.includes(cropLabel) ? prev.filter((c) => c !== cropLabel) : [...prev, cropLabel]
      );
    }
  };

  const handleCertToggle = (certLabel: string) => {
    setFarmCerts((prev) =>
      prev.includes(certLabel) ? prev.filter((c) => c !== certLabel) : [...prev, certLabel]
    );
  };

  return (
    <div id="register-fullscreen" className="min-h-screen bg-slate-50 flex flex-col justify-center items-center py-10 px-4 sm:px-6 select-none relative overflow-y-auto">
      
      {/* Back button */}
      {!isSubmitted && (
        <button
          id="btn-back-to-login"
          onClick={onNavigateToLogin}
          className="absolute top-6 left-6 flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-800 bg-white px-4 py-2.5 rounded-xl shadow-sm border border-slate-100 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại Đăng nhập
        </button>
      )}

      {/* Main Wizard Form Card */}
      <div id="register-wizard-card" className="w-full max-w-2xl bg-white rounded-3xl border border-slate-100 shadow-xl p-8 relative overflow-hidden">
        
        {!isSubmitted ? (
          <>
            {/* Branded Header */}
            <div className="text-center mb-8">
              <span className="text-3xl">🌾</span>
              <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight mt-1">
                ĐĂNG KÝ THÀNH VIÊN
              </h2>
              <p className="text-xs text-slate-400 font-semibold tracking-wide mt-0.5">
                Chuyển đổi số nông sản sạch - kết nối thu mua trực tiếp
              </p>
            </div>

            {/* Progress bar timeline */}
            <div id="wizard-progress-bar" className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
                  Bước {step} / 4: {
                    step === 1 ? "Chọn vai trò tham gia" :
                    step === 2 ? "Thông tin cơ bản" :
                    step === 3 ? "Xác minh tài liệu" : "Xác nhận hồ sơ"
                  }
                </span>
                <span className="text-xs font-extrabold text-slate-400">
                  {Math.round((step / 4) * 100)}% Hoàn Tất
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>
            </div>

            {/* BƯỚC 1: Chọn vai trò */}
            {step === 1 && (
              <div id="step-role-selection" className="space-y-6">
                <p className="text-sm text-slate-500 font-medium text-center">
                  Chào mừng bà con và quý doanh nghiệp! Hãy chọn đúng vai trò tương ứng để tối ưu các tính năng quản lý trên hệ thống.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Farmer Option Card */}
                  <button
                    type="button"
                    id="btn-select-role-farmer"
                    onClick={() => setRole('farmer')}
                    className={`p-6 rounded-2xl border-2 text-left cursor-pointer transition-all flex flex-col gap-3 relative ${
                      role === 'farmer'
                        ? 'border-emerald-500 bg-emerald-50/50 shadow-md'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="text-4xl">🧑🌾</div>
                    <div>
                      <h4 className="text-base font-bold text-slate-800">Nông Dân Canh Tác</h4>
                      <p className="text-xs text-slate-500 font-medium mt-1">
                        Tôi là hộ cá thể, đại diện hợp tác xã muốn đăng bán nông sản sạch và xem cẩm nang, đăng ký mã vùng canh tác.
                      </p>
                    </div>
                    {role === 'farmer' && (
                      <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    )}
                  </button>

                  {/* Factory Option Card */}
                  <button
                    type="button"
                    id="btn-select-role-factory"
                    onClick={() => setRole('factory')}
                    className={`p-6 rounded-2xl border-2 text-left cursor-pointer transition-all flex flex-col gap-3 relative ${
                      role === 'factory'
                        ? 'border-emerald-500 bg-emerald-50/50 shadow-md'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="text-4xl">🏭</div>
                    <div>
                      <h4 className="text-base font-bold text-slate-800">Nhà Máy / Thương Lái</h4>
                      <p className="text-xs text-slate-500 font-medium mt-1">
                        Tôi là đại diện doanh nghiệp, cơ sở đóng gói muốn tìm kiếm vùng nguyên liệu, quản lý vận đơn và kiểm định chất lượng dỡ hàng.
                      </p>
                    </div>
                    {role === 'factory' && (
                      <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* BƯỚC 2: Thông tin cơ bản */}
            {step === 2 && (
              <div id="step-basic-info" className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Họ và tên *
                    </label>
                    <input
                      id="registry-fullname"
                      type="text"
                      placeholder="Nhập họ và tên đầy đủ"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`block w-full px-4 py-3 border text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-100 ${
                        errors.fullName ? 'border-red-500' : 'border-slate-200 focus:border-emerald-500 text-slate-800'
                      }`}
                    />
                    {errors.fullName && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.fullName}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Số điện thoại *
                    </label>
                    <input
                      id="registry-phone"
                      type="text"
                      placeholder="Nhập 10 số (bắt đầu bằng số 0)"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`block w-full px-4 py-3 border text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-100 ${
                        errors.phone ? 'border-red-500' : 'border-slate-200 focus:border-emerald-500 text-slate-800'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.phone}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Email *
                    </label>
                    <input
                      id="registry-email"
                      type="email"
                      placeholder="Nhập địa chỉ email hợp lệ"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`block w-full px-4 py-3 border text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-100 ${
                        errors.email ? 'border-red-500' : 'border-slate-200 focus:border-emerald-500 text-slate-800'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.email}</p>}
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Mật khẩu *
                    </label>
                    <input
                      id="registry-password"
                      type="password"
                      placeholder="Tối thiểu 8 ký tự"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`block w-full px-4 py-3 border text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-100 ${
                        errors.password ? 'border-red-500' : 'border-slate-200 focus:border-emerald-500 text-slate-800'
                      }`}
                    />
                    {errors.password && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.password}</p>}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Xác nhận mật khẩu *
                    </label>
                    <input
                      id="registry-confirm-password"
                      type="password"
                      placeholder="Nhập lại mật khẩu khớp nhau"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={`block w-full px-4 py-3 border text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-100 ${
                        errors.confirmPassword ? 'border-red-500' : 'border-slate-200 focus:border-emerald-500 text-slate-800'
                      }`}
                    />
                    {errors.confirmPassword && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.confirmPassword}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* BƯỚC 3A: Xác minh NÔNG DÂN */}
            {step === 3 && role === 'farmer' && (
              <div id="step-verify-farmer" className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* CCCD No */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Số căn cước công dân (12 số) *
                    </label>
                    <input
                      id="registry-cccd"
                      type="text"
                      placeholder="Nhập chính xác 12 chữ số CCCD"
                      value={cccd}
                      onChange={(e) => setCccd(e.target.value)}
                      className={`block w-full px-4 py-3 border text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-100 ${
                        errors.cccd ? 'border-red-500' : 'border-slate-200 focus:border-emerald-500 text-slate-800'
                      }`}
                    />
                    {errors.cccd && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.cccd}</p>}
                  </div>

                  {/* CCCD Mặt Trước File */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                      Ảnh CCCD mặt trước *
                    </label>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      ref={fileRefFront} 
                      onChange={(e) => handleFileUpload(e, 'front')}
                    />
                    <div 
                      id="upload-front-container"
                      onClick={() => fileRefFront.current?.click()}
                      className={`h-36 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors p-3 ${
                        cccdFront ? 'border-emerald-400 bg-emerald-50/20' : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {cccdFront ? (
                        <img src={cccdFront} alt="CCCD mặt trước" className="h-full w-full object-cover rounded-xl" />
                      ) : (
                        <>
                          <Upload className="w-5 h-5 text-slate-400" />
                          <span className="text-xs font-bold text-slate-600">Ấn để tải file ảnh</span>
                          <span className="text-[10px] text-slate-400 text-center">JPG, PNG (mặt có hình chân dung)</span>
                        </>
                      )}
                    </div>
                    {errors.cccdFront && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.cccdFront}</p>}
                  </div>

                  {/* CCCD Mặt Sau File */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                      Ảnh CCCD mặt sau *
                    </label>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      ref={fileRefBack} 
                      onChange={(e) => handleFileUpload(e, 'back')}
                    />
                    <div 
                      id="upload-back-container"
                      onClick={() => fileRefBack.current?.click()}
                      className={`h-36 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors p-3 ${
                        cccdBack ? 'border-emerald-400 bg-emerald-50/20' : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {cccdBack ? (
                        <img src={cccdBack} alt="CCCD mặt sau" className="h-full w-full object-cover rounded-xl" />
                      ) : (
                        <>
                          <Upload className="w-5 h-5 text-slate-400" />
                          <span className="text-xs font-bold text-slate-600">Ấn để tải file ảnh</span>
                          <span className="text-[10px] text-slate-400 text-center">JPG, PNG (mặt có dấu vân tay)</span>
                        </>
                      )}
                    </div>
                    {errors.cccdBack && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.cccdBack}</p>}
                  </div>

                  {/* Province Selection */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Tỉnh thành canh tác *
                    </label>
                    <select
                      id="registry-province-farmer"
                      value={farmProvince}
                      onChange={(e) => setFarmProvince(e.target.value)}
                      className="block w-full px-4 py-3 border border-slate-200 text-sm rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 text-slate-800 font-semibold bg-white"
                    >
                      {VIETNAMESE_PROVINCES.map((prov) => (
                        <option key={prov} value={prov}>{prov}</option>
                      ))}
                    </select>
                  </div>

                  {/* District / Ward */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Huyện / Xã canh tác *
                    </label>
                    <input
                      id="registry-district-farmer"
                      type="text"
                      placeholder="Ví dụ: Thới Lai, Trường Xuân"
                      value={farmDistrict}
                      onChange={(e) => setFarmDistrict(e.target.value)}
                      className={`block w-full px-4 py-3 border text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-100 ${
                        errors.farmDistrict ? 'border-red-500' : 'border-slate-200 focus:border-emerald-500 text-slate-800'
                      }`}
                    />
                    {errors.farmDistrict && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.farmDistrict}</p>}
                  </div>

                  {/* Farm Area */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Diện tích canh tác (ha) *
                    </label>
                    <input
                      id="registry-area-farmer"
                      type="number"
                      step="0.1"
                      placeholder="Nhập số thực (ví dụ: 12.5)"
                      value={farmArea}
                      onChange={(e) => setFarmArea(e.target.value)}
                      className={`block w-full px-4 py-3 border text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-100 ${
                        errors.farmArea ? 'border-red-500' : 'border-slate-200 focus:border-emerald-500 text-slate-800'
                      }`}
                    />
                    {errors.farmArea && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.farmArea}</p>}
                  </div>

                  {/* Certifications Checkbox */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                      Chứng nhận đang có
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {['VietGAP', 'GlobalGAP', 'Organic', 'Chưa có'].map((cert) => {
                        const isChecked = farmCerts.includes(cert);
                        return (
                          <button
                            key={cert}
                            type="button"
                            id={`cert-toggle-${cert}`}
                            onClick={() => handleCertToggle(cert)}
                            className={`px-3 py-2 text-xs font-bold rounded-xl border transition-colors cursor-pointer ${
                              isChecked
                                ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            {isChecked ? '✓ ' : ''}{cert}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Crops Selection (Full block) */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                      Nông sản đang canh tác * (Chọn nhiều mục)
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {CROPS_OPTIONS.map((crop) => {
                        const isChecked = farmCrops.includes(crop.label);
                        return (
                          <button
                            key={crop.id}
                            type="button"
                            id={`crop-toggle-farm-${crop.id}`}
                            onClick={() => handleCropToggle(crop.label, 'farm')}
                            className={`p-3 text-xs font-semibold rounded-xl border text-center transition-all cursor-pointer truncate ${
                              isChecked
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold shadow-sm'
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {crop.label}
                          </button>
                        );
                      })}
                    </div>
                    {errors.farmCrops && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.farmCrops}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* BƯỚC 3B: Xác minh NHÀ MÁY */}
            {step === 3 && role === 'factory' && (
              <div id="step-verify-factory" className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company Name */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Tên doanh nghiệp / Cơ sở thu mua *
                    </label>
                    <input
                      id="registry-business-name"
                      type="text"
                      placeholder="Ví dụ: Công ty XNK Lương thực Miền Nam"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className={`block w-full px-4 py-3 border text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-100 ${
                        errors.businessName ? 'border-red-500' : 'border-slate-200 focus:border-emerald-500 text-slate-800'
                      }`}
                    />
                    {errors.businessName && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.businessName}</p>}
                  </div>

                  {/* Tax Code */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Mã số thuế doanh nghiệp *
                    </label>
                    <input
                      id="registry-tax-code"
                      type="text"
                      placeholder="Nhập 10 - 13 chữ số"
                      value={taxCode}
                      onChange={(e) => setTaxCode(e.target.value)}
                      className={`block w-full px-4 py-3 border text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-100 ${
                        errors.taxCode ? 'border-red-500' : 'border-slate-200 focus:border-emerald-500 text-slate-800'
                      }`}
                    />
                    {errors.taxCode && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.taxCode}</p>}
                  </div>

                  {/* Processing Capacity */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Công suất chế biến (tấn/ngày) *
                    </label>
                    <input
                      id="registry-factory-capacity"
                      type="number"
                      placeholder="Ví dụ: 150"
                      value={factoryCapacity}
                      onChange={(e) => setFactoryCapacity(e.target.value)}
                      className={`block w-full px-4 py-3 border text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-100 ${
                        errors.factoryCapacity ? 'border-red-500' : 'border-slate-200 focus:border-emerald-500 text-slate-800'
                      }`}
                    />
                    {errors.factoryCapacity && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.factoryCapacity}</p>}
                  </div>

                  {/* Upload License */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                      Giấy phép đăng ký kinh doanh *
                    </label>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      ref={fileRefLicense} 
                      onChange={(e) => handleFileUpload(e, 'license')}
                    />
                    <div 
                      id="upload-license-container"
                      onClick={() => fileRefLicense.current?.click()}
                      className={`h-36 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors p-3 ${
                        businessLicense ? 'border-emerald-400 bg-emerald-50/20' : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {businessLicense ? (
                        <img src={businessLicense} alt="GPKD" className="h-full w-full object-cover rounded-xl" />
                      ) : (
                        <>
                          <Upload className="w-5 h-5 text-slate-400" />
                          <span className="text-xs font-bold text-slate-600">Ấn để tải giấy tờ GPKD bản gốc chụp chính diện</span>
                          <span className="text-[10px] text-slate-400 text-center">Định dạng PNG, JPG rõ nét không loá sáng</span>
                        </>
                      )}
                    </div>
                    {errors.businessLicense && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.businessLicense}</p>}
                  </div>

                  {/* Province Selection */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Tỉnh thành đặt cơ sở *
                    </label>
                    <select
                      id="registry-province-factory"
                      value={factoryProvince}
                      onChange={(e) => setFactoryProvince(e.target.value)}
                      className="block w-full px-4 py-3 border border-slate-200 text-sm rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 text-slate-800 font-semibold bg-white"
                    >
                      {VIETNAMESE_PROVINCES.map((prov) => (
                        <option key={prov} value={prov}>{prov}</option>
                      ))}
                    </select>
                  </div>

                  {/* Factory Address details */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      Địa chỉ chi tiết nhà máy *
                    </label>
                    <input
                      id="registry-address-factory"
                      type="text"
                      placeholder="Số nhà, khu công nghiệp..."
                      value={factoryAddress}
                      onChange={(e) => setFactoryAddress(e.target.value)}
                      className={`block w-full px-4 py-3 border text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-100 ${
                        errors.factoryAddress ? 'border-red-500' : 'border-slate-200 focus:border-emerald-500 text-slate-800'
                      }`}
                    />
                    {errors.factoryAddress && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.factoryAddress}</p>}
                  </div>

                  {/* Search crops list */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                      Nông sản muốn thu mua * (Chọn nhiều mục)
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {CROPS_OPTIONS.map((crop) => {
                        const isChecked = factoryCrops.includes(crop.label);
                        return (
                          <button
                            key={crop.id}
                            type="button"
                            id={`crop-toggle-factory-${crop.id}`}
                            onClick={() => handleCropToggle(crop.label, 'factory')}
                            className={`p-3 text-xs font-semibold rounded-xl border text-center transition-all cursor-pointer truncate ${
                              isChecked
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold shadow-sm'
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {crop.label}
                          </button>
                        );
                      })}
                    </div>
                    {errors.factoryCrops && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.factoryCrops}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* BƯỚC 4: Xác nhận và tóm tắt */}
            {step === 4 && (
              <div id="step-registration-summary" className="space-y-6">
                <p className="text-sm text-slate-500 font-medium text-center">
                  Bà con vui lòng kiểm tra kỹ lưỡng các thông tin hiển thị bên dưới trước khi ký gửi để ban quản lý có hồ sơ đối soát chuẩn chỉ nhất.
                </p>

                {/* Profile Read Card Data Grid */}
                <div className="p-5.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-4">
                  <div className="border-b border-slate-200 pb-3 flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">Tóm tắt hồ sơ đề cử</span>
                    <span className="px-2.5 py-1 text-[10px] font-extrabold rounded-full bg-emerald-100 text-emerald-800 uppercase border border-emerald-200 shadow-sm">
                      {role === 'farmer' ? '🧑🌾 Nông Dân' : '🏭 Nhà Máy'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 text-sm">
                    <div>
                      <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest">Họ tên đại diện</span>
                      <span className="font-semibold text-slate-800 mt-0.5 block">{fullName}</span>
                    </div>

                    <div>
                      <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest">Email liên hệ</span>
                      <span className="font-semibold text-slate-800 mt-0.5 block">{email}</span>
                    </div>

                    <div>
                      <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest">Số điện thoại liên lạc</span>
                      <span className="font-semibold text-slate-800 mt-0.5 block">{phone}</span>
                    </div>

                    {role === 'farmer' ? (
                      <>
                        <div>
                          <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest">Địa điểm canh tác</span>
                          <span className="font-semibold text-slate-800 mt-0.5 block">{farmDistrict}, {farmProvince}</span>
                        </div>
                        <div>
                          <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest">Diện tích</span>
                          <span className="font-semibold text-slate-800 mt-0.5 block">{farmArea} hecta (ha)</span>
                        </div>
                        <div>
                          <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest">Các chứng chỉ đang có</span>
                          <span className="font-semibold text-slate-800 mt-0.5 block">
                            {farmCerts.length > 0 ? farmCerts.join(', ') : 'Chưa có chứng minh'}
                          </span>
                        </div>
                        <div className="sm:col-span-2">
                          <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Nông sản muốn kinh doanh</span>
                          <div className="flex flex-wrap gap-1.5 mt-0.5">
                            {farmCrops.map((c) => (
                              <span key={c} className="px-2 py-0.5 text-xs font-semibold rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">{c}</span>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest">Tên nhà máy</span>
                          <span className="font-semibold text-slate-800 mt-0.5 block">{businessName}</span>
                        </div>
                        <div>
                          <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest">Mã số thuế</span>
                          <span className="font-semibold text-slate-800 mt-0.5 block">{taxCode}</span>
                        </div>
                        <div>
                          <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest">Công suất xử lý dỡ</span>
                          <span className="font-semibold text-slate-800 mt-0.5 block">{factoryCapacity} tấn/ngày</span>
                        </div>
                        <div>
                          <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest">Địa chỉ nhà máy</span>
                          <span className="font-semibold text-slate-800 mt-0.5 block">{factoryAddress}, {factoryProvince}</span>
                        </div>
                        <div className="sm:col-span-2">
                          <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Loại nông sản thu mua chính</span>
                          <div className="flex flex-wrap gap-1.5 mt-0.5">
                            {factoryCrops.map((c) => (
                              <span key={c} className="px-2 py-0.5 text-xs font-semibold rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">{c}</span>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Terms conditions Agreement Checkbox */}
                <div className="flex items-start gap-3 p-3 text-sm">
                  <input
                    id="checkbox-registry-agree"
                    type="checkbox"
                    checked={isAgreeTerms}
                    onChange={(e) => setIsAgreeTerms(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 mt-1 cursor-pointer"
                  />
                  <label htmlFor="checkbox-registry-agree" className="text-slate-650 font-medium leading-relaxed leading-snug">
                    Tôi hoàn toàn cam kết đồng ý với <span className="text-emerald-600 hover:underline font-bold cursor-pointer">Điều khoản sử dụng</span> & <span className="text-emerald-600 hover:underline font-bold cursor-pointer">Chính sách bảo mật, cung cấp đúng chứng minh danh tính thật</span> trên nền tảng Nông Sản Sạch.
                  </label>
                </div>
              </div>
            )}

            {/* Back & Next Action Buttons */}
            <div className="mt-8 pt-5 border-t border-slate-100 flex justify-between items-center">
              {step > 1 ? (
                <button
                  id="btn-register-prev"
                  type="button"
                  onClick={handlePrev}
                  className="px-5 py-3 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Quay lại
                </button>
              ) : (
                <div />
              )}

              {step < 4 ? (
                <button
                  id="btn-register-next"
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-sm font-bold text-white transition-all cursor-pointer flex items-center gap-2 border border-emerald-555"
                >
                  Tiếp tục
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  id="btn-register-submit"
                  type="button"
                  onClick={handleSubmit}
                  className="px-8 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-sm font-extrabold text-white transition-all shadow-lg shadow-emerald-600/10 cursor-pointer flex items-center gap-2 border border-emerald-555"
                >
                  <UserCheck className="w-4 h-4" />
                  GỬI ĐĂNG KÝ
                </button>
              )}
            </div>
          </>
        ) : (
          /* Màn hình Chờ xét duyệt */
          <div id="registration-success-screen" className="text-center py-8 space-y-6 flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-500 shadow-sm animate-pulse">
              <Clock className="w-10 h-10 stroke-[2.5]" />
            </div>

            <div className="space-y-2">
              <h3 id="success-reg-title" className="text-2xl font-extrabold text-slate-800 tracking-tight">
                ⏳ Hồ sơn đăng ký đang chờ xét duyệt
              </h3>
              <p className="text-sm font-semibold text-amber-700 max-w-md mx-auto">
                Tài khoản của bà con đang được Admin Nông Sản Sạch đối soát giấy tờ hình ảnh CCCD/GPKD thực tế!
              </p>
            </div>

            <div className="max-w-md bg-slate-50/80 rounded-2xl border border-slate-100 p-5 space-y-3.5 text-xs text-left text-slate-550 font-medium">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                <p><strong>Thời gian xử lý:</strong> Phê chuẩn trong 1-2 ngày làm việc nhanh chóng.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                <p><strong>Liên hệ:</strong> Đội ngũ thẩm định sẽ gọi trực tiếp qua SĐT/Email đã niêm yết nếu cần bổ sung giấy tờ nông trại.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                <p><strong>Truy cập tạm:</strong> Hiện tại bạn có thể đăng nhập bằng các tài khoản Demo có sẵn góc login để xem trước tức thì.</p>
              </div>
            </div>

            <button
              id="btn-return-login"
              type="button"
              onClick={onNavigateToLogin}
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-sm font-bold text-white transition-colors cursor-pointer border border-emerald-555"
            >
              Về trang đăng nhập
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
