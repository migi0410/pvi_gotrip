/**
 * Dữ liệu & cấu hình trang giới thiệu sản phẩm Bảo hiểm du lịch quốc tế PVI GoTrip
 * Căn cứ: Quy tắc Bảo hiểm Du lịch quốc tế ban hành theo Quyết định số 491/QĐ-PVIBH
 * ngày 27/06/2025 của Tổng giám đốc Tổng công ty Bảo hiểm PVI (kèm Phụ lục 1).
 *
 * HƯỚNG DẪN CẬP NHẬT NHANH THÔNG TIN THƯƠNG MẠI:
 * Chỉnh sửa trực tiếp đối tượng `window.GOTRIP_CONFIG` bên dưới khi có:
 *  - File PDF Quy tắc bảo hiểm (đặt vào ./assets/Quy-tac-bao-hiem-PVI-GoTrip.pdf và bật pdfReady: true)
 *  - Đường dẫn & ảnh QR Cổng bồi thường trực tuyến (claimPortalUrl, claimQrUrl)
 *  - Số hotline Công ty cứu trợ toàn cầu 24/7 & email tiếp nhận bồi thường
 *  - Bảng hạn mức quyền lợi & biểu phí theo gói (plans)
 */

window.GOTRIP_CONFIG = {
  productName: 'PVI GoTrip',
  decisionRef: 'Quyết định số 491/QĐ-PVIBH ngày 27/06/2025 của Tổng giám đốc Tổng công ty Bảo hiểm PVI',
  pviUrl: 'https://www.pvi.com.vn/',
  hnhUrl: 'https://hongngocha.com/',
  privacyUrl: 'https://www.pvi.com.vn/vi/privacy-policy',

  // Tài liệu PDF Quy tắc bảo hiểm
  pdfUrl: './assets/Quy-tac-bao-hiem-PVI-GoTrip.pdf',
  pdfFileName: 'Quy-tac-bao-hiem-PVI-GoTrip.pdf',
  pdfReady: false, // Đổi thành true sau khi copy file PDF vào thư mục ./assets/

  // Ảnh máy bay nền: dùng ảnh gốc từ PVI nếu có mạng, tự chuyển sang ./assets/plane.svg khi offline
  planeImageUrl: 'https://www.pvi.com.vn/baohiemflycare/assets/plane.png',
  planeFallbackUrl: './assets/plane.svg',

  // Cổng bồi thường trực tuyến PVI GoTrip (đã nối tới ./claim-portal.html; đổi sang URL cổng thật khi triển khai)
  claimPortalUrl: './claim-portal.html',
  claimPortalLabel: 'Cổng bồi thường',
  claimPortalDisplayHost: 'pvi-gotrip.iglooinsure.com',
  claimQrUrl: './assets/gotrip-claims-qr.svg',
  // Nếu có ảnh chụp màn hình thật cho 6 bước, điền 6 đường dẫn vào mảng bên dưới (sẽ tự thay mockup)
  claimStepImages: [],

  // Thông tin liên hệ (đồng bộ theo bố cục trang mẫu FlyCare — chỉnh tại đây khi có đầu mối riêng)
  hotlines: [
    {
      display: '091 548 2898',
      href: 'tel:+84915482898'
    },
    {
      display: '028 3824 6421',
      href: 'tel:+842838246421'
    }
  ],
  policyEmail: 'hnh.support@pvi.com.vn',
  claimEmail: 'claim.vn@iglooinsure.com',
  insurerUnitName: 'Công ty Bảo hiểm PVI TP. Hồ Chí Minh',
  insurerUnitDesc: 'Chương trình Bảo hiểm du lịch quốc tế PVI GoTrip được phân phối qua Hồng Ngọc Hà và cung cấp bởi Bảo hiểm PVI.',

  // Bảng gói quyền lợi tùy chọn: thêm mảng các gói khi có Bảng quyền lợi & biểu phí chính thức
  plans: []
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
      title: '22 QUYỀN LỢI TOÀN DIỆN',
      desc: '09 chính, 06 mở rộng & 07 bổ sung'
    },
    {
      icon: 'globe',
      title: 'TỪ 07 NGÀY TUỔI · ĐẾN 185 NGÀY',
      desc: 'Hoàn 100% phí nếu bị từ chối Visa'
    },
    {
      icon: 'heart-pulse',
      title: 'CHI TRẢ TRONG 15 NGÀY',
      desc: 'Bảo lãnh viện phí > 2.000 USD / 50 triệu'
    }
  ],

  benefitKpis: [
    {
      featured: true,
      icon: 'shield-check',
      eyebrow: 'CẤU TRÚC QUYỀN LỢI',
      value: '9 + 6 + 7',
      sub: 'Quyền lợi chính, điều khoản mở rộng & bổ sung'
    },
    {
      featured: false,
      icon: 'calendar',
      eyebrow: 'THỜI HẠN BẢO HIỂM',
      value: 'Đến 185 ngày',
      sub: '/ chuyến · Hợp đồng năm ≤ 90 ngày / chuyến'
    },
    {
      featured: false,
      icon: 'hospital',
      eyebrow: 'BẢO LÃNH VIỆN PHÍ',
      value: '> 2.000 USD',
      sub: 'hoặc > 50.000.000 VNĐ (nội trú, khứ hồi)'
    }
  ],

  mainBenefits: [
    {
      num: '01',
      title: 'Bảo hiểm Tai nạn cá nhân',
      scope: 'both',
      scopeLabel: 'Một chiều & Khứ hồi',
      summary: 'Chi trả toàn bộ Số tiền bảo hiểm nếu Người được bảo hiểm tử vong hoặc thương tật vĩnh viễn do tai nạn thuộc phạm vi bảo hiểm xảy ra trong Chuyến đi.',
      details: [
        'Các thương tật thân thể vĩnh viễn được bảo hiểm gồm:',
        'a) Mù hoặc mất hoàn toàn hai mắt;',
        'b) Hỏng hoàn toàn chức năng nhai và nói;',
        'c) Mất hoặc liệt hoàn toàn hai tay (từ vai hoặc khuỷu xuống) hoặc hai chân (từ háng hoặc đầu gối xuống);',
        'd) Mất cả hai bàn tay hoặc hai bàn chân, hoặc mất một cánh tay và một bàn chân, hoặc một cánh tay và một cẳng chân, hoặc một bàn tay và một cẳng chân, hoặc một bàn tay và một bàn chân;',
        'e) Liệt một phần hoặc toàn bộ cơ thể khiến Người được bảo hiểm mất hoàn toàn khả năng lao động trong bất kỳ công việc nào;',
        'f) Tổn thương cơ thể từ 81% trở lên theo kết luận của cơ quan/tổ chức có thẩm quyền.'
      ],
      notes: [
        'Tử vong hoặc thương tật thân thể xảy ra trong vòng 01 năm kể từ ngày xảy ra tai nạn.',
        'Tổng số tiền bồi thường cho một Người được bảo hiểm không vượt quá Số tiền bảo hiểm của quyền lợi Tai nạn cá nhân ghi trên Hợp đồng / Giấy chứng nhận bảo hiểm.'
      ]
    },
    {
      num: '02',
      title: 'Tử vong do nguyên nhân khác (trừ tai nạn)',
      scope: 'both',
      scopeLabel: 'Một chiều & Khứ hồi',
      summary: 'Chi trả toàn bộ Số tiền bảo hiểm ghi trên Hợp đồng / Giấy chứng nhận bảo hiểm nếu Người được bảo hiểm tử vong do các nguyên nhân khác (trừ tai nạn) thuộc phạm vi bảo hiểm xảy ra trong Chuyến đi.',
      details: [],
      notes: ['Áp dụng đối với rủi ro xảy ra trong thời gian hiệu lực bảo hiểm và không thuộc các điểm loại trừ.']
    },
    {
      num: '03',
      title: 'Bảo hiểm Chi phí y tế',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Chi trả các chi phí y tế cần thiết và hợp lý theo chỉ định của Bác sĩ để điều trị thương tật do tai nạn và/hoặc ốm đau, bệnh tật xảy ra trong Chuyến đi đến giới hạn quyền lợi.',
      details: [
        'Chi phí y tế được bảo hiểm gồm:',
        'a) Các dịch vụ của Bác sĩ;',
        'b) Chi phí khám, hội chẩn, xét nghiệm, chẩn đoán hình ảnh chẩn đoán thương tật hoặc ốm đau, bệnh tật;',
        'c) Chi phí nằm viện và/hoặc phẫu thuật;',
        'd) Thuốc theo chỉ định của Bác sĩ và các phương pháp, thiết bị, vật tư điều trị;',
        'e) Dụng cụ y tế cần thiết cho việc điều trị gãy chi (như băng, nẹp) và phương tiện trợ giúp việc đi bộ do Bác sĩ chỉ định;',
        'f) Vật lý trị liệu do Bác sĩ chỉ định;',
        'g) Điều trị răng cấp cứu hoặc thai sản cấp cứu do tai nạn trong vòng 24 giờ kể từ khi tai nạn xảy ra.'
      ],
      notes: [
        'Điều trị kéo dài ở nước ngoài quá thời hạn bảo hiểm: chi trả chi phí phát sinh trong vòng 30 ngày kể từ ngày kết thúc thời hạn bảo hiểm.',
        'Điều trị nội trú tiếp theo tại Việt Nam: chi trả tối đa trong vòng 30 ngày kể từ ngày kết thúc Chuyến đi nếu Người được bảo hiểm nhập viện trong vòng 24 giờ sau khi nhập cảnh trở về Việt Nam theo chỉ định của Bác sĩ.'
      ],
      exclusions: [
        'a) Dịch vụ chăm sóc theo yêu cầu (bao gồm phòng VIP, phòng theo yêu cầu), khám chữa bệnh tại nhà;',
        'b) Cấy ghép nội tạng; cung cấp, duy trì hay chỉnh sửa bộ phận giả, dụng cụ/thiết bị hỗ trợ điều trị;',
        'c) Điều trị răng, thai sản hoặc sinh đẻ không phải điều trị cấp cứu do tai nạn trong vòng 24 giờ;',
        'd) Điều trị mang tính chất thẩm mỹ, giải phẫu thẩm mỹ, phẫu thuật tạo hình, chỉnh hình và hậu quả liên quan;',
        'e) Điều trị và/hoặc chăm sóc cai nghiện ma túy, rượu hoặc bất kỳ chất gây nghiện nào;',
        'f) Kiểm tra sức khỏe/giám định y khoa không liên quan điều trị; tật khúc xạ mắt (cận, viễn, loạn thị), sửa chữa khiếm khuyết hoặc suy thoái thị giác, thính lực tự nhiên;',
        'g) Kế hoạch hóa gia đình, vô sinh, bất lực, suy giảm chức năng sinh dục, thụ tinh nhân tạo, liệu pháp thay đổi hoóc môn, chuyển giới và biến chứng liên quan;',
        'h) Chi phí y tế đã được công ty bảo hiểm khác chi trả hoặc thuộc trách nhiệm bên thứ ba.'
      ]
    },
    {
      num: '04',
      title: 'Trợ cấp nằm viện tại nước ngoài',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Chi trả trợ cấp cho mỗi ngày nằm viện điều trị nội trú ở nước ngoài theo chỉ định của Bác sĩ do ốm đau, bệnh tật hoặc thương tật do tai nạn thuộc phạm vi bảo hiểm.',
      details: [],
      notes: [
        'Điều kiện: việc nằm viện phát sinh trong vòng 30 ngày kể từ ngày xảy ra tai nạn hoặc phát sinh ốm đau, bệnh tật.',
        'Việc chi trả quyền lợi được thực hiện sau khi kết thúc thời gian nằm viện.'
      ]
    },
    {
      num: '05',
      title: 'Vận chuyển y tế cấp cứu',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Trong tình trạng khẩn cấp, Công ty cứu trợ (sau khi có ủy quyền của PVI) thu xếp vận chuyển cấp cứu tới bệnh viện gần nhất có phương tiện điều trị hợp lý.',
      details: [
        'Chi trả các chi phí cần thiết liên quan đến việc di chuyển cấp cứu theo giới hạn Hợp đồng / Giấy chứng nhận bảo hiểm.',
        'Bao gồm chi phí vận chuyển cho 01 người đi cùng (vé máy bay giới hạn tới mức hạng phổ thông).'
      ],
      exclusions: [
        'a) Chi phí vận chuyển, ăn ở hay dịch vụ do bên khác cung cấp mà Người được bảo hiểm không phải trả, hoặc đã gồm trong chi phí Chuyến đi;',
        'b) Dịch vụ không do Công ty cứu trợ thu xếp, trừ trường hợp có thỏa thuận khác và được Bảo hiểm PVI chấp thuận bằng văn bản.'
      ]
    },
    {
      num: '06',
      title: 'Hồi hương',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Khi Bác sĩ điều trị và/hoặc Công ty cứu trợ đánh giá sức khỏe ở tình trạng khẩn cấp và có ủy quyền của PVI, Công ty cứu trợ thu xếp hồi hương về nơi cư trú tại Việt Nam.',
      details: [
        'Chi trả chi phí hồi hương cần thiết và chi phí vận chuyển cho 01 người đi cùng (vé máy bay giới hạn tới mức hạng phổ thông).'
      ],
      exclusions: [
        'a) Việc hồi hương về nơi ở thường xuyên nằm ngoài lãnh thổ Việt Nam;',
        'b) Chi phí do bên khác cung cấp không phải trả hoặc đã gồm trong chi phí Chuyến đi;',
        'c) Dịch vụ không do Công ty cứu trợ thu xếp, trừ khi được PVI chấp thuận bằng văn bản.'
      ]
    },
    {
      num: '07',
      title: 'Chi phí mai táng và Hồi hương thi hài',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Nếu Người được bảo hiểm tử vong trong vòng 30 ngày kể từ ngày xảy ra tai nạn hoặc phát sinh ốm đau, bệnh tật thuộc phạm vi bảo hiểm, PVI chi trả chi phí mai táng và thu xếp vận chuyển thi hài về Việt Nam hoặc Quê hương.',
      details: [
        'Chi phí mai táng thực tế bao gồm mua quan tài, chôn cất hoặc hỏa táng.',
        'Công ty cứu trợ (sau khi có ủy quyền của PVI) thu xếp thủ tục và vận chuyển thi hài; vé máy bay (nếu phát sinh) giới hạn hạng phổ thông.'
      ],
      exclusions: [
        'a) Chi phí do bên khác cung cấp không phải trả hoặc đã gồm trong chi phí Chuyến đi;',
        'b) Dịch vụ không do Công ty cứu trợ thu xếp, trừ khi được PVI chấp thuận bằng văn bản.'
      ]
    },
    {
      num: '08',
      title: 'Thăm bệnh nhân ở nước ngoài',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Thông qua Công ty cứu trợ, thu xếp và thanh toán 01 vé vận chuyển khứ hồi hạng phổ thông cho 01 người thân sang thăm nếu phải nằm viện nội trú trên 07 ngày liên tục.',
      details: [
        'Áp dụng đồng thời các điều kiện:',
        '• Bác sĩ điều trị và/hoặc Công ty cứu trợ đánh giá tình trạng sức khỏe không cho phép vận chuyển y tế cấp cứu hoặc hồi hương; và',
        '• Người được bảo hiểm không có thành viên gia đình hoặc người trên 18 tuổi nào đi cùng trong Chuyến đi.'
      ],
      exclusions: [
        'a) Chi phí do bên khác cung cấp không phải trả hoặc đã gồm trong chi phí Chuyến đi;',
        'b) Dịch vụ không do Công ty cứu trợ thu xếp, trừ khi được PVI chấp thuận bằng văn bản.'
      ]
    },
    {
      num: '09',
      title: 'Đưa trẻ em hồi hương',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      summary: 'Chi trả chi phí ăn, ở phát sinh và vận chuyển hồi hương (vé máy bay hạng phổ thông) cho trẻ em dưới 14 tuổi đi cùng nếu không còn người chăm sóc ở nước ngoài do Người được bảo hiểm nằm viện hoặc tử vong.',
      details: [],
      exclusions: [
        'a) Chi phí do bên khác cung cấp không phải trả hoặc đã gồm trong chi phí Chuyến đi;',
        'b) Dịch vụ không do Công ty cứu trợ thu xếp, trừ khi được PVI chấp thuận bằng văn bản.'
      ]
    }
  ],

  extensions: [
    {
      num: '01',
      title: 'Bảo hiểm các hoạt động rủi ro cao',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      desc: 'Mở rộng bảo hiểm khi Người được bảo hiểm tham gia các hoạt động thể thao chuyên nghiệp, thể thao mạo hiểm, các hoạt động đua, khảo sát thám hiểm, hoạt động trên không, hoạt động dưới nước có sử dụng bình dưỡng khí theo quyền lợi của Hợp đồng / Giấy chứng nhận bảo hiểm.'
    },
    {
      num: '02',
      title: 'Bảo hiểm ngộ độc',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      desc: 'Mở rộng bảo hiểm cho trường hợp Người được bảo hiểm tử vong hoặc thương tật thân thể do ngộ độc thức ăn, đồ uống, hít phải hơi độc, khí độc, chất độc theo quyền lợi của Hợp đồng / Giấy chứng nhận bảo hiểm.'
    },
    {
      num: '03',
      title: 'Bảo hiểm dịch bệnh',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      desc: 'Mở rộng chi trả các chi phí y tế do dịch bệnh (được WHO và/hoặc cơ quan có thẩm quyền công bố) theo giới hạn quyền lợi tương ứng ghi trên Hợp đồng / Giấy chứng nhận bảo hiểm.'
    },
    {
      num: '04',
      title: 'Không tặc, hành hung, tấn công và khủng bố',
      scope: 'both',
      scopeLabel: 'Một chiều & Khứ hồi',
      desc: 'Mở rộng bảo hiểm cho trường hợp Người được bảo hiểm tử vong hoặc thương tật thân thể do không tặc, hành hung, tấn công và khủng bố, với điều kiện Người được bảo hiểm không tham gia hay khiêu khích những sự kiện đó.'
    },
    {
      num: '05',
      title: 'Bảo hiểm rủi ro do chiến tranh',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      desc: 'Mở rộng bảo hiểm cho trường hợp Người được bảo hiểm tử vong hoặc thương tật thân thể do chiến tranh, nội chiến tại Quốc gia nơi đến theo quyền lợi của Hợp đồng / Giấy chứng nhận bảo hiểm.'
    },
    {
      num: '06',
      title: 'Bảo lãnh viện phí',
      scope: 'roundtrip',
      scopeLabel: 'Chỉ chuyến khứ hồi',
      desc: 'Khi phải điều trị nội trú ở nước ngoài do ốm đau, bệnh tật hoặc tai nạn thuộc phạm vi bảo hiểm với chi phí điều trị dự kiến trên 2.000 USD hoặc 50.000.000 VNĐ, Công ty cứu trợ (có ủy quyền của PVI) sẽ thay mặt PVI bảo lãnh, chi trả chi phí thuộc phạm vi bảo hiểm và theo dõi tình trạng sức khỏe cùng Bác sĩ điều trị.'
    }
  ],

  supplementalBenefits: [
    {
      num: '01',
      title: 'Rút ngắn hay hủy chuyến đi',
      scope: 'mixed',
      scopeLabel: 'Hủy: 1 chiều & Khứ hồi · Rút ngắn: Chỉ khứ hồi',
      summary: 'Chi trả chi phí đi lại và/hoặc chỗ ở chưa sử dụng không được hoàn lại khi phải hủy chuyến, hoặc chi phí đi lại tăng lên khi phải rút ngắn chuyến đi để trở về nơi xuất phát.',
      details: [
        'Áp dụng khi phát sinh một trong các sự kiện sau:',
        '(i) Thành viên gia đình tử vong hoặc phải nằm viện do ốm đau, bệnh tật hay thương tật thân thể (chưa được biết hoặc dự đoán trước vào ngày mua vé vận chuyển);',
        '(ii) Người được bảo hiểm hoặc người cùng chuyến được bảo hiểm trong cùng Hợp đồng / GCNBH tử vong hoặc phải nằm viện theo chỉ định của Bác sĩ;',
        '(iii) Người được bảo hiểm bị bắt cóc, giam giữ, phải ra làm nhân chứng, có giấy triệu tập của tòa án/cơ quan điều tra hay bị cách ly kiểm dịch bắt buộc;',
        '(iv) Nơi thường trú hoặc tạm trú tại Việt Nam của Người được bảo hiểm bị hư hỏng do cháy nổ hoặc thiên tai đòi hỏi phải có mặt tại nhà vào Ngày khởi hành đầu tiên.'
      ],
      notes: [
        'Hiệu lực quyền lợi Hủy bỏ chuyến đi: bắt đầu vào ngày cấp Hợp đồng / GCNBH hoặc ngày thứ 60 trước Ngày khởi hành đầu tiên (tùy thời điểm nào sau), và hết hiệu lực vào Ngày khởi hành đầu tiên.',
        'Quyền lợi Rút ngắn chuyến đi không áp dụng cho Chuyến đi một chiều.',
        'Không chi trả cho bất cứ tổn thất nào đã được Hãng vận chuyển hoặc bên thứ ba bồi thường.'
      ],
      exclusions: [
        'a) Bất cứ tình trạng y tế có trước nào;',
        'b) Việc mang thai, sinh đẻ của Người được bảo hiểm;',
        'c) Tự tử hoặc cố ý tự gây thương tích;',
        'd) Hậu quả từ tình trạng nghiện rượu hoặc lạm dụng thuốc;',
        'e) Rối loạn tâm thần, rối loạn thần kinh hoặc mất ngủ;',
        'f) Phẫu thuật thẩm mỹ, tạo hình hoặc phẫu thuật không cấp thiết khác;',
        'g) Bất cứ khuyết tật bẩm sinh nào;',
        'h) Bất cứ hình thức chăm sóc hoặc phẫu thuật nha khoa nào;',
        'i) Kiểm tra sức khỏe định kỳ/y tế không liên quan trực tiếp đến chẩn đoán nằm viện, bệnh tật hay thương tật;',
        'j) HIV/AIDS hoặc bất cứ biến chứng nào liên quan;',
        'k) Tác động của nguồn phóng xạ;',
        'l) Ô nhiễm;',
        'm) Thiên tai.'
      ]
    },
    {
      num: '02',
      title: 'Chuyến đi bị trì hoãn',
      scope: 'both',
      scopeLabel: 'Theo GCNBH',
      summary: 'Chi trả một khoản tiền cho mỗi khoảng thời gian số giờ liên tục bị trì hoãn hoặc hủy bỏ khởi hành (tối đa đến giới hạn GCNBH) do thời tiết xấu, bãi công/đình công, cướp phương tiện giao thông, lỗi máy móc hay kỹ thuật ngoài tầm kiểm soát.',
      details: [
        'Thời gian trì hoãn tính từ thời điểm khởi hành ban đầu ghi trên vé đến thời điểm khởi hành thực tế.',
        'Cần có văn bản của Hãng vận chuyển hoặc đại lý xác nhận thời gian và lý do chuyến đi bị trì hoãn.'
      ],
      exclusions: [
        'a) Không đăng ký lên máy bay hoặc không lên phương tiện vận chuyển theo lịch trình đã mua vé;',
        'b) Đình công hoặc bãi công đã xảy ra tại thời điểm đặt vé hoặc cấp Hợp đồng / Giấy chứng nhận bảo hiểm;',
        'c) Ra sân bay / bến tàu / ga tàu / bến xe muộn (trừ khi do đình công hoặc bãi công);',
        'd) Không có giấy xác nhận của Hãng vận chuyển ghi rõ nguyên nhân và thời gian trì hoãn.'
      ]
    },
    {
      num: '03',
      title: 'Lỡ nối chuyến',
      scope: 'both',
      scopeLabel: 'Theo GCNBH',
      summary: 'Chi trả một khoản tiền cho mỗi khoảng thời gian số giờ liên tục bị trễ tại điểm chuyển tiếp do phương tiện vận chuyển trước đó đến muộn và không thể thu xếp phương tiện nối tiếp khác.',
      details: [],
      notes: ['Bảo hiểm PVI chỉ chịu trách nhiệm bồi thường theo Quyền lợi 02 (Chuyến đi bị trì hoãn) HOẶC Quyền lợi 03 (Lỡ nối chuyến) cho cùng một sự việc.']
    },
    {
      num: '04',
      title: 'Nhận hành lý chậm',
      scope: 'both',
      scopeLabel: 'Không áp dụng chiều về',
      summary: 'Chi trả một khoản tiền cho mỗi khoảng thời gian số giờ liên tục chậm hành lý ký gửi (bị chậm trễ, chuyển nhầm hoặc tạm thời không tìm thấy do Hãng vận chuyển), tính từ lúc tới Nơi đến theo lịch trình.',
      details: [
        'a) Không được yêu cầu bồi thường cùng lúc Quyền lợi 04 và 05 cho cùng một sự kiện. Phải có xác nhận bằng văn bản trên cơ sở “Biên bản bất thường đối với hành lý, hàng hóa” của Hãng vận chuyển hoặc văn bản từ Công ty du lịch thu xếp chuyến đi;',
        'b) Việc chậm trễ không phải do bị hải quan hoặc cơ quan có thẩm quyền bắt giữ/tịch thu;',
        'c) Không áp dụng với chuyến đi trở về nơi xuất phát (Việt Nam).'
      ]
    },
    {
      num: '05',
      title: 'Hành lý và vật dụng cá nhân mang theo',
      scope: 'both',
      scopeLabel: 'Theo GCNBH',
      summary: 'Chi trả khi đang đi trên phương tiện vận chuyển theo lịch trình mà hành lý/vật dụng cá nhân bị trộm cắp, hư hại do trộm cắp hoặc bị mất mát, thiệt hại thuộc trách nhiệm của Hãng vận chuyển (cả ký gửi và xách tay).',
      details: [
        'Cơ sở bồi thường là giá trị nhỏ nhất trong: (i) giá mua trừ khấu hao sử dụng (không áp dụng khấu hao cho đồ mới dùng dưới 12 tháng); (ii) chi phí thay thế nhãn hiệu/mẫu mã tương tự; hoặc (iii) chi phí sửa chữa.',
        'Phải trình báo cho Hãng vận chuyển tại nơi đến trong vòng 24 giờ kể từ khi biết sự việc, kèm hóa đơn gốc và xác nhận bằng văn bản của Hãng vận chuyển.',
        'Vật phẩm chỉ được bảo hiểm trộm cắp nếu thực tế mang theo dạng “hành lý mang theo”: (a) đồng hồ; (b) vật phẩm, nữ trang bằng bạc, vàng, bạch kim, đá quý, ngọc trai; (c) vật dụng gắn/làm phần lớn bằng lông thú; (d) thiết bị chụp ảnh, quay phim, laptop, điện thoại, thiết bị ghi âm và phụ kiện.'
      ],
      notes: ['Với đồ theo bộ/đôi, PVI chỉ bồi thường theo tỷ lệ phần bị mất, sửa chữa/thay thế bộ phận hoặc chi trả chênh lệch giá trị trước và sau tổn thất.'],
      exclusions: [
        'Tài sản không bảo hiểm (a): thức ăn, đồ uống, mỹ phẩm, nước hoa, quần áo, đồ lưu niệm; động vật; phương tiện vận tải & thiết bị ô tô; hàng lậu/cấm; giấy tờ tùy thân; thẻ tín dụng/thanh toán; vé vận tải, tiền mặt, cổ phiếu, chứng khoán; thiết bị chuyên dùng; kính mắt, kính áp tròng, trợ thính, chân/răng giả; chìa khóa; nhạc cụ, nghệ thuật, đồ cổ, vật sưu tầm, đồ gia dụng, hàng dễ hỏng/tiêu dùng; dụng cụ thể thao (trừ khi gửi dưới dạng hành lý ký gửi).',
        'Nguyên nhân loại trừ (b): nứt vỡ/gãy đồ dễ vỡ, máy ảnh, quay phim, ra-đi-ô; tịch thu/sung công/tiêu hủy theo lệnh Chính phủ, hải quan, kiểm dịch; hành vi phạm tội hình sự; giảm giá trị/hao mòn tự nhiên; côn trùng/sâu bọ; hư hỏng/khiếm khuyết vốn có; vận chuyển hàng lậu/cấm.',
        'Tổn thất trùng (c): đã được Hãng vận chuyển, bên thứ ba hoặc hợp đồng bảo hiểm khác bồi thường (trừ phần vượt hạn mức).'
      ]
    },
    {
      num: '06',
      title: 'Mất giấy tờ tùy thân',
      scope: 'both',
      scopeLabel: 'Theo GCNBH',
      summary: 'Chi trả chi phí cấp lại giấy tờ tùy thân bị mất do bị cướp, trộm cắp, dùng hoặc đe dọa dùng vũ lực/bạo lực trong Chuyến đi, cùng chi phí di chuyển và/hoặc trú ngụ hợp lý cho duy nhất Người được bảo hiểm để xin cấp lại.',
      details: [
        'Điều kiện áp dụng:',
        'a) Giấy tờ tùy thân phải được Người được bảo hiểm bảo quản, trông coi hoặc quản lý khi xảy ra tổn thất;',
        'b) Phải trình báo với Công an hoặc cơ quan có thẩm quyền trong vòng 24 giờ kể từ khi xảy ra tổn thất và có biên bản chính thức.'
      ]
    },
    {
      num: '07',
      title: 'Trách nhiệm cá nhân',
      scope: 'both',
      scopeLabel: 'Theo GCNBH',
      summary: 'Chi trả các chi phí pháp lý do phát sinh trách nhiệm pháp lý của Người được bảo hiểm đối với bên thứ ba trong Chuyến đi là hậu quả của (a) bên thứ ba tử vong/thương tật thân thể do tai nạn; hoặc (b) tổn thất/thiệt hại tài sản của bên thứ ba do tai nạn.',
      details: [],
      exclusions: [
        'a) Thương tật thân thể và/hoặc thiệt hại tài sản đối với thành viên gia đình của Người được bảo hiểm;',
        'b) Tài sản do Người được bảo hiểm sở hữu, bảo quản, nắm giữ hoặc quản lý;',
        'c) Trách nhiệm pháp lý theo hợp đồng;',
        'd) Hành vi cố ý, ác ý hoặc vi phạm pháp luật của Người được bảo hiểm;',
        'e) Sở hữu, chiếm hữu hoặc sử dụng phương tiện vận chuyển, máy bay, tàu thủy, súng cầm tay, thú vật hoặc trách nhiệm liên đới của người vị thành niên đối với các điều trên;',
        'f) Hoạt động kinh doanh, thương mại, nghề nghiệp trong quá khứ và hiện tại;',
        'g) Bất kỳ thủ tục tố tụng hình sự nào (dù có bị kết án hay không);',
        'h) Sự truyền bệnh dịch của Người được bảo hiểm;',
        'i) Nắm giữ/sử dụng chất có kiểm soát hoặc thuốc không có đơn của Bác sĩ hành nghề hợp pháp;',
        'j) Cưỡng bức/xâm hại tình dục, lạm dụng thể xác hoặc tinh thần;',
        'k) Ô nhiễm hoặc nguy cơ tạo ra chất gây ô nhiễm, độc hại môi trường;',
        'l) Tổn thất/thiệt hại trong khi Người được bảo hiểm bị rối loạn tâm thần và thần kinh (gồm tình trạng mất trí).'
      ]
    }
  ],

  eligibilityChecklist: [
    'Công dân Việt Nam hoặc người nước ngoài cư trú hợp pháp tại Việt Nam, có độ tuổi từ <strong>07 ngày tuổi trở lên</strong> (tính theo năm dương lịch).',
    'Trẻ em <strong>dưới 12 tuổi</strong> phải đi cùng một người từ <strong>18 tuổi trở lên</strong>, được ủy quyền hợp pháp và được bảo hiểm trong cùng một Hợp đồng / Giấy chứng nhận bảo hiểm.',
    'Chuyến đi theo lịch trình xuất phát <strong>từ Việt Nam ra nước ngoài</strong> (một chiều hoặc khứ hồi); Bên mua bảo hiểm / Người được bảo hiểm phải thông báo lịch trình cho Bảo hiểm PVI trước khi cấp Hợp đồng / Giấy chứng nhận bảo hiểm.',
    'Bên mua bảo hiểm là tổ chức thành lập và hoạt động hợp pháp tại Việt Nam hoặc cá nhân từ <strong>đủ 18 tuổi trở lên</strong> đang cư trú tại Việt Nam, có năng lực hành vi dân sự đầy đủ.',
    'Thời hạn bảo hiểm tối đa cho mỗi chuyến đi đơn lẻ là <strong>185 ngày</strong> tính từ ngày bắt đầu thời hạn bảo hiểm trên Hợp đồng / Giấy chứng nhận bảo hiểm.',
    '<strong>Hợp đồng bảo hiểm năm (01 năm):</strong> bảo hiểm cho các chuyến đi từ Việt Nam ra nước ngoài trong thời hạn hợp đồng, với điều kiện mỗi chuyến đi <strong>không quá 90 ngày / chuyến</strong>.',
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
      body: 'Nếu tại thời điểm xảy ra sự kiện bảo hiểm, Người được bảo hiểm có chương trình bảo hiểm khác cùng hiệu lực chi trả cho cùng chi phí và tổn thất, Người được bảo hiểm có quyền yêu cầu bồi thường ở bất kỳ chương trình nào. Nếu đã được thanh toán một phần, PVI chỉ chi trả các khoản chưa được thanh toán. Quy định này không áp dụng đối với quyền lợi Tử vong / Thương tật chi trả theo tỷ lệ / Trợ cấp.'
    },
    {
      title: 'Nguyên tắc thế quyền',
      body: 'Khi Bảo hiểm PVI đã thanh toán bồi thường các thiệt hại về vật chất, PVI được thế quyền Người được bảo hiểm để nhận quyền bồi hoàn hoặc bồi thường từ bên thứ ba, và các khoản đòi lại được thuộc sở hữu của Bảo hiểm PVI.'
    },
    {
      title: 'Kiểm tra và xác minh y tế',
      body: 'Bảo hiểm PVI có quyền chỉ định chuyên gia y khoa / giám định y khoa kiểm tra sức khỏe và thông tin liên quan đến khiếu nại bất cứ lúc nào; có quyền yêu cầu khám nghiệm tử thi khi xảy ra tử vong nếu không vi phạm pháp luật hoặc ảnh hưởng tín ngưỡng, thuần phong mỹ tục. Chi phí này do PVI chi trả.'
    },
    {
      title: 'Nguyên tắc trung thực',
      body: 'Người được bảo hiểm (hoặc người đại diện nếu dưới 18 tuổi) có trách nhiệm kê khai đầy đủ, trung thực mọi thông tin liên quan khi tham gia và khi yêu cầu chi trả. PVI có quyền đình chỉ hợp đồng (thu phí đến thời điểm đình chỉ) và/hoặc từ chối chi trả tùy mức độ vi phạm nếu cung cấp thông tin sai sự thật.'
    },
    {
      title: 'Quyền & nghĩa vụ của Bảo hiểm PVI',
      body: 'PVI có quyền thu phí, yêu cầu cung cấp thông tin trung thực, đơn phương đình chỉ hợp đồng, từ chối chi trả khi không thuộc phạm vi/thuộc loại trừ, và yêu cầu áp dụng biện pháp đề phòng hạn chế tổn thất. PVI có nghĩa vụ giải thích điều kiện điều khoản, cấp HĐ/GCNBH ngay sau giao kết, trả tiền bảo hiểm kịp thời, giải thích bằng văn bản nếu từ chối, và phối hợp giải quyết yêu cầu của bên thứ ba.'
    },
    {
      title: 'Quyền & nghĩa vụ của Bên mua bảo hiểm',
      body: 'Bên mua bảo hiểm có quyền yêu cầu PVI giải thích điều khoản và cấp HĐ/GCNBH, đơn phương đình chỉ hợp đồng, yêu cầu PVI chi trả theo thỏa thuận khi xảy ra sự kiện bảo hiểm. Nghĩa vụ gồm đóng phí đầy đủ đúng hạn, kê khai trung thực, thông báo trường hợp làm tăng rủi ro, thông báo khi xảy ra sự kiện bảo hiểm và áp dụng biện pháp hạn chế tổn thất.'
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

  claimStats: [
    { title: 'Trong 30 ngày', desc: 'Thông báo sự kiện bảo hiểm tới Bảo hiểm PVI' },
    { title: 'Trong 24 giờ', desc: 'Trình báo mất hành lý/giấy tờ hoặc nhập viện tại VN' },
    { title: '01 năm', desc: 'Thời hạn gửi đầy đủ hồ sơ kể từ ngày xảy ra sự kiện' },
    { title: '15 ngày', desc: 'Chi trả kể từ khi nhận đủ hồ sơ yêu cầu hợp lệ' }
  ],

  claimSteps: [
    {
      num: '01',
      screen: 'email',
      title: 'Nhận email xác nhận & thông báo',
      desc: 'Kiểm tra Giấy chứng nhận bảo hiểm gửi qua email và thông báo sự cố cho PVI trong vòng 30 ngày (mất hành lý / giấy tờ trình báo trong 24 giờ; bảo lãnh viện phí nội trú > 2.000 USD gọi Công ty cứu trợ trước).'
    },
    {
      num: '02',
      screen: 'login',
      title: 'Đăng nhập bằng email & OTP',
      desc: 'Nhập email đã liên kết với Hợp đồng bảo hiểm, bấm “Đồng ý và tiếp tục”, rồi nhập mã OTP gửi về hộp thư để truy cập Cổng bồi thường.'
    },
    {
      num: '03',
      screen: 'policies',
      title: 'Mở “Bảo hiểm của tôi”',
      desc: 'Tìm hợp đồng PVI GoTrip của chuyến đi cần yêu cầu bồi thường, bấm “Xem thêm” để mở chi tiết đơn bảo hiểm.'
    },
    {
      num: '04',
      screen: 'benefit',
      title: 'Chọn quyền lợi bồi thường',
      desc: 'Bấm “Yêu cầu bồi thường” ở cuối trang, chọn nhóm quyền lợi phát sinh (y tế / tai nạn, nằm viện, hủy hoặc trì hoãn chuyến đi, hành lý, giấy tờ tùy thân…).'
    },
    {
      num: '05',
      screen: 'form',
      title: 'Điền hồ sơ & tải chứng từ',
      desc: 'Nhập tài khoản nhận tiền, tải ảnh giấy tờ & hóa đơn gốc (dịch thuật công chứng sang tiếng Việt nếu chứng từ y tế/thanh toán nước ngoài không phải tiếng Anh), xác nhận cam kết rồi bấm “Gửi”.'
    },
    {
      num: '06',
      screen: 'track',
      title: 'Theo dõi & nhận tiền',
      desc: 'Xem tiến độ tại mục “Các yêu cầu bồi thường”. Tiền được chuyển về tài khoản trong vòng 15 ngày kể từ khi PVI nhận đủ hồ sơ hợp lệ.'
    }
  ],

  claimDocuments: [
    { id: 'doc-1', cat: 'chung', catLabel: 'Hồ sơ chung', text: 'Giấy yêu cầu trả tiền bảo hiểm (theo mẫu của Bảo hiểm PVI) có xác nhận của Chủ hợp đồng bảo hiểm.' },
    { id: 'doc-2', cat: 'chung', catLabel: 'Hồ sơ chung', text: 'Vé vận chuyển và các chứng từ, hóa đơn, hợp đồng hoặc thỏa thuận khác liên quan đến Chuyến đi / khiếu nại.' },
    { id: 'doc-3', cat: 'chung', catLabel: 'Hồ sơ chung', text: 'Các hóa đơn liên quan đến các chi phí phát sinh theo quy định hiện hành.' },
    { id: 'doc-4', cat: 'chung', catLabel: 'Hồ sơ chung', text: 'Bản dịch thuật có công chứng ra tiếng Việt (bắt buộc nếu chứng từ y tế, thanh toán nước ngoài không phải tiếng Anh).' },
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

  claimStatuses: [
    {
      eyebrow: 'TRẠNG THÁI 01',
      title: 'Đang xử lý',
      desc: 'Hồ sơ đã nộp thành công và đang được thẩm định.'
    },
    {
      eyebrow: 'TRẠNG THÁI 02',
      title: 'Đang xử lý thanh toán',
      desc: 'Hồ sơ đã được phê duyệt, đang chi trả về tài khoản.'
    },
    {
      eyebrow: 'TRẠNG THÁI 03',
      title: 'Hoàn tất · Đóng',
      desc: 'Hồ sơ đã kết thúc xử lý, xem kết luận trong chi tiết hồ sơ.'
    }
  ],

  generalExclusions: [
    {
      title: 'Lịch trình & Mục đích chuyến đi',
      items: [
        'Sự kiện xảy ra ngoài phạm vi lịch trình quy định trên Hợp đồng / Giấy chứng nhận bảo hiểm.',
        'Người được bảo hiểm đi nước ngoài trái với lời khuyên của Bác sĩ hoặc vì mục đích chữa bệnh hay chăm sóc y tế.',
        'Là thành viên phi hành đoàn, thành viên lực lượng vũ trang đang thi hành nhiệm vụ hoặc phục vụ/tham gia chiến dịch tấn công của lực lượng hải quân, quân sự, không quân hoặc chiến dịch chống cướp bóc, khủng bố.'
      ]
    },
    {
      title: 'Hành vi cá nhân & Vi phạm',
      items: [
        'Tử vong, ốm đau, bệnh tật, thương tật do hành vi cố ý của Người được bảo hiểm hoặc người thụ hưởng hợp pháp (nếu một số người thụ hưởng cố ý, PVI vẫn chi trả cho các người thụ hưởng hợp pháp khác).',
        'Tai nạn hoặc bệnh tật có nguyên nhân từ sử dụng rượu, bia, ma túy, chất kích thích, chất gây nghiện tương tự (trừ thuốc hoặc chất gây mê theo chỉ dẫn Bác sĩ).',
        'Vi phạm pháp luật, vi phạm luật giao thông, vi phạm quy định của Quốc gia nơi tham quan, du lịch.',
        'Khám và điều trị tại cơ sở khám chữa bệnh không có giấy phép hoạt động hợp pháp và bất kỳ hậu quả nào liên quan.',
        'Điều trị và/hoặc sử dụng thuốc không theo chỉ định của Cơ sở y tế / Bác sĩ hoặc theo yêu cầu của Người được bảo hiểm.',
        'Tham gia đánh nhau, trừ khi được xác định là hành động cứu người, bảo vệ tài sản hoặc tự vệ.'
      ]
    },
    {
      title: 'Thiên tai, Chiến tranh & Mở rộng',
      items: [
        'Ốm đau, bệnh tật, thương tật do động đất, núi lửa, sóng thần, nhiễm phóng xạ, hạt nhân, hóa chất độc tố hay ảnh hưởng vụ nổ do vũ khí.',
        'Chiến tranh, nội chiến, đình công, gây rối và bạo động, tấn công và khủng bố theo công bố cơ quan có thẩm quyền (trừ khi có thỏa thuận khác bằng văn bản / Điều khoản mở rộng).',
        'Dịch bệnh và hậu quả liên quan — không áp dụng loại trừ này nếu tham gia Điều khoản mở rộng “Bảo hiểm dịch bệnh”.',
        'Tham gia thể thao chuyên nghiệp, thể thao mạo hiểm — không áp dụng loại trừ này nếu tham gia Điều khoản mở rộng “Bảo hiểm các hoạt động rủi ro cao”.',
        'Ngộ độc thức ăn, đồ uống hoặc hít phải hơi độc, khí độc, chất độc — không áp dụng loại trừ này nếu tham gia Điều khoản mở rộng “Bảo hiểm ngộ độc”.'
      ]
    },
    {
      title: 'Bệnh có trước & Nhóm bệnh loại trừ',
      items: [
        'Bệnh lây truyền qua đường tình dục, HIV/AIDS và bất kỳ hậu quả nào liên quan.',
        'Bất kỳ tình trạng y tế có trước nào (trừ Hợp đồng bảo hiểm năm chỉ áp dụng loại trừ trong 12 tháng đầu tham gia), bệnh / khuyết tật hoặc dị tật bẩm sinh.',
        'Các bệnh sau dù xảy ra trước hay trong thời hạn bảo hiểm: bệnh huyết áp, bệnh tim mạch, ung thư, u các loại, bệnh liên quan hệ thống tạo máu, điều trị lọc máu, chạy thận nhân tạo, bệnh đái tháo đường, bệnh Parkinson.',
        'Các bệnh tâm thần hoặc rối loạn tâm thần và hành vi, suy nhược cơ thể và suy nhược thần kinh không có nguyên nhân bệnh lý, hội chứng căng thẳng (stress), bệnh Alzheimer.',
        'Bất kỳ điều trị răng, điều trị thai sản hoặc sinh đẻ nào, trừ điều trị cấp cứu do tai nạn trong vòng 24 giờ kể từ khi xảy ra tai nạn.'
      ]
    }
  ],

  supplementalExclusions: [
    {
      title: 'Loại trừ chung cho quyền lợi bổ sung',
      items: [
        'Bất cứ giao dịch thanh toán nào có thể vi phạm các luật, lệnh cấm hoặc quy định của Chính phủ.',
        'Cản trở, bắt giữ, tịch thu, tiêu hủy, trưng dụng, câu lưu hoặc giam giữ bởi cơ quan hải quan hoặc cơ quan công quyền khác.',
        'Tổn thất, thương tật hoặc nghĩa vụ pháp lý nếu Người được bảo hiểm là: người tham gia khủng bố; thành viên tổ chức khủng bố; người cung cấp, vận chuyển vũ khí hạt nhân, hóa học, sinh học hoặc vũ khí bất hợp pháp; người buôn bán, vận chuyển ma túy.',
        'Tổn thất gián tiếp hoặc tổn thất / hao hụt tự nhiên.'
      ]
    },
    {
      title: 'Rút ngắn / Hủy & Trì hoãn chuyến đi',
      items: [
        'Hủy / Rút ngắn: loại trừ tình trạng y tế có trước, mang thai/sinh đẻ, tự tử/cố ý gây thương tích, nghiện rượu/lạm dụng thuốc, rối loạn tâm thần/mất ngủ, thẩm mỹ, bẩm sinh, nha khoa, khám định kỳ, HIV/AIDS, phóng xạ, ô nhiễm, thiên tai và tổn thất đã được bên thứ ba bồi thường.',
        'Chuyến đi bị trì hoãn: loại trừ không check-in/không lên phương tiện, đình công đã xảy ra trước khi đặt vé/cấp đơn, ra sân bay/ga/bến muộn (trừ do đình công), không có xác nhận văn bản của Hãng vận chuyển.',
        'Không chi trả trùng giữa Chuyến đi bị trì hoãn và Lỡ nối chuyến cho cùng một sự việc.',
        'Nhận hành lý chậm: không áp dụng chiều về nơi xuất phát; không chi trả trùng với Hành lý và vật dụng cá nhân mang theo.'
      ]
    },
    {
      title: 'Hành lý & Vật dụng cá nhân',
      items: [
        'Không bảo hiểm: thức ăn, đồ uống, mỹ phẩm, nước hoa, quần áo, đồ lưu niệm, động vật, phương tiện vận tải, hàng lậu/cấm, giấy tờ tùy thân, thẻ thanh toán, vé vận tải, tiền mặt, chứng khoán, thiết bị chuyên dùng, kính mắt/trợ thính/răng giả, chìa khóa, nhạc cụ/đồ cổ/đồ sưu tầm/đồ dễ hỏng, dụng cụ thể thao (trừ hành lý ký gửi).',
        'Không bảo hiểm nứt vỡ đồ dễ vỡ/máy ảnh/quay phim, tịch thu/tiêu hủy theo lệnh hải quan/kiểm dịch, phạm tội hình sự, hao mòn tự nhiên, côn trùng/sâu bọ, khuyết tật vốn có.',
        'Đồng hồ, trang sức kim loại/đá quý, đồ lông thú, máy ảnh, quay phim, laptop, điện thoại chỉ được bảo hiểm trộm cắp khi mang theo người (“hành lý mang theo”).'
      ]
    },
    {
      title: 'Trách nhiệm cá nhân & Y tế / Cứu trợ',
      items: [
        'Trách nhiệm cá nhân: loại trừ thiệt hại cho thành viên gia đình hoặc tài sản do mình quản lý, trách nhiệm hợp đồng, hành vi cố ý/vi phạm pháp luật, sử dụng phương tiện vận chuyển/máy bay/tàu thủy/súng/thú vật, hoạt động kinh doanh/nghề nghiệp, tố tụng hình sự, truyền bệnh dịch, dùng chất kiểm soát không đơn, xâm hại, ô nhiễm, mất trí/rối loạn tâm thần.',
        'Chi phí y tế: loại trừ phòng VIP/theo yêu cầu, cấy ghép nội tạng, bộ phận giả/dụng cụ hỗ trợ (stent, implant, nẹp...), thẩm mỹ, cai nghiện, tật khúc xạ, sinh sản/vô sinh.',
        'Dịch vụ vận chuyển cấp cứu, hồi hương, thăm thân, đưa trẻ em hồi hương không chi trả nếu không do Công ty cứu trợ thu xếp (trừ khi PVI đồng ý bằng văn bản).'
      ]
    }
  ],

  confirmations: [
    {
      num: '01',
      html: 'Đã đọc, hiểu và tự nguyện đăng ký tham gia chương trình Bảo hiểm du lịch quốc tế <strong>PVI GoTrip</strong> do Tổng công ty Bảo hiểm PVI cung cấp theo Quyết định số 491/QĐ-PVIBH ngày 27/06/2025, phân phối qua Hồng Ngọc Hà Travel.'
    },
    {
      num: '02',
      html: 'Đồng ý với toàn bộ Quy tắc bảo hiểm, Phạm vi bảo hiểm chính, Điều khoản mở rộng, Phạm vi bảo hiểm bổ sung (nếu tham gia), các Điểm loại trừ và nội dung ghi trên Hợp đồng / Giấy chứng nhận bảo hiểm.'
    },
    {
      num: '03',
      html: 'Đã nắm rõ sự khác biệt về phạm vi giữa <strong>Chuyến đi một chiều</strong> và <strong>Chuyến đi khứ hồi</strong>, quy định về thời điểm hiệu lực bảo hiểm, <strong>tình trạng y tế có trước</strong> và <strong>nhóm bệnh không thuộc phạm vi bảo hiểm</strong>.'
    },
    {
      num: '04',
      html: 'Đồng ý để Hồng Ngọc Hà Travel thu thập, sử dụng, chia sẻ và chuyển giao thông tin, dữ liệu cá nhân đã cung cấp cho Bảo hiểm PVI nhằm xác lập Hợp đồng và/hoặc cấp Giấy chứng nhận bảo hiểm.'
    },
    {
      num: '05',
      html: 'Đồng ý để Bảo hiểm PVI, Công ty cứu trợ toàn cầu và đơn vị phối hợp giải quyết bồi thường xử lý dữ liệu cá nhân (bao gồm thông tin sức khỏe, hồ sơ y tế khi phát sinh sự kiện bảo hiểm) theo <a href="https://www.pvi.com.vn/vi/privacy-policy" target="_blank" rel="noopener">Chính sách bảo vệ dữ liệu cá nhân của Bảo hiểm PVI</a> và Chính sách bảo mật của Hồng Ngọc Hà Travel.'
    },
    {
      num: '06',
      html: 'Cam kết thông tin lịch trình và hồ sơ kê khai khi tham gia cũng như khi yêu cầu trả tiền bảo hiểm là đầy đủ, trung thực và chịu trách nhiệm trước pháp luật về thông tin đã cung cấp.'
    }
  ],

  faqTabs: [
    {
      id: 'dieu-kien',
      label: 'Điều kiện & mua bảo hiểm',
      items: [
        {
          q: 'Ai đủ điều kiện tham gia Bảo hiểm du lịch quốc tế PVI GoTrip?',
          a: 'Công dân Việt Nam hoặc người nước ngoài cư trú hợp pháp tại Việt Nam, có độ tuổi từ <strong>07 ngày tuổi trở lên</strong> (tính theo năm dương lịch), thực hiện chuyến đi theo lịch trình xuất phát từ Việt Nam ra nước ngoài (một chiều hoặc khứ hồi).'
        },
        {
          q: 'Trẻ em dưới 12 tuổi đi du lịch nước ngoài có được tham gia không?',
          a: 'Có. Trẻ em từ 07 ngày tuổi đến dưới 12 tuổi đủ điều kiện tham gia với điều kiện phải <strong>đi cùng một người từ 18 tuổi trở lên</strong>, được ủy quyền hợp pháp và được bảo hiểm trong <strong>cùng một Hợp đồng / Giấy chứng nhận bảo hiểm</strong>.'
        },
        {
          q: 'PVI GoTrip bảo hiểm tối đa bao nhiêu ngày cho mỗi chuyến đi?',
          a: 'Đối với hợp đồng đơn chuyến, thời hạn bảo hiểm tối đa là <strong>185 ngày / chuyến</strong>. Đối với <strong>Hợp đồng bảo hiểm năm (01 năm)</strong>, bảo hiểm áp dụng cho các chuyến đi từ Việt Nam ra nước ngoài trong năm với thời gian mỗi chuyến <strong>không quá 90 ngày / chuyến</strong>.'
        },
        {
          q: 'Nếu tôi bị từ chối Visa hoặc thay đổi kế hoạch trước ngày đi thì có được hoàn phí không?',
          a: 'Có, nếu Quý khách gửi văn bản đề nghị chấm dứt Hợp đồng <strong>trước ngày bắt đầu thời hạn bảo hiểm</strong>:<br>• <strong>Hoàn 100% phí đã đóng</strong> nếu bị từ chối Visa (kèm văn bản từ chối Visa của Lãnh sự quán liên quan).<br>• <strong>Hoàn 80% phí đã đóng</strong> nếu chấm dứt do các nguyên nhân khác.<br>• <strong>Hoàn 100% phí đã đóng</strong> nếu Bảo hiểm PVI đề nghị chấm dứt Hợp đồng.'
        },
        {
          q: 'Chuyến bay về bị hoãn do thời tiết xấu quá ngày hết hạn bảo hiểm thì có cần mua thêm không?',
          a: 'Đối với <strong>Chuyến đi khứ hồi</strong>, nếu chuyến đi bị hoãn do tình huống không lường trước được và ngoài tầm kiểm soát (thời tiết bất lợi, thiên tai, hỏng hóc máy móc phương tiện, hoặc người được bảo hiểm / người đi cùng bị ốm đau, tai nạn), Bảo hiểm PVI sẽ <strong>tự động gia hạn miễn phí tối đa 10 ngày</strong> để hoàn tất chuyến đi.'
        },
        {
          q: 'Mức phí bảo hiểm và hạn mức chi trả cụ thể được quy định ở đâu?',
          a: 'Phí bảo hiểm và Số tiền bảo hiểm tối đa của từng quyền lợi (chính, mở rộng, bổ sung) được quy định chi tiết tại <strong>Bảng quyền lợi bảo hiểm</strong> đính kèm Hợp đồng / Giấy chứng nhận bảo hiểm theo chương trình Quý khách lựa chọn trên Hồng Ngọc Hà Travel.'
        },
        {
          q: 'Nếu tôi có thêm một chương trình bảo hiểm du lịch / sức khỏe khác thì chi trả thế nào?',
          a: 'Quý khách có quyền yêu cầu bồi thường tại bất kỳ chương trình nào đang có hiệu lực. Nếu chương trình khác đã thanh toán, PVI chỉ chi trả phần chi phí còn lại chưa được thanh toán. Riêng quyền lợi <strong>Tử vong / Thương tật chi trả theo tỷ lệ / Trợ cấp</strong> không bị giới hạn này.'
        }
      ]
    },
    {
      id: 'quyen-loi-faq',
      label: 'Phạm vi & quyền lợi',
      items: [
        {
          q: 'Chuyến đi một chiều và chuyến đi khứ hồi khác nhau như thế nào về quyền lợi?',
          a: '• <strong>Chuyến đi một chiều:</strong> được bảo hiểm Tai nạn cá nhân, Tử vong do nguyên nhân khác, điều khoản mở rộng Không tặc / hành hung / tấn công / khủng bố và các quyền lợi bổ sung phù hợp (không gồm Rút ngắn chuyến đi và không gồm Hành lý chậm chiều về).<br>• <strong>Chuyến đi khứ hồi:</strong> áp dụng đầy đủ cả 09 quyền lợi chính (gồm Chi phí y tế, Trợ cấp nằm viện, Cứu trợ, Hồi hương, Thăm thân, Đưa trẻ em hồi hương), 06 điều khoản mở rộng và 07 quyền lợi bổ sung.'
        },
        {
          q: 'Khi nào bảo hiểm bắt đầu và kết thúc hiệu lực?',
          a: '• <strong>Bắt đầu:</strong> từ thời điểm hoàn tất thủ tục xuất cảnh tại Việt Nam trong Ngày khởi hành đầu tiên (bao gồm thời gian trong khu vực sân bay / bến tàu / bến xe). Riêng quyền lợi bổ sung <strong>Hủy bỏ chuyến đi</strong> bắt đầu từ ngày cấp HĐ/GCNBH hoặc ngày thứ 60 trước Ngày khởi hành đầu tiên (tùy thời điểm nào sau) và kết thúc vào Ngày khởi hành đầu tiên.<br>• <strong>Kết thúc:</strong> khi đến sân bay/bến xe/ga tàu/bến tàu tại Nơi đến (một chiều); hoặc khi rời khỏi khu vực đó ở chặng về / hết thời hạn HĐ / làm thủ tục xuất cảnh ra ngoài lãnh thổ Nơi đến theo lịch trình (trừ trở về VN), tùy thời điểm nào sớm hơn (khứ hồi).'
        },
        {
          q: 'Nếu điều trị y tế kéo dài sau khi kết thúc chuyến đi thì có được chi trả tiếp không?',
          a: 'Có (đối với Chuyến đi khứ hồi):<br>• <strong>Điều trị kéo dài ở nước ngoài:</strong> chi trả các chi phí y tế phát sinh trong vòng <strong>30 ngày</strong> kể từ ngày kết thúc thời hạn bảo hiểm.<br>• <strong>Điều trị nội trú tại Việt Nam:</strong> chi trả tối đa trong vòng <strong>30 ngày</strong> kể từ ngày kết thúc Chuyến đi, với điều kiện nhập viện trong vòng <strong>24 giờ</strong> sau khi nhập cảnh trở về Việt Nam theo chỉ định của Bác sĩ.'
        },
        {
          q: 'Điều trị răng và thai sản ở nước ngoài có được bảo hiểm không?',
          a: 'Các chi phí điều trị răng, thai sản hoặc sinh đẻ thông thường thuộc điểm loại trừ. Tuy nhiên, PVI <strong>có chi trả</strong> chi phí <strong>điều trị răng cấp cứu hoặc thai sản cấp cứu do tai nạn trong vòng 24 giờ</strong> kể từ khi tai nạn xảy ra (thuộc quyền lợi Chi phí y tế chuyến khứ hồi).'
        },
        {
          q: 'Điều kiện để được Bảo lãnh viện phí ở nước ngoài là gì?',
          a: 'Áp dụng cho Chuyến đi khứ hồi khi tham gia Điều khoản mở rộng Bảo lãnh viện phí: Người được bảo hiểm bị ốm đau, bệnh tật hoặc tai nạn thuộc phạm vi bảo hiểm và phải <strong>điều trị nội trú</strong> với chi phí điều trị dự kiến <strong>trên 2.000 USD hoặc 50.000.000 VNĐ</strong>. Công ty cứu trợ khi có ủy quyền của PVI sẽ thay mặt PVI bảo lãnh thanh toán.'
        },
        {
          q: 'Khi nào tôi nên cân nhắc tham gia các Điều khoản mở rộng?',
          a: 'Trong Quy tắc chung, dịch bệnh, ngộ độc thức ăn/đồ uống, thể thao mạo hiểm/chuyên nghiệp (như trượt tuyết, lặn có bình dưỡng khí, leo núi > 5.000 m), không tặc/khủng bố và chiến tranh nằm trong nhóm loại trừ. Nếu chuyến đi có các nhu cầu/rủi ro này, Quý khách có thể bổ sung 06 Điều khoản mở rộng tương ứng khi tham gia.'
        },
        {
          q: 'Quyền lợi Thăm bệnh nhân ở nước ngoài và Đưa trẻ em hồi hương áp dụng khi nào?',
          a: '• <strong>Thăm bệnh nhân ở nước ngoài:</strong> khi nằm viện nội trú <strong>trên 07 ngày liên tục</strong>, sức khỏe không cho phép vận chuyển cấp cứu/hồi hương, và không có thành viên gia đình hoặc người trên 18 tuổi đi cùng — cấp 01 vé khứ hồi hạng phổ thông cho 01 người thân.<br>• <strong>Đưa trẻ em hồi hương:</strong> khi trẻ em <strong>dưới 14 tuổi</strong> đi cùng không còn người chăm sóc ở nước ngoài do Người được bảo hiểm nằm viện hoặc tử vong.<br>Cả hai quyền lợi đều chỉ áp dụng chuyến khứ hồi và phải do Công ty cứu trợ thu xếp.'
        }
      ]
    },
    {
      id: 'tinh-huong',
      label: 'Tình huống thực tế',
      items: [
        {
          q: 'Các bệnh mãn tính hoặc tình trạng y tế có trước có được chi trả không?',
          a: '• <strong>Tình trạng y tế có trước</strong> (đã chẩn đoán/điều trị trước ngày hiệu lực hoặc có triệu chứng tồn tại trong vòng 12 tháng trước đó) bị loại trừ. Riêng <strong>Hợp đồng bảo hiểm năm</strong> chỉ áp dụng loại trừ tình trạng y tế có trước trong <strong>12 tháng đầu tham gia</strong>.<br>• <strong>Một số bệnh đặc thù</strong> (huyết áp, tim mạch, ung thư, u các loại, bệnh hệ thống tạo máu, lọc máu/chạy thận, đái tháo đường, Parkinson) bị loại trừ dù xảy ra trước hay trong thời hạn bảo hiểm.'
        },
        {
          q: 'Tôi vừa bị trễ chuyến bay đầu vừa bị lỡ nối chuyến thì có được nhận cả 2 quyền lợi không?',
          a: 'Không. Bảo hiểm PVI chỉ chịu trách nhiệm bồi thường theo quyền lợi <strong>Chuyến đi bị trì hoãn</strong> HOẶC quyền lợi <strong>Lỡ nối chuyến</strong> cho cùng một sự việc.'
        },
        {
          q: 'Hành lý ký gửi bị trả chậm khi bay chiều về Việt Nam có được bồi thường không?',
          a: 'Không. Quyền lợi <strong>Nhận hành lý chậm</strong> không áp dụng đối với chuyến đi trở về nơi xuất phát (Việt Nam), và cũng không được yêu cầu đồng thời với quyền lợi Hành lý & vật dụng cá nhân mang theo cho cùng một sự kiện.'
        },
        {
          q: 'Vali, quần áo hoặc laptop bị mất khi đi máy bay được tính bồi thường thế nào?',
          a: '• <strong>Quần áo, mỹ phẩm, nước hoa, đồ lưu niệm, tiền mặt, thẻ thanh toán</strong> nằm trong danh mục loại trừ của quyền lợi Hành lý.<br>• <strong>Laptop, điện thoại, máy ảnh, đồng hồ, trang sức quý</strong> chỉ được bảo hiểm trộm cắp nếu thực tế mang theo dưới dạng <strong>“hành lý mang theo”</strong>.<br>• Với vật dụng thuộc phạm vi bảo hiểm, PVI chi trả theo giá trị nhỏ nhất giữa: giá mua trừ khấu hao (<strong>không khấu hao đồ mới dùng dưới 12 tháng</strong>), chi phí thay thế tương đương, hoặc chi phí sửa chữa. Lưu ý trình báo Hãng trong <strong>24 giờ</strong>.'
        },
        {
          q: 'Nếu bị mất cắp hộ chiếu ở nước ngoài tôi cần làm gì để được bảo hiểm?',
          a: 'Quý khách cần <strong>trình báo ngay với Công an hoặc cơ quan có thẩm quyền địa phương trong vòng 24 giờ</strong> kể từ khi xảy ra tổn thất để nhận biên bản chính thức, đồng thời giữ toàn bộ hóa đơn chi phí cấp lại giấy tờ và chi phí di chuyển/trú ngụ hợp lý phát sinh (chỉ áp dụng cho duy nhất Người được bảo hiểm vì mục đích xin cấp lại giấy tờ).'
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
          q: 'Bảo hiểm PVI giải quyết và chi trả tiền bảo hiểm trong bao lâu?',
          a: 'Bảo hiểm PVI có trách nhiệm xem xét, giải quyết và trả tiền bảo hiểm trong vòng <strong>15 ngày</strong> kể từ ngày nhận được đầy đủ hồ sơ yêu cầu bồi thường hợp lệ.'
        },
        {
          q: 'Hóa đơn bệnh viện ở Nhật Bản / Hàn Quốc / châu Âu không phải tiếng Anh thì xử lý sao?',
          a: 'Trường hợp khám và điều trị ở nước ngoài mà ngôn ngữ trên chứng từ y tế, chứng từ thanh toán <strong>không phải tiếng Anh</strong>, Người được bảo hiểm có trách nhiệm <strong>dịch thuật có công chứng sang tiếng Việt</strong> gửi kèm hồ sơ yêu cầu trả tiền bảo hiểm về Bảo hiểm PVI (chi phí dịch thuật công chứng thuộc trách nhiệm của Người được bảo hiểm).'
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
