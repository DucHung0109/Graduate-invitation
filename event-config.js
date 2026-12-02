/**
 * ============================================================================
 * FILE CẤU HÌNH THÔNG TIN SỰ KIỆN LỄ TỐT NGHIỆP (CHỈ CẦN CHỈNH SỬA FILE NÀY)
 * ============================================================================
 * Mọi thông tin hiển thị trên website thiệp mời đều được lấy tự động từ đây.
 * Bạn không cần phải sửa trực tiếp trong index.html hay app.js.
 */

window.EVENT_CONFIG = {
  // 1. Thông tin nhân vật chính
  graduate: {
    fullName: "Nguyễn Đức Hưng", // [Tên của bạn]
    shortName: "Đức Hưng", // Tên ngắn hiển thị ở chữ ký & thanh điều hướng
    monogram: "ĐH", // 2 chữ cái viết tắt trên logo thiệp
    classYear: "Class of 2026",
    degree: "Cử nhân Công nghệ Thông tin", // [Bằng cấp / Chuyên ngành]
    university: "Trường Đại học Khoa học Tự nhiên - ĐHQG TP.HCM", // [Tên trường Đại học]
    portraitUrl:
      "./image.png",
    portraitAlt: "Ảnh chân dung lễ tốt nghiệp",
  },

  // 1b. Bìa thiệp mở đầu (Hiển thị trước khi nhấn mở thiệp)
  cover: {
    enabled: true, // Đặt false nếu muốn vào thẳng nội dung thiệp không qua bìa
    eyebrow: "Trân trọng kính mời",
    title: "Thiệp Mời Lễ Tốt Nghiệp",
    guestPrefix: "Kính mời", // Tiền tố trước tên khách trên bìa thiệp (khi có tên khách)
    subtitle: "Một tấm thiệp nhỏ gửi đến bạn cho ngày đặc biệt sắp tới.",
    buttonText: "Mở thiệp",
    hintText: "Chạm vào tấm thiệp hoặc nút bên trên để mở",
  },

  // 2. Nội dung Hero Section
  hero: {
    eyebrow: "Graduation Invitation",
    title: "You're Invited to My Graduation!",
    subtitle:
      "Một hành trình 4 năm rực rỡ sắp khép lại. Mình rất mong được đón tiếp bạn đến chung vui và lưu giữ khoảnh khắc trưởng thành thật đáng nhớ này.",
    primaryCtaText: "Xem lịch trình",
    secondaryCtaText: "Liên hệ khi đến nơi",
  },

  // 3. Thời gian & Địa điểm sự kiện
  event: {
    // Định dạng ISO 8601 (YYYY-MM-DDTHH:mm:ss+07:00) dùng cho đồng hồ đếm ngược
    targetDateISO: "2026-12-06T10:30:00+07:00",
    // Thời lượng dự kiến (phút) dùng khi khách lưu vào Lịch (Calendar)
    durationMinutes: 210,

    // Chuỗi hiển thị thời gian đẹp trên giao diện
    timeRange: "08:30 AM - 12:00 PM",
    dateDisplay: "Chủ Nhật, ngày 06/12/2026",
    fullDateTimeDisplay: "10:30 AM - Chủ Nhật, ngày 06/12/2026",

    // Địa điểm tổ chức
    venueName: "Trường ĐH Khoa học Tự nhiên ĐHQG-HCM · Cơ sở 1 (Nguyễn Văn Cừ)", // [Tên hội trường]
    address: "227 Nguyễn Văn Cừ, Phường 4, Quận 5, TP. Hồ Chí Minh", // [Địa chỉ cụ thể]
    googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=Tr%C6%B0%E1%BB%9Dng+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+Khoa+h%E1%BB%8Dc+T%E1%BB%B1+nhi%C3%AAn+227+Nguy%E1%BB%85n+V%C4%83n+C%E1%BB%AB+Qu%E1%BA%ADn+5", // [Link Google Maps]
    parkingNote: "Gửi xe tại cổng chính Nguyễn Văn Cừ, đi thẳng vào sảnh A.",
  },

  // 3b. Gợi ý các điểm gửi xe lân cận (Hiện modal khi nhấn "Địa điểm gửi xe")
  parking: {
    buttonText: "Địa điểm gửi xe",
    eyebrow: "",
    title: "Gửi xe ở đâu?",
    description:
      "Ngày lễ bãi xe trong trường thường nhanh đầy, bạn có thể gửi tại một trong các điểm lân cận sau:",
    spots: [
      {
        name: "Trong khuôn viên ĐH Khoa học Tự nhiên",
        detail: "227 Nguyễn Văn Cừ · Ngay trong trường (nên đi sớm)",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Truong+Dai+hoc+Khoa+hoc+Tu+nhien+227+Nguyen+Van+Cu+Quan+5+TP+HCM",
      },
      {
        name: "Trường ĐH Sư phạm TP.HCM",
        detail: "280 An Dương Vương · Ngay kế bên, đi bộ qua cổng nối hai trường",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Truong+Dai+hoc+Su+pham+TPHCM+280+An+Duong+Vuong+Quan+5",
      },
      {
        name: "TTTM Nowzone Fashion Mall",
        detail:
          "235 Nguyễn Văn Cừ · Đối diện trường, hầm giữ xe máy & ô tô rộng rãi",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Nowzone+Fashion+Mall+235+Nguyen+Van+Cu+Quan+1+TP+HCM",
      },
      {
        name: "Trường THPT Chuyên Lê Hồng Phong",
        detail: "235 Nguyễn Văn Cừ · Kế bên trường, thuận tiện đi bộ sang",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=THPT+Chuyen+Le+Hong+Phong+235+Nguyen+Van+Cu+Quan+5+TP+HCM",
      },
    ],
  },

  // 4. Lịch trình tóm tắt trong ngày lễ
  timeline: [
    {
      time: "08:30 - 09:00",
      title: "Đón khách & Check-in",
      description:
        "Gặp gỡ, trò chuyện đầu giờ và chụp ảnh lưu niệm tại khu vực backdrop ngoài sảnh.",
    },
    {
      time: "09:00 - 10:45",
      title: "Tham dự Lễ Tốt Nghiệp",
      description:
        "Nghi thức trao bằng chính thức tại hội trường. Nếu bạn đến trễ chút cũng đừng ngại nhắn cho mình nhé!",
    },
    {
      time: "10:45 - 12:00",
      title: "Chụp ảnh tự do & Chung vui",
      description:
        "Khoảnh khắc tung mũ, nhận hoa, chụp ảnh kỷ niệm cùng gia đình và hội bạn thân trong khuôn viên trường.",
    },
  ],

  // 6. Lời ngỏ mặc định (Personal Message)
  message: {
    heading: "Lời ngỏ gửi những người bạn đồng hành",
    greeting: "Thân gửi bạn,",
    // Mẫu lời chào khi có tên khách nhưng không viết greeting riêng ({name} sẽ tự thay bằng tên khách)
    greetingWithGuest: "Thân gửi {name},",
    paragraphs: [
      "Bốn năm đại học trôi qua nhanh như một cái chớp mắt — từ những buổi chạy deadline thâu đêm, những lần ngồi cùng nhau ở góc thư viện quen thuộc, cho đến những tiếng cười rộn ràng sau mỗi kỳ thi cuối kỳ.",
      "Mình thật sự trân trọng và biết ơn vì đã có bạn đồng hành trong một chương thanh xuân rực rỡ đến thế. Ngày tốt nghiệp sẽ chưa thể trọn vẹn nếu thiếu đi sự hiện diện của bạn.",
      "Hy vọng bạn có thể thu xếp chút thời gian ghé qua, dành cho nhau một cái ôm thật chặt và cùng chụp thật nhiều tấm ảnh kỷ niệm nhé!",
    ],
    closing: "Hẹn gặp bạn trong ngày vui của mình,",
  },

  // 7. Danh sách khách mời cá nhân hóa (tùy chọn)
  // - Cách 1: Khai báo trong đây và gửi link: ?to=gia-huy (có thể viết message riêng hoặc bỏ trống để dùng mặc định)
  // - Cách 2: Gửi nhanh không cần khai báo trước: ?name=Lan+Anh (dùng tên Lan Anh + lời ngỏ mặc định)
  guests: {
    "duc-hung": {
      name: "Đức Hưng",
      message: {
        greeting: "Gửi Đức Hưng,",
        paragraphs: [
          "Cảm ơn Đức Hưng suốt 4 năm đại học đã luôn đồng hành, từ những mùa đồ án căng thẳng cho tới ngày sắp nhận tấm bằng cử nhân.",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng Đức Hưng nhé!",
        ],
      },
    },

    "hue-tran": {
      name: "Huệ Trân",
      message: {
        greeting: "Gửi Huệ Trân,",
        paragraphs: [
          "Cảm ơn em đã đồng hành cùng anh suốt khoảng thời gian vừa qua. Nay anh tốt nghiệp rồi, hy vọng em sẽ có việc làm và nuôi anh nhé!",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng anh nhé!",
        ],
      },
    },

    "hoang-huy": {
      name: "Hoàng Huy",
      message: {
        greeting: "Gửi Hoàng Huy,",
        paragraphs: [
          "Cảm ơn Huy đã tư vấn cho Hưng vào con đường IT bất ổn này. Nay Hưng tốt nghiệp rồi, hy vọng Huy sẽ có mặt và có thêm những kỷ niệm cùng nhau. Chúc chúng ta sớm có việc làm",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng Đức Hưng nhé!",
        ],
      },
    },

    "dong-dun": {
      name: "Đông Dun",
      message: {
        greeting: "Gửi Đông Dun,",
        paragraphs: [
          "Cảm ơn Dun vì những ngày ở chung trọ được ăn món Dun nấu, những kỉ niệm đi chơi cùng nhau. Nay Hưng tốt nghiệp rồi, hy vọng Dun sẽ có mặt và có thêm những kỷ niệm cùng nhau. Để dành tiền tương lai chúng ta đi du lịch nữa nhé",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng Đức Hưng nhé!",
        ],
      },
    },

    "nhu-khue": {
      name: "Như Khuê",
      message: {
        greeting: "Gửi Như Khuê,",
        paragraphs: [
          "Cảm ơn Khuê vì đã là bạn, vì những cuộc đi chơi trong thời gian vừa qua. Nay Hưng tốt nghiệp rồi, hy vọng Khuê sẽ có mặt và có thêm những kỷ niệm cùng nhau. Tương lai nhóm mình đi du lịch nữa nhé",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng Đức Hưng nhé!",
        ],
      },
    },

    "nhat-hao": {
      name: "Nhật Hào",
      message: {
        greeting: "Gửi Nhật Hào,",
        paragraphs: [
          "Cảm ơn Hào vì đã là bạn, vì những cuộc đi chơi trong thời gian vừa qua. Nay Hưng tốt nghiệp rồi, hy vọng Hào sẽ có mặt và có thêm những kỷ niệm cùng nhau. Tương lai nhóm mình đi du lịch nữa nhé, và nhớ bớt nhão đi nhé!",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng Đức Hưng nhé!",
        ],
      },
    },

    "phuong-uyen": {
      name: "Phương Uyên",
      message: {
        greeting: "Gửi Phương Uyên,",
        paragraphs: [
          "Cảm ơn Uyên vì đã là bạn, vì những cuộc đi chơi trong thời gian vừa qua. Nay Hưng tốt nghiệp rồi, hy vọng Uyên sẽ có mặt và có thêm những kỷ niệm cùng nhau. Tương lai nhóm mình đi du lịch nữa nhé!",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng Đức Hưng nhé!",
        ],
      },
    },

    "dang-khoa": {
      name: "Đăng Khoa",
      message: {
        greeting: "Gửi anh Khoa,",
        paragraphs: [
          "Cảm ơn anh vì đã giới thiếu em ở Bosch, em thấy anh có vẻ chưa chơi nhiều với tụi em lắm, có thể là tụi em còn hơi con nít. Nay em tốt nghiệp rồi, hy vọng anh sẽ có mặt và có thêm những kỷ niệm cùng nhau. Hi vọng trong tương lai nhóm em có cơ hội đi chơi với anh nhiều hơn. Anh dùng oto chở đi thì càng tốt :>",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng Đức Hưng nhé!",
        ],
      },
    },

    "quoc-hoang": {
      name: "Quốc Hoàng",
      message: {
        greeting: "Gửi Quốc Hoàng,",
        paragraphs: [
          "Cảm ơn Hoàng vì đã là bạn, vì những cuộc đi chơi trong thời gian vừa qua. Nay Hưng tốt nghiệp rồi, hy vọng Hoàng sẽ có mặt và có thêm những kỷ niệm cùng nhau. Nhớ tập trung làm nhé, thấy hơi nhão rồi đấy!",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng Đức Hưng nhé!",
        ],
      },
    },

    "tuan-vu": {
      name: "Tuấn Vũ",
      message: {
        greeting: "Gửi Tuấn Vũ,",
        paragraphs: [
          "Cảm ơn Vũ vì đã là bạn, vì những cuộc đi chơi trong thời gian vừa qua. Nay Hưng tốt nghiệp rồi, hy vọng Vũ sẽ có mặt và có thêm những kỷ niệm cùng nhau. Tương lai anh em mình đi du lịch nhé, với bớt coi phim AI, bớt coi gái đi. Coi chừng thối não đấy!",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng Đức Hưng nhé!",
        ],
      },
    },

    "thien-phu": {
      name: "Thiên Phú",
      message: {
        greeting: "Gửi Thiên Phú,",
        paragraphs: [
          "Cảm ơn Phú vì đã là bạn, vì những cuộc đi chơi trong thời gian vừa qua. Nay Hưng tốt nghiệp rồi, hy vọng Phú sẽ có mặt và có thêm những kỷ niệm cùng nhau. Ráng học tập chăm chỉ, anh mong được dự lễ tốt nghiệp của em đấy!",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng Đức Hưng nhé!",
        ],
      },
    },
    
    "vu-duy": {
      name: "Vũ Duy",
      message: {
        greeting: "Gửi Vũ Duy,",
        paragraphs: [
          "Cảm ơn Duy vì đã là bạn, vì những cuộc đi chơi trong thời gian vừa qua. Nay Hưng tốt nghiệp rồi, hy vọng Duy sẽ có mặt và có thêm những kỷ niệm cùng nhau. Chịu khó ra ngoài đi chơi, chơi game với anh em đi nha. Thấy hơi làm biếng rồi đấy, coi chừng bị kick khỏi team đấy!",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng Đức Hưng nhé!",
        ],
      },
    },

    "xuan-thanh": {
      name: "Xuân Thành",
      message: {
        greeting: "Gửi Xuân Thành,",
        paragraphs: [
          "Cảm ơn Thành vì đã là bạn. Nay Hưng tốt nghiệp rồi, hy vọng Thành sẽ có mặt và có thêm những kỷ niệm cùng nhau. Hưng chờ được Thành kéo Hưng lên trong sự nghiệp đấy nhé!",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng Đức Hưng nhé!",
        ],
      },
    },

    "dong-nghiep": {
      name: "Các anh chị bạn đồng nghiệp",
      message: {
        greeting: "Gửi các anh chị bạn đồng nghiệp,",
        paragraphs: [
          "Cảm ơn tất cả mọi người vì những kỉ niệm ở công ty. Nay Hưng tốt nghiệp rồi, hy vọng mọi người sẽ có mặt và có thêm những kỷ niệm cùng nhau.",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng Đức Hưng nhé!",
        ],
      },
    },

    "ban-hoc": {
      name: "Bạn học",
      message: {
        greeting: "Gửi các bạn,",
        paragraphs: [
          "Cảm ơn mọi người vì đã là bạn, vì những kỉ niệm đã có cùng nhau. Nay Hưng tốt nghiệp rồi, hy vọng mọi người sẽ có mặt và có thêm những kỷ niệm cùng nhau. Hi vọng tương lai ra sau khi ra trường, mình vẫn có những cơ hội tụ tập cùng nhau!",
          "Ngày 06/12 này nhất định phải ghé trường chung vui và chụp thật nhiều ảnh kỷ niệm cùng Đức Hưng nhé!",
        ],
      },
    },

    "thu-ha": {
      name: "Thu Hà",
      // Không có mục message riêng -> tự động hiển thị lời ngỏ mặc định
    },
  },

  // 8. Thông tin liên hệ nhanh khi đến nơi (Footer)
  contact: {
    phoneDisplay: "0869 108 537", // [SĐT của bạn]
    phoneHref: "tel:+84869108536",
    zaloUrl: "https://zalo.me/0869108536",
    facebookUrl: "",
    note: "Khi đến cổng trường hoặc hội trường, đừng ngại gọi hoặc nhắn Zalo cho mình để mình ra đón ngay nhé!",
  },

  // 9. Hiệu ứng pháo giấy
  confetti: {
    fireOnPageLoad: true,
  },
};
