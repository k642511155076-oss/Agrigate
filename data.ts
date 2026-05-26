import { Farmer, Order, NewsPost, PurchaseRequest, FAQ, Account, Dispute, MarketStandard } from './types';

export const MOCK_FARMERS: Farmer[] = [
  {
    id: 1,
    name: "Nguyễn Văn An",
    province: "Cần Thơ",
    district: "Thới Lai",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces",
    rating: 4.8,
    reviewCount: 47,
    verified: true,
    area: 15,
    products: [
      { name: "Gạo ST25", price: 15000, stock: 30, unit: "tấn" },
      { name: "Gạo Jasmine", price: 13000, stock: 20, unit: "tấn" },
      { name: "Nàng Hương", price: 12500, stock: 15, unit: "tấn" }
    ],
    certifications: ["VietGAP"],
    capacity: "50 tấn/vụ",
    memberSince: "03/2023",
    completedOrders: 47,
    disputes: 0,
    description: "Gia đình canh tác lúa truyền thống 3 đời tại vùng Tây Nam Bộ. Áp dụng quy trình sản xuất sạch từ năm 2020, được cấp chứng nhận VietGAP. Có hệ thống máy sấy và kho chứa hiện đại, đảm bảo lúa gặt xong được xử lý giữ nguyên hương vị thơm ngon đặc trưng.",
    farming: {
      method: "Hữu cơ, không thuốc trừ sâu hóa học đạt chuẩn an toàn sinh học",
      water: "Nước sông Hậu thông qua hệ thống kênh thủy lợi nội đồng + giếng khoan kiểm định",
      seasons: ["Đông Xuân (1-3)", "Hè Thu (5-7)", "Thu Đông (9-11)"],
      equipment: "Máy gặt đập liên hợp Kubota, hệ thống lò sấy vỉ ngang 20 tấn/mẻ, máy đo độ ẩm hạt tự động"
    }
  },
  {
    id: 2,
    name: "Trần Thị Hoa",
    province: "Đắk Lắk",
    district: "Buôn Ma Thuột",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces",
    rating: 4.6,
    reviewCount: 32,
    verified: true,
    area: 8,
    products: [
      { name: "Cà phê Arabica", price: 45000, stock: 12, unit: "tấn" },
      { name: "Cà phê Robusta", price: 35000, stock: 8, unit: "tấn" }
    ],
    certifications: ["Organic", "4C"],
    capacity: "20 tấn/vụ",
    memberSince: "06/2022",
    completedOrders: 32,
    disputes: 1,
    description: "Canh tác cà phê hữu cơ đặc sản trên cao nguyên Buôn Ma Thuột ở độ cao 700-800m so với mực nước biển. Chúng tôi cam kết hái chín thủ công đạt tỷ lệ trên 95%, phơi khô tự nhiên trên giàn phơi nhà kính để hương vị cà phê phát triển hoàn hảo nhất.",
    farming: {
      method: "Canh tác hữu cơ 100%, bón phân vi sinh tự ủ từ vỏ cà phê",
      water: "Nguồn nước mưa tự nhiên tích trữ kết hợp tưới nhỏ giọt tiết kiệm từ hồ chứa riêng",
      seasons: ["Mùa thu hoạch chính vụ (Từ tháng 10 đến tháng 12 hàng năm)"],
      equipment: "Máy bóc vỏ lướt nước tơi, giếng phơi nhà màng bọc lưới chắn côn trùng rộng 2000m²"
    }
  },
  {
    id: 3,
    name: "Lê Hoàng Phúc",
    province: "Tiền Giang",
    district: "Cái Bè",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces",
    rating: 4.9,
    reviewCount: 61,
    verified: true,
    area: 5,
    products: [
      { name: "Xoài cát Hòa Lộc", price: 35000, stock: 8, unit: "tấn" },
      { name: "Xoài Đài Loan", price: 28000, stock: 5, unit: "tấn" }
    ],
    certifications: ["VietGAP", "GlobalGAP"],
    capacity: "15 tấn/vụ",
    memberSince: "01/2022",
    completedOrders: 61,
    disputes: 0,
    description: "Nhà vườn xoài cát Hòa Lộc lừng danh đất Cái Bè. Trái được bọc túi bảo vệ từ nhỏ giúp chống sâu bệnh và có lớp vỏ mịn đẹp không tì vết. Đảm bảo hàm lượng đường cao, cơm dày mịn, hương thơm nồng nàn đạt tiêu chuẩn xuất khẩu Nhật Bản, Hàn Quốc.",
    farming: {
      method: "VietGAP định hướng GlobalGAP, tối ưu bón phân kali sinh học",
      water: "Tưới trực tiếp bằng nước phù sa sông Tiền, có lọc cặn hữu cơ",
      seasons: ["Chính vụ (tháng 3-5)", "Nghịch vụ xử lý ra hoa sớm (tháng 10-12)"],
      equipment: "Hệ thống tưới tự động điều khiển qua smartphone, máy bao quả thủ công, kho lạnh mini 30m³"
    }
  },
  {
    id: 4,
    name: "Phạm Văn Tùng",
    province: "Bình Thuận",
    district: "Hàm Thuận Nam",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces",
    rating: 4.5,
    reviewCount: 28,
    verified: true,
    area: 12,
    products: [
      { name: "Thanh long ruột đỏ", price: 18000, stock: 25, unit: "tấn" },
      { name: "Thanh long ruột trắng", price: 12000, stock: 30, unit: "tấn" }
    ],
    certifications: ["VietGAP"],
    capacity: "60 tấn/vụ",
    memberSince: "08/2023",
    completedOrders: 28,
    disputes: 0,
    description: "Vùng đất Hàm Thuận Nam nổi danh với cây thanh long. Hộ canh tác quy mô lớn với giàn đèn chong kích thích nghịch vụ năng suất cao. Trái tai dai xanh, vỏ đỏ sẫm lấp lánh, thịt chắc ngọt thanh.",
    farming: {
      method: "Tiêu chuẩn VietGAP nghiêm ngặt, cách ly thuốc bảo vệ thực vật trước thu hoạch 21 ngày",
      water: "Nước giếng đào sâu qua lọc cát thạch anh kết hợp nước hồ hỗ trợ mùa hạn",
      seasons: ["Thu hoạch tự nhiên (tháng 5-9)", "Đánh đèn ấm trái nghịch vụ (tháng 11-3)"],
      equipment: "Trạm biến áp riêng chong đèn LED tiết kiệm điện, bể rửa sục ozone khử trùng công suất lớn"
    }
  },
  {
    id: 5,
    name: "Võ Thị Lan",
    province: "Lâm Đồng",
    district: "Đà Lạt",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces",
    rating: 4.7,
    reviewCount: 39,
    verified: true,
    area: 3,
    products: [
      { name: "Rau xà lách hữu cơ", price: 25000, stock: 2, unit: "tấn" },
      { name: "Cà chua bi", price: 22000, stock: 3, unit: "tấn" },
      { name: "Bắp cải tím", price: 15000, stock: 5, unit: "tấn" }
    ],
    certifications: ["Organic"],
    capacity: "10 tấn/tháng",
    memberSince: "05/2023",
    completedOrders: 39,
    disputes: 0,
    description: "Nhà kính Đà Lạt chuyên cung cấp rau củ quả thuần hữu cơ đạt kiểm định cao nhất. Đất trồng được luân canh xử lý nhiệt hạn chế sâu nấm. Cung cấp sản phẩm tươi rói trong ngày cho các chuỗi siêu thị cao cấp và nhà máy xuất khẩu.",
    farming: {
      method: "Hữu cơ sinh học thủy canh hồi lưu và trồng đất vi sinh nhà kính bọc nylon chắn mầm bệnh",
      water: "Nguồn nước suối ngầm tự nhiên Đà Lạt qua hệ thống lọc màng UF siêu sạch",
      seasons: ["Sản xuất quanh năm liên tục nhờ nhiệt độ tự nhiên ôn hòa"],
      equipment: "Nhà kính ôn đới tự động hóa điều khiển nhiệt độ độ ẩm, khay gieo thông minh nhập khẩu Đức"
    }
  },
  {
    id: 6,
    name: "Nguyễn Thanh Bình",
    province: "Kiên Giang",
    district: "Phú Quốc",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces",
    rating: 4.4,
    reviewCount: 19,
    verified: true,
    area: 2,
    products: [
      { name: "Hồ tiêu Phú Quốc", price: 120000, stock: 3, unit: "tấn" },
      { name: "Tiêu sọ", price: 150000, stock: 1, unit: "tấn" }
    ],
    certifications: ["VietGAP"],
    capacity: "4 tấn/năm",
    memberSince: "11/2022",
    completedOrders: 19,
    disputes: 0,
    description: "Hồ tiêu Phú Quốc nổi danh thơm nồng cay sâu đặc trưng khó trộn lẫn. Tiêu được thả chín đỏ tự nhiên trên cây rồi hái lặt thủ công từ vườn đồi truyền thống vững trải lâu đời.",
    farming: {
      method: "Canh tác truyền thống kết hợp tiêu chí VietGAP, bón phân phân chuồng oai mục bồi đất đỏ đất pha sỏi",
      water: "Nước giếng đá mácma thấm qua kẽ đá núi tự nhiên vô cùng giàu khoáng chất hữu ích",
      seasons: ["Mùa hái tiêu chín chính vụ từ giữa tháng 2 tới tháng 5 dương lịch"],
      equipment: "Nhà máy nghiền phân vi sinh tại chỗ, giàn gỗ phơi tiêu hứng nắng trực tiếp biển khơi"
    }
  },
  {
    id: 7,
    name: "Huỳnh Văn Khải",
    province: "Bến Tre",
    district: "Châu Thành",
    avatar: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150&h=150&fit=crop&crop=faces",
    rating: 4.6,
    reviewCount: 44,
    verified: true,
    area: 7,
    products: [
      { name: "Dừa xiêm xanh", price: 8000, stock: 50, unit: "tấn" },
      { name: "Dừa khô", price: 6000, stock: 30, unit: "tấn" },
      { name: "Cơm dừa nạo sấy", price: 45000, stock: 5, unit: "tấn" }
    ],
    certifications: ["VietGAP"],
    capacity: "80 tấn/tháng",
    memberSince: "02/2022",
    completedOrders: 44,
    disputes: 1,
    description: "Nhà vườn Bến Tre với dừa xiêm quả chuẩn bánh tẻ vừa nước ngọt lịm ngọt thanh ngọc ngà dồi dào khoáng vi sinh thiên nhiên. Thu hoạch bằng thuyền bè rạch dừa dồi dào phù sa mát rượi quanh năm.",
    farming: {
      method: "Nuôi cá mương ao dừa tự nhiên giúp dọn sạch bèo cỏ bón bùn dừa hàng năm cực tốt cho cây",
      water: "Sông ngòi rạch bao quanh chịu ảnh hưởng phù sa sông Tiền xanh mướt",
      seasons: ["Thu hoạch liên tục 12 tháng, cách 25 ngày thu hoạch một lứa trái bánh tẻ ngọt mát"],
      equipment: "Thuyền vận chuyển nông sản chuyên dụng, xe tời cáp kéo từ mương rạch lên bờ đập"
    }
  },
  {
    id: 8,
    name: "Trần Văn Hùng",
    province: "An Giang",
    district: "Long Xuyên",
    avatar: "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=150&h=150&fit=crop&crop=faces",
    rating: 4.8,
    reviewCount: 53,
    verified: true,
    area: 20,
    products: [
      { name: "Cá tra phi lê", price: 55000, stock: 40, unit: "tấn" },
      { name: "Cá ba sa", price: 48000, stock: 20, unit: "tấn" }
    ],
    certifications: ["GlobalGAP", "ASC"],
    capacity: "60 tấn/tháng",
    memberSince: "09/2021",
    completedOrders: 53,
    disputes: 0,
    description: "Bè cá công nghệ cao trên vùng nước chảy xiết ngã ba sông An Giang. Cá tra đạt kiểm tra khắt khe không tồn dư kháng sinh dòng cấm, mỡ trắng trong, cơ thịt săn dẻo thơm nguyên bản.",
    farming: {
      method: "Hệ thống kiểm soát sục khí dòng nước thông minh, chế độ cho ăn nghiêm ngặt tự động định lượng",
      water: "Nước sông Hậu tự nhiên lưu chuyển tốc độ cao giúp thải lọc bài tiết chất bã hữu cơ không ứ đọng",
      seasons: ["Thả giống gối vụ liên tục cung cấp bền vững hàng tuần không đứt gãy nguồn cung"],
      equipment: "Bè nuôi hợp kim kiên cố nhập khẩu Na Uy, máy nghiền kiểm định thức ăn vi sinh cảm biến độ đục"
    }
  },
  {
    id: 9,
    name: "Lý Thị Kim Ngân",
    province: "Sóc Trăng",
    district: "Mỹ Xuyên",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=faces",
    rating: 4.5,
    reviewCount: 22,
    verified: false,
    area: 10,
    products: [
      { name: "Tôm thẻ chân trắng", price: 180000, stock: 5, unit: "tấn" },
      { name: "Tôm sú", price: 250000, stock: 2, unit: "tấn" }
    ],
    certifications: ["ASC"],
    capacity: "7 tấn/tháng",
    memberSince: "04/2024",
    completedOrders: 22,
    disputes: 0,
    description: "Mô hình nuôi tôm lúa bền vững lý tưởng: mùa lúa làm ngọt đất, mùa tôm tận dụng rơm rạ rêu mục làm thức ăn vi sinh lành tính bổ sung. Đảm bảo tôm săn chắc, vỏ óng ánh vị giòn ngọt vô cùng thơm béo.",
    farming: {
      method: "Nuôi tôm sinh thái kết hợp canh tác lúa hữu cơ tuyệt đối không dùng hoá chất diệt nấm hại",
      water: "Lấy nước thủy triều cửa luồng kiểm soát độ mặn ngập rạch theo kỳ trăng tự nhiên thích hợp",
      seasons: ["Mùa tôm chính vụ thu hoạch rải đều (tháng 4 đến tháng 9 dương lịch hàng năm)"],
      equipment: "Quạt đảo nước Oxy công suất cao, thiết bị tự động kiểm tra PH và khí độc đáy ao nhanh chóng"
    }
  },
  {
    id: 10,
    name: "Đặng Minh Tuấn",
    province: "Đồng Tháp",
    district: "Sa Đéc",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&h=150&fit=crop&crop=faces",
    rating: 4.3,
    reviewCount: 15,
    verified: true,
    area: 6,
    products: [
      { name: "Sầu riêng Ri6", price: 85000, stock: 10, unit: "tấn" },
      { name: "Sầu riêng Monthong", price: 95000, stock: 8, unit: "tấn" }
    ],
    certifications: ["VietGAP"],
    capacity: "18 tấn/vụ",
    memberSince: "07/2023",
    completedOrders: 15,
    disputes: 0,
    description: "Vườn cây trái sầu riêng lâu năm vùng đất Sa Đéc trù phú phù sa bồi đắp ngọt ngào. Trái nở múi căng mọng, cơm vàng dẻo béo ngậy đượm đà, hạt lép tẹt hoàn toàn tự nhiên không sử dụng thuốc thúc chín ép bảo quản độc hại.",
    farming: {
      method: "Quy trình chăm sóc sạch VietGAP kết hợp bón lót hữu cơ phân chuồng sinh học 100%",
      water: "Tưới phun sương tự động dẫn nguồn phù sa sông Tiền thông suốt giàu kali có lợi",
      seasons: ["Thu hoạch rộ chính vụ từ giữa tháng 4 tới cuối tháng 6 dương lịch"],
      equipment: "Ròng rọc dây tời thu hoạch tránh dập vỡ, máy phân loại và tách hạt sấy mát khép kín"
    }
  }
];

export const MOCK_REVIEWS = [
  {
    id: 1,
    buyerName: "Công ty XNK nông sản Phương Nam",
    buyerAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop",
    rating: 5,
    comment: "Gạo ST25 chất lượng xuất sắc, độ ẩm đạt chuẩn 14% vô cùng lý tưởng, hạt gạo đều bóng không nứt vỡ dăm. Hợp tác đóng gói giao hàng chuẩn chỉ đúng hẹn, không thiếu hụt cân nặng mảy may nào. Sẽ tiếp tục ký kết đặt hàng bền vững dài hạn.",
    date: "15/03/2025",
    productBought: "Gạo ST25"
  },
  {
    id: 2,
    buyerName: "Nhà máy chế biến lương thực Tiến Thành",
    buyerAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop",
    rating: 4,
    comment: "Sản phẩm đạt chuẩn VietGAP xuất khẩu cao, kết quả kiểm nghiệm dư lượng thuốc BVTV đều dưới ngưỡng phát hiện cực an tâm. Đóng bao đũa hai đầu cẩn thận chắc chắn. Chỉ có môt điểm trừ nhẹ là giao trễ hẹn 1 ngày do bão lũ rào cản đường sá miền tây.",
    date: "02/02/2025",
    productBought: "Gạo Jasmine"
  },
  {
    id: 3,
    buyerName: "Tập đoàn Agri Export Co. Ltd",
    buyerAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop",
    rating: 5,
    comment: "Đây là lần thứ 5 công ty chúng tôi hợp tác thu mua từ anh An và tập thể hợp tác xã Thới Lai. Chưa bao giờ gặp phải thất vọng về uy tín hay chất lượng lúa gạo. Hàng hoá đồng đều đạt chuẩn xuất cảng, hỗ trợ sấy lặp mẫu đo ẩm tại chổ chu đáo.",
    date: "20/01/2025",
    productBought: "Nàng Hương"
  },
  {
    id: 4,
    buyerName: "Hãng thực phẩm chế biến Saigon Food Processing",
    buyerAvatar: "https://images.unsplash.com/photo-1543132220-4bf3ec62657e?w=80&h=80&fit=crop",
    rating: 5,
    comment: "Quy trình sấy nông sản chất lượng bảo đảm giữ nguyên vẹn mùi thơm nồng nàn dịu ngọt tự nhiên. Vùng canh tác quy mô lớn được quy hoạch bài bản, có thể thoải mái mời đối tác xuất khẩu Nhật Bản ghé thăm quan ruộng trồng kiểm chứng.",
    date: "05/12/2024",
    productBought: "Gạo ST25"
  },
  {
    id: 5,
    buyerName: "Công ty xuất nhập khẩu Green Agri Vietnam",
    buyerAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop",
    rating: 4,
    comment: "Chất lượng lúa vô cùng ổn định suốt ba mùa vụ qua giúp chúng tôi ký các đơn bán sỉ ra nước ngoài tự tin. Giá cả hợp tác xã đưa ra hợp lý, sẵn lòng thương lượng chiết khấu hỗ trợ thêm cho các đơn hàng lớn vạn tấn dồn dập.",
    date: "18/11/2024",
    productBought: "Gạo Jasmine"
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: "DH-2024-001",
    farmerId: 1,
    farmerName: "Nguyễn Văn An",
    factoryName: "Công ty XNK Phương Nam",
    productName: "Gạo ST25",
    quantity: 5,
    unit: "tấn",
    totalPrice: 75000000,
    status: "shipping",
    date: "2026-05-25",
    trackingStep: 3,
    expectedDelivery: "14:30 Hôm nay",
    driverName: "Nguyễn Văn B",
    driverPhone: "0901 845 233",
    vehicleNo: "51C-845.22",
    progressPercent: 75,
    shippingRoute: "Cần Thơ → TP.HCM",
    paymentStatus: "paid"
  },
  {
    id: "DH-2024-002",
    farmerId: 2,
    farmerName: "Trần Thị Hoa",
    factoryName: "Nhà máy chế biến Tiến Thành",
    productName: "Cà phê Robusta",
    quantity: 8,
    unit: "tấn",
    totalPrice: 280000000,
    status: "shipping",
    date: "2026-05-24",
    trackingStep: 2,
    expectedDelivery: "17:00 Hôm nay",
    driverName: "Lê Văn Tám",
    driverPhone: "0982 174 912",
    vehicleNo: "47C-129.56",
    progressPercent: 40,
    shippingRoute: "Đắk Lắk → Bình Dương",
    paymentStatus: "paid"
  },
  {
    id: "DH-2024-003",
    farmerId: 3,
    farmerName: "Lê Hoàng Phúc",
    factoryName: "Agri Export Co. Ltd",
    productName: "Xoài cát Hòa Lộc",
    quantity: 4,
    unit: "tấn",
    totalPrice: 140000000,
    status: "completed",
    date: "2026-05-20",
    trackingStep: 4,
    expectedDelivery: "Đã giao 20/05",
    driverName: "Phạm Hùng Sơn",
    driverPhone: "0913 772 881",
    vehicleNo: "63C-091.22",
    progressPercent: 100,
    shippingRoute: "An Giang → Bình Dương",
    paymentStatus: "paid"
  },
  {
    id: "DH-2024-004",
    farmerId: 4,
    farmerName: "Phạm Văn Tùng",
    factoryName: "Saigon Food Processing",
    productName: "Thanh long ruột đỏ",
    quantity: 15,
    unit: "tấn",
    totalPrice: 270000000,
    status: "processing",
    date: "2026-05-25",
    trackingStep: 1,
    expectedDelivery: "28/05/2026",
    driverName: "Vũ Quốc Tuấn",
    driverPhone: "0909 334 112",
    vehicleNo: "86C-223.11",
    progressPercent: 15,
    shippingRoute: "Bình Thuận → TP.HCM",
    paymentStatus: "paid"
  },
  {
    id: "DH-2024-005",
    farmerId: 5,
    farmerName: "Võ Thị Lan",
    factoryName: "Green Agri Vietnam",
    productName: "Rau xà lách hữu cơ",
    quantity: 2,
    unit: "tấn",
    totalPrice: 50000000,
    status: "completed",
    date: "2026-05-18",
    trackingStep: 4,
    expectedDelivery: "Đã giao 18/05",
    progressPercent: 100,
    shippingRoute: "Lâm Đồng → TP.HCM",
    paymentStatus: "paid"
  },
  {
    id: "DH-2024-006",
    farmerId: 7,
    farmerName: "Huỳnh Văn Khải",
    factoryName: "Công ty XNK Phương Nam",
    productName: "Dừa xiêm xanh",
    quantity: 10,
    unit: "tấn",
    totalPrice: 80000000,
    status: "pending",
    date: "2026-05-26",
    trackingStep: 0,
    expectedDelivery: "Chờ xác nhận xe",
    progressPercent: 0,
    shippingRoute: "Bến Tre → TP.HCM",
    paymentStatus: "unpaid"
  },
  {
    id: "DH-2024-007",
    farmerId: 8,
    farmerName: "Trần Văn Hùng",
    factoryName: "Agri Export Co. Ltd",
    productName: "Cá tra phi lê",
    quantity: 12,
    unit: "tấn",
    totalPrice: 660000000,
    status: "processing",
    date: "2026-05-25",
    trackingStep: 2,
    expectedDelivery: "27/05/2026",
    progressPercent: 30,
    shippingRoute: "An Giang → Bình Dương",
    paymentStatus: "paid"
  },
  {
    id: "DH-2024-008",
    farmerId: 10,
    farmerName: "Đặng Minh Tuấn",
    factoryName: "Saigon Food Processing",
    productName: "Sầu riêng Ri6",
    quantity: 5,
    unit: "tấn",
    totalPrice: 425000000,
    status: "canceled",
    date: "2026-05-22",
    trackingStep: 0,
    expectedDelivery: "Bị hủy do thỏa thuận chất lượng",
    progressPercent: 0,
    shippingRoute: "Đồng Tháp → TP.HCM",
    paymentStatus: "refunding"
  },
  {
    id: "DH-2024-009",
    farmerId: 1,
    farmerName: "Nguyễn Văn An",
    factoryName: "Hãng thực phẩm chế biến Vinh Sang",
    productName: "Gạo Jasmine",
    quantity: 10,
    unit: "tấn",
    totalPrice: 130000000,
    status: "completed",
    date: "2026-05-15",
    trackingStep: 4,
    expectedDelivery: "Đã giao 15/05",
    progressPercent: 100,
    shippingRoute: "Cần Thơ → Vĩnh Long",
    paymentStatus: "paid"
  },
  {
    id: "DH-2024-010",
    farmerId: 3,
    farmerName: "Lê Hoàng Phúc",
    factoryName: "Hợp tác xã Bán lẻ Vinafood",
    productName: "Xoài cát Hòa Lộc",
    quantity: 2,
    unit: "tấn",
    totalPrice: 70000000,
    status: "completed",
    date: "2026-05-12",
    trackingStep: 4,
    expectedDelivery: "Đã giao 12/05",
    progressPercent: 100,
    shippingRoute: "Tiền Giang → TP.HCM",
    paymentStatus: "paid"
  }
];

export const MOCK_NEWS: NewsPost[] = [
  {
    id: 1,
    title: "Tiêu chuẩn xuất khẩu sầu riêng tươi sang thị trường tỷ dân Trung Quốc mới nhất năm 2026",
    summary: "Những thay đổi quan trọng về mã số vùng trồng, kiểm soát dư lượng kim loại nặng và quy cách đóng gói hộp carton thông khí mà bà con sầu riêng cần đặc biệt ghi nhớ.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop",
    tag: "Tiêu chuẩn xuất khẩu",
    date: "2026-05-24",
    author: "ThS. Nguyễn Hoàng Nam",
    views: 1250,
    content: [
      "Tổng cục Hải quan Trung Quốc mới đây đã công bố rà soát bổ sung thêm quy trình kiểm dịch sâu hại, đặc biệt đối với 3 loài rệp sáp giả và ruồi vàng hoang dã bám rễ. Hộp sầu riêng bọc carton phải đục tối thiểu 4 lỗ thông khí sạch và dán mã vạch truy xuất nguồn gốc đầy đủ rõ ràng.",
      "Vùng trồng sầu riêng phải đảm bảo có biện pháp quản lý cơ giới ngăn chim chóc và thú phá hại sầu riêng chín rụng. Các chứng từ vùng canh tác cần thể hiện rõ nhật ký sử dụng các loại thuốc diệt nấm cách ly ít nhất 25 ngày trước thời kỳ gõ quả.",
      "Ngoài ra, các nhà máy thu gom đóng gói sầu riêng từ Bình Thuận cho tới Đắk Lắk bắt buộc lắp đặt camera giám sát quy trình rửa, làm sạch gai bằng súng xịt khí áp lực cao sấy mát rồi phân cỡ nghiêm ngặt trước khi dán tem Hải quan."
    ]
  },
  {
    id: 2,
    title: "Nhu cầu gạo đặc sản ST25 hữu cơ tại khu vực Liên minh Châu Âu (EU) tiếp tục bùng nổ mạnh mẽ",
    summary: "Hiệp định EVFTA mở ra triển vọng vượt bậc cho gạo hạt dài chất dẻo cao Việt Nam xâm nhập phân khúc cao cấp châu Âu với giá bán gấp ba nội địa.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop",
    tag: "Thị trường thế giới",
    date: "2026-05-22",
    author: "Chuyên gia Kinh tế Phan Thị Hồng Ngọc",
    views: 940,
    content: [
      "Dòng gạo thơm cao đẳng như ST25 đóng bao bì giấy tự phân hủy bảo vệ môi trường đang được lòng người tiêu dùng khắt khe tại Đức, Pháp và Hà Lan. Mức thuế suất giảm ưu đãi về 0% theo kiểm ngạch hàng năm là cơ hội vàng để bứt phá sản lượng.",
      "Tuy nhiên, khâu kiểm nghiệm chất lượng hóa chất cực kỳ gắt gao. Chỉ cần phát hiện vết vô cùng nhỏ của Tricyclazole vượt ngưỡng 0.01 mg/kg toàn bộ lô container sẽ bị trả về lập tức hoặc đem đi tiêu hủy đền bù đắt đỏ.",
      "Do đó, mô hình Hợp tác xã VietGAP liên kết chặt chẽ cùng các kỹ sư nông nghiệp giám sát quy trình bón phân vi sinh tự nhiên là cánh cửa duy nhất đảm bảo đầu ra gạo đạt chuẩn an toàn vệ sinh tối ưu."
    ]
  },
  {
    id: 3,
    title: "Sự trỗi dậy của canh tác tuần hoàn: Mô hình lúa tôm mang lại lợi nhuận bền vững gấp đôi nông dân",
    summary: "Tận dụng chu kỳ tự nhiên đất đai để nuôi tôm sú sinh thái luân canh lúa giúp đất ngọt tự nhiên, cắt đứt các tác nhân nấm hại hiệu quả.",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&auto=format&fit=crop",
    tag: "Kỹ thuật nông nghiệp",
    date: "2026-05-19",
    author: "Kỹ sư Trần Minh Thuận",
    views: 1820,
    content: [
      "Tại các tỉnh bán đảo Cà Mau, Sóc Trăng, Bạc Liêu, mô hình một vụ lúa ngọt xen kề một vụ tôm lợ nước lợ đang chứng tỏ độ chịu mặn và lợi ích tuyệt vời thích ứng biến đổi khí hậu xâm nhập mặn toàn vùng dồn dập.",
      "Tôm thẻ, tôm sú tận dụng triệt để rong rêu dồi dào, sinh vật đáy và bốc tách rơm rạ mục mùa gặt trước làm chất dinh dưỡng thiết yếu giúp giảm giá phân bón cám thực phẩm tới 70% bình thường. Ngược lại chất thải tôm bón đáy bùn tạo mùn lý tưởng giúp mùa lúa sau hạt chắc bóng bẩy ngọt vị tự nhiên.",
      "Lợi nhuận gộp từ mô hình bền vững này đạt trên 130 triệu đồng/ha mỗi năm, gấp đôi thói quen độc canh lúa ba vụ truyền thống lạm dụng nhiều phân đạm độc hại bạc màu đất đai canh tác."
    ]
  },
  {
    id: 4,
    title: "Giá cà phê nhân xô Tây Nguyên tăng kỷ lục lịch sử chạm mốc đỉnh cao tự cổ chí kim",
    summary: "Ảnh hưởng hiện tượng thời tiết khô hạn El Nino diện rộng kéo dài tại Brazil và sương giá nghiêm trọng đe dọa trực tiếp đẩy quả rụng tại vùng nguyên liệu.",
    image: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=800&auto=format&fit=crop",
    tag: "Biến động thị trường",
    date: "2026-05-15",
    author: "Chuyên viên Phân tích Lê Thanh Sơn",
    views: 2400,
    content: [
      "Giá cà phê nhân Robusta ghi nhận mức giao dịch thương thảo vượt đỉnh khó tin mang lại nguồn lợi nhuận hạnh phúc vô song cho hộ nông dân Đắk Lắk, Lâm Đồng đầu tư trồng trọt nghiêm túc theo quy trình sạch hữu cơ bền vững.",
      "Các quốc gia châu Âu siết luật phá rừng EUDR bắt buộc nguồn gốc hạt cà phê phải xuất phát từ các bờ ruộng sạch đất không tranh chấp bảo tồn bảo vệ môi trường tự nhiên thúc đẩy sự tìm mua điên cuồng hàng Việt Nam đạt xác thực chứng chỉ 4C uy tín tốt.",
      "Tuy nhiên bà con không nên vội vã cơi nới diện tích trồng tự phát tràn lan phá rừng phòng hộ mà nên đầu tư sâu nâng cao chất lượng rang chín sâu nguyên hạt, liên kết chuỗi tạo bền vững dài lâu vượt qua biến động giảm giá chu kỳ nông sản."
    ]
  },
  {
    id: 5,
    title: "Ứng dụng máy bay không người lái (Drone) phun thuốc vi sinh sinh học dọn sạch sâu bệnh",
    summary: "Giải pháp công nghệ hiện đại vừa nâng cao năng suất phun gấp 10 lần sức người, bảo vệ tuyệt đối sức khỏe nông dân và định lượng chính xác bảo vệ môi trường.",
    image: "https://images.unsplash.com/photo-1543132220-4bf3ec62657e?w=800&auto=format&fit=crop",
    tag: "Chuyển đổi số",
    date: "2026-05-12",
    author: "TS. Lê Viết Quốc",
    views: 1100,
    content: [
      "Công nghệ phun bằng thiết bay điều khiển bay theo vệ tinh tự động rải đều giọt sương mịn bám nhanh kẽ lá. Giúp tiết kiệm lượng nước lên đến 90% và giảm hao hụt chi phí chế phẩm thuốc hữu cơ sinh học bảo vệ lúa rẫy 30%.",
      "Bảo vệ sức khỏe cho người trực tiếp phun nông nghiệp tuyệt đối khỏi dính hoá chất độc bám người dính sương mù độc hại. Thiết bị lập bản đồ mật độ sâu bọ quét quang phổ thông minh giúp dọn sâu đúng điểm bùng dịch giảm tải lây lan.",
      "Xứng đáng là giải pháp đầu tư trọng điểm hỗ trợ nông dân mở rộng thâm canh, từng bước hiện đại hóa đồng ruộng gắn kết các nhà nhập khẩu sắm đo độ uy tín số hóa quy trình chuẩn mực."
    ]
  },
  {
    id: 6,
    title: "Chứng nhận GlobalGAP và bước đệm vươn tầm thế giới cho nông sản trái cây sông Mekong",
    summary: "Muốn thâm nhập các thị trường cao cấp thu tiền đô như Mỹ, Canada, Nhật Bản bắt buộc vùng trồng dứt điểm đáp ứng các bộ tiêu chí khắt khe chuẩn quốc tế này.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&auto=format&fit=crop",
    tag: "Tiêu chuẩn xuất khẩu",
    date: "2026-05-08",
    author: "Bà Phạm Thanh Hà - Trưởng Ban Khảo sát VietCert",
    views: 790,
    content: [
      "Tiêu chuẩn thực hành nông nghiệp sạch toàn cầu đòi hỏi khắt khe xuyên suốt từ hồ sơ lý lịch giống, nguồn gốc phân bón kiểm thử an toàn, nguồn nước tuyệt đối không nhiễm coli mầm bệnh cho tới khâu thiết kế lều trại tắm rửa dọn vệ sinh hợp chuẩn cho lao động thủ công trồng trọt.",
      "Lưu trữ toàn bộ nhật ký số hóa kiểm định chất lượng dán nhãn định danh thùng đóng gói rạch ròi. Chi phí xây dựng quy trình có thể cao thuở ban đầu nhưng đây là lời bảo chứng chắc nịch bán giá sỉ tạ tấn cao gấp nhiều lần thông thường bấp bênh.",
      "Văn phòng nông nghiệp hợp tác đang triển khai chương trình hỗ trợ hoàn tiền phí tư vấn thủ tục cấp GlobalGAP lên đến 50% cho các hộ nông nghiệp đại diện đăng ký qua app Nông Sản Sạch."
    ]
  },
  {
    id: 7,
    title: "Bí quyết sấy khô mút dừa dừa xiêm tự nhiên giữ độ ẩm 4% thơm bùi giòn ngọt xuất sắc",
    summary: "Dừa khô dòn bánh tẻ sau khi xử lý qua lò sấy điện nhiệt độ kín hơi giúp sợi dừa trắng bóng tự nhiên không cần tẩm ướp tẩy trắng phẩm độc hại.",
    image: "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=800&auto=format&fit=crop",
    tag: "Kỹ thuật nông nghiệp",
    date: "2026-05-02",
    author: "Nghệ nhân Lâm Văn Bách",
    views: 650,
    content: [
      "Nhiều cơ sở bế tắc vì dừa sấy xong thường biến vàng hoặc ra dầu thiu chua nhanh hỏng. Bí mật nằm ở việc điều khiển nhiệt sấy dốc mát chậm tăng dần từ 45°C sủi nhiệt ẩm nhẹ lên cao 65°C trong phòng bão hòa lưu động quạt gió bốc hơi.",
      "Rửa sạch cơm dừa lát mỏng bằng muối biển bão hòa pha loãng giúp định hình hạt sáp dừa bóng láng mịn màng, loại trừ vi sinh vật yếm khí phá hoại bao bọc bề mặt hạt mứt dừa thơm ngon.",
      "Nhờ thế, dừa nạo sấy béo bùi giữ nguyên thành phần dầu dừa bổ dưỡng đóng gói túi nhôm định hình bảo quản lên tới 12 tháng không lo biến chất giao thương quốc tế."
    ]
  },
  {
    id: 8,
    title: "Nuôi cá tra tuần hoàn kiểm soát tầng đáy ao loại trừ hoàn toàn mùi hôi sình nước lợ",
    summary: "Áp dụng chế phẩm sinh học sục enzyme tiêu hủy chất thải cá kết hợp dọn bùn bùn mương tuần hoàn định kỳ giúp thịt cá trắng sạch săn chắc thắm thịt thơm.",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=800&auto=format&fit=crop",
    tag: "Kỹ thuật nông nghiệp",
    date: "2026-04-28",
    author: "Kỹ sư Thủy sản Võ Quốc Anh",
    views: 1340,
    content: [
      "Mùi bùn đặc trưng là rào cản chí tử khiến phi lê cá tra khó vào các kệ hàng bếp ăn thị trường cao cấp. Nguyên nhân do vi khuẩn lam Actinomyces phát triển bám đáy ao lầy thụ động sinh hóa thâm nhập trực tiếp vào mô cá.",
      "Giải quyết triệt để thông qua thả bổ sung cá lau kiếng đáy dọn rong rêu thối, định lượng sục chế phẩm vi sinh Bacillus xơi rác định kỳ ngăn ứ mạt mọc nấm đen rấp. Nước thải ao nuôi chuyển dòng tưới tiêu ruộng đồng trù phú tạo tuần hoàn tối mỹ bớt tốn phân hóa học.",
      "Chi phí sáp nhập chế độ ao tuần hoàn xử lý sạch hữu hiệu được đền đáp xứng đáng bằng giá thành xuất xưởng cá phi lê thơm dai đạt đỉnh chuẩn ASC xuất sang Mỹ ăn khách bậc nhất."
    ]
  }
];

export const MOCK_PURCHASE_REQUESTS: PurchaseRequest[] = [
  {
    id: 1,
    factoryName: "Tập Đoàn Xuất Nhập Khẩu Phương Nam Food",
    logo: "🏢",
    productName: "Gạo Jasmine chuẩn xuất khẩu",
    quantity: 120,
    unit: "tấn",
    priceRange: "13,500 - 14,000đ/kg",
    province: "Cần Thơ",
    description: "Cần gom đơn mua sỉ gạo Jasmine vụ Đông Xuân đạt chuẩn VietGAP thơm dẻo, độ ẩm dưới 14.5%, tấm nhỏ dưới 5%. Có xe tải tới thu mua bốc xếp trực tiếp tận bờ bao bãi ruộng.",
    deadline: "2026-06-15"
  },
  {
    id: 2,
    factoryName: "Công ty Cổ phần Cà phê Cao Nguyên Ban Mê",
    logo: "☕",
    productName: "Cà phê Robusta hái chín",
    quantity: 50,
    unit: "tấn",
    priceRange: "36,000 - 38,000đ/kg",
    province: "Đắk Lắk",
    description: "Thu mua sỉ hạt nhân xô và nhân khô cà phê Robusta, yêu cầu tỷ lệ chín đỏ hái tay trên 90%, không đen mốc, hạt đều sàng 16-18 sạch vỏ xơ. Đóng bao đay thương phẩm tiêu chuẩn khí 60kg.",
    deadline: "2026-06-30"
  },
  {
    id: 3,
    factoryName: "Tổng công ty Trái cây Nhiệt Đới Sài Gòn (Saigon Tropic)",
    logo: "🥭",
    productName: "Xoài cát Hòa Lộc bọc quả",
    quantity: 25,
    unit: "tấn",
    priceRange: "34,000 - 36,000đ/kg",
    province: "Tiền Giang",
    description: "Tìm kiếm các nhà vườn bọc bao quả chín đều da vàng hồng nhẵn căng, khối lượng trung bình đạt từ 450g-600g/quả trở lên xuất khẩu Châu Âu. Ưu tiên vườn có chứng nhận GlobalGAP sẵn có.",
    deadline: "2026-06-10"
  },
  {
    id: 4,
    factoryName: "Hệ thống Thực phẩm sạch Ba Huân Group",
    logo: "🥬",
    productName: "Cà chua bi hữu cơ nhà màng",
    quantity: 15,
    unit: "tấn",
    priceRange: "22,000 - 24,000đ/kg",
    province: "Lâm Đồng",
    description: "Thu mua cà chua bi ngọt lịm trồng hữu cơ sạch, thu xếp vận chuyển bằng xe lạnh chuyên dụng giữ tươi giòn. Đóng giỏ nhựa xuất khẩu 200g bọc tem mã màng bảo vệ thực phẩm.",
    deadline: "2026-06-05"
  },
  {
    id: 5,
    factoryName: "Doanh nghiệp Thủy sản Xuất khẩu Mekong Delta",
    logo: "🦐",
    productName: "Tôm sú sinh thái rừng ngập mặn",
    quantity: 30,
    unit: "tấn",
    priceRange: "240,000 - 250,000đ/kg",
    province: "Sóc Trăng",
    description: "Cần mua lượng lớn tôm sú quảng canh lột vỏ bóng bẩy vị giòn ngọt, kích thích tăng đàn tôm sú đạt kích cỡ thu hoạch từ 30-40 con/kg. Thanh toán chuyển khoản ngân hàng ngay khi bốc dỡ cân kéo.",
    deadline: "2026-06-25"
  },
  {
    id: 6,
    factoryName: "Nông sản sạch VinEco Vingroup",
    logo: "🥦",
    productName: "Bắp cải tím hữu cơ sạch",
    quantity: 8,
    unit: "tấn",
    priceRange: "14,500 - 15,500đ/kg",
    province: "Lâm Đồng",
    description: "Thu mua bắp cải cuốn búp chặt chắc tay không thối lõi, bọc màng kiếng tránh dập lá ngoài. Gom hàng liên tục trong 1 tháng phục vụ nhu cầu làm salad chuỗi siêu thị VinMart sầm uất toàn quốc.",
    deadline: "2026-06-20"
  },
  {
    id: 7,
    factoryName: "Nhà máy Sấy mứt dừa xuất khẩu Bến Tre Corp",
    logo: "🥥",
    productName: "Dừa khô dẻo chế biến mịn",
    quantity: 100,
    unit: "tấn",
    priceRange: "5,800 - 6,200đ/kg",
    province: "Bến Tre",
    description: "Tìm nguồn dừa xiêm khô dẻo lột vỏ tròn đều chuẩn bánh tẻ cạo sạch đầu mụn mủ, cơm dừa dẻo dày béo ngậy. Thu giữ gom xe cộ thu lứa lớn sáp dừa quanh vùng hẻo lánh Bến Tre.",
    deadline: "2026-07-15"
  },
  {
    id: 8,
    factoryName: "Công ty chế biến thức ăn đóng hộp Seaspimex",
    logo: "🐟",
    productName: "Cá tra tươi cỡ lớn phi lê sạch",
    quantity: 200,
    unit: "tấn",
    priceRange: "52,000 - 54,000đ/kg",
    province: "An Giang",
    description: "Hợp tác bao tiêu nguyên bè nuôi đạt chứng nhận ASC, cá đều nặng đạt chuẩn 800g-1.2kg phục vụ phay fillet cấp đông sâu nhanh đi xuất khẩu thị trường Bắc Mỹ khó tính.",
    deadline: "2026-07-20"
  }
];

export const MOCK_MARKETS: MarketStandard[] = [
  {
    id: "CN",
    country: "Trung Quốc",
    flag: "🇨🇳",
    standards: {
      pesticide: "Kiểm tra gắt gao danh mục hoạt chất bảo vệ (đặc biệt Carbendazim < 0.05 mg/kg, Chlorpyrifos tuyệt đối không tồn dư mảng bụi).",
      packaging: "Đóng gói bọc carton có thông khí đục 4 lỗ tối thiểu, bo góc xốp chống va chạm nứt vỡ, nhãn mác dán rõ Mã số vùng trồng do Cục Bảo vệ thực vật cấp duyệt.",
      quarantine: "Sấy sạch triệt để nấm hại, đất bẩn bám kẽ quả, súng phun khí thổi sạch hoàn toàn 3 giống rệp sáp và rệp muội bám cuống rễ sầu riêng thanh long.",
      certifications: ["Mã số Vùng Canh Tác (PUC)", "Mã cơ sở đóng gói xuất cảng (PHC) phê chuẩn"]
    },
    checklists: [
      { id: "cn-1", text: "Kiểm tra mã số vùng canh tác đã được Hải quan Trung Quốc (GACC) cấp hiệu lực hoạt động", checked: false },
      { id: "cn-2", text: "Hút sạch rệp sáp và hạt bụi hữu cơ bằng vòi khí nén áp lực cao 9kg hơi kéo", checked: false },
      { id: "cn-3", text: "Thiết kế nhãn mác song ngữ Trung - Anh dán chuẩn quy cách mâm đáy thùng carton", checked: false },
      { id: "cn-4", text: "Xử lý đệm chống dập bọc sốp màng bong bóng cho từng quả trái cây tránh tai gai gãy rụng", checked: false },
      { id: "cn-5", text: "Rà soát test ngẫu nhiên dư lượng thuốc trừ sâu BVTV, đảm bảo qua cửa khẩu không vướng đỏ", checked: false }
    ]
  },
  {
    id: "EU",
    country: "Châu Âu (EU)",
    flag: "🇪🇺",
    standards: {
      pesticide: "Cực kỳ khắt khe, áp dụng mức giới hạn tồn dư MRL cực thấp từ 0.01 mg/kg trở xuống cho hầu như mọi loại chất BVTV hiện đại.",
      packaging: "Ủng hộ bao bì thân thiện hệ sinh thái (giấy tự phân hủy, mành dừa, sợi cói bông dệt hố) không dùng nhựa PP dùng một lần.",
      quarantine: "Tờ khai xuất xứ nguồn gốc không liên quan đến đất rừng phòng hộ tự nhiên bị chặt phá (Đạo luật chống phá rừng EUDR có văn bản lưu giữ tọa độ định vị vệ tinh mốc ranh rảnh).",
      certifications: ["GlobalGAP", "Organic EU", "Chứng chỉ xác nhận không phá rừng (EUDR COMPLIANT)"]
    },
    checklists: [
      { id: "eu-1", text: "Truyền nộp bộ cơ sở dữ liệu File tọa độ ranh giới GPS đa giác vùng đồi trồng cà phê rẫy", checked: false },
      { id: "eu-2", text: "Kiểm thử mẫu nước tưới bồn dừa, bảo đảm không nhiễm Coliform thủy sản bẩn mầm bệnh", checked: false },
      { id: "eu-3", text: "Kiểm chứng dư lượng Benzimidazole và hoạt chất chống nấm nông sản dứt khoát dưới 0.01 ppm", checked: false },
      { id: "eu-4", text: "Chứng nhận truy xuất chuỗi trách nhiệm kiểm kê hành vi người lao động bóc lột sức trẻ em", checked: false },
      { id: "eu-5", text: "Đóng gói nông sản bao bọc các khay xơ dừa sinh phân hủy dán tem tiêu chuẩn Eco-friendly", checked: false }
    ]
  },
  {
    id: "US",
    country: "Hoa Kỳ (US)",
    flag: "🇺🇸",
    standards: {
      pesticide: "Đáp ứng đầy đủ tiêu chí quản lý thực phẩm của Cục FDA phê duyệt và cơ màng kiểm tra ô nhiễm vi sinh mầm bệnh do EPA ban hành.",
      packaging: "Mã hóa thông tin bảng thành phần dinh dưỡng chuẩn chỉnh bằng tiếng Anh theo phông FDA, ghi chú cảnh báo dị ứng sản phẩm nếu có rõ rành.",
      quarantine: "Bắt buộc đi qua cơ chế Chiếu Xạ Diệt Vi Sinh màng kiểm định đóng thùng kín niêm phong chì Hải quan kiểm soát chặt chẽ.",
      certifications: ["Xác thực Cơ sở FDA Mỹ", "Chứng nhận chiếu xạ tại nhà máy Sơn Sơn được ủy quyền hoàn tất"]
    },
    checklists: [
      { id: "us-1", text: "Xác minh số đăng ký FDA của doanh nghiệp sản xuất và nhà hợp tác xuất khẩu còn hạn", checked: false },
      { id: "us-2", text: "Gửi đợt gom hàng tới nhà máy chiếu xạ được Nhà nước Hoa Kỳ cấp phép ký niêm phong đóng hòm", checked: false },
      { id: "us-3", text: "Vết bao vây đóng mộc chống côn trùng chất gỗ pallet mộc đóng tàu nâng hạ xe cộ", checked: false },
      { id: "us-4", text: "In sơ đồ Nutrition Facts khẩu phần ăn theo hệ đo lường dặm tấc của cục quản lý FDA", checked: false },
      { id: "us-5", text: "Lập hồ sơ thông báo trước (Prior Notice) tới cổng thông tin hải quan bảo vệ biên giới CBP", checked: false }
    ]
  },
  {
    id: "JP",
    country: "Nhật Bản",
    flag: "🇯🇵",
    standards: {
      pesticide: "Hệ thống kiểm nghiệm rà soát danh mục hóa lý gồm gần 800 hoạt chất sâu bọ, siết kỷ luật ranh giới ẩm độ mốc lúa cực nề.",
      packaging: "Hộp dán mác tinh gọn tươm tất, kích cỡ quả đều tăm tắp, vỏ bóng láng không bong sẹo, có khay đệm giấy mềm ôm quả lót đáy.",
      quarantine: "Áp dụng phương pháp xử lý sấy nóng hơi nước bão hòa diệt ruồi đồi (Vapor Heat Treatment) với trái xoài, thanh long ngọt lịm.",
      certifications: ["Tiêu chuẩn Nông Nghiệp Nhật Bản (JAS Organic)", "Kiểm định sấy nhiệt hơi nước (VHT)"]
    },
    checklists: [
      { id: "jp-1", text: "Xử lý trái cây qua lò hấp hơi nước bão hòa 47°C sấy liên tục trong 20 phút diệt trứng ruồi", checked: false },
      { id: "jp-2", text: "Lựa chọn phân loại quả đồng đều kích thước tăm tắp (sai số cân nặng dưới 5% chênh lệch)", checked: false },
      { id: "jp-3", text: "Sử dụng bàn chải lông mềm dọn sạch lông măng, phấn đất bám ngoài vỏ vỏ bóng bẩy", checked: false },
      { id: "jp-4", text: "Dán nhãn mác có hiển thị mã vạch quét mã QR tra cứu cơ sở ủi phân hữu cơ sạch mầm", checked: false },
      { id: "jp-5", text: "Kiểm tra không tồn dư hoat chất mầm nấm tricyclazole theo hệ thống kiểm tra Hải quan Nhật", checked: false }
    ]
  },
  {
    id: "KR",
    country: "Hàn Quốc",
    flag: "🇰🇷",
    standards: {
      pesticide: "Áp dụng bộ quy tắc Hệ thống Quản lý Danh mục (PLS) cực kỳ gắt gao - tự động chặn đứng mọi chất không đăng ký phê duyệt trước.",
      packaging: "In ấn thông tin chi tiết bằng tem chữ Hàn hoặc tiếng Anh súc tích, hiển thị phân cấp chất lượng chuẩn hảo hạng.",
      quarantine: "Tẩy rửa tuyệt đối côn trùng nhỏ bằng sục sủi khí dung dịch ozone nồng độ thấp không thôi cay hoặc ảnh hưởng cấu trúc thịt trái.",
      certifications: ["Hồ sơ đăng ký Vùng trồng xuất khẩu sạch (Cục BVTV)", "Kiểm tra chất lượng kiểm dịch thú thực vật Hàn Quốc PQ"]
    },
    checklists: [
      { id: "kr-1", text: "Xác định mã đăng ký Cơ sở thu hoạch trong hệ thống thông tin đăng kiểm xuất khẩu Hàn Quốc", checked: false },
      { id: "kr-2", text: "Rửa quả sạch trong bồn sục khí Ozone diệt nấm khuẩn rắc bám ngoài da vỏ", checked: false },
      { id: "kr-3", text: "Đóng gói vỉ bọc màng co nhựa PP chống lọt ẩm nứt nẻ sần quả dòn ngọt thơm mát", checked: false },
      { id: "kr-4", text: "Cân kéo đếm đủ thùng dán băng keo tem nhãn cảnh bảo hàng dễ hư hại dập nát", checked: false },
      { id: "kr-5", text: "Nhập hồ sơ thông hành lấy giấy phép kiểm dịch thực vật SPS do Chi cục Việt Nam đại diện xuất", checked: false }
    ]
  }
];

export const MOCK_FAQS: FAQ[] = [
  {
    question: "Làm thế nào để tôi được cấp nhãn hiệu 'Đã xác minh' trên nông trại của mình?",
    answer: "Nông dân sau khi đăng ký tài khoản cần cung cấp ảnh chụp căn cước công dân (mặt trước & sau) chính xác, kèm thông tin chứng nhận diện tích canh tác rõ ràng. Admin của Nông Sản Sạch sẽ trực tiếp đối soát trong 1-2 ngày làm việc, liên hệ điện thoại xác nhận và duyệt cấp nhãn 'Đã xác minh CCCD' hoàn toàn miễn phí để tăng tin cậy giao dịch."
  },
  {
    question: "Hệ thống bảo vệ quyền lợi thanh toán của nông dân khỏi rủi ro bùng tiền ra sao?",
    answer: "Chúng tôi áp dụng mô hình liên kết ký quỹ đơn hàng. Nhà máy thu mua bắt buộc chuyển khoản thanh toán hoặc tạm ứng tối thiểu 50% giá trị đơn hàng vào tài khoản bảo chứng trung gian trước khi đội xe xuất phát bốc dỡ hàng. Khi nông sản cập bến nhà máy đạt tơm chất lượng, hai bên nhận đủ hàng, tiền ký quỹ sẽ mở khóa chuyển thẳng tới ví hoặc tài khoản nông dân lập tức."
  },
  {
    question: "Chi phí đăng ký tài khoản nông dân và đăng tin bán nông sản là bao nhiêu?",
    answer: "Nền tảng Nông Sản Sạch hỗ trợ nông dân đăng ký nông trại và niêm yết chào bán các loại sản phẩm miễn phí trọn đời nhằm khuyến khích chuyển đổi số. Chúng tôi chỉ thu phí giao dịch cực nhỏ 0.5% trên tổng giá trị đơn hàng thành công thực tế của nhà máy để vận hành hạ tầng bản đồ và thuê xe vận tải hỗ trợ."
  },
  {
    question: "Làm sao nông dân liên kết trực tiếp với đội xe vận tải đông lạnh để giữ rau quả tươi ngon?",
    answer: "Khi đơn hàng được xác lập trạng thái vận chuyển, hệ thống vận tải liên minh của app sẽ điều phối xe đông lạnh Container chuyên dụng hoạt động gần khu vực nông trại gối đầu gom quả sạch mượt. Thông tin số xe, số điện thoại lái xe và trạng thái lộ trình vĩ độ kinh độ cùng nhiệt độ mát thùng lạnh sẽ được hiển thị trực quan theo thời gian thực trên màn hình."
  },
  {
    question: "Mã số vùng trồng (PUC) xuất khẩu là gì và làm thế nào tôi đăng ký xin cấp?",
    answer: "Mã số vùng trồng là mã định danh cho một vùng sản xuất nông nghiệp nhằm theo dõi và kiểm soát tình hình dịch hại, truy xuất nguồn gốc nông sản xuất khẩu sang quốc tế. Bà con nông dân chuẩn bị hồ sơ gồm: Đơn đề nghị cấp mã, tờ khai thông tin diện tích, quy trình phun sâu bảo vệ gửi về Chi cục Trồng trọt và Bảo vệ thực vật địa phương để được thẩm định thực tế cấp mã."
  },
  {
    question: "Khi có tranh chấp về tỷ lệ dập nát hoặc chất lượng hoa tươi rau quả bốc dỡ xử lý ra sao?",
    answer: "Trong vòng 4 giờ kể từ thời điểm mở mui bốc hàng tại nhà máy, nếu phát hiện hàng lỗi sứt mẻ tỷ lệ vượt thỏa thuận, đội ngũ KCS nhà máy nhấn nút 'Khiếu nại tranh chấp' trên đơn hàng, tải lên hình ảnh chụp cân kéo phân loại lỗi thực tế. Hệ thống tạm khóa tiền ký quỹ. Đội ngũ hòa giải hỗ trợ Nông Sản Sạch sẽ can thiệp phân xử dựa trên chất lượng và chứng từ để chia tỷ lệ khấu trừ công tâm cho 2 bên."
  },
  {
    question: "Cẩm nang xuất khẩu các nước cập nhật tiêu chí mới định kỳ ra sao?",
    answer: "Cẩm nang quy chuẩn xuất sang Trung Quốc, EU, Mỹ, Nhật Bản, Hàn Quốc được các chuyên gia kinh tế nông nghiệp cập nhật trực tiếp hàng tuần theo văn bản mới nhất từ Cục Xuất Nhập Khẩu và Bộ Công Thương dán thông cáo. Bà con có thể tự do mở các checklist tự kiểm tra từng tiêu chí con và nhấn xuất 'Download PDF' để in ấn treo tường khu đóng gói."
  },
  {
    question: "Nhà máy thu mua có thể chấm điểm đánh giá nông dân mấy sao?",
    answer: "Các nhà máy sau khi nhận đủ nông sản và hoàn thành đơn hàng có thể đánh giá nông dân theo thang điểm 1-5 sao kèm nhận xét chi tiết và ghi nhận sản phẩm vụ nào. Điểm đánh giá trung bình sẽ hiển thị nổi bật trực tiếp ngoài giao diện tìm kiếm giúp nâng chất và đào lọc các nhà nông làm ăn uy tín cao."
  },
  {
    question: "Chorpyrifos và Tricyclazole là gì mà các thị trường sầu riêng, gạo cấm tuyệt đối?",
    answer: "Đây là hai hoạt chất nằm trong nhóm diệt sâu bọ và kích rễ nấm trừ hại cực kỳ độc bám lâu, dễ tồn dư xâm lấn ngấm sâu vào trong thớ thịt trái xoài hay lõi hạt lúa gạo thơm ngọt. Các nước phát triển áp dụng các công nghệ quét phân tích quang phổ vi lượng để quét tước trả hàng nếu phát hiện rần rần bất chấp giấy tờ đẹp đẽ."
  },
  {
    question: "Tôi không có chứng nhận VietGAP có thể bán nông sản trên app được không?",
    answer: "Hoàn toàn bình thường! Bà con tick chọn mục 'Chưa có' tại ô chứng nhận và nêu rõ cách thức gieo bón thuần hữu cơ truyền thống sạch sẽ của bản thân trong phần mô tả nông trại. Có rất nhiều nhà máy nhỏ tại Việt Nam tìm mua sỉ nguyên liệu dân dã mộc mạc giá nội địa hợp lý bốc liền bốc lẹ."
  }
];

export const INITIAL_ACCOUNTS: Account[] = [
  { id: 1, name: "Nguyễn Văn An", email: "farmer@demo.vn", phone: "0909123456", role: "farmer", status: "active", joinedDate: "2023-03-15", details: "Canh tác lúa sạch Thới Lai Cần Thơ, 15 ha" },
  { id: 2, name: "Công ty XNK Phương Nam", email: "factory@demo.vn", phone: "0918776655", role: "factory", status: "active", joinedDate: "2024-01-10", details: "Nhà chế biến gạo công suất 200 tấn/ngày" },
  { id: 3, name: "Phụ trách Hệ thống Admin", email: "admin@demo.vn", phone: "0988112233", role: "admin", status: "active", joinedDate: "2022-11-20", details: "Bảo trì và duyệt thông tin hệ thống" },
  { id: 4, name: "Trần Thị Hoa", email: "hoa.caphe@gmail.com", phone: "0934887711", role: "farmer", status: "active", joinedDate: "2022-06-05", details: "Nông trại cà phê hữu cơ Buôn Ma Thuột" },
  { id: 5, name: "Lê Hoàng Phúc", email: "phuc.xoai@tiengiang.vn", phone: "0903445588", role: "farmer", status: "active", joinedDate: "2022-01-22", details: "Nhà vườn xoài Cát Cái Bè" },
  { id: 6, name: "Phạm Văn Tùng", email: "tung.thanhlong@binhthuan.com", phone: "0913998822", role: "farmer", status: "active", joinedDate: "2023-08-30", details: "Canh tác 12 ha thanh long nghịch vụ" },
  { id: 7, name: "Võ Thị Lan", email: "lan.dalat@organic.vn", phone: "0922885566", role: "farmer", status: "active", joinedDate: "2023-05-12", details: "Nhà kính rau hữu cơ màng UF Đà Lạt" },
  { id: 8, name: "Nguyễn Thanh Bình", email: "binh.tieuphuquoc@gmail.com", phone: "0944005511", role: "farmer", status: "active", joinedDate: "2022-11-01", details: "Hồ tiêu Phú Quốc đồi cát sỏi sườn núi" },
  { id: 9, name: "Huỳnh Văn Khải", email: "khai.duabentre@yahoo.com", phone: "0977223344", role: "farmer", status: "active", joinedDate: "2022-02-18", details: "Vườn dừa xiêm xanh Châu Thành" },
  { id: 10, name: "Trần Văn Hùng", email: "hung.catra@angiang.vn", phone: "0905667799", role: "farmer", status: "active", joinedDate: "2021-09-05", details: "Bè cá tra sục ao tuần hoàn sông Hậu" },
  { id: 11, name: "Lý Thị Kim Ngân", email: "ngan.tomsutran@gmail.com", phone: "0912112233", role: "farmer", status: "active", joinedDate: "2024-04-12", details: "Mô hình dứa biển lúa tôm Mỹ Xuyên" },
  { id: 12, name: "Đặng Minh Tuấn", email: "tuan.sauriengev@outlook.com", phone: "0982554433", role: "farmer", status: "active", joinedDate: "2023-07-25", details: "Vườn sầu riêng Ri6 sấy hạt tẹt Đồng Tháp" },
  { id: 13, name: "Tập đoàn Café Highland", email: "hightland.cafe@bame.vn", phone: "0934556677", role: "factory", status: "active", joinedDate: "2023-02-15", details: "Thu mua Robusta gối vụ công suất cao" },
  { id: 14, name: "Fruit Export Sài Gòn", email: "co.fruitsg@vietspice.vn", phone: "0912001122", role: "factory", status: "active", joinedDate: "2023-06-25", details: "Xuất khẩu bưởi xoài thanh long hữu cơ" },
  { id: 15, name: "Công ty Rau Quả VinEco", email: "vineco.buying@vincom.com", phone: "0981992211", role: "factory", status: "active", joinedDate: "2022-05-18", details: "Cung cấp rau organic chuỗi siêu thị cả nước" },
  { id: 16, name: "Doanh nghiệp Thủy sản Mekong", email: "mekong.fish@seaspimex.vn", phone: "0909887711", role: "factory", status: "active", joinedDate: "2043-08-01", details: "Gia công đóng hộp fillet tôm dứa cá tra" },
  { id: 17, name: "Hộ thu mua sỉ Bùi Đạt", email: "datbui.trade@gmail.com", phone: "0933772244", role: "factory", status: "locked", joinedDate: "2024-02-16", details: "Bị khóa vì liên tiếp vi phạm hủy kèo bốc dỡ" },
  { id: 18, name: "Hợp tác xã sấy dừa Thắng Lợi", email: "thangloicoop@bentre.vn", phone: "0972445566", role: "factory", status: "active", joinedDate: "2022-03-20", details: "Hộ chế biến sơ sấy mâm dừa xiêm Châu Thành" },
  { id: 19, name: "Lương thực miền Nam Vinafood2", email: "buying@vinafood2.vn", phone: "0919223344", role: "factory", status: "active", joinedDate: "2021-12-12", details: "Nhu cầu gom vạn tấn gạo tẻ thơm xuất khẩu" },
  { id: 20, name: "Nông trại Gia Phát Lâm Đồng", email: "giaphatagri@gmail.com", phone: "0944881122", role: "farmer", status: "locked", joinedDate: "2024-03-01", details: "Bị khóa do gian dối mượn khống chứng chỉ VietGAP" }
];

export const INITIAL_DISPUTES: Dispute[] = [
  {
    id: "DSP-001",
    orderId: "DH-2024-001",
    farmerName: "Nguyễn Văn An",
    factoryName: "Công ty XNK Phương Nam",
    complainant: "factory",
    reason: "Nhà máy phản ánh phát hiện tỷ lệ tấm vụn đạt 6.5% trong khi thỏa thuận ban đầu cam kết không vượt quá 5%. Cần khấu trừ tiền lẻ.",
    amount: 5000000,
    status: "pending",
    date: "2026-05-25"
  },
  {
    id: "DSP-002",
    orderId: "DH-2024-002",
    farmerName: "Trần Thị Hoa",
    factoryName: "Nhà máy chế biến Tiến Thành",
    complainant: "farmer",
    reason: "Thương lái xe tải tới bốc hàng làm trầy rách rách bao đựng cà phê Robusta, làm rơi vãi khoảng 50kg cà phê chín phơi xuống mương xình bùn bẩn thỉu.",
    amount: 2500000,
    status: "pending",
    date: "2026-05-24"
  },
  {
    id: "DSP-003",
    orderId: "DH-2024-006",
    farmerName: "Huỳnh Văn Khải",
    factoryName: "Công ty XNK Phương Nam",
    complainant: "factory",
    reason: "Dừa xiêm bị vỡ tai sọ rỉ nước ngọt lịm lên các quả khác gây sủi bọt chua mốc khi xe bốc ghé TP.HCM.",
    amount: 3200000,
    status: "resolved",
    resolution: "Admin phán quyết: Khấu trừ 2,000,000đ từ tiền ký quỹ chuyển trả nhà máy. Phần dừa hỏng nông dân chịu trách nhiệm do khâu bốc xếp ban đầu.",
    date: "2026-05-18"
  },
  {
    id: "DSP-004",
    orderId: "DH-2024-004",
    farmerName: "Phạm Văn Tùng",
    factoryName: "Saigon Food Processing",
    complainant: "farmer",
    reason: "Hãng thực phẩm chậm trễ xác minh chất lượng vỏ thanh long tới 4 ngày khiến lô hàng tồn ụ ngoài bến chịu nắng nóng hao nước tóp vỏ rũ cánh héo râu.",
    amount: 15000000,
    status: "pending",
    date: "2026-05-23"
  },
  {
    id: "DSP-005",
    orderId: "DH-2024-008",
    farmerName: "Đặng Minh Tuấn",
    factoryName: "Saigon Food Processing",
    complainant: "factory",
    reason: "Sầu riêng Monthong bị dẹp rỗ gai đui sần rỉ nhựa mủ nặng nề, không đạt tỷ lệ cơm dẻo vàng ngọt như đã cam kết trước ngày chuyển.",
    amount: 45000000,
    status: "resolved",
    resolution: "Hai bên thống nhất hủy bỏ đơn hàng, hoàn trả 100% tiền tạm ứng bồi hoàn từ ví bảo chứng trung gian cho nhà máy thu mua, nông dân thu hồi hàng làm mứt bánh sấy.",
    date: "2026-05-22"
  },
  {
    id: "DSP-006",
    orderId: "DH-2024-007",
    farmerName: "Trần Văn Hùng",
    factoryName: "Agri Export Co. Ltd",
    complainant: "farmer",
    reason: "Điểm cân bến nhà máy ghi nhận 11,850 kg trong khi điểm cân xuất xưởng An Giang là 12,000 kg chênh lệch quá nhiều so với hao hụt nước tự nhiên 0.3%. Khách hàng đòi bớt xén.",
    amount: 8250000,
    status: "pending",
    date: "2026-05-25"
  }
];

export const MOCK_QUALITY_CHECKLIST_TEMPLATE = [
  { id: 1, text: "Nhật ký canh tác số hóa ghi đầy đủ quy trình tưới tiêu", category: "Canh Tác", checked: false },
  { id: 2, text: "Lịch sử phun phân bón vi sinh sinh học tuân thủ cách ly", category: "Dược Phẩm", checked: false },
  { id: 3, text: "Nguồn nước tưới qua bể lọc màng UF không nhiễm kim loại nặng", category: "Nguồn Nước", checked: false },
  { id: 4, text: "Độ ẩm hạt lúa lúa gặt đạt chuẩn dưới 14.5% khi đo máy", category: "Thành Phẩm", checked: false },
  { id: 5, text: "Chứng nhận VietGAP hoặc GlobalGAP còn hạn tối thiểu 6 tháng", category: "Pháp Lý", checked: false },
  { id: 6, text: "Bề mặt hoa quả nhẵn bóng sạch đất bám bụi cuống rễ", category: "Cảm Quan", checked: false },
  { id: 7, text: "Tỷ lệ quả dị hình dị tật dưới ngưỡng 3% chấp nhận", category: "Cảm Quan", checked: false },
  { id: 8, text: "Quy trình hái thủ công chín đỏ hạt cà phê đạt trên 90%", category: "Thu Hoạch", checked: false },
  { id: 9, text: "Được sấy mát sấy ráo lò hơi trước khi nhập túi giấy kín", category: "Chế Biến", checked: false },
  { id: 10, text: "Không phát hiện tồn dư độc chất diệt sâu Chlorpyrifos", category: "Dược Phẩm", checked: false },
  { id: 11, text: "Kiểm định âm tính vi khuẩn hiếu khí và Salmonella bẩn ao", category: "Sinh Học", checked: false },
  { id: 12, text: "Bao bì dán tem QR Code truy xuất chính xác tọa độ lô thửa ruộng", category: "Truy Xuất", checked: false },
  { id: 13, text: "Đóng gói thùng carton 5 lớp đục 4 lỗ thông khí sạch thơm", category: "Đóng Gói", checked: false },
  { id: 14, text: "Mộc gỗ pallet hun trùng sấy diệt mầm côn trùng nhỏ", category: "Vận Chuyển", checked: false },
  { id: 15, text: "Nhiệt độ xe chở đông lạnh duy trì ổn định 5°C - 8°C mát", category: "Vận Chuyển", checked: false },
  { id: 16, text: "Hộp lót giấy chống sốc riêng từng trái tránh dập tai dập râu", category: "Đóng Gói", checked: false },
  { id: 17, text: "Cân nặng tịnh thực tế nông sản bốc xếp đạt sai số dưới 1%", category: "Cân Đo", checked: false },
  { id: 18, text: "Chứng minh gốc ranh giới GPS không vướng rừng bảo tồn quốc gia", category: "Pháp Lý", checked: false },
  { id: 19, text: "Kiểm tra chất lượng gai quả căng đầy không chảy nhựa mật mủ", category: "Cảm Quan", checked: false },
  { id: 20, text: "Toàn bộ lao động thu hái mang găng tay cao su y tế khử khuẩn", category: "An Toàn", checked: false }
];
