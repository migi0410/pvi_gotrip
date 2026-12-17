/**
 * Dữ liệu & cấu hình trang giới thiệu sản phẩm Bảo hiểm du lịch quốc tế PVI GoTrip
 * Căn cứ: Quy tắc Bảo hiểm Du lịch quốc tế ban hành theo Quyết định số 491/QĐ-PVIBH
 * ngày 27/06/2025 của Tổng giám đốc Tổng công ty Bảo hiểm PVI (kèm Phụ lục 1)
 * và chương trình PVI GoTrip phân phối qua Hồng Ngọc Hà Travel.
 */

window.GOTRIP_CONFIG = {
  productName: 'PVI GoTrip',
  decisionRef: 'Quyết định số 491/QĐ-PVIBH ngày 27/06/2025 của Tổng giám đốc Tổng công ty Bảo hiểm PVI',
  pviUrl: 'https://www.pvi.com.vn/',
  hnhUrl: 'https://hongngocha.com/',
  privacyUrl: 'https://www.pvi.com.vn/vi/privacy-policy',
  // Điền đường dẫn Chính sách bảo mật khách hàng của Hồng Ngọc Hà Travel khi có
  hnhPrivacyUrl: '',

  // Các biểu mẫu & hướng dẫn bồi thường đính kèm trực tiếp (không dẫn link ngoài)
  claimFiles: [
    {
      label: 'Giấy yêu cầu trả tiền bảo hiểm (Tiếng Việt)',
      shortLabel: 'Giấy YCBT (VN)',
      ext: 'DOCX',
      url: './assets/Giay-yeu-cau-tra-tien-bao-hiem-VN.docx',
      fileName: 'Giay-yeu-cau-tra-tien-bao-hiem-VN.docx'
    },
    {
      label: 'Claim Form — Giấy YCBT (Tiếng Anh)',
      shortLabel: 'Claim Form (EN)',
      ext: 'DOCX',
      url: './assets/Claim-Form-EN.docx',
      fileName: 'Claim-Form-EN.docx'
    },
    {
      label: 'Biên bản / Bản tường trình tai nạn (Song ngữ)',
      shortLabel: 'Bản tường trình tai nạn',
      ext: 'DOCX',
      url: './assets/Bien-ban-tuong-trinh-tai-nan.docx',
      fileName: 'Bien-ban-tuong-trinh-tai-nan.docx'
    },
    {
      label: 'Hướng dẫn quy trình & khai báo hồ sơ',
      shortLabel: 'Hướng dẫn thủ tục',
      ext: 'PDF',
      url: './assets/Huong-dan-thu-tuc-boi-thuong.pdf',
      fileName: 'Huong-dan-thu-tuc-boi-thuong.pdf'
    }
  ],

  // Tài liệu PDF Quy tắc bảo hiểm
  pdfUrl: './assets/Quy-tac-bao-hiem-PVI-GoTrip.pdf',
  pdfFileName: 'Quy-tac-bao-hiem-PVI-GoTrip.pdf',
  pdfReady: true,

  // Ảnh máy bay nền: dùng ảnh gốc nếu có mạng, tự chuyển sang ./assets/plane.svg khi offline
  planeImageUrl: 'https://www.pvi.com.vn/baohiemflycare/assets/plane.png',
  planeFallbackUrl: './assets/plane.svg',

  // Thông tin liên hệ (Bảo hiểm PVI TP.HCM, SOS 24/7 & Hồng Ngọc Hà Travel)
  hotlines: [
    {
      display: '091 548 2898',
      href: 'tel:+84915482898',
      note: 'Hỗ trợ tra cứu quyền lợi & hồ sơ'
    },
    {
      display: '028 3824 6421',
      href: 'tel:+842838246421',
      note: 'Tổng đài hỗ trợ khách hàng'
    }
  ],
  sosHotline: {
    display: '(+84) 28 3999 8110',
    displayWithHours: '(+84) 28 3999 8110 (24/7)',
    href: 'tel:+842839998110',
    label: 'Tổng đài cứu trợ toàn cầu SOS (24/7)',
    note: 'Cấp cứu y tế, hồi hương & bảo lãnh viện phí > 2.500 USD'
  },
  policyEmail: 'hnh.support@pvi.com.vn',
  claimEmail: 'claim.vn@iglooinsure.com',
  insurerUnitName: 'Công ty Bảo hiểm PVI TP. Hồ Chí Minh',
  insurerUnitDesc: 'Chương trình Bảo hiểm du lịch quốc tế PVI GoTrip được phân phối qua Hồng Ngọc Hà Travel và cung cấp bởi Bảo hiểm PVI.'
};

window.GOTRIP_DATA = {
  nav: [
    { id: 'tong-quan', label: 'Tổng quan', title: 'Bảo hiểm du lịch quốc tế PVI GoTrip', index: null },
    { id: 'quyen-loi', label: 'Quyền lợi', title: 'Quyền lợi bảo hiểm', index: '01 / 07' },
    { id: 'doi-tuong', label: 'Đối tượng', title: 'Đối tượng & định nghĩa', index: '02 / 07' },
    { id: 'boi-thuong', label: 'Bồi thường', title: 'Quy trình bồi thường', index: '03 / 07' },
    { id: 'loai-tru', label: 'Loại trừ', title: 'Các điểm loại trừ', index: '04 / 07' },
    { id: 'dieu-khoan', label: 'Điều khoản', title: 'Xác nhận khi tham gia bảo hiểm', index: '05 / 07' },
    { id: 'hoi-dap', label: 'Hỏi đáp', title: 'Câu hỏi thường gặp', index: '06 / 07' },
    { id: 'lien-he', label: 'Liên hệ', title: 'Liên hệ & hỗ trợ', index: '07 / 07' }
  ],

  heroHighlights: [
    {
      icon: 'shield-check',
      title: 'BẢO VỆ DU LỊCH QUỐC TẾ',
      desc: 'Chuyến một chiều & khứ hồi từ Việt Nam'
    },
    {
      icon: 'globe',
      title: 'THỜI HẠN TỐI ĐA 185 NGÀY',
      desc: 'Hoàn 100% phí nếu bị từ chối Visa'
    },
    {
      icon: 'heart-pulse',
      title: 'CHI TRẢ TRONG 15 NGÀY LÀM VIỆC',
      desc: 'Bảo lãnh viện phí khi chi phí > 2.500 USD'
    }
  ],

  /* Tóm tắt Quyền lợi bảo hiểm (SOB) tinh gọn */
  benefitKpis: [
    {
      featured: true,
      icon: 'globe',
      eyebrow: 'PHẠM VI CHUYẾN ĐI',
      value: 'Một chiều & Khứ hồi',
      sub: 'Xuất phát từ Việt Nam ra nước ngoài theo lịch trình'
    },
    {
      featured: false,
      icon: 'calendar',
      eyebrow: 'THỜI HẠN BẢO HIỂM',
      value: 'Tối đa 185 ngày',
      sub: 'Thời hạn tối đa hành trình cho mỗi chuyến đi (đơn chuyến)'
    },
    {
      featured: false,
      icon: 'hospital',
      eyebrow: 'BẢO LÃNH VIỆN PHÍ',
      value: '> 2.500 USD',
      sub: 'Điều trị nội trú ở nước ngoài thuộc phạm vi bảo hiểm (chuyến khứ hồi)'
    }
  ],

  mainBenefits: [
    {
      num: '01',
      title: 'Bảo hiểm Tai nạn cá nhân',
      scope: 'both',
      scopeLabel: 'Một chiều & Khứ hồi',
      summary: 'Chi trả Số tiền bảo hiểm khi Người được bảo hiểm tử vong hoặc thương tật vĩnh viễn (theo các mục liệt kê trong Quy tắc bảo hiểm) do tai nạn thuộc phạm vi bảo hiểm xảy ra trong Chuyến đi (đối với Người được bảo hiểm trên 75 tuổi: giới hạn 50% Số tiền bảo hiểm).'
    },
    {
      num: '02',
      title: 'Tử vong do nguyên nhân khác (trừ tai nạn)',
      scope: 'both',
      scopeLabel: 'Một chiều & Khứ hồi',
      summary: 'Chi trả toàn bộ Số tiền bảo hiểm ghi trên Hợp đồng / Giấy chứng nhận bảo hiểm khi Người được bảo hiểm tử vong do các nguyên nhân khác (trừ tai nạn) thuộc phạm vi bảo hiểm xảy ra trong Chuyến đi (không áp dụng đối với Người được bảo hiểm trên 75 tuổi).'
    },
    {
      num: '03',
      title: 'Bảo hiểm Chi phí y tế',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Chi trả chi phí y tế cần thiết và hợp lý để điều trị thương tật do tai nạn và/hoặc ốm đau, bệnh tật xảy ra trong Chuyến đi. Mở rộng chi phí điều trị tiếp theo tại Việt Nam trong vòng 30 ngày kể từ ngày kết thúc Chuyến đi, với điều kiện việc điều trị này là hậu quả trực tiếp của ốm đau, bệnh tật hoặc thương tật thân thể do tai nạn xảy ra trong Chuyến đi và Người được bảo hiểm phải nhập viện trong vòng 24 giờ sau khi nhập cảnh trở về Việt Nam theo chỉ định của Bác sĩ (đối với Người được bảo hiểm trên 75 tuổi: giới hạn 50% Số tiền bảo hiểm).'
    },
    {
      num: '04',
      title: 'Trợ cấp nằm viện tại nước ngoài',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Chi trả trợ cấp cho mỗi ngày điều trị nội trú ở nước ngoài theo chỉ định của Bác sĩ (tối đa 15 ngày).'
    },
    {
      num: '05',
      title: 'Vận chuyển y tế cấp cứu',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Trong trường hợp Người được bảo hiểm bị ốm đau, bệnh tật hoặc thương tật thân thể do tai nạn xảy ra trong Chuyến đi, thuộc tình trạng khẩn cấp, Bảo hiểm PVI / Công ty cứu trợ sẽ thực hiện việc vận chuyển cấp cứu Người được bảo hiểm tới một bệnh viện gần nhất trong phạm vi lãnh thổ quy định trong Hợp đồng / Giấy chứng nhận bảo hiểm có phương tiện điều trị hợp lý.'
    },
    {
      num: '06',
      title: 'Hồi hương',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Trong trường hợp Bác sĩ điều trị và/hoặc Công ty cứu trợ đánh giá sức khỏe của Người được bảo hiểm trong tình trạng khẩn cấp, Bảo hiểm PVI / Công ty cứu trợ sẽ thu xếp hồi hương cho Người được bảo hiểm trở về nơi cư trú của Người được bảo hiểm tại Việt Nam.'
    },
    {
      num: '07',
      title: 'Chi phí mai táng và Hồi hương thi hài',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Chi trả chi phí mai táng và thu xếp vận chuyển thi hài về Việt Nam hoặc Quê hương nếu tử vong do tai nạn hoặc ốm đau, bệnh tật thuộc phạm vi bảo hiểm.'
    },
    {
      num: '08',
      title: 'Thăm bệnh nhân ở nước ngoài',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Thanh toán 01 vé vận chuyển khứ hồi hạng phổ thông cho 01 người thân sang thăm khi Người được bảo hiểm phải nằm viện điều trị nội trú trên 07 ngày liên tục do thương tật hoặc ốm đau, bệnh tật thuộc phạm vi bảo hiểm xảy ra trong Chuyến đi, không thể vận chuyển cấp cứu/hồi hương và không có người trên 18 tuổi đi cùng.'
    },
    {
      num: '09',
      title: 'Đưa trẻ em hồi hương',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Chi trả chi phí ăn ở phát sinh và vận chuyển hồi hương (vé hạng phổ thông) cho trẻ em dưới 14 tuổi đi cùng nếu không còn người chăm sóc ở nước ngoài do Người được bảo hiểm phải nằm viện hoặc tử vong.'
    }
  ],

  extensions: [
    {
      num: '01',
      title: 'Bảo hiểm các hoạt động rủi ro cao',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Mở rộng cho thể thao chuyên nghiệp, thể thao mạo hiểm, hoạt động đua, khảo sát thám hiểm, hoạt động trên không và lặn có sử dụng bình dưỡng khí.'
    },
    {
      num: '02',
      title: 'Bảo hiểm ngộ độc',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Mở rộng trường hợp tử vong hoặc thương tật thân thể do ngộ độc thức ăn, đồ uống, hít phải hơi độc, khí độc, chất độc.'
    },
    {
      num: '03',
      title: 'Bảo hiểm dịch bệnh',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Mở rộng chi trả các chi phí y tế do dịch bệnh (được WHO và/hoặc cơ quan có thẩm quyền công bố) theo giới hạn trên Hợp đồng / Giấy chứng nhận bảo hiểm.'
    },
    {
      num: '04',
      title: 'Không tặc, hành hung, tấn công và khủng bố',
      scope: 'both',
      scopeLabel: 'Một chiều & Khứ hồi',
      summary: 'Mở rộng cho trường hợp tử vong hoặc thương tật thân thể do không tặc, hành hung, tấn công và khủng bố (với điều kiện không tham gia hay khiêu khích).'
    },
    {
      num: '05',
      title: 'Bảo hiểm rủi ro do chiến tranh',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Mở rộng cho trường hợp tử vong hoặc thương tật thân thể do chiến tranh, nội chiến tại Quốc gia nơi đến theo quyền lợi Hợp đồng / Giấy chứng nhận bảo hiểm.'
    },
    {
      num: '06',
      title: 'Bảo lãnh viện phí',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Công ty cứu trợ (có ủy quyền của Bảo hiểm PVI) bảo lãnh và chi trả chi phí điều trị nội trú ở nước ngoài thuộc phạm vi bảo hiểm có chi phí dự kiến trên 2.500 USD.'
    }
  ],

  supplementalBenefits: [
    {
      num: '01',
      title: 'Rút ngắn hay hủy chuyến đi',
      scope: 'both',
      scopeLabel: 'Một chiều & Khứ hồi',
      scopeNote: 'Rút ngắn: Chỉ khứ hồi',
      summary: 'Chi trả chi phí đi lại và/hoặc chỗ ở chưa sử dụng, không được hoàn lại khi hủy hoặc rút ngắn chuyến đi, hoặc chi phí đi lại tăng thêm do phải thay thế phương tiện vận chuyển khi rút ngắn chuyến đi vì các nguyên nhân thuộc phạm vi bảo hiểm. Quyền lợi hủy chuyến đi có hiệu lực từ ngày cấp đơn hoặc ngày thứ 60 trước ngày khởi hành đầu tiên, tùy thời điểm nào đến sau.'
    },
    {
      num: '02',
      title: 'Chuyến đi bị trì hoãn',
      scope: 'both',
      scopeLabel: 'Một chiều & Khứ hồi',
      summary: 'Chi trả cho mỗi 08 giờ liên tục bị trì hoãn hoặc hủy khởi hành do thời tiết xấu, bãi công, đình công, cướp phương tiện giao thông, lỗi máy móc hoặc kỹ thuật của phương tiện vận chuyển, hoàn toàn ngoài khả năng kiểm soát của Người được bảo hiểm và có xác nhận bằng văn bản của Hãng vận chuyển.'
    },
    {
      num: '03',
      title: 'Lỡ nối chuyến',
      scope: 'both',
      scopeLabel: 'Một chiều & Khứ hồi',
      summary: 'Chi trả cho mỗi 08 giờ liên tục bị trễ do lỡ phương tiện vận chuyển nối tiếp tại điểm chuyển tiếp vì phương tiện vận chuyển trước đó đến muộn và không thể thu xếp phương tiện vận chuyển nối tiếp khác. Không chi trả đồng thời quyền lợi Chuyến đi bị trì hoãn và Lỡ nối chuyến cho cùng một sự việc.'
    },
    {
      num: '04',
      title: 'Nhận hành lý chậm',
      scope: 'both',
      scopeLabel: 'Một chiều & Khứ hồi',
      scopeNote: 'Không áp dụng chiều về',
      summary: 'Chi trả cho mỗi 08 giờ liên tục nhận hành lý ký gửi chậm do Hãng vận chuyển, tính từ thời điểm Người được bảo hiểm tới Nơi đến theo lịch trình, có xác nhận bằng văn bản của Hãng vận chuyển hoặc Công ty du lịch thu xếp chuyến đi theo quy định. Không áp dụng cho chuyến đi trở về nơi xuất phát và không chi trả đồng thời với quyền lợi Hành lý và vật dụng cá nhân mang theo cho cùng một sự kiện bảo hiểm.'
    },
    {
      num: '05',
      title: 'Hành lý và vật dụng cá nhân mang theo',
      scope: 'both',
      scopeLabel: 'Một chiều & Khứ hồi',
      summary: 'Chi trả khi hành lý và vật dụng cá nhân bị trộm cắp, hư hại do trộm cắp hoặc mất mát, thiệt hại thuộc trách nhiệm của Hãng vận chuyển trong khi Người được bảo hiểm đang đi trên phương tiện vận chuyển theo lịch trình. Tổn thất phải được trình báo trong vòng 24 giờ kể từ khi phát hiện. Không áp dụng khấu hao đối với món đồ mới sử dụng dưới 12 tháng. Giới hạn 3.000.000 đồng/món đồ.'
    },
    {
      num: '06',
      title: 'Mất giấy tờ tùy thân',
      scope: 'both',
      scopeLabel: 'Một chiều & Khứ hồi',
      summary: 'Chi trả chi phí cấp lại giấy tờ tùy thân bị mất do cướp, trộm cắp, dùng vũ lực, bạo lực hoặc đe dọa dùng bạo lực và các chi phí di chuyển, trú ngụ hợp lý, cần thiết để Người được bảo hiểm xin cấp lại giấy tờ. Tổn thất phải được trình báo với Công an hoặc cơ quan có thẩm quyền trong vòng 24 giờ kể từ khi xảy ra tổn thất và có biên bản xác nhận chính thức.'
    },
    {
      num: '07',
      title: 'Trách nhiệm cá nhân',
      scope: 'both',
      scopeLabel: 'Một chiều & Khứ hồi',
      summary: 'Chi trả các chi phí pháp lý phát sinh do trách nhiệm pháp lý của Người được bảo hiểm đối với một bên thứ ba về tử vong, thương tật thân thể hoặc thiệt hại tài sản do tai nạn xảy ra trong Chuyến đi.'
    }
  ],

  eligibilityChecklist: [
    'Công dân Việt Nam hoặc người nước ngoài cư trú hợp pháp tại Việt Nam, có độ tuổi từ <strong>07 ngày tuổi trở lên</strong>.',
    'Trẻ em <strong>dưới 12 tuổi</strong> phải đi cùng một người từ <strong>18 tuổi trở lên</strong>, được ủy quyền hợp pháp và được bảo hiểm trong cùng một Hợp đồng / Giấy chứng nhận bảo hiểm.',
    'Chuyến đi theo lịch trình xuất phát <strong>từ Việt Nam ra nước ngoài</strong> (một chiều hoặc khứ hồi); Bên mua bảo hiểm / Người được bảo hiểm phải thông báo lịch trình cho Bảo hiểm PVI trước khi cấp Hợp đồng / Giấy chứng nhận bảo hiểm.',
    'Bên mua bảo hiểm là tổ chức thành lập và hoạt động hợp pháp tại Việt Nam hoặc cá nhân từ <strong>đủ 18 tuổi trở lên</strong> đang cư trú tại Việt Nam, có năng lực hành vi dân sự đầy đủ.',
    'Thời hạn bảo hiểm tối đa cho mỗi Chuyến đi là <strong>185 ngày</strong> tính từ ngày bắt đầu thời hạn bảo hiểm trên Hợp đồng / Giấy chứng nhận bảo hiểm (chỉ áp dụng cho hợp đồng đơn chuyến).',
    '<strong>Tự động gia hạn miễn phí tối đa 10 ngày</strong> (chỉ áp dụng chuyến khứ hồi) nếu chuyến đi bị hoãn do các tình huống không lường trước được và ngoài tầm kiểm soát của Người được bảo hiểm.',
    'Mọi dẫn chiếu về thời gian trong Quy tắc bảo hiểm và Hợp đồng / Giấy chứng nhận bảo hiểm đều áp dụng theo <strong>giờ Việt Nam</strong>.'
  ],

  refundRules: [
    {
      badge: '100% PHÍ ĐÃ ĐÓNG',
      tone: 'featured',
      title: 'Bị từ chối Visa cho Chuyến đi',
      desc: 'Áp dụng khi Bên mua / Người được bảo hiểm thông báo bằng văn bản chấm dứt Hợp đồng trước ngày bắt đầu thời hạn bảo hiểm và cung cấp văn bản từ chối Visa của Lãnh sự quán liên quan.'
    },
    {
      badge: '80% PHÍ ĐÃ ĐÓNG',
      tone: 'default',
      title: 'Chấm dứt do nguyên nhân khác',
      desc: 'Áp dụng khi Bên mua / Người được bảo hiểm gửi thông báo bằng văn bản đề nghị chấm dứt Hợp đồng / Giấy chứng nhận bảo hiểm trước ngày bắt đầu thời hạn bảo hiểm vì các lý do khác.'
    },
    {
      badge: '100% PHÍ ĐÃ ĐÓNG',
      tone: 'default',
      title: 'Bảo hiểm PVI đề nghị chấm dứt',
      desc: 'Áp dụng khi Bảo hiểm PVI gửi thông báo bằng văn bản đề nghị chấm dứt Hợp đồng / Giấy chứng nhận bảo hiểm trước ngày bắt đầu thời hạn bảo hiểm.'
    }
  ],

  generalClauses: [
    {
      title: 'Bảo hiểm khác',
      body: 'Nếu tại thời điểm xảy ra sự kiện bảo hiểm, Người được bảo hiểm có chương trình bảo hiểm khác cùng hiệu lực chi trả cho cùng chi phí và tổn thất, Người được bảo hiểm có quyền yêu cầu bồi thường ở bất kỳ chương trình nào. Nếu đã được thanh toán một phần, Bảo hiểm PVI chỉ chi trả các khoản chưa được thanh toán. Quy định này không áp dụng đối với quyền lợi Tử vong / Thương tật chi trả theo tỷ lệ / Trợ cấp.'
    },
    {
      title: 'Nguyên tắc thế quyền',
      body: 'Khi Bảo hiểm PVI đã thanh toán bồi thường các thiệt hại về vật chất, Bảo hiểm PVI được thế quyền Người được bảo hiểm để nhận quyền bồi hoàn hoặc bồi thường từ bên thứ ba, và các khoản đòi lại được thuộc sở hữu của Bảo hiểm PVI.'
    },
    {
      title: 'Kiểm tra và xác minh y tế',
      body: 'Bảo hiểm PVI có quyền chỉ định chuyên gia y khoa / giám định y khoa kiểm tra sức khỏe và thông tin liên quan đến khiếu nại bất cứ lúc nào; có quyền yêu cầu khám nghiệm tử thi khi xảy ra tử vong nếu không vi phạm pháp luật hoặc ảnh hưởng tín ngưỡng, thuần phong mỹ tục. Chi phí này do Bảo hiểm PVI chi trả.'
    },
    {
      title: 'Nguyên tắc trung thực',
      body: 'Người được bảo hiểm (hoặc người đại diện nếu dưới 18 tuổi) có trách nhiệm kê khai đầy đủ, trung thực mọi thông tin liên quan khi tham gia và khi yêu cầu chi trả. Bảo hiểm PVI có quyền đình chỉ hợp đồng (thu phí đến thời điểm đình chỉ) và/hoặc từ chối chi trả tùy mức độ vi phạm nếu cung cấp thông tin sai sự thật.'
    },
    {
      title: 'Quyền & nghĩa vụ của Bảo hiểm PVI',
      body: 'Bảo hiểm PVI có quyền thu phí, yêu cầu cung cấp thông tin trung thực, đơn phương đình chỉ hợp đồng, từ chối chi trả khi không thuộc phạm vi/thuộc loại trừ, và yêu cầu áp dụng biện pháp đề phòng hạn chế tổn thất. Bảo hiểm PVI có nghĩa vụ giải thích điều kiện điều khoản, cấp HĐ/GCNBH ngay sau giao kết, trả tiền bảo hiểm kịp thời, giải thích bằng văn bản nếu từ chối, và phối hợp giải quyết yêu cầu của bên thứ ba.'
    },
    {
      title: 'Quyền & nghĩa vụ của Bên mua bảo hiểm',
      body: 'Bên mua bảo hiểm có quyền yêu cầu Bảo hiểm PVI giải thích điều khoản và cấp HĐ/GCNBH, đơn phương đình chỉ hợp đồng, yêu cầu Bảo hiểm PVI chi trả theo thỏa thuận khi xảy ra sự kiện bảo hiểm. Nghĩa vụ gồm đóng phí đầy đủ đúng hạn, kê khai trung thực, thông báo trường hợp làm tăng rủi ro, thông báo khi xảy ra sự kiện bảo hiểm và áp dụng biện pháp hạn chế tổn thất.'
    }
  ],

  definitions: [
    ['01', 'user', 'Người được bảo hiểm', 'Là cá nhân có tên trong Hợp đồng/ Giấy chứng nhận bảo hiểm, đáp ứng điều kiện tham gia bảo hiểm nêu tại Mục 1, Phần II Quy tắc bảo hiểm này, được hưởng quyền lợi theo Hợp đồng/ Giấy chứng nhận bảo hiểm. Người được bảo hiểm có thể đồng thời là người thụ hưởng.'],
    ['02', 'file-check', 'Bên mua bảo hiểm / Chủ Hợp đồng bảo hiểm', 'Là tổ chức thành lập và hoạt động hợp pháp tại Việt Nam hoặc cá nhân từ đủ 18 tuổi trở lên đang cư trú tại Việt Nam, có năng lực hành vi dân sự đầy đủ, ký kết Hợp đồng bảo hiểm với Bảo hiểm PVI và đóng phí bảo hiểm. Bên mua bảo hiểm có quyền lợi có thể được bảo hiểm từ Người được bảo hiểm và có thể đồng thời là Người được bảo hiểm hoặc người thụ hưởng.'],
    ['03', 'file-text', 'Hợp đồng bảo hiểm', 'Là thỏa thuận giữa Bên mua bảo hiểm và Bảo hiểm PVI, phù hợp với quy định của pháp luật, theo đó Bên mua bảo hiểm phải đóng phí bảo hiểm và Bảo hiểm PVI cung cấp dịch vụ bảo hiểm theo Quy tắc bảo hiểm này. Bộ Hợp đồng bảo hiểm bao gồm: Giấy yêu cầu tham gia bảo hiểm, bản Hợp đồng bảo hiểm, Giấy chứng nhận bảo hiểm, Quy tắc bảo hiểm, Bảng quyền lợi bảo hiểm và những giấy tờ liên quan khác.'],
    ['04', 'users', 'Người thụ hưởng', 'Là tổ chức, cá nhân được Bên mua bảo hiểm/ Người được bảo hiểm chỉ định nhận tiền bảo hiểm theo Hợp đồng/ Giấy chứng nhận bảo hiểm phù hợp với quy định của pháp luật; hoặc là người thừa kế theo quy định của pháp luật trong trường hợp không có chỉ định.'],
    ['05', 'calendar', 'Tuổi của Người được bảo hiểm', 'Được tính theo năm dương lịch (tính từ năm sinh theo giấy khai sinh hoặc chứng minh nhân dân hoặc hộ chiếu).'],
    ['06', 'wallet', 'Số tiền bảo hiểm', 'Là số tiền tối đa được ghi trong Bảng quyền lợi bảo hiểm mà Bảo hiểm PVI có thể chi trả trong thời hạn bảo hiểm cho mỗi Người được bảo hiểm/ người thụ hưởng hợp pháp khi xảy ra sự kiện bảo hiểm.'],
    ['07', 'zap', 'Sự kiện bảo hiểm', 'Là sự kiện khách quan được quy định trong mục Phạm vi bảo hiểm của Quy tắc bảo hiểm này và khi sự kiện đó xảy ra thì Bảo hiểm PVI phải trả tiền bảo hiểm cho Người được bảo hiểm hoặc Người thụ hưởng.'],
    ['08', 'plane', 'Chuyến đi', 'Là chuyến đi theo lịch trình từ Việt Nam ra nước ngoài của Người được bảo hiểm và diễn ra trong khoảng thời gian từ ngày bắt đầu bảo hiểm đến ngày kết thúc bảo hiểm ghi trên Hợp đồng/ Giấy chứng nhận bảo hiểm.'],
    ['09', 'compass', 'Hãng vận chuyển', 'Là đơn vị kinh doanh dịch vụ vận chuyển hành khách có bán vé (có ghi giờ khởi hành) theo các tuyến cố định, được cấp phép hoạt động hợp pháp theo quy định của luật pháp nước sở tại.'],
    ['10', 'ticket', 'Vé vận chuyển', 'Có nghĩa là bất kỳ vé máy bay hoặc vé phương tiện vận chuyển nào được mua cho Chuyến đi của Người được bảo hiểm do Hãng vận chuyển phát hành.'],
    ['11', 'map-pin', 'Lịch trình', 'Là hành trình cụ thể được xác định theo Vé vận chuyển của Người được bảo hiểm và Bên mua bảo hiểm/ Người được bảo hiểm phải thông báo cho Bảo hiểm PVI trước khi cấp Hợp đồng/ Giấy chứng nhận bảo hiểm.'],
    ['12', 'calendar', 'Ngày khởi hành đầu tiên', 'Là ngày mà Người được bảo hiểm sẽ khởi hành theo lịch quy định trên Vé vận chuyển của Người được bảo hiểm.'],
    ['13', 'map-pin', 'Nước xuất hành', 'Là Việt Nam. Nước xuất hành và Nước cư trú sẽ có cùng nghĩa và có thể sử dụng thay thế lẫn nhau.'],
    ['14', 'globe', 'Nơi đến', 'Là quốc gia mà Chuyến đi theo lịch trình của Người được bảo hiểm hướng tới sau khi khởi hành.'],
    ['15', 'globe', 'Nước ngoài', 'Là bất kỳ đâu ngoài lãnh thổ Việt Nam.'],
    ['16', 'globe', 'Nước sở tại', 'Là quốc gia hoặc vùng lãnh thổ nơi Hãng vận chuyển, Bệnh viện, Bác sĩ hoạt động và hành nghề.'],
    ['17', 'home', 'Quê hương', 'Là quốc gia nơi Người được bảo hiểm được sinh ra và/hoặc có quyền công dân.'],
    ['18', 'users', 'Thành viên gia đình', 'Bao gồm vợ/ chồng hợp pháp; cha mẹ đẻ, cha mẹ nuôi, cha dượng, mẹ kế, cha mẹ vợ, cha mẹ chồng; con đẻ, con nuôi, con riêng của vợ hoặc chồng, con dâu, con rể; anh, chị, em cùng cha mẹ, cùng cha khác mẹ, cùng mẹ khác cha và anh rể, em rể, chị dâu, em dâu tương ứng; ông bà nội, ông bà ngoại; cháu nội, cháu ngoại; cô, dì, chú, cậu, bác ruột và cháu ruột.'],
    ['19', 'id-card', 'Giấy tờ tùy thân', 'Bao gồm Căn cước công dân/ Căn cước, Hộ chiếu, Thị thực/ Giấy thông hành (đối với người không mang quốc tịch Việt Nam).'],
    ['20', 'alert', 'Tai nạn', 'Là sự kiện bất ngờ, không lường trước được, ngoài ý muốn của Người được bảo hiểm, gây ra bởi một lực từ bên ngoài tác động lên thân thể và là nguyên nhân trực tiếp và duy nhất làm bị thương tật thân thể hoặc tử vong. Đuối nước, điện giật, bỏng lửa, bỏng nhiệt, bỏng hóa chất, ngạt khói do cháy, mắc dị vật đường thở cũng được coi là Tai nạn.'],
    ['21', 'activity', 'Thương tật thân thể', 'Là tổn thương thân thể gây ra bởi nguyên nhân trực tiếp và duy nhất là tai nạn, là hậu quả đầu tiên của tai nạn và không phải là hậu quả của bất kỳ bệnh tật, ốm đau, suy giảm sức khỏe, khuyết tật, quá trình thoái hóa nào.'],
    ['22', 'clock', 'Thương tật tạm thời', 'Là tình trạng mà Người được bảo hiểm bị thương tật thân thể do tai nạn và không thể thực hiện một phần hoặc toàn bộ công việc hàng ngày trong thời gian điều trị y tế.'],
    ['23', 'shield-alert', 'Thương tật vĩnh viễn', 'Là các thương tật thân thể do tai nạn liệt kê tại Mục III, Phần III Quy tắc; hoặc tổn thương cơ thể từ 81% trở lên theo kết luận cơ quan/ tổ chức có thẩm quyền (tại Việt Nam phải do cơ quan y tế hoặc Hội đồng giám định Y khoa cấp tỉnh, thành phố trực thuộc Trung ương thực hiện). Lưu ý: mất hoàn toàn bộ phận cơ thể có thể chứng nhận ngay hoặc sau điều trị; liệt hoàn toàn không hồi phục, mù hoàn toàn hoặc tổn thương ≥ 81% chứng nhận không sớm hơn 180 ngày kể từ ngày xảy ra sự kiện bảo hiểm.'],
    ['24', 'heart-pulse', 'Ốm đau, bệnh tật', 'Là tình trạng cơ thể có dấu hiệu của một bệnh lý khác với tình trạng sức khỏe bình thường xảy ra trong Chuyến đi và cần thiết phải điều trị y tế.'],
    ['25', 'file-search', 'Tình trạng y tế có trước', 'Là bất kỳ tình trạng y tế nào: (1) đã được Bác sĩ chẩn đoán hoặc điều trị trước ngày hiệu lực bảo hiểm; hoặc (2) có dấu hiệu, triệu chứng về mặt y khoa, đã tồn tại và có nguồn gốc trong vòng 12 tháng trước ngày bắt đầu thời hạn bảo hiểm, bất kể đã điều trị/tư vấn khám trước đó hay chưa. Căn cứ hồ sơ y tế, tài liệu Bộ Y tế/cơ quan có thẩm quyền hoặc thông tin kê khai.'],
    ['26', 'activity', 'Bệnh, dị tật bẩm sinh', 'Là bất kỳ bệnh/ dị tật nào được hình thành trên thai nhi trong quá trình mang thai của người mẹ, có tại thời điểm chào đời (như bệnh bẩm sinh, khuyết tật bẩm sinh, dị tật bẩm sinh, dị dạng và bất thường của Nhiễm sắc thể).'],
    ['27', 'hospital', 'Bệnh viện', 'Là cơ sở y tế khám chữa bệnh hoạt động hợp pháp theo luật nước sở tại: có khả năng/phương tiện chẩn đoán, điều trị và phẫu thuật; có giấy phép điều trị nội trú và phiếu theo dõi sức khỏe hàng ngày; không phải nơi an dưỡng phục hồi sức khỏe, viện dưỡng lão, cơ sở cai nghiện rượu/ma túy hay nơi chuyên điều trị rối loạn tâm thần, bệnh phong.'],
    ['28', 'stethoscope', 'Bác sĩ', 'Là người có bằng cấp chuyên môn y khoa được cơ quan có thẩm quyền cấp phép hoặc thừa nhận hành nghề y hợp pháp theo luật nước sở tại. Bác sĩ không được đồng thời là thành viên gia đình của Người được bảo hiểm/ Bên mua bảo hiểm.'],
    ['29', 'hospital', 'Nằm viện', 'Là việc bệnh nhân cần thiết phải điều trị trong ngày và/hoặc điều trị nội trú và phải có giấy ra (xuất) viện do bệnh viện cấp.'],
    ['30', 'hospital', 'Điều trị nội trú', 'Là việc điều trị y tế khi Người được bảo hiểm có làm thủ tục nhập viện và nằm tại giường bệnh qua đêm (cần Giấy ra viện và/hoặc Báo cáo y tế tương đương). Đơn vị ngày nằm viện tính bằng 24 giờ hoặc theo đơn vị giường nằm trên giấy ra viện/bảng kê viện phí.'],
    ['31', 'clock', 'Điều trị trong ngày', 'Là việc điều trị y tế với chẩn đoán xác định, có phác đồ điều trị và phát sinh chi phí giường bệnh nhưng không ở lại bệnh viện qua đêm (cần Giấy ra viện và/hoặc Báo cáo y tế tương đương).'],
    ['32', 'stethoscope', 'Điều trị ngoại trú', 'Là việc điều trị y tế của Người được bảo hiểm tại một cơ sở y tế hợp pháp mà không phải nằm viện.'],
    ['33', 'activity', 'Phẫu thuật', 'Là kỹ thuật y tế để điều trị thương tật do Bác sĩ/ phẫu thuật viên có bằng cấp thực hiện thông qua các ca mổ bằng dụng cụ hoặc thiết bị y tế, gồm cả mổ laser, mổ nội soi, phù hợp quy định pháp luật nước sở tại.'],
    ['34', 'pill', 'Thuốc kê theo đơn của Bác sĩ', 'Là những loại thuốc được bán và sử dụng theo đơn thuốc của Bác sĩ và quy định của pháp luật.'],
    ['35', 'wallet', 'Chi phí cần thiết và hợp lý', 'Là các chi phí y tế phát sinh từ việc điều trị cần thiết trên phương diện y khoa theo chỉ định của Bác sĩ, không vượt quá mức chi phí cho tình trạng tương tự của các cơ sở y tế có cùng mức độ trong phạm vi địa lý của Hợp đồng/ Giấy chứng nhận bảo hiểm.'],
    ['36', 'activity', 'Bộ phận giả', 'Là bất kỳ thành phần nhân tạo nào được lắp đặt, cấy ghép vào cơ thể để thay thế cho các bộ phận của cơ thể.'],
    ['37', 'activity', 'Dụng cụ / thiết bị y tế hỗ trợ điều trị', 'Gồm: (1) dụng cụ đặt/cấy/trồng vào cơ thể để hỗ trợ chức năng hoặc điều trị, phẫu thuật (stent, van tim, máy tạo nhịp/phá rung, máy hỗ trợ tim, bóng nong, ống thông, lưới lọc, lưới thoát vị, lưới titanium 3D, miếng ghép cột sống, màng tái tạo mô/sinh học, trụ implant, nẹp titan/vis hợp kim, tấm nâng trực tràng, đĩa đệm, chốt treo, rọ tán sỏi, hệ thống robot...); và (2) thiết bị trợ thính, kính thuốc và dụng cụ chỉnh hình mang tính thẩm mỹ.'],
    ['38', 'heart-pulse', 'Tình trạng khẩn cấp', 'Là tình trạng sức khỏe mà theo ý kiến Bác sĩ điều trị là nguy kịch, cần điều trị khẩn cấp để tránh tử vong hay ảnh hưởng nghiêm trọng tới sức khỏe lâu dài hoặc hiện tại, xét theo hoàn cảnh và cơ sở vật chất tại địa phương.'],
    ['39', 'shield-alert', 'Dịch bệnh', 'Là bệnh truyền nhiễm được công bố dịch bởi Tổ chức Y tế Thế giới (WHO) và/hoặc cơ quan/ tổ chức có thẩm quyền theo quy định của luật pháp nước sở tại.'],
    ['40', 'award', 'Thể thao chuyên nghiệp', 'Là hoạt động thể thao trong đó huấn luyện viên, vận động viên lấy huấn luyện, biểu diễn, thi đấu thể thao là nghề của mình.'],
    ['41', 'alert', 'Các hoạt động thể thao nguy hiểm', 'Gồm hoạt động trên không (trừ đi lại bằng đường hàng không), bay lượn, nhảy dù, thể thao mùa đông, trượt tuyết, khúc côn cầu trên băng, săn bắn, đấu vật, bóng ngựa, lướt ván, bơi thuyền buồm cách xa bờ 5 km, lặn có bình dưỡng khí, leo bộ trên độ cao 5.000 m so với mực nước biển, các cuộc đua (trừ đua từ thiện hoặc nội bộ công ty).'],
    ['42', 'heart-pulse', 'Đột tử', 'Là trường hợp tử vong không được dự báo trước, xảy ra trong vòng một giờ kể từ khi khởi phát những triệu chứng nguy hiểm cho tính mạng của con người.'],
    ['43', 'shield-alert', 'Nội chiến', 'Là chiến tranh giữa các thành phần trong một quốc gia, giữa những người đồng bào cùng ngôn ngữ do tranh chấp tôn giáo, chính trị, kinh tế theo công bố của cơ quan nhà nước có thẩm quyền.'],
    ['44', 'shield-alert', 'Gây rối và bạo động', 'Là hành động chống phá bằng bạo lực có tổ chức nhằm gây rối loạn an ninh chính trị, trật tự an toàn xã hội hoặc lật đổ chính quyền theo công bố của cơ quan nhà nước có thẩm quyền.'],
    ['45', 'plane', 'Không tặc', 'Là các hành động chiếm đoạt hoặc kiểm soát máy bay bằng vũ lực hoặc bạo lực, hoặc đe dọa dùng vũ lực hoặc bạo lực, với ý định sai trái.'],
    ['46', 'shield-alert', 'Khủng bố', 'Là hành động hay sự đe dọa bằng bạo lực hoặc gây tổn hại đến cuộc sống con người, tài sản vô hình/hữu hình hay cơ sở hạ tầng nhằm ép buộc chính phủ hay đặt dân chúng trong tình trạng sợ hãi.'],
    ['47', 'cloud-rain', 'Tình huống không lường trước được', 'Là tình huống do điều kiện thời tiết bất lợi, thiên tai, sự cố hoặc hỏng hóc máy móc của phương tiện vận chuyển, hoặc do Người được bảo hiểm hoặc người đi cùng trong Chuyến đi bị ốm đau, bệnh tật hoặc thương tật do tai nạn.'],
    ['48', 'phone', 'Công ty cứu trợ', 'Là công ty cứu trợ toàn cầu ký thỏa thuận hợp tác với Bảo hiểm PVI.']
  ],

  /* Quy trình bồi thường thực tế (xử lý hồ sơ offline của Bảo hiểm PVI) */
  claimStats: [
    { title: 'Trong 30 ngày', desc: 'Thông báo sự kiện bảo hiểm tới Bảo hiểm PVI' },
    { title: 'Trong 24 giờ', desc: 'Trình báo tổn thất hành lý, giấy tờ tùy thân theo quy định hoặc nhập viện trong vòng 24 giờ kể từ khi nhập cảnh trở về Việt Nam đối với quyền lợi điều trị tiếp tại Việt Nam' },
    { title: '01 năm', desc: 'Thời hạn nộp hồ sơ yêu cầu trả tiền bảo hiểm' },
    { title: '15 ngày', desc: 'Bảo hiểm PVI giải quyết và chi trả khi hồ sơ đầy đủ hợp lệ' }
  ],

  claimSteps: [
    {
      num: '01',
      title: 'Xử lý sự cố & lập biên bản đúng hạn',
      desc: 'Với trường hợp cấp cứu, vận chuyển y tế, hồi hương hoặc bảo lãnh viện phí điều trị nội trú ở nước ngoài thuộc phạm vi bảo hiểm có chi phí dự kiến trên 2.500 USD, cần liên hệ ngay Tổng đài cứu trợ toàn cầu SOS 24/7: (+84) 28 3999 8110 để Bảo hiểm PVI ủy quyền trước khi thu xếp dịch vụ. Trường hợp tổn thất hành lý hoặc mất giấy tờ tùy thân, trình báo Hãng vận chuyển / Công an hoặc cơ quan có thẩm quyền trong vòng 24 giờ theo quy định.'
    },
    {
      num: '02',
      title: 'Thông báo sự kiện bảo hiểm (trong 30 ngày)',
      desc: 'Bên mua bảo hiểm / Người được bảo hiểm hoặc Người thụ hưởng hợp pháp thông báo sự kiện bảo hiểm tới Bảo hiểm PVI (qua tổng đài hoặc email hỗ trợ) trong vòng 30 ngày kể từ ngày xảy ra sự kiện bảo hiểm để được hướng dẫn chuẩn bị hồ sơ.'
    },
    {
      num: '03',
      title: 'Hoàn thiện hồ sơ yêu cầu trả tiền bảo hiểm',
      desc: 'Tải và điền Giấy yêu cầu trả tiền bảo hiểm (kèm Biên bản / Bản tường trình tai nạn nếu có) theo mẫu đính kèm của Bảo hiểm PVI, đồng thời tập hợp bản gốc hoặc bản sao hợp lệ các chứng từ tương ứng theo danh mục chứng từ.'
    },
    {
      num: '04',
      title: 'Nộp bộ hồ sơ về Bảo hiểm PVI (trong 01 năm)',
      desc: 'Gửi đầy đủ bộ hồ sơ yêu cầu trả tiền bảo hiểm trực tiếp hoặc qua đường bưu điện về đơn vị giải quyết bồi thường của Bảo hiểm PVI theo hướng dẫn, trong vòng 01 năm kể từ ngày xảy ra sự kiện bảo hiểm.'
    },
    {
      num: '05',
      title: 'Thẩm định hồ sơ & nhận chi trả (trong 15 ngày)',
      desc: 'Bảo hiểm PVI kiểm tra, xác minh hồ sơ (thông báo nếu cần làm rõ hoặc bổ sung chứng từ), giải quyết và chi trả tiền bảo hiểm trong vòng 15 ngày khi hồ sơ đầy đủ hợp lệ.'
    }
  ],

  claimDocuments: [
    { id: 'doc-1', cat: 'chung', catLabel: 'Hồ sơ chung', text: 'Giấy yêu cầu trả tiền bảo hiểm (và Biên bản / Bản tường trình tai nạn nếu có) theo mẫu đính kèm của Bảo hiểm PVI.' },
    { id: 'doc-2', cat: 'chung', catLabel: 'Hồ sơ chung', text: 'Vé vận chuyển và các chứng từ, hóa đơn, hợp đồng hoặc thỏa thuận khác liên quan đến Chuyến đi / khiếu nại.' },
    { id: 'doc-3', cat: 'chung', catLabel: 'Hồ sơ chung', text: 'Các hóa đơn liên quan đến các chi phí phát sinh theo quy định hiện hành.' },
    { id: 'doc-5', cat: 'yte', catLabel: 'Y tế & Tai nạn', text: 'Biên bản tai nạn có xác nhận của công ty du lịch hoặc chính quyền địa phương hoặc cơ quan công an nơi xảy ra tai nạn.' },
    { id: 'doc-6', cat: 'yte', catLabel: 'Y tế & Tai nạn', text: 'Giấy phép lái xe phù hợp quy định pháp luật (nếu bị tai nạn khi điều khiển phương tiện giao thông).' },
    { id: 'doc-7', cat: 'yte', catLabel: 'Y tế & Tai nạn', text: 'Điều trị nội trú: Giấy ra viện, phiếu điều trị (bản gốc hoặc bản sao hợp lệ) hoặc Báo cáo y tế tương đương của Bệnh viện nước sở tại.' },
    { id: 'doc-8', cat: 'yte', catLabel: 'Y tế & Tai nạn', text: 'Có phẫu thuật: Phiếu mổ hoặc thông tin về phương pháp phẫu thuật trên báo cáo y tế, giấy ra viện.' },
    { id: 'doc-9', cat: 'yte', catLabel: 'Y tế & Tai nạn', text: 'Điều trị ngoại trú: Sổ khám bệnh / giấy khám bệnh, phiếu chỉ định và kết quả xét nghiệm, chẩn đoán hình ảnh, đơn thuốc…' },
    { id: 'doc-10', cat: 'yte', catLabel: 'Y tế & Tai nạn', text: 'Thương tật vĩnh viễn / cần giám định: Chứng từ y tế / kết luận của Hội đồng giám định y khoa hoặc cơ quan y tế có thẩm quyền.' },
    { id: 'doc-11', cat: 'chuyendi', catLabel: 'Hủy / Trễ chuyến', text: 'Hủy / Rút ngắn chuyến đi: Hồ sơ bệnh án, Giấy chứng tử / biên bản cơ quan công an / giấy triệu tập / xác nhận hư hỏng nơi cư trú (tùy sự kiện) kèm hóa đơn không hoàn lại.' },
    { id: 'doc-12', cat: 'chuyendi', catLabel: 'Hủy / Trễ chuyến', text: 'Chuyến đi bị trì hoãn: Chứng nhận / văn bản của Hãng vận chuyển (hoặc đại lý) ghi rõ nguyên nhân, ngày, giờ và khoảng thời gian trì hoãn.' },
    { id: 'doc-13', cat: 'hanhly', catLabel: 'Hành lý', text: 'Nhận hành lý chậm: Xác nhận bằng văn bản của Hãng vận chuyển trên cơ sở “Biên bản bất thường đối với hành lý, hàng hóa” hoặc văn bản của Công ty du lịch thu xếp chuyến đi.' },
    { id: 'doc-14', cat: 'hanhly', catLabel: 'Hành lý', text: 'Mất mát / thiệt hại hành lý: Hóa đơn gốc mua hành lý/vật dụng và xác nhận bằng văn bản của người đại diện được ủy quyền của Hãng vận chuyển (đã trình báo trong 24 giờ).' },
    { id: 'doc-15', cat: 'giayto', catLabel: 'Mất giấy tờ', text: 'Mất giấy tờ tùy thân: Biên bản / xác nhận chính thức của cơ quan công an hoặc cơ quan có thẩm quyền nơi xảy ra sự việc (trình báo trong 24 giờ) và hóa đơn cấp lại / lưu trú / di chuyển hợp lý.' },
    { id: 'doc-16', cat: 'tuvong', catLabel: 'Tử vong', text: 'Bản gốc hoặc bản sao hợp lệ Giấy chứng tử, biên bản điều tra liên quan (nếu có) và văn bản xác nhận quyền thừa kế hợp pháp theo quy định pháp luật.' }
  ],

  /* Phần IV Quy tắc bảo hiểm: 19 điểm loại trừ chung */
  generalExclusions: [
    {
      title: 'Lịch trình & Mục đích chuyến đi',
      items: [
        'Sự kiện xảy ra ngoài phạm vi lịch trình quy định trên Hợp đồng / Giấy chứng nhận bảo hiểm.',
        'Người được bảo hiểm đi nước ngoài trái với lời khuyên của Bác sĩ hoặc vì mục đích chữa bệnh hay chăm sóc y tế.',
        'Người được bảo hiểm là thành viên của phi hành đoàn, thành viên của các lực lượng vũ trang đang thi hành nhiệm vụ hoặc tham gia phục vụ lực lượng hải quân, quân sự hoặc không quân hoặc các chiến dịch mang tính chất tấn công do bất cứ cơ quan dân sự hoặc quân sự nào lập kế hoạch hoặc tiến hành để chống lại các đối tượng cướp bóc, khủng bố hoặc các đối tượng khác.'
      ]
    },
    {
      title: 'Hành vi cá nhân & Vi phạm',
      items: [
        'Tử vong hoặc bất kỳ ốm đau, bệnh tật, thương tật thân thể nào do hành vi cố ý của Người được bảo hiểm hoặc người thụ hưởng hợp pháp (trường hợp một hoặc một số người thụ hưởng cố ý gây ra cái chết hay thương tật vĩnh viễn cho Người được bảo hiểm, Bảo hiểm PVI vẫn trả tiền bảo hiểm cho những người thụ hưởng hợp pháp khác theo thỏa thuận trong Hợp đồng / Giấy chứng nhận bảo hiểm).',
        'Tai nạn hoặc bệnh tật có nguyên nhân từ việc Người được bảo hiểm sử dụng rượu, bia, ma túy hoặc các chất kích thích, chất gây nghiện tương tự khác (trừ khi sử dụng thuốc hoặc chất gây mê theo chỉ dẫn của Bác sĩ).',
        'Người được bảo hiểm vi phạm pháp luật, thực hiện hành vi vi phạm luật giao thông, vi phạm quy định của Quốc gia nơi Người được bảo hiểm tham quan, du lịch.',
        'Khám và điều trị tại các cơ sở khám chữa bệnh không có giấy phép hoạt động hợp pháp và bất kỳ hậu quả nào liên quan.',
        'Điều trị và/hoặc sử dụng thuốc không theo chỉ định của Cơ sở y tế / Bác sĩ hoặc theo yêu cầu của Người được bảo hiểm và bất kỳ hậu quả nào liên quan.',
        'Người được bảo hiểm tham gia đánh nhau, trừ khi được xác định đó là hành động cứu người, bảo vệ tài sản hoặc tự vệ.'
      ]
    },
    {
      title: 'Thiên tai, Chiến tranh & Điều khoản mở rộng',
      items: [
        'Bất kỳ ốm đau, bệnh tật, thương tật nào do động đất, núi lửa, sóng thần, nhiễm phóng xạ, hạt nhân hoặc các hóa chất chứa độc tố hay ảnh hưởng của các vụ nổ do vũ khí.',
        'Bất kỳ ốm đau, bệnh tật, thương tật nào do chiến tranh, nội chiến, đình công, gây rối và bạo động, tấn công và khủng bố theo công bố của cơ quan / tổ chức có thẩm quyền (trừ khi có thỏa thuận khác với Bảo hiểm PVI bằng văn bản).',
        'Dịch bệnh và bất kỳ tình trạng, hậu quả liên quan. Điểm loại trừ này sẽ không áp dụng nếu Người được bảo hiểm tham gia Điều khoản mở rộng “Bảo hiểm dịch bệnh”.',
        'Người được bảo hiểm tham gia các hoạt động thể thao chuyên nghiệp, các hoạt động thể thao mạo hiểm. Điểm loại trừ này sẽ không áp dụng nếu Người được bảo hiểm tham gia Điều khoản mở rộng “Bảo hiểm các hoạt động rủi ro cao”.',
        'Ngộ độc thức ăn, đồ uống hoặc hít phải hơi độc, khí độc, chất độc. Điểm loại trừ này sẽ không áp dụng nếu Người được bảo hiểm tham gia Điều khoản mở rộng “Bảo hiểm ngộ độc”.'
      ]
    },
    {
      title: 'Bệnh có trước & Nhóm bệnh loại trừ',
      items: [
        'Các bệnh lây truyền qua đường tình dục, bất kỳ hội chứng phức hợp liên quan đến hội chứng suy giảm miễn dịch mắc phải (AIDS), tình trạng và bệnh liên quan đến vi-rút HIV và bất kỳ hậu quả nào của các bệnh, hội chứng và tình trạng trên.',
        'Bất kỳ tình trạng y tế có trước nào, bệnh / khuyết tật hoặc dị tật bẩm sinh.',
        'Các bệnh được liệt kê sau đây cho dù xảy ra trước hay trong thời hạn bảo hiểm: bệnh huyết áp, bệnh tim mạch, ung thư, u các loại, bệnh liên quan đến hệ thống tạo máu, điều trị lọc máu, chạy thận nhân tạo, bệnh đái tháo đường, bệnh Parkinson.',
        'Các bệnh tâm thần hoặc rối loạn tâm thần và hành vi, suy nhược cơ thể và suy nhược thần kinh không có nguyên nhân bệnh lý, hội chứng căng thẳng (stress), bệnh Alzheimer.',
        'Bất kỳ điều trị răng, điều trị thai sản hoặc sinh đẻ nào trừ trường hợp điều trị cấp cứu do tai nạn trong vòng 24 giờ kể từ khi xảy ra tai nạn.'
      ]
    }
  ],

  /* Phần III & Phụ lục 1 Quy tắc bảo hiểm: Loại trừ bổ sung và loại trừ riêng từng quyền lợi */
  supplementalExclusions: [
    {
      title: 'Loại trừ chung cho Phạm vi bảo hiểm bổ sung (Phụ lục 1, Mục III)',
      items: [
        'Bất cứ giao dịch thanh toán nào có thể vi phạm các luật, lệnh cấm hoặc quy định của Chính phủ.',
        'Cản trở, bắt giữ, tịch thu, tiêu hủy, trưng dụng, câu lưu hoặc giam giữ bởi cơ quan hải quan hoặc bất kỳ cơ quan công quyền nào khác.',
        'Bất cứ tổn thất, thương tật hoặc bất cứ nghĩa vụ pháp lý nào gặp phải hoặc xảy ra trực tiếp hoặc gián tiếp bởi Người được bảo hiểm nếu Người được bảo hiểm là: (a) người tham gia khủng bố; (b) thành viên của một tổ chức khủng bố; (c) người cung cấp, vận chuyển vũ khí hạt nhân, hóa học hoặc sinh học hoặc bất kỳ vũ khí bất hợp pháp nào; (d) người buôn bán, vận chuyển ma túy.',
        'Tổn thất gián tiếp hoặc tổn thất / hao hụt tự nhiên.'
      ]
    },
    {
      title: 'Loại trừ riêng: Chi phí y tế & Dịch vụ cứu trợ (Phần III, Mục III.3 & III.5–9)',
      items: [
        'Chi phí sử dụng dịch vụ chăm sóc theo yêu cầu (bao gồm cả các loại phòng VIP, phòng theo yêu cầu), dịch vụ khám chữa bệnh tại nhà.',
        'Chi phí cấy ghép nội tạng; chi phí cung cấp, duy trì hay chỉnh sửa các bộ phận giả, dụng cụ / thiết bị hỗ trợ điều trị.',
        'Các chi phí điều trị răng, điều trị thai sản hoặc sinh đẻ mà không phải điều trị cấp cứu do tai nạn trong vòng 24 giờ kể từ khi tai nạn xảy ra.',
        'Điều trị mang tính chất thẩm mỹ, giải phẫu thẩm mỹ hoặc phẫu thuật tạo hình, chỉnh hình và bất kỳ hậu quả nào liên quan.',
        'Điều trị và/hoặc chăm sóc cai nghiện ma túy, cai nghiện rượu hoặc bất kỳ chất gây nghiện nào.',
        'Kiểm tra sức khỏe hoặc giám định y khoa mà không liên quan đến việc điều trị ốm đau, bệnh tật; điều trị các tật khúc xạ của mắt (cận thị, viễn thị, loạn thị...), điều trị và phẫu thuật sửa chữa khiếm khuyết thị giác, thính giác, suy thoái thị lực và thính lực tự nhiên.',
        'Kế hoạch hóa gia đình, điều trị vô sinh, điều trị bất lực, rối loạn / suy giảm chức năng sinh dục, chi phí thụ tinh nhân tạo, liệu pháp thay đổi hoóc môn, thay đổi giới tính hay bất cứ hậu quả hoặc biến chứng nào liên quan.',
        'Chi phí y tế được Công ty bảo hiểm khác chi trả hoặc do bên thứ ba chịu trách nhiệm.',
        'Đối với Vận chuyển y tế cấp cứu, Hồi hương, Mai táng & Hồi hương thi hài, Thăm bệnh nhân ở nước ngoài và Đưa trẻ em hồi hương: không chi trả chi phí đã bao gồm trong chi phí Chuyến đi hoặc do bên khác cung cấp mà Người được bảo hiểm không phải trả; không chi trả dịch vụ không do Công ty cứu trợ thu xếp (trừ khi được Bảo hiểm PVI chấp thuận bằng văn bản); không chi trả hồi hương về nơi ở thường xuyên ngoài lãnh thổ Việt Nam.'
      ]
    },
    {
      title: 'Loại trừ bổ sung: Rút ngắn hay hủy chuyến đi (Phụ lục 1, Mục II.1)',
      items: [
        'Quyền lợi Rút ngắn chuyến đi không áp dụng cho Chuyến đi một chiều.',
        'Bất cứ tình trạng y tế có trước nào; việc mang thai, sinh đẻ của Người được bảo hiểm; tự tử hoặc cố ý tự gây thương tích.',
        'Bất cứ hậu quả nào phát sinh từ tình trạng nghiện rượu hoặc lạm dụng thuốc; rối loạn tâm thần, rối loạn thần kinh hoặc mất ngủ.',
        'Phẫu thuật thẩm mỹ hoặc phẫu thuật tạo hình hoặc phẫu thuật không cấp thiết khác; bất cứ khuyết tật bẩm sinh nào; bất cứ hình thức chăm sóc hoặc phẫu thuật nha khoa nào.',
        'Kiểm tra sức khỏe định kỳ, kiểm tra y tế không liên quan trực tiếp đến chẩn đoán nằm viện, bệnh tật hoặc thương tật hoặc các biện pháp điều trị liên quan.',
        'Hội chứng suy giảm miễn dịch mắc phải (AIDS) hoặc bất cứ biến chứng nào liên quan đến tình trạng nhiễm vi-rút HIV.',
        'Bất cứ tác động của một nguồn phóng xạ nào; ô nhiễm; thiên tai.',
        'Bất cứ tổn thất nào đã được bồi thường bởi Hãng vận chuyển hoặc bên thứ ba.'
      ]
    },
    {
      title: 'Loại trừ bổ sung: Trì hoãn, Lỡ nối chuyến & Hành lý chậm (Phụ lục 1, Mục II.2–4)',
      items: [
        'Chuyến đi bị trì hoãn: không chi trả tổn thất phát sinh từ việc Người được bảo hiểm không đăng ký lên máy bay hoặc không lên phương tiện vận chuyển theo lịch trình đã mua vé.',
        'Chuyến đi bị trì hoãn: không chi trả nếu đình công hoặc bãi công đã xảy ra tại thời điểm đặt vé hoặc cấp Hợp đồng / Giấy chứng nhận bảo hiểm.',
        'Chuyến đi bị trì hoãn: không chi trả nếu Người được bảo hiểm ra sân bay / bến tàu / ga tàu / bến xe muộn (trừ khi đến muộn do một vụ đình công hoặc bãi công) hoặc không có giấy xác nhận của Hãng vận chuyển ghi rõ nguyên nhân, thời gian chuyến đi bị trì hoãn.',
        'Bảo hiểm PVI chỉ chịu trách nhiệm bồi thường theo quyền lợi Chuyến đi bị trì hoãn HOẶC Lỡ nối chuyến cho cùng một sự việc.',
        'Nhận hành lý chậm: không áp dụng nếu việc chậm trễ do hậu quả của việc bắt giữ hay tịch thu bởi cơ quan hải quan hay cơ quan có thẩm quyền khác của Chính phủ; không áp dụng với chuyến đi trở về nơi xuất phát; không chi trả đồng thời với quyền lợi Hành lý và vật dụng cá nhân mang theo cho cùng một sự kiện bảo hiểm.'
      ]
    },
    {
      title: 'Loại trừ riêng: Hành lý & vật dụng cá nhân mang theo (Phụ lục 1, Mục II.5)',
      items: [
        'Không bảo hiểm các tài sản: (i) thức ăn, đồ uống, mỹ phẩm, nước hoa, quần áo, đồ lưu niệm; (ii) động vật; (iii) ô tô, thiết bị ô tô, xe moóc, xe tải lớn, tàu thuyền và phương tiện vận tải khác; (iv) hàng lậu hoặc hàng cấm; (v) giấy tờ cá nhân / giấy tờ tùy thân (hộ chiếu, CCCD/Căn cước); (vi) thẻ tín dụng và thẻ thanh toán; (vii) vé vận tải, tiền mặt, cổ phiếu và chứng khoán; (viii) thiết bị chuyên dùng; (ix) kính mắt, kính áp tròng, thiết bị trợ thính, chân giả, răng giả, cầu răng giả; (x) chìa khóa; (xi) nhạc cụ, dụng cụ nghệ thuật, đồ cổ, vật sưu tầm, đồ đạc trong nhà, hàng dễ hỏng và hàng tiêu dùng; (xii) dụng cụ thể thao (trượt tuyết, xe đạp, thuyền buồm, gậy gôn, vợt quần vợt...) trừ khi đang được gửi dưới dạng hành lý ký gửi.',
        'Không bảo hiểm tổn thất hoặc thiệt hại phát sinh từ: (i) vật phẩm dễ vỡ / dễ gãy, thiết bị chụp ảnh, quay phim, ra-đi-ô và tài sản tương tự bị nứt vỡ, gãy; (ii) tịch thu hoặc sung công theo lệnh của Chính phủ / cơ quan nhà nước; (iii) hành vi phạm tội hình sự; (iv) giảm giá trị hoặc hao mòn tự nhiên; (v) côn trùng hoặc sâu bọ; (vi) hư hỏng hoặc khiếm khuyết vốn có; (vii) vận chuyển hàng lậu hoặc hàng cấm; (viii) tịch thu theo quy định kiểm dịch hoặc hải quan.',
        'Không chi trả đối với tổn thất / hư hại đã được bồi thường bởi Hãng vận chuyển, bên thứ ba hoặc Hợp đồng bảo hiểm khác (ngoại trừ phần vượt hạn mức không được bồi thường theo các Hợp đồng đó).',
        'Lưu ý: đồng hồ, nữ trang kim loại/đá quý, đồ lông thú, thiết bị chụp ảnh/quay phim, máy tính xách tay, điện thoại, thiết bị ghi âm và phụ kiện chỉ được bảo hiểm trộm cắp nếu thực tế mang theo dưới dạng “hành lý mang theo” cho Chuyến đi.'
      ]
    },
    {
      title: 'Loại trừ bổ sung: Trách nhiệm cá nhân (Phụ lục 1, Mục II.7)',
      items: [
        'Thương tật thân thể và/hoặc thiệt hại tài sản đối với bất kỳ thành viên gia đình nào của Người được bảo hiểm; hoặc tài sản do Người được bảo hiểm sở hữu, bảo quản, nắm giữ hoặc quản lý.',
        'Thiệt hại liên quan đến bất kỳ trách nhiệm pháp lý theo hợp đồng; hoặc hành vi cố ý, ác ý hoặc vi phạm pháp luật của Người được bảo hiểm.',
        'Quyền sở hữu, chiếm hữu hoặc sử dụng bất kỳ phương tiện vận chuyển, máy bay, tàu thủy, súng cầm tay hoặc thú vật, hoặc phát sinh sự bất cẩn và trách nhiệm liên đới đối với hành vi của người vị thành niên liên quan đến những điều trên.',
        'Hoạt động kinh doanh, thương mại, nghề nghiệp trong quá khứ và hiện tại (bao gồm việc thực hiện hoặc không thể thực hiện các hoạt động đó); bất kỳ thủ tục tố tụng hình sự nào dù thực tế có bị kết án hay không.',
        'Sự truyền bệnh dịch của Người được bảo hiểm; việc nắm giữ hoặc sử dụng chất có kiểm soát / thuốc không có đơn của Bác sĩ hành nghề hợp pháp; cưỡng bức / xâm hại tình dục hoặc lạm dụng thể xác / tinh thần.',
        'Ô nhiễm (bao gồm nguy cơ hoặc bị cho là tạo ra chất gây ô nhiễm, độc hại tới môi trường); tổn thất hoặc thiệt hại tài sản trong khi Người được bảo hiểm bị rối loạn tâm thần và thần kinh (bao gồm tình trạng mất trí).'
      ]
    }
  ],

  confirmations: [
    {
      num: '01',
      html: 'Đã đọc, hiểu và tự nguyện đăng ký tham gia chương trình <strong>PVI GoTrip</strong> do Bảo hiểm PVI cung cấp, phân phối qua Hồng Ngọc Hà.'
    },
    {
      num: '02',
      html: 'Đồng ý với toàn bộ Quy tắc bảo hiểm, Phạm vi bảo hiểm chính, Điều khoản mở rộng, Phạm vi bảo hiểm bổ sung (nếu tham gia), các Điểm loại trừ và nội dung ghi trên Hợp đồng / Giấy chứng nhận bảo hiểm.'
    },
    {
      num: '03',
      html: 'Đồng ý để Hồng Ngọc Hà thu thập, sử dụng, chia sẻ và chuyển giao thông tin, dữ liệu cá nhân đã cung cấp cho Bảo hiểm PVI nhằm xác lập Hợp đồng và/hoặc cấp Giấy chứng nhận bảo hiểm.'
    },
    {
      num: '04',
      dynamicPrivacy: true
    },
    {
      num: '05',
      html: 'Thông tin kê khai khi tham gia và khi yêu cầu bồi thường là trung thực; Quý khách chịu trách nhiệm trước pháp luật về thông tin đã cung cấp.'
    }
  ],

  faqTabs: [
    {
      id: 'dieu-kien',
      label: 'Điều kiện & mua bảo hiểm',
      items: [
        {
          q: 'Ai đủ điều kiện tham gia Bảo hiểm du lịch quốc tế PVI GoTrip?',
          a: 'Công dân Việt Nam hoặc người nước ngoài cư trú hợp pháp tại Việt Nam, có độ tuổi từ <strong>07 ngày tuổi trở lên</strong>, thực hiện chuyến đi theo lịch trình xuất phát từ Việt Nam ra nước ngoài (một chiều hoặc khứ hồi).<br>Lưu ý: đối với Người được bảo hiểm <strong>trên 75 tuổi</strong>, quyền lợi <strong>Bảo hiểm Tai nạn cá nhân</strong> và <strong>Bảo hiểm Chi phí y tế</strong> giới hạn <strong>50% Số tiền bảo hiểm</strong>, và không áp dụng quyền lợi Tử vong do nguyên nhân khác (trừ tai nạn).'
        },
        {
          q: 'Trẻ em dưới 12 tuổi đi du lịch nước ngoài có được tham gia không?',
          a: 'Có. Trẻ em từ 07 ngày tuổi đến dưới 12 tuổi đủ điều kiện tham gia với điều kiện phải <strong>đi cùng một người từ 18 tuổi trở lên</strong>, được ủy quyền hợp pháp và được bảo hiểm trong <strong>cùng một Hợp đồng / Giấy chứng nhận bảo hiểm</strong>.'
        },
        {
          q: 'PVI GoTrip bảo hiểm tối đa bao nhiêu ngày cho mỗi chuyến đi?',
          a: 'Chương trình <strong>PVI GoTrip</strong> phân phối qua Hồng Ngọc Hà Travel áp dụng cho <strong>hợp đồng đơn chuyến</strong> với thời hạn bảo hiểm tối đa là <strong>185 ngày / chuyến</strong> tính từ ngày bắt đầu thời hạn bảo hiểm ghi trên Hợp đồng / Giấy chứng nhận bảo hiểm.'
        },
        {
          q: 'Nếu tôi bị từ chối Visa hoặc thay đổi kế hoạch trước ngày đi thì có được hoàn phí không?',
          a: 'Có, nếu Quý khách gửi văn bản đề nghị chấm dứt Hợp đồng <strong>trước ngày bắt đầu thời hạn bảo hiểm</strong>:<br>• <strong>Hoàn 100% phí đã đóng</strong> nếu bị từ chối Visa (kèm văn bản từ chối Visa của Lãnh sự quán liên quan).<br>• <strong>Hoàn 80% phí đã đóng</strong> nếu chấm dứt do các nguyên nhân khác.<br>• <strong>Hoàn 100% phí đã đóng</strong> nếu Bảo hiểm PVI đề nghị chấm dứt Hợp đồng.'
        },
        {
          q: 'Chuyến bay về bị hoãn do thời tiết xấu quá ngày hết hạn bảo hiểm thì có cần mua thêm không?',
          a: 'Đối với <strong>Chuyến đi khứ hồi</strong>, nếu chuyến đi bị hoãn do tình huống không lường trước được và ngoài tầm kiểm soát (thời tiết bất lợi, thiên tai, hỏng hóc máy móc phương tiện, hoặc Người được bảo hiểm / người đi cùng bị ốm đau, tai nạn), Bảo hiểm PVI sẽ <strong>tự động gia hạn miễn phí tối đa 10 ngày</strong> để hoàn tất chuyến đi.'
        },
        {
          q: 'Mức phí bảo hiểm và hạn mức chi trả cụ thể được quy định ở đâu?',
          a: 'Phí bảo hiểm và Số tiền bảo hiểm tối đa của từng quyền lợi (chính, mở rộng, bổ sung) được quy định chi tiết tại <strong>Bảng quyền lợi bảo hiểm</strong> đính kèm Hợp đồng / Giấy chứng nhận bảo hiểm theo chương trình Quý khách lựa chọn với Hồng Ngọc Hà Travel.'
        },
        {
          q: 'Nếu tôi có thêm một chương trình bảo hiểm du lịch / sức khỏe khác thì chi trả thế nào?',
          a: 'Quý khách có quyền yêu cầu bồi thường tại bất kỳ chương trình nào đang có hiệu lực. Nếu chương trình khác đã thanh toán, Bảo hiểm PVI chỉ chi trả phần chi phí còn lại chưa được thanh toán. Riêng quyền lợi <strong>Tử vong / Thương tật chi trả theo tỷ lệ / Trợ cấp</strong> không bị giới hạn này.'
        }
      ]
    },
    {
      id: 'quyen-loi-faq',
      label: 'Phạm vi & quyền lợi',
      items: [
        {
          q: 'Chuyến đi một chiều và chuyến đi khứ hồi khác nhau như thế nào về quyền lợi?',
          a: '• <strong>Chuyến đi một chiều:</strong> được bảo hiểm Tai nạn cá nhân, Tử vong do nguyên nhân khác (trừ tai nạn), điều khoản mở rộng Không tặc / hành hung / tấn công / khủng bố và các quyền lợi bổ sung áp dụng (không bao gồm Rút ngắn chuyến đi và Nhận hành lý chậm chiều về).<br>• <strong>Chuyến đi khứ hồi:</strong> áp dụng đầy đủ các quyền lợi chính (gồm Chi phí y tế, Trợ cấp nằm viện tối đa 15 ngày, Vận chuyển y tế cấp cứu, Hồi hương, Mai táng & Hồi hương thi hài, Thăm bệnh nhân ở nước ngoài, Đưa trẻ em hồi hương), các điều khoản mở rộng và quyền lợi bổ sung.'
        },
        {
          q: 'Khi nào bảo hiểm bắt đầu và kết thúc hiệu lực?',
          a: '• <strong>Bắt đầu:</strong> từ thời điểm hoàn tất thủ tục xuất cảnh tại Việt Nam trong Ngày khởi hành đầu tiên (bao gồm thời gian trong khu vực sân bay / bến tàu / bến xe). Riêng quyền lợi bổ sung <strong>Hủy bỏ chuyến đi</strong> bắt đầu từ ngày cấp HĐ/GCNBH hoặc ngày thứ 60 trước Ngày khởi hành đầu tiên (tùy thời điểm nào sau) và kết thúc vào Ngày khởi hành đầu tiên.<br>• <strong>Kết thúc:</strong> khi đến sân bay/bến xe/ga tàu/bến tàu tại Nơi đến (một chiều); hoặc khi rời khỏi khu vực đó ở chặng về / hết thời hạn HĐ / làm thủ tục xuất cảnh ra ngoài lãnh thổ Nơi đến theo lịch trình (trừ trở về Việt Nam), tùy thời điểm nào sớm hơn (khứ hồi).'
        },
        {
          q: 'Nếu điều trị y tế kéo dài sau khi kết thúc chuyến đi thì có được chi trả tiếp không?',
          a: 'Có (đối với Chuyến đi khứ hồi):<br>• <strong>Điều trị kéo dài ở nước ngoài:</strong> chi trả các chi phí y tế phát sinh trong vòng <strong>30 ngày</strong> kể từ ngày kết thúc thời hạn bảo hiểm.<br>• <strong>Điều trị tiếp theo tại Việt Nam:</strong> mở rộng chi phí điều trị nội trú tại Việt Nam trong vòng <strong>30 ngày</strong> kể từ ngày kết thúc Chuyến đi, với điều kiện là hậu quả trực tiếp của ốm đau, bệnh tật hoặc thương tật do tai nạn xảy ra trong Chuyến đi và Người được bảo hiểm phải <strong>nhập viện trong vòng 24 giờ sau khi nhập cảnh trở về Việt Nam</strong> theo chỉ định của Bác sĩ.'
        },
        {
          q: 'Điều trị răng và thai sản ở nước ngoài có được bảo hiểm không?',
          a: 'Các chi phí điều trị răng, thai sản hoặc sinh đẻ thông thường thuộc điểm loại trừ. Tuy nhiên, Bảo hiểm PVI <strong>có chi trả</strong> chi phí <strong>điều trị răng cấp cứu hoặc thai sản cấp cứu do tai nạn trong vòng 24 giờ</strong> kể từ khi tai nạn xảy ra (thuộc quyền lợi Chi phí y tế chuyến khứ hồi).'
        },
        {
          q: 'Điều kiện để được Bảo lãnh viện phí ở nước ngoài là gì?',
          a: 'Áp dụng cho Chuyến đi khứ hồi khi tham gia Điều khoản mở rộng Bảo lãnh viện phí: Người được bảo hiểm bị ốm đau, bệnh tật hoặc tai nạn thuộc phạm vi bảo hiểm và phải <strong>điều trị nội trú ở nước ngoài</strong> với chi phí điều trị dự kiến <strong>trên 2.500 USD</strong>. Quý khách vui lòng liên hệ ngay Tổng đài cứu trợ toàn cầu <strong>SOS 24/7: (+84) 28 3999 8110</strong> để Công ty cứu trợ (có ủy quyền của Bảo hiểm PVI) thay mặt Bảo hiểm PVI bảo lãnh thanh toán.'
        },
        {
          q: 'Khi nào tôi nên cân nhắc tham gia các Điều khoản mở rộng?',
          a: 'Trong Quy tắc chung, dịch bệnh, ngộ độc thức ăn/đồ uống, thể thao mạo hiểm/chuyên nghiệp (như trượt tuyết, lặn có bình dưỡng khí, leo núi > 5.000 m), không tặc/khủng bố và chiến tranh nằm trong nhóm loại trừ. Nếu chuyến đi có các nhu cầu/rủi ro này, Quý khách có thể bổ sung các Điều khoản mở rộng tương ứng khi tham gia.'
        },
        {
          q: 'Quyền lợi Thăm bệnh nhân ở nước ngoài và Đưa trẻ em hồi hương áp dụng khi nào?',
          a: '• <strong>Thăm bệnh nhân ở nước ngoài:</strong> thanh toán 01 vé vận chuyển khứ hồi hạng phổ thông cho 01 người thân sang thăm khi Người được bảo hiểm phải nằm viện điều trị nội trú <strong>trên 07 ngày liên tục</strong> do thương tật hoặc ốm đau, bệnh tật thuộc phạm vi bảo hiểm xảy ra trong Chuyến đi, không thể vận chuyển cấp cứu/hồi hương và không có người trên 18 tuổi đi cùng.<br>• <strong>Đưa trẻ em hồi hương:</strong> khi trẻ em <strong>dưới 14 tuổi</strong> đi cùng không còn người chăm sóc ở nước ngoài do Người được bảo hiểm nằm viện hoặc tử vong.<br>Cả hai quyền lợi đều chỉ áp dụng chuyến khứ hồi và phải do Công ty cứu trợ thu xếp.'
        }
      ]
    },
    {
      id: 'tinh-huong',
      label: 'Tình huống thực tế',
      items: [
        {
          q: 'Các bệnh mãn tính hoặc tình trạng y tế có trước có được chi trả không?',
          a: '• <strong>Tình trạng y tế có trước</strong> (đã được Bác sĩ chẩn đoán/điều trị trước ngày hiệu lực bảo hiểm hoặc có dấu hiệu, triệu chứng về mặt y khoa đã tồn tại trong vòng 12 tháng trước ngày bắt đầu thời hạn bảo hiểm) thuộc điểm loại trừ bảo hiểm.<br>• <strong>Một số bệnh đặc thù</strong> (huyết áp, tim mạch, ung thư, u các loại, bệnh liên quan đến hệ thống tạo máu, điều trị lọc máu/chạy thận nhân tạo, đái tháo đường, Parkinson) bị loại trừ dù xảy ra trước hay trong thời hạn bảo hiểm.'
        },
        {
          q: 'Tôi vừa bị trễ chuyến bay đầu vừa bị lỡ nối chuyến thì có được nhận cả 2 quyền lợi không?',
          a: 'Không. Cả hai quyền lợi đều chi trả cho <strong>mỗi 08 giờ liên tục</strong> bị trễ theo điều kiện Quy tắc bảo hiểm, tuy nhiên Bảo hiểm PVI chỉ chịu trách nhiệm bồi thường theo quyền lợi <strong>Chuyến đi bị trì hoãn</strong> HOẶC quyền lợi <strong>Lỡ nối chuyến</strong> cho cùng một sự việc.'
        },
        {
          q: 'Hành lý ký gửi bị trả chậm khi bay chiều về Việt Nam có được bồi thường không?',
          a: 'Không. Quyền lợi <strong>Nhận hành lý chậm</strong> (chi trả cho mỗi <strong>08 giờ liên tục</strong> chậm hành lý ký gửi tính từ thời điểm tới Nơi đến) không áp dụng đối với chuyến đi trở về nơi xuất phát (Việt Nam), và không chi trả đồng thời với quyền lợi Hành lý và vật dụng cá nhân mang theo cho cùng một sự kiện bảo hiểm.'
        },
        {
          q: 'Vali, quần áo hoặc laptop bị mất khi đi máy bay được tính bồi thường thế nào?',
          a: '• <strong>Quần áo, mỹ phẩm, nước hoa, đồ lưu niệm, tiền mặt, thẻ thanh toán</strong> nằm trong danh mục loại trừ của quyền lợi Hành lý.<br>• <strong>Laptop, điện thoại, máy ảnh, đồng hồ, trang sức quý</strong> chỉ được bảo hiểm trộm cắp nếu thực tế mang theo dưới dạng <strong>“hành lý mang theo”</strong>.<br>• Với vật dụng thuộc phạm vi bảo hiểm, Bảo hiểm PVI chi trả theo giá trị nhỏ nhất giữa: giá mua trừ khấu hao (<strong>không khấu hao đồ mới dùng dưới 12 tháng</strong>), chi phí thay thế tương đương, hoặc chi phí sửa chữa — <strong>giới hạn 3.000.000 đồng/món đồ</strong>. Lưu ý trình báo trong vòng <strong>24 giờ</strong> kể từ khi phát hiện.'
        },
        {
          q: 'Nếu bị mất cắp hộ chiếu ở nước ngoài tôi cần làm gì để được bảo hiểm?',
          a: 'Quý khách cần <strong>trình báo ngay với Công an hoặc cơ quan có thẩm quyền địa phương trong vòng 24 giờ</strong> kể từ khi xảy ra tổn thất để nhận biên bản xác nhận chính thức, đồng thời giữ toàn bộ hóa đơn chi phí cấp lại giấy tờ và chi phí di chuyển, trú ngụ hợp lý, cần thiết phát sinh (chỉ áp dụng cho duy nhất Người được bảo hiểm vì mục đích xin cấp lại giấy tờ).'
        },
        {
          q: 'Tôi tự ý di chuyển sang một quốc gia khác không có trong lịch trình đã khai báo thì có được bảo vệ không?',
          a: 'Không. Hiệu lực bảo hiểm chuyến khứ hồi sẽ <strong>chấm dứt</strong> khi Người được bảo hiểm làm thủ tục xuất cảnh ra ngoài lãnh thổ Nơi đến theo lịch trình (trừ trở về Việt Nam), và mọi sự kiện xảy ra ngoài phạm vi lịch trình trên Hợp đồng / GCNBH đều thuộc điểm loại trừ.'
        }
      ]
    },
    {
      id: 'ho-so-faq',
      label: 'Hồ sơ & nhận tiền',
      items: [
        {
          q: 'Thời hạn thông báo sự cố và nộp hồ sơ bồi thường là bao lâu?',
          a: '• <strong>Thông báo sự kiện bảo hiểm:</strong> trong vòng <strong>30 ngày</strong> kể từ ngày xảy ra sự kiện.<br>• <strong>Nộp hồ sơ yêu cầu trả tiền bảo hiểm:</strong> trong vòng <strong>01 năm</strong> kể từ ngày xảy ra sự kiện (thời gian xảy ra sự kiện bất khả kháng hoặc trở ngại khách quan theo pháp luật không tính vào thời hạn này).'
        },
        {
          q: 'Tôi tải mẫu Giấy yêu cầu trả tiền bảo hiểm và Bản tường trình tai nạn ở đâu?',
          a: 'Quý khách có thể tải trực tiếp các biểu mẫu và tài liệu hướng dẫn của Bảo hiểm PVI tại đây (hoặc trong mục <strong>Quy trình bồi thường</strong>):<br>• <a href="./assets/Giay-yeu-cau-tra-tien-bao-hiem-VN.docx" download="Giay-yeu-cau-tra-tien-bao-hiem-VN.docx">Giấy yêu cầu trả tiền bảo hiểm — Tiếng Việt (.docx)</a><br>• <a href="./assets/Claim-Form-EN.docx" download="Claim-Form-EN.docx">Claim Form — Giấy yêu cầu trả tiền bảo hiểm Tiếng Anh (.docx)</a><br>• <a href="./assets/Bien-ban-tuong-trinh-tai-nan.docx" download="Bien-ban-tuong-trinh-tai-nan.docx">Biên bản / Bản tường trình tai nạn — Song ngữ Việt–Anh (.docx)</a><br>• <a href="./assets/Huong-dan-thu-tuc-boi-thuong.pdf" download="Huong-dan-thu-tuc-boi-thuong.pdf">Hướng dẫn quy trình &amp; khai báo hồ sơ bồi thường (.pdf)</a><br>Nếu cần hỗ trợ thêm, Quý khách vui lòng liên hệ tổng đài <strong>091 548 2898</strong> / <strong>028 3824 6421</strong> hoặc email <a href="mailto:claim.vn@iglooinsure.com">claim.vn@iglooinsure.com</a>.'
        },
        {
          q: 'Bảo hiểm PVI giải quyết và chi trả tiền bảo hiểm trong bao lâu?',
          a: 'Bảo hiểm PVI có trách nhiệm xem xét, giải quyết và chi trả tiền bảo hiểm trong vòng <strong>15 ngày</strong> khi nhận được đầy đủ hồ sơ hợp lệ.'
        },
        {
          q: 'Chứng từ khám chữa bệnh ở nước ngoài không phải tiếng Anh thì xử lý như thế nào?',
          a: 'Khi phát sinh sự kiện bảo hiểm ở nước ngoài, Quý khách vui lòng gửi trước các chứng từ hiện có để Bảo hiểm PVI kiểm tra sơ bộ xem hồ sơ có thuộc phạm vi bảo hiểm hay không. Sau khi xác nhận, Bảo hiểm PVI sẽ hướng dẫn Quý khách hoàn thiện hồ sơ và bổ sung bản dịch thuật có công chứng sang tiếng Việt theo Quy tắc bảo hiểm (nếu cần thiết).'
        },
        {
          q: 'Việc chứng nhận thương tật vĩnh viễn do tai nạn được thực hiện sau bao lâu?',
          a: 'Trường hợp <strong>mất hoàn toàn bộ phận cơ thể</strong> (tay, chân hoặc mắt) có thể chứng nhận ngay khi xảy ra sự kiện hoặc sau khi kết thúc điều trị. Trường hợp <strong>liệt hoàn toàn không hồi phục, mù hoàn toàn hoặc tổn thương cơ thể từ 81% trở lên</strong> được thực hiện <strong>không sớm hơn 180 ngày</strong> kể từ ngày xảy ra sự kiện bảo hiểm.'
        },
        {
          q: 'Nếu phát sinh tranh chấp về hợp đồng bảo hiểm thì giải quyết thế nào?',
          a: 'Mọi tranh chấp giữa các bên nếu không giải quyết được bằng thương lượng sẽ được đưa ra giải quyết tại <strong>Tòa án có thẩm quyền của Việt Nam</strong>. Thời hiệu khởi kiện về hợp đồng bảo hiểm là <strong>03 năm</strong> kể từ thời điểm phát sinh tranh chấp.'
        }
      ]
    }
  ]
};
