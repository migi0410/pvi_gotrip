/**
 * Cổng bồi thường trực tuyến PVI GoTrip (Interactive Portal)
 * Luồng 6 bước: Đăng nhập Email & OTP -> Bảo hiểm của tôi -> Chi tiết HĐ
 * -> 01 Chọn quyền lợi -> 02 Hồ sơ yêu cầu & tải chứng từ -> Các yêu cầu bồi thường
 * Dữ liệu được lưu vào localStorage để trải nghiệm đầy đủ các trạng thái.
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'pvi_gotrip_portal_state_v1';
  const DEMO_EMAIL = 'minhanh.nguyen@gmail.com';
  const DEMO_OTP = '482916';

  /* ========================================================================
     Catalog: PVI GoTrip Benefits & Adaptive Required Documents
     ======================================================================== */
  const BENEFIT_CATALOG = [
    {
      id: 'medical',
      name: 'Chi phí y tế / Tai nạn ở nước ngoài',
      group: 'Quyền lợi chính',
      roundTripOnly: true,
      shortDesc: 'Khám, xét nghiệm, nằm viện, phẫu thuật, thuốc theo chỉ định Bác sĩ, điều trị răng/thai sản cấp cứu do tai nạn trong 24h.',
      callout: 'Áp dụng cho chuyến đi khứ hồi (gồm điều trị kéo dài ở nước ngoài tối đa 30 ngày và nội trú tại VN tối đa 30 ngày nếu nhập viện trong 24h sau khi nhập cảnh). Nếu chi phí nội trú dự kiến > 2.000 USD / 50.000.000 VNĐ, vui lòng liên hệ Công ty cứu trợ để được bảo lãnh viện phí.',
      calloutWarn: false,
      uploadSlots: [
        { id: 'id_doc', title: 'CCCD / Hộ chiếu', required: true, note: 'Ảnh rõ nét mặt trước & sau CCCD hoặc trang thông tin Hộ chiếu' },
        { id: 'ticket_doc', title: 'Vé vận chuyển & Lịch trình', required: true, note: 'Vé điện tử, thẻ lên máy bay hoặc dấu xuất nhập cảnh' },
        { id: 'medical_doc', title: 'Hồ sơ y tế & Hóa đơn gốc', required: true, note: 'Giấy ra viện, phiếu điều trị, đơn thuốc, kết quả xét nghiệm và hóa đơn viện phí' },
        { id: 'translate_doc', title: 'Bản dịch công chứng tiếng Việt', required: false, note: 'Bắt buộc nếu chứng từ y tế/thanh toán nước ngoài không phải tiếng Anh' }
      ]
    },
    {
      id: 'hospital_allowance',
      name: 'Trợ cấp nằm viện tại nước ngoài',
      group: 'Quyền lợi chính',
      roundTripOnly: true,
      shortDesc: 'Trợ cấp cho mỗi ngày nằm viện điều trị nội trú ở nước ngoài (trong vòng 30 ngày từ ngày phát sinh bệnh/tai nạn).',
      callout: 'Áp dụng cho chuyến đi khứ hồi; chi trả sau khi kết thúc thời gian nằm viện. Cần cung cấp Giấy ra viện ghi rõ ngày nhập viện và xuất viện.',
      calloutWarn: false,
      uploadSlots: [
        { id: 'id_doc', title: 'CCCD / Hộ chiếu', required: true, note: 'Mặt trước & sau CCCD hoặc Hộ chiếu' },
        { id: 'ticket_doc', title: 'Vé vận chuyển & Lịch trình', required: true, note: 'Bản in vé điện tử / thẻ lên máy bay' },
        { id: 'discharge_doc', title: 'Giấy ra viện / Báo cáo y tế nội trú', required: true, note: 'Ghi rõ chẩn đoán và số ngày nằm viện thực tế' },
        { id: 'translate_doc', title: 'Bản dịch công chứng tiếng Việt', required: false, note: 'Bắt buộc nếu chứng từ nước ngoài không phải tiếng Anh' }
      ]
    },
    {
      id: 'accident',
      name: 'Tai nạn cá nhân (Thương tật vĩnh viễn / Tử vong)',
      group: 'Quyền lợi chính',
      roundTripOnly: false,
      shortDesc: 'Áp dụng cho cả chuyến một chiều & khứ hồi khi xảy ra tai nạn thuộc phạm vi bảo hiểm trong chuyến đi.',
      callout: 'Thương tật vĩnh viễn dạng mất hoàn toàn bộ phận có thể chứng nhận ngay/sau điều trị; trường hợp liệt, mù hoàn toàn hoặc tổn thương ≥ 81% được giám định không sớm hơn 180 ngày kể từ ngày xảy ra sự kiện.',
      calloutWarn: false,
      uploadSlots: [
        { id: 'id_doc', title: 'CCCD / Hộ chiếu', required: true, note: 'Của Người được bảo hiểm (và người thụ hưởng/thừa kế nếu áp dụng)' },
        { id: 'accident_report', title: 'Biên bản tai nạn', required: true, note: 'Có xác nhận của công ty du lịch, chính quyền địa phương hoặc cơ quan công an' },
        { id: 'medical_eval', title: 'Chứng từ y tế / Giám định y khoa', required: true, note: 'Hồ sơ điều trị, kết luận Hội đồng giám định y khoa (hoặc Giấy chứng tử)' },
        { id: 'extra_doc', title: 'Giấy phép lái xe / Vé vận chuyển', required: false, note: 'Bắt buộc kèm Giấy phép lái xe hợp lệ nếu bị tai nạn khi điều khiển phương tiện' }
      ]
    },
    {
      id: 'cancel_curtail',
      name: 'Hủy hoặc rút ngắn chuyến đi',
      group: 'Quyền lợi bổ sung',
      roundTripOnly: false,
      oneWayLabel: 'Hủy chuyến đi (Rút ngắn chỉ áp dụng khứ hồi)',
      shortDesc: 'Chi phí đi lại/chỗ ở chưa sử dụng không được hoàn lại do ốm đau nằm viện, tử vong người thân, triệu tập tòa án hoặc cháy nổ/thiên tai nơi cư trú.',
      callout: 'Quyền lợi Hủy chuyến có hiệu lực từ ngày cấp GCNBH hoặc ngày thứ 60 trước ngày khởi hành đầu tiên (tùy thời điểm nào sau). Quyền lợi Rút ngắn chuyến đi không áp dụng cho chuyến một chiều.',
      calloutWarn: false,
      uploadSlots: [
        { id: 'id_doc', title: 'CCCD / Hộ chiếu', required: true, note: 'Ảnh rõ nét mặt trước & sau CCCD hoặc Hộ chiếu' },
        { id: 'cancel_proof', title: 'Chứng từ chứng minh sự kiện hủy/rút ngắn', required: true, note: 'Hồ sơ bệnh án/nằm viện, giấy chứng tử, giấy triệu tập hoặc xác nhận hư hỏng nhà ở' },
        { id: 'invoice_nonref', title: 'Vé, hóa đơn & xác nhận không hoàn lại', required: true, note: 'Hợp đồng tour, vé máy bay, booking khách sạn và xác nhận phần chi phí không được hoàn' }
      ]
    },
    {
      id: 'trip_delay',
      name: 'Chuyến đi bị trì hoãn / Lỡ nối chuyến',
      group: 'Quyền lợi bổ sung',
      roundTripOnly: false,
      shortDesc: 'Trì hoãn/hủy khởi hành do thời tiết xấu, đình công, lỗi kỹ thuật hoặc lỡ phương tiện nối tiếp tại điểm chuyển tiếp.',
      callout: 'Lưu ý: Bảo hiểm PVI chỉ chi trả theo quyền lợi Chuyến đi bị trì hoãn HOẶC Lỡ nối chuyến cho cùng một sự việc (không bồi thường đồng thời cả hai). Cần có văn bản xác nhận của Hãng vận chuyển ghi rõ nguyên nhân và thời gian trễ.',
      calloutWarn: true,
      uploadSlots: [
        { id: 'id_doc', title: 'CCCD / Hộ chiếu', required: true, note: 'Mặt trước & sau CCCD hoặc Hộ chiếu' },
        { id: 'boarding_doc', title: 'Vé vận chuyển & Thẻ lên máy bay', required: true, note: 'Của chuyến bay ban đầu và chuyến nối tiếp (nếu có)' },
        { id: 'airline_cert', title: 'Xác nhận trì hoãn của Hãng vận chuyển', required: true, note: 'Văn bản / email chính thức ghi rõ nguyên nhân, ngày, giờ và khoảng thời gian trễ' }
      ]
    },
    {
      id: 'baggage_delay',
      name: 'Nhận hành lý chậm',
      group: 'Quyền lợi bổ sung',
      roundTripOnly: false,
      shortDesc: 'Hành lý ký gửi bị chậm trễ, chuyển nhầm hoặc tạm thời không tìm thấy do Hãng vận chuyển tại Nơi đến.',
      callout: 'Lưu ý: Không áp dụng đối với chuyến đi trở về nơi xuất phát (Việt Nam), và không được yêu cầu đồng thời với quyền lợi Mất mát hành lý cho cùng một sự kiện.',
      calloutWarn: true,
      uploadSlots: [
        { id: 'id_doc', title: 'CCCD / Hộ chiếu', required: true, note: 'Mặt trước & sau CCCD hoặc Hộ chiếu' },
        { id: 'boarding_doc', title: 'Vé máy bay & Cuống thẻ hành lý ký gửi', required: true, note: 'Thẻ lên máy bay và tem ký gửi hành lý (baggage tag)' },
        { id: 'pir_doc', title: 'Biên bản bất thường hành lý (PIR)', required: true, note: 'Xác nhận bằng văn bản của Hãng vận chuyển hoặc Công ty du lịch thu xếp chuyến đi' }
      ]
    },
    {
      id: 'baggage_loss',
      name: 'Mất mát / hư hại hành lý & vật dụng cá nhân',
      group: 'Quyền lợi bổ sung',
      roundTripOnly: false,
      shortDesc: 'Trộm cắp hoặc mất mát, thiệt hại thuộc trách nhiệm Hãng vận chuyển trên phương tiện vận chuyển theo lịch trình.',
      callout: 'Phải trình báo cho Hãng vận chuyển tại nơi đến trong vòng 24 giờ kể từ khi phát hiện. Đồ mới dùng dưới 12 tháng không bị khấu hao. Đồng hồ, trang sức, laptop, điện thoại chỉ được bảo hiểm trộm cắp khi mang theo người.',
      calloutWarn: true,
      uploadSlots: [
        { id: 'id_doc', title: 'CCCD / Hộ chiếu', required: true, note: 'Mặt trước & sau CCCD hoặc Hộ chiếu' },
        { id: 'carrier_confirm', title: 'Xác nhận mất mát của Hãng vận chuyển', required: true, note: 'Biên bản lập trong vòng 24 giờ do đại diện ủy quyền của Hãng ký xác nhận' },
        { id: 'purchase_receipt', title: 'Hóa đơn mua gốc của hành lý / vật dụng', required: true, note: 'Hóa đơn mua hàng và vé vận chuyển liên quan' }
      ]
    },
    {
      id: 'travel_doc',
      name: 'Mất giấy tờ tùy thân',
      group: 'Quyền lợi bổ sung',
      roundTripOnly: false,
      shortDesc: 'Chi phí cấp lại giấy tờ bị mất/cướp cùng chi phí di chuyển, trú ngụ hợp lý cho Người được bảo hiểm để làm lại giấy tờ.',
      callout: 'Bắt buộc trình báo với Công an hoặc cơ quan có thẩm quyền tại nơi xảy ra tổn thất trong vòng 24 giờ và có biên bản xác nhận chính thức.',
      calloutWarn: true,
      uploadSlots: [
        { id: 'police_report', title: 'Biên bản xác nhận của Công an (≤ 24h)', required: true, note: 'Biên bản chính thức tại địa phương nơi xảy ra việc mất cắp/cướp giấy tờ' },
        { id: 'reissue_receipt', title: 'Hóa đơn cấp lại giấy tờ & lưu trú/di chuyển', required: true, note: 'Biên lai Lãnh sự quán và hóa đơn phát sinh hợp lý của riêng Người được bảo hiểm' },
        { id: 'ticket_doc', title: 'Vé vận chuyển & Bản sao giấy tờ mới', required: true, note: 'Hành trình chuyến đi và bản sao hộ chiếu/giấy thông hành cấp lại' }
      ]
    },
    {
      id: 'liability',
      name: 'Trách nhiệm cá nhân',
      group: 'Quyền lợi bổ sung',
      roundTripOnly: false,
      shortDesc: 'Chi phí pháp lý phát sinh do trách nhiệm với bên thứ ba về thương tật thân thể hoặc thiệt hại tài sản do tai nạn trong chuyến đi.',
      callout: 'Không áp dụng đối với thiệt hại cho thành viên gia đình, tài sản do Người được bảo hiểm quản lý, trách nhiệm hợp đồng hoặc việc sử dụng phương tiện giao thông.',
      calloutWarn: false,
      uploadSlots: [
        { id: 'id_doc', title: 'CCCD / Hộ chiếu', required: true, note: 'Mặt trước & sau CCCD hoặc Hộ chiếu' },
        { id: 'incident_doc', title: 'Biên bản sự việc / Cơ quan có thẩm quyền', required: true, note: 'Xác nhận hiện trường, tường trình và yêu cầu bồi thường từ bên thứ ba' },
        { id: 'legal_docs', title: 'Hóa đơn & chứng từ pháp lý liên quan', required: true, note: 'Thỏa thuận, phán quyết hoặc hóa đơn chi phí hợp lệ' }
      ]
    }
  ];

  const DEFAULT_POLICIES = [
    {
      id: 'PVI-GT-2026-000128',
      product: 'PVI GoTrip',
      planName: 'Du lịch quốc tế · Khứ hồi',
      tripType: 'roundtrip',
      tripTypeLabel: 'Chuyến đi khứ hồi',
      status: 'active',
      statusLabel: 'Được bảo hiểm',
      route: 'Việt Nam → Nhật Bản (Tokyo / Osaka)',
      destination: 'Nhật Bản',
      period: '15/08/2026 – 22/08/2026 (08 ngày)',
      startDate: '2026-08-15',
      endDate: '2026-08-22',
      channel: 'Hồng Ngọc Hà Travel',
      extensions: ['Bảo lãnh viện phí (> 2.000 USD)', 'Bảo hiểm ngộ độc', 'Bảo hiểm dịch bệnh'],
      passengers: [
        { name: 'Nguyễn Minh Anh', dob: '14/05/1992', idNo: '079192004812', role: 'Người được bảo hiểm chính' },
        { name: 'Nguyễn Gia Bảo', dob: '20/09/2017', idNo: 'Khai sinh · 09 tuổi', role: 'Trẻ em dưới 12 tuổi đi cùng' }
      ]
    },
    {
      id: 'PVI-GT-2026-000145',
      product: 'PVI GoTrip',
      planName: 'Hợp đồng bảo hiểm năm',
      tripType: 'annual',
      tripTypeLabel: 'Hợp đồng năm (≤ 90 ngày / chuyến)',
      status: 'active',
      statusLabel: 'Được bảo hiểm',
      route: 'Toàn cầu (xuất phát từ Việt Nam)',
      destination: 'Toàn cầu',
      period: '01/03/2026 – 28/02/2027 (01 năm)',
      startDate: '2026-03-01',
      endDate: '2027-02-28',
      channel: 'Hồng Ngọc Hà Travel',
      extensions: ['Bảo lãnh viện phí (> 2.000 USD)', 'Bảo hiểm các hoạt động rủi ro cao', 'Không tặc & khủng bố'],
      passengers: [
        { name: 'Nguyễn Minh Anh', dob: '14/05/1992', idNo: '079192004812', role: 'Người được bảo hiểm chính' }
      ]
    },
    {
      id: 'PVI-GT-2026-000074',
      product: 'PVI GoTrip',
      planName: 'Du lịch quốc tế · Một chiều',
      tripType: 'oneway',
      tripTypeLabel: 'Chuyến đi một chiều',
      status: 'expired',
      statusLabel: 'Hết hiệu lực',
      route: 'Việt Nam → Singapore',
      destination: 'Singapore',
      period: '10/05/2026 – 10/05/2026 (01 chiều)',
      startDate: '2026-05-10',
      endDate: '2026-05-10',
      channel: 'Hồng Ngọc Hà Travel',
      extensions: ['Không tặc, hành hung, tấn công và khủng bố'],
      passengers: [
        { name: 'Nguyễn Minh Anh', dob: '14/05/1992', idNo: '079192004812', role: 'Người được bảo hiểm chính' }
      ]
    }
  ];

  const DEFAULT_CLAIMS = [
    {
      id: 'PVI-GT-Claim-260818-A1K9',
      policyId: 'PVI-GT-2026-000128',
      passengerName: 'Nguyễn Minh Anh',
      benefitId: 'medical',
      benefitName: 'Chi phí y tế / Tai nạn ở nước ngoài',
      status: 'processing', // 'processing' | 'paying' | 'closed'
      statusLabel: 'Đang xử lý',
      incidentDate: '2026-08-17',
      incidentLocation: 'Tokyo, Nhật Bản',
      estimatedAmount: '8.450.000 VNĐ',
      description: 'Bị sốt cao và viêm dạ dày cấp trong chuyến du lịch tại Tokyo, khám ngoại trú và kê đơn thuốc tại phòng khám St. Luke.',
      submittedAt: '18/08/2026 14:20',
      bankAccountName: 'NGUYEN MINH ANH',
      bankAccountNo: '0071001284920',
      bankName: 'Vietcombank (Ngân hàng TMCP Ngoại thương Việt Nam)',
      phone: '0908 421 916',
      email: DEMO_EMAIL,
      files: [
        { slot: 'CCCD / Hộ chiếu', name: 'CCCD_NguyenMinhAnh_2mat.pdf', size: '640 KB' },
        { slot: 'Vé vận chuyển & Lịch trình', name: 'VN300_BoardingPass.jpg', size: '412 KB' },
        { slot: 'Hồ sơ y tế & Hóa đơn gốc', name: 'StLuke_MedicalReport_Receipt.pdf', size: '1.2 MB' }
      ],
      timeline: [
        { time: '18/08/2026 14:20', text: 'Khách hàng gửi hồ sơ yêu cầu bồi thường trực tuyến thành công.' },
        { time: '18/08/2026 15:05', text: 'Hệ thống tiếp nhận hồ sơ và chuyển bộ phận thẩm định Bảo hiểm PVI.' }
      ]
    },
    {
      id: 'PVI-GT-Claim-260512-M4P2',
      policyId: 'PVI-GT-2026-000074',
      passengerName: 'Nguyễn Minh Anh',
      benefitId: 'baggage_delay',
      benefitName: 'Nhận hành lý chậm',
      status: 'paying',
      statusLabel: 'Đang xử lý thanh toán tiền bồi thường',
      incidentDate: '2026-05-10',
      incidentLocation: 'Sân bay Changi, Singapore',
      estimatedAmount: 'Theo hạn mức GCNBH',
      description: 'Hành lý ký gửi bị chuyển nhầm chuyến khi nhập cảnh Singapore, Hãng vận chuyển lập biên bản PIR và hoàn trả hành lý sau 10 giờ.',
      submittedAt: '12/05/2026 09:45',
      bankAccountName: 'NGUYEN MINH ANH',
      bankAccountNo: '0071001284920',
      bankName: 'Vietcombank (Ngân hàng TMCP Ngoại thương Việt Nam)',
      phone: '0908 421 916',
      email: DEMO_EMAIL,
      files: [
        { slot: 'CCCD / Hộ chiếu', name: 'HoChieu_NguyenMinhAnh.jpg', size: '510 KB' },
        { slot: 'Vé máy bay & Cuống thẻ hành lý ký gửi', name: 'SQ177_BaggageTag.jpg', size: '380 KB' },
        { slot: 'Biên bản bất thường hành lý (PIR)', name: 'Changi_PIR_20260510.pdf', size: '890 KB' }
      ],
      timeline: [
        { time: '12/05/2026 09:45', text: 'Khách hàng gửi hồ sơ yêu cầu bồi thường trực tuyến.' },
        { time: '14/05/2026 11:30', text: 'Bảo hiểm PVI xác minh đủ chứng từ hợp lệ và phê duyệt chi trả.' },
        { time: '15/05/2026 10:15', text: 'Lệnh chi trả đã được chuyển sang bộ phận kế toán thanh toán.' }
      ]
    }
  ];

  /* ========================================================================
     State & Persistence
     ======================================================================== */
  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.claims)) return parsed;
      }
    } catch (_) {
      /* ignore storage errors */
    }
    return {
      loggedInEmail: '',
      claims: DEFAULT_CLAIMS.map((c) => ({ ...c, files: [...c.files], timeline: [...c.timeline] }))
    };
  }

  function savePersisted() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          loggedInEmail: state.loggedInEmail,
          claims: state.claims
        })
      );
    } catch (_) {
      /* ignore */
    }
  }

  const persisted = loadPersisted();

  const state = {
    loggedInEmail: persisted.loggedInEmail || '',
    authStep: 'email', // 'email' | 'otp'
    pendingEmail: persisted.loggedInEmail || DEMO_EMAIL,
    otpCooldown: 0,
    otpTimerId: null,

    view: persisted.loggedInEmail ? 'policies' : 'auth', // 'auth' | 'policies' | 'policy-detail' | 'new-claim' | 'claim-success' | 'claims' | 'claim-detail'
    policyFilter: 'all',
    policyQuery: '',
    claimFilter: 'all',
    claimQuery: '',

    policies: DEFAULT_POLICIES,
    claims: persisted.claims,

    selectedPolicyId: DEFAULT_POLICIES[0].id,
    selectedPassengerIdx: 0,
    selectedClaimId: persisted.claims[0] ? persisted.claims[0].id : '',

    // Wizard state
    wizardStep: 1, // 1 | 2
    wizardBenefitId: 'medical',
    wizardForm: {
      incidentDate: '',
      incidentLocation: '',
      estimatedAmount: '',
      description: '',
      bankAccountName: 'NGUYEN MINH ANH',
      bankAccountNo: '',
      bankName: 'Vietcombank (Ngân hàng TMCP Ngoại thương Việt Nam)',
      phone: '',
      email: '',
      commit1: false,
      commit2: false,
      commit3: false
    },
    wizardFiles: {}, // { slotId: [{ name, size }] }
    wizardError: '',
    lastCreatedClaimId: ''
  };

  /* ========================================================================
     DOM Refs & Helpers
     ======================================================================== */
  const rootEl = document.getElementById('portal-root');
  const navDesktopEl = document.getElementById('portal-nav-desktop');
  const navMobileEl = document.getElementById('portal-nav-mobile');
  const actionsAuthEl = document.getElementById('header-actions-auth');
  const actionsUserEl = document.getElementById('header-actions-user');
  const userAvatarEl = document.getElementById('user-avatar');
  const userPillNameEl = document.getElementById('user-pill-name');
  const navPoliciesCountEl = document.getElementById('nav-policies-count');
  const navClaimsCountEl = document.getElementById('nav-claims-count');
  const modalEl = document.getElementById('portal-modal');
  const modalContentEl = document.getElementById('portal-modal-content');
  const toastEl = document.getElementById('portal-toast');
  let toastTimer = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatBytes(bytes) {
    if (!bytes || bytes < 1024) return `${bytes || 120} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function nowFormatted() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function generateClaimCode() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const ymd = `${String(d.getFullYear()).slice(-2)}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let suffix = '';
    for (let i = 0; i < 4; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
    return `PVI-GT-Claim-${ymd}-${suffix}`;
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove('is-hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add('is-hidden');
    }, 3200);
  }

  function openModal(html) {
    modalContentEl.innerHTML = html;
    modalEl.classList.remove('is-hidden');
  }

  function closeModal() {
    modalEl.classList.add('is-hidden');
  }

  function getPolicyById(id) {
    return state.policies.find((p) => p.id === id) || state.policies[0];
  }

  function getBenefitById(id) {
    return BENEFIT_CATALOG.find((b) => b.id === id) || BENEFIT_CATALOG[0];
  }

  function statusBadgeClass(status) {
    if (status === 'active') return 'is-active';
    if (status === 'processing') return 'is-pending';
    if (status === 'paying') return 'is-paying';
    if (status === 'cancelled') return 'is-cancelled';
    return 'is-closed';
  }

  function initialsFromEmail(email) {
    const local = String(email || 'PV').split('@')[0];
    const parts = local.split(/[._-]+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return local.slice(0, 2).toUpperCase();
  }

  /* ========================================================================
     Header Sync
     ======================================================================== */
  function syncHeader() {
    const authed = Boolean(state.loggedInEmail);
    navDesktopEl.classList.toggle('is-hidden', !authed);
    navMobileEl.classList.toggle('is-hidden', !authed);
    actionsAuthEl.classList.toggle('is-hidden', authed);
    actionsUserEl.classList.toggle('is-hidden', !authed);

    const brandSep = document.getElementById('brand-sep');
    const brandPill = document.getElementById('brand-pill');
    if (brandSep) brandSep.classList.toggle('is-hidden', authed);
    if (brandPill) brandPill.classList.toggle('is-hidden', authed);

    if (authed) {
      userAvatarEl.textContent = initialsFromEmail(state.loggedInEmail);
      userPillNameEl.textContent = state.loggedInEmail;
      navPoliciesCountEl.textContent = String(state.policies.length);
      navClaimsCountEl.textContent = String(state.claims.length);

      const isClaimsGroup = state.view === 'claims' || state.view === 'claim-detail';
      document.querySelectorAll('[data-nav]').forEach((btn) => {
        const target = btn.getAttribute('data-nav');
        const active = isClaimsGroup ? target === 'claims' : target === 'policies';
        btn.classList.toggle('is-active', active);
      });
    }
  }

  /* ========================================================================
     View 1: Auth (Email -> OTP)
     ======================================================================== */
  function startOtpTimer() {
    clearInterval(state.otpTimerId);
    state.otpCooldown = 60;
    state.otpTimerId = setInterval(() => {
      state.otpCooldown -= 1;
      const el = document.getElementById('otp-resend-wrap');
      if (el) {
        el.innerHTML =
          state.otpCooldown > 0
            ? `Gửi lại mã sau <strong>${state.otpCooldown}s</strong>`
            : `<button type="button" class="link-btn" data-action="resend-otp">Gửi lại mã OTP</button>`;
      }
      if (state.otpCooldown <= 0) {
        clearInterval(state.otpTimerId);
        state.otpTimerId = null;
      }
    }, 1000);
  }

  function renderAuthView() {
    if (state.authStep === 'email') {
      return `
        <main class="auth-stage">
          <div class="auth-card">
            <h1 class="auth-title">Đăng nhập</h1>
            <p class="auth-sub">Vui lòng sử dụng tài khoản email được liên kết với Hợp đồng bảo hiểm <strong>PVI GoTrip</strong> của bạn để nhận mã OTP.</p>
            <form id="login-email-form" novalidate>
              <div class="input-icon-wrap">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                <input type="email" id="login-email-input" class="text-input" placeholder="Email" value="${esc(state.pendingEmail)}" autocomplete="email" required />
              </div>
              <p class="field-error is-hidden" id="login-email-err"></p>
              <button type="submit" class="btn btn-accent btn-block" style="margin-top:6px">Đồng ý và tiếp tục</button>
            </form>
            <div class="demo-hint-box">
              <span>Chế độ trải nghiệm nhanh — dùng email bất kỳ hoặc tài khoản mẫu: <code>${esc(DEMO_EMAIL)}</code></span>
            </div>
          </div>
          <p class="auth-footer">
            Cổng bồi thường trực tuyến hỗ trợ quá trình giải quyết quyền lợi cho sản phẩm <strong>Bảo hiểm du lịch quốc tế PVI GoTrip</strong> do Bảo hiểm PVI cung cấp. Bằng việc tiếp tục đăng nhập, bạn xác nhận và đồng ý với <a href="./index.html#dieu-khoan">Điều khoản dịch vụ</a> và <a href="https://www.pvi.com.vn/vi/privacy-policy" target="_blank" rel="noopener">Chính sách bảo mật</a> của chúng tôi.
          </p>
        </main>
      `;
    }

    return `
      <main class="auth-stage">
        <div class="auth-card">
          <button type="button" class="link-btn" data-action="back-to-email" style="margin-bottom:14px">&larr; Đổi email khác</button>
          <h1 class="auth-title">Nhập mã xác thực OTP</h1>
          <p class="auth-sub">Mã OTP gồm 6 chữ số đã được gửi tới hộp thư <strong>${esc(state.pendingEmail)}</strong>.</p>
          <form id="login-otp-form" novalidate>
            <div class="otp-row" id="otp-row">
              ${[0, 1, 2, 3, 4, 5]
                .map(
                  (i) =>
                    `<input type="text" inputmode="numeric" maxlength="1" class="otp-input" data-otp-idx="${i}" aria-label="Chữ số OTP thứ ${i + 1}" />`
                )
                .join('')}
            </div>
            <p class="field-error is-hidden" id="login-otp-err" style="margin-bottom:10px"></p>
            <div class="otp-meta">
              <span>Không nhận được mã? Kiểm tra mục Spam.</span>
              <span id="otp-resend-wrap">${
                state.otpCooldown > 0
                  ? `Gửi lại mã sau <strong>${state.otpCooldown}s</strong>`
                  : `<button type="button" class="link-btn" data-action="resend-otp">Gửi lại mã OTP</button>`
              }</span>
            </div>
            <button type="submit" class="btn btn-accent btn-block">Xác nhận &amp; đăng nhập</button>
          </form>
          <div class="demo-hint-box">
            <span>Mã OTP mô phỏng: <code>${DEMO_OTP}</code></span>
            <button type="button" class="link-btn" data-action="fill-demo-otp">Điền nhanh mã này</button>
          </div>
        </div>
        <p class="auth-footer">
          Cổng bồi thường trực tuyến không dùng mật khẩu — mỗi phiên đăng nhập được xác thực qua mã OTP gửi về email đăng ký hợp đồng.
        </p>
      </main>
    `;
  }

  /* ========================================================================
     View 2: Bảo hiểm của tôi
     ======================================================================== */
  function renderPoliciesView() {
    const q = state.policyQuery.trim().toLowerCase();
    const filtered = state.policies.filter((p) => {
      const matchTab = state.policyFilter === 'all' || p.status === state.policyFilter;
      const matchQ =
        !q ||
        p.id.toLowerCase().includes(q) ||
        p.route.toLowerCase().includes(q) ||
        p.planName.toLowerCase().includes(q) ||
        p.passengers.some((x) => x.name.toLowerCase().includes(q));
      return matchTab && matchQ;
    });

    const tabs = [
      { id: 'all', label: 'Tất cả' },
      { id: 'active', label: 'Được bảo hiểm' },
      { id: 'cancelled', label: 'Hủy bỏ' },
      { id: 'expired', label: 'Hết hiệu lực' }
    ];

    return `
      <main class="portal-main">
        <div class="view-head">
          <div class="view-title-row">
            <h1 class="view-title">Bảo hiểm của tôi</h1>
          </div>
          <button type="button" class="btn btn-soft btn-sm" data-nav="claims">Xem các yêu cầu bồi thường (${state.claims.length}) &rarr;</button>
        </div>

        <div class="filter-bar">
          <div class="pill-tabs" role="tablist">
            ${tabs
              .map(
                (t) =>
                  `<button type="button" class="pill-tab${state.policyFilter === t.id ? ' is-active' : ''}" data-policy-filter="${t.id}">${esc(t.label)}</button>`
              )
              .join('')}
          </div>
          <div class="search-inline">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="text" id="policy-search" placeholder="Tìm số HĐ, hành trình..." value="${esc(state.policyQuery)}" aria-label="Tìm hợp đồng" />
          </div>
        </div>

        <div class="cards-stack">
          ${
            filtered.length
              ? filtered
                  .map(
                    (p) => `
              <article class="portal-card">
                <div class="card-top-row">
                  <div class="card-brand-left">
                    <div class="card-mini-logo"><img src="./assets/pvi-logo.svg" alt="PVI" /></div>
                    <div>
                      <h2 class="card-title">${esc(p.product)}</h2>
                      <div class="card-tags">
                        <span class="tag-chip">${esc(p.planName)}</span>
                        <span class="tag-chip">${p.passengers.length} hành khách</span>
                      </div>
                    </div>
                  </div>
                  <span class="status-badge ${statusBadgeClass(p.status)}">${esc(p.statusLabel)}</span>
                </div>

                <div class="kv-grid">
                  <div class="kv-row"><span>Số hợp đồng</span><strong>${esc(p.id)}</strong></div>
                  <div class="kv-row"><span>Hành trình</span><strong>${esc(p.route)}</strong></div>
                  <div class="kv-row"><span>Thời gian bảo hiểm</span><strong>${esc(p.period)}</strong></div>
                  <div class="kv-row"><span>Kênh mua hàng</span><strong>${esc(p.channel)}</strong></div>
                </div>

                <div class="card-foot-row">
                  <span class="card-foot-note">Người được bảo hiểm: <strong>${esc(p.passengers.map((x) => x.name).join(', '))}</strong></span>
                  <div class="card-foot-actions">
                    <button type="button" class="btn btn-soft btn-sm" data-open-policy="${esc(p.id)}">Xem thêm</button>
                    <button type="button" class="btn btn-accent btn-sm" data-start-claim="${esc(p.id)}">Yêu cầu bồi thường</button>
                  </div>
                </div>
              </article>
            `
                  )
                  .join('')
              : `<div class="empty-state">Không tìm thấy hợp đồng bảo hiểm phù hợp với bộ lọc hiện tại.</div>`
          }
        </div>
      </main>
    `;
  }

  /* ========================================================================
     View 3: Chi tiết hợp đồng bảo hiểm
     ======================================================================== */
  function renderPolicyDetailView() {
    const p = getPolicyById(state.selectedPolicyId);
    const paxIdx = Math.min(state.selectedPassengerIdx, p.passengers.length - 1);
    const pax = p.passengers[paxIdx];
    const isOneWay = p.tripType === 'oneway';

    return `
      <main class="portal-main">
        <div class="view-head">
          <div class="view-title-row">
            <button type="button" class="back-icon-btn" data-nav="policies" aria-label="Quay lại Bảo hiểm của tôi">&larr;</button>
            <h1 class="view-title">Chi tiết hợp đồng bảo hiểm</h1>
          </div>
          <span class="status-badge ${statusBadgeClass(p.status)}">${esc(p.statusLabel)}</span>
        </div>

        <section class="detail-hero">
          <div>
            <div class="detail-hero-eyebrow">${esc(p.id)} &middot; ${esc(p.tripTypeLabel)}</div>
            <h2>${esc(p.product)} &mdash; ${esc(p.route)}</h2>
            <div class="detail-hero-meta">Thời hạn: ${esc(p.period)} &middot; Kênh phân phối: ${esc(p.channel)}</div>
          </div>
          <button type="button" class="btn btn-outline" style="background:#fff;border-color:#fff;color:var(--navy)" data-start-claim="${esc(p.id)}">Yêu cầu bồi thường &rarr;</button>
        </section>

        ${
          p.passengers.length > 1
            ? `
          <div class="info-callout">
            <strong>Booking nhiều hành khách:</strong> Hợp đồng này có ${p.passengers.length} hành khách. Vui lòng chọn đúng hành khách cần xem thông tin hoặc khai báo bồi thường lần lượt cho từng người.
          </div>
          <div class="pax-switcher">
            ${p.passengers
              .map(
                (item, i) =>
                  `<button type="button" class="pax-pill${i === paxIdx ? ' is-active' : ''}" data-select-pax="${i}">${esc(item.name)} (${esc(item.role)})</button>`
              )
              .join('')}
          </div>
        `
            : ''
        }

        <div class="detail-grid">
          <section class="section-card">
            <h3>Thông tin Giấy chứng nhận bảo hiểm</h3>
            <div class="kv-list">
              <div class="kv-row"><span>Số hợp đồng / GCNBH</span><strong>${esc(p.id)}</strong></div>
              <div class="kv-row"><span>Người được bảo hiểm</span><strong>${esc(pax.name)}</strong></div>
              <div class="kv-row"><span>Ngày sinh</span><strong>${esc(pax.dob)}</strong></div>
              <div class="kv-row"><span>Giấy tờ tùy thân</span><strong>${esc(pax.idNo)}</strong></div>
              <div class="kv-row"><span>Loại chuyến đi</span><strong>${esc(p.tripTypeLabel)}</strong></div>
              <div class="kv-row"><span>Lịch trình</span><strong>${esc(p.route)}</strong></div>
              <div class="kv-row"><span>Thời hạn bảo hiểm</span><strong>${esc(p.period)}</strong></div>
              <div class="kv-row"><span>Điều khoản mở rộng</span><strong>${esc(p.extensions.join(', '))}</strong></div>
            </div>
          </section>

          <section class="section-card">
            <h3>Phạm vi quyền lợi áp dụng</h3>
            <div class="benefit-pills-list">
              ${BENEFIT_CATALOG.map((b) => {
                const disabled = isOneWay && b.roundTripOnly;
                const label = isOneWay && b.oneWayLabel ? b.oneWayLabel : b.name;
                return `
                  <div class="benefit-line${disabled ? ' is-excluded' : ''}">
                    <span>${esc(label)}</span>
                    <strong>${disabled ? 'Chỉ khứ hồi' : 'Có hiệu lực'}</strong>
                  </div>
                `;
              }).join('')}
            </div>
          </section>
        </div>

        <div class="sticky-action-bar">
          <div>
            <strong>Cần yêu cầu bồi thường cho hành khách ${esc(pax.name)}?</strong>
            <div class="card-foot-note">Thời hạn thông báo trong 30 ngày · Nộp hồ sơ trong 01 năm · Chi trả trong 15 ngày kể từ khi đủ hồ sơ hợp lệ.</div>
          </div>
          <button type="button" class="btn btn-accent" data-start-claim="${esc(p.id)}">Yêu cầu bồi thường</button>
        </div>
      </main>
    `;
  }

  /* ========================================================================
     View 4: 2-Step Claim Wizard (01 Chọn quyền lợi -> 02 Hồ sơ yêu cầu)
     ======================================================================== */
  function renderNewClaimView() {
    const p = getPolicyById(state.selectedPolicyId);
    const paxIdx = Math.min(state.selectedPassengerIdx, p.passengers.length - 1);
    const pax = p.passengers[paxIdx];
    const isOneWay = p.tripType === 'oneway';
    const selectedBenefit = getBenefitById(state.wizardBenefitId);

    if (state.wizardStep === 1) {
      return `
        <main class="portal-main">
          <div class="view-head">
            <div class="view-title-row">
              <button type="button" class="back-icon-btn" data-open-policy="${esc(p.id)}" aria-label="Quay lại chi tiết hợp đồng">&larr;</button>
              <h1 class="view-title">Tạo yêu cầu bồi thường</h1>
            </div>
          </div>

          <div class="wizard-banner">
            <div>
              <div class="wizard-banner-title">${esc(p.product)} &middot; ${esc(p.id)}</div>
              <div class="wizard-banner-sub">Hành khách: ${esc(pax.name)} &middot; ${esc(p.route)}</div>
            </div>
            <span class="status-badge" style="background:rgba(255,255,255,0.18);color:#fff">Bước 1 / 2</span>
          </div>

          <div class="wizard-box">
            <div class="wizard-step-head">
              <div><span class="wizard-step-num">01</span><strong>Chọn quyền lợi</strong></div>
              <span class="card-foot-note">1 trong 2</span>
            </div>

            <div class="wizard-step-body">
              ${
                p.passengers.length > 1
                  ? `
                <div class="pax-switcher">
                  ${p.passengers
                    .map(
                      (item, i) =>
                        `<button type="button" class="pax-pill${i === paxIdx ? ' is-active' : ''}" data-select-pax="${i}">Khai báo cho: ${esc(item.name)}</button>`
                    )
                    .join('')}
                </div>
              `
                  : ''
              }

              <div class="radio-grid" role="radiogroup" aria-label="Chọn quyền lợi bồi thường">
                ${BENEFIT_CATALOG.map((b) => {
                  const disabled = isOneWay && b.roundTripOnly;
                  const checked = !disabled && state.wizardBenefitId === b.id;
                  const title = isOneWay && b.oneWayLabel ? b.oneWayLabel : b.name;
                  return `
                    <label class="radio-card${checked ? ' is-selected' : ''}${disabled ? ' is-disabled' : ''}">
                      <input type="radio" name="claim-benefit" value="${esc(b.id)}" ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''} />
                      <div>
                        <div class="radio-card-title">${esc(title)}</div>
                        <div class="radio-card-sub">${disabled ? 'Chỉ áp dụng với Chuyến đi khứ hồi.' : esc(b.shortDesc)}</div>
                      </div>
                    </label>
                  `;
                }).join('')}
              </div>

              <div class="wizard-actions">
                <button type="button" class="btn btn-outline" data-open-policy="${esc(p.id)}">&larr; Quay lại</button>
                <button type="button" class="btn btn-accent" data-action="wizard-next">Tiếp tục &rarr;</button>
              </div>
            </div>

            <div class="wizard-step-head is-muted">
              <div><span class="wizard-step-num">02</span><strong>Hồ sơ yêu cầu bồi thường</strong></div>
              <span class="card-foot-note">2 trong 2</span>
            </div>
          </div>
        </main>
      `;
    }

    // Step 2: Claim form + dynamic uploads + 3 commitments
    const f = state.wizardForm;
    const slots = selectedBenefit.uploadSlots;
    return `
      <main class="portal-main">
        <div class="view-head">
          <div class="view-title-row">
            <button type="button" class="back-icon-btn" data-action="wizard-back" aria-label="Quay lại chọn quyền lợi">&larr;</button>
            <h1 class="view-title">Tạo yêu cầu bồi thường</h1>
          </div>
        </div>

        <div class="wizard-banner">
          <div>
            <div class="wizard-banner-title">${esc(p.product)} &middot; ${esc(p.id)}</div>
            <div class="wizard-banner-sub">Hành khách: ${esc(pax.name)} &middot; Quyền lợi: ${esc(selectedBenefit.name)}</div>
          </div>
          <span class="status-badge" style="background:rgba(255,255,255,0.18);color:#fff">Bước 2 / 2</span>
        </div>

        <div class="wizard-box">
          <div class="wizard-step-head" style="background:#fafbfe">
            <div><span class="wizard-step-num">01</span><strong>Quyền lợi đã chọn:</strong> ${esc(selectedBenefit.name)}</div>
            <button type="button" class="link-btn" data-action="wizard-back">Thay đổi</button>
          </div>

          <div class="wizard-step-head">
            <div><span class="wizard-step-num">02</span><strong>Hồ sơ yêu cầu bồi thường</strong></div>
            <span class="card-foot-note">2 trong 2</span>
          </div>

          <form id="claim-submit-form" class="wizard-step-body" novalidate>
            <div class="info-callout${selectedBenefit.calloutWarn ? ' is-warn' : ''}">
              ${esc(selectedBenefit.callout)}
            </div>

            <h3 class="form-section-title">1. Thông tin sự kiện bảo hiểm</h3>
            <div class="form-grid">
              <div class="form-field">
                <label class="form-label" for="f-date">Ngày xảy ra sự kiện <span class="req">*</span></label>
                <input type="date" id="f-date" name="incidentDate" class="text-input" value="${esc(f.incidentDate)}" required />
                <span class="form-help">Tính theo giờ Việt Nam · Thời hạn nộp hồ sơ tối đa 01 năm</span>
              </div>
              <div class="form-field">
                <label class="form-label" for="f-loc">Quốc gia / Địa điểm xảy ra <span class="req">*</span></label>
                <input type="text" id="f-loc" name="incidentLocation" class="text-input" placeholder="VD: Tokyo, Nhật Bản" value="${esc(f.incidentLocation)}" required />
              </div>
              <div class="form-field">
                <label class="form-label" for="f-amount">Chi phí / Số tiền yêu cầu ước tính</label>
                <input type="text" id="f-amount" name="estimatedAmount" class="text-input" placeholder="VD: 5.500.000 VNĐ hoặc Theo hạn mức GCNBH" value="${esc(f.estimatedAmount)}" />
              </div>
              <div class="form-field is-full">
                <label class="form-label" for="f-desc">Diễn biến sự việc <span class="req">*</span></label>
                <textarea id="f-desc" name="description" class="textarea-input" placeholder="Mô tả ngắn gọn nguyên nhân, thời gian và tình trạng phát sinh..." required>${esc(f.description)}</textarea>
              </div>
            </div>

            <h3 class="form-section-title">2. Thông tin tài khoản nhận tiền &amp; liên hệ</h3>
            <div class="form-grid">
              <div class="form-field">
                <label class="form-label" for="f-acc-name">Tên chủ tài khoản <span class="req">*</span></label>
                <input type="text" id="f-acc-name" name="bankAccountName" class="text-input" placeholder="VD: NGUYEN MINH ANH" value="${esc(f.bankAccountName)}" required />
              </div>
              <div class="form-field">
                <label class="form-label" for="f-acc-no">Số tài khoản ngân hàng <span class="req">*</span></label>
                <input type="text" id="f-acc-no" name="bankAccountNo" class="text-input" placeholder="Nhập số tài khoản nhận tiền" value="${esc(f.bankAccountNo)}" required />
              </div>
              <div class="form-field">
                <label class="form-label" for="f-bank">Tên ngân hàng <span class="req">*</span></label>
                <input type="text" id="f-bank" name="bankName" list="vn-banks-list" class="text-input" placeholder="Chọn hoặc nhập tên ngân hàng" value="${esc(f.bankName)}" required />
              </div>
              <div class="form-field">
                <label class="form-label" for="f-phone">Số điện thoại <span class="req">*</span></label>
                <input type="tel" id="f-phone" name="phone" class="text-input" placeholder="VD: 0908 xxx xxx" value="${esc(f.phone)}" required />
              </div>
              <div class="form-field is-full">
                <label class="form-label" for="f-email">Email nhận thông báo kết quả <span class="req">*</span></label>
                <input type="email" id="f-email" name="email" class="text-input" value="${esc(f.email || state.loggedInEmail)}" required />
              </div>
            </div>

            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin:22px 0 12px;padding-bottom:7px;border-bottom:1px solid var(--divider)">
              <h3 class="form-section-title" style="margin:0;padding:0;border:none">3. Tải lên chứng từ</h3>
              <button type="button" class="btn btn-soft btn-sm" data-action="attach-demo-files">Đính kèm bộ chứng từ mẫu (Demo)</button>
            </div>

            <div class="upload-grid" id="upload-grid">
              ${slots
                .map((slot) => {
                  const files = state.wizardFiles[slot.id] || [];
                  return `
                  <div class="upload-slot${files.length ? ' has-files' : ''}" data-slot-wrap="${esc(slot.id)}">
                    <div class="upload-slot-head">
                      <span class="upload-slot-title">${esc(slot.title)}${slot.required ? ' <span class="req">*</span>' : ''}</span>
                    </div>
                    <div class="upload-slot-note">${esc(slot.note)}</div>
                    <label class="upload-trigger">
                      <span>&#8679; Tải tệp lên</span>
                      <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.heic,.doc,.docx" data-upload-slot="${esc(slot.id)}" />
                    </label>
                    <div class="uploaded-files" id="slot-files-${esc(slot.id)}">
                      ${files
                        .map(
                          (file, fi) => `
                        <div class="uploaded-chip">
                          <span class="uploaded-chip-name">${esc(file.name)} (${esc(file.size)})</span>
                          <button type="button" class="uploaded-chip-del" data-del-file="${esc(slot.id)}" data-del-idx="${fi}" aria-label="Xóa tệp">&times;</button>
                        </div>
                      `
                        )
                        .join('')}
                    </div>
                  </div>
                `;
                })
                .join('')}
            </div>

            <h3 class="form-section-title">4. Xác nhận cam kết</h3>
            <div class="commit-list">
              <label class="commit-item">
                <input type="checkbox" name="commit1" ${f.commit1 ? 'checked' : ''} />
                <span>Tôi cam kết toàn bộ thông tin kê khai và chứng từ tải lên là đầy đủ, trung thực và chịu trách nhiệm trước pháp luật theo Quy tắc bảo hiểm PVI GoTrip.</span>
              </label>
              <label class="commit-item">
                <input type="checkbox" name="commit2" ${f.commit2 ? 'checked' : ''} />
                <span>Tôi xác nhận khoản chi phí / tổn thất yêu cầu chưa được bên thứ ba hoặc chương trình bảo hiểm khác thanh toán trùng (nếu có đã khai báo đầy đủ).</span>
              </label>
              <label class="commit-item">
                <input type="checkbox" name="commit3" ${f.commit3 ? 'checked' : ''} />
                <span>Tôi đồng ý để Bảo hiểm PVI và đơn vị phối hợp giải quyết bồi thường kiểm tra, xác minh hồ sơ y tế/chuyến đi và chuyển khoản tiền bồi thường vào tài khoản đã đăng ký.</span>
              </label>
            </div>

            ${state.wizardError ? `<div class="info-callout is-warn" style="margin-top:14px;margin-bottom:0">${esc(state.wizardError)}</div>` : ''}

            <div class="wizard-actions">
              <button type="button" class="btn btn-outline" data-action="wizard-back">&larr; Quay lại bước 01</button>
              <button type="submit" class="btn btn-accent">Gửi yêu cầu bồi thường</button>
            </div>
          </form>
        </div>
      </main>
    `;
  }

  /* ========================================================================
     View 5: Claim Submitted Confirmation
     ======================================================================== */
  function renderClaimSuccessView() {
    const claim = state.claims.find((c) => c.id === state.lastCreatedClaimId) || state.claims[0];
    return `
      <main class="portal-main">
        <div class="success-card">
          <div class="success-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
          </div>
          <h1 class="view-title" style="margin-bottom:6px">Đã gửi yêu cầu bồi thường!</h1>
          <div class="success-code">${esc(claim.id)}</div>
          <p class="auth-sub" style="margin-bottom:20px">
            Hồ sơ cho quyền lợi <strong>${esc(claim.benefitName)}</strong> (Hợp đồng <strong>${esc(claim.policyId)}</strong>) đã được ghi nhận ở trạng thái <strong>Đang xử lý</strong>. Bảo hiểm PVI sẽ xem xét và chi trả trong vòng <strong>15 ngày</strong> kể từ khi nhận đủ hồ sơ hợp lệ.
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px">
            <button type="button" class="btn btn-accent" data-open-claim="${esc(claim.id)}">Xem chi tiết hồ sơ</button>
            <button type="button" class="btn btn-outline" data-nav="claims">Về “Các yêu cầu bồi thường”</button>
          </div>
        </div>
      </main>
    `;
  }

  /* ========================================================================
     View 6: Các yêu cầu bồi thường (matching Igloo image14)
     ======================================================================== */
  function renderClaimsView() {
    const q = state.claimQuery.trim().toLowerCase();
    const filtered = state.claims.filter((c) => {
      let matchTab = true;
      if (state.claimFilter === 'processing') matchTab = c.status === 'processing' || c.status === 'paying';
      else if (state.claimFilter === 'closed') matchTab = c.status === 'closed';
      const matchQ =
        !q ||
        c.id.toLowerCase().includes(q) ||
        c.policyId.toLowerCase().includes(q) ||
        c.benefitName.toLowerCase().includes(q) ||
        c.passengerName.toLowerCase().includes(q);
      return matchTab && matchQ;
    });

    const tabs = [
      { id: 'all', label: 'Tất cả' },
      { id: 'processing', label: 'Đang xử lý' },
      { id: 'closed', label: 'Hoàn tất · Đóng' }
    ];

    return `
      <main class="portal-main">
        <div class="view-head">
          <div class="view-title-row">
            <h1 class="view-title">Các yêu cầu bồi thường</h1>
          </div>
          <button type="button" class="btn btn-accent btn-sm" data-nav="policies">+ Tạo yêu cầu mới</button>
        </div>

        <div class="filter-bar">
          <div class="pill-tabs" role="tablist">
            ${tabs
              .map(
                (t) =>
                  `<button type="button" class="pill-tab${state.claimFilter === t.id ? ' is-active' : ''}" data-claim-filter="${t.id}">${esc(t.label)}</button>`
              )
              .join('')}
          </div>
          <div class="search-inline">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="text" id="claim-search" placeholder="Tìm mã bồi thường, số HĐ..." value="${esc(state.claimQuery)}" aria-label="Tìm hồ sơ bồi thường" />
          </div>
        </div>

        <div class="cards-stack">
          ${
            filtered.length
              ? filtered
                  .map(
                    (c) => `
              <article class="portal-card">
                <div class="card-top-row">
                  <div class="card-brand-left">
                    <div class="card-mini-logo"><img src="./assets/pvi-logo.svg" alt="PVI" /></div>
                    <div>
                      <h2 class="card-title">PVI GoTrip</h2>
                      <div class="card-tags">
                        <span class="tag-chip">${esc(c.benefitName)}</span>
                      </div>
                    </div>
                  </div>
                  <span class="status-badge ${statusBadgeClass(c.status)}">${esc(c.statusLabel)}</span>
                </div>

                <div class="kv-grid">
                  <div class="kv-row"><span>Mã bồi thường</span><strong>${esc(c.id)}</strong></div>
                  <div class="kv-row"><span>Số hợp đồng</span><strong>${esc(c.policyId)}</strong></div>
                  <div class="kv-row"><span>Người được bảo hiểm</span><strong>${esc(c.passengerName)}</strong></div>
                  <div class="kv-row"><span>Ngày gửi hồ sơ</span><strong>${esc(c.submittedAt)}</strong></div>
                </div>

                <div class="card-foot-row">
                  <span class="card-foot-note">${esc(c.incidentLocation)} &middot; ${c.files.length} chứng từ đính kèm</span>
                  <div class="card-foot-actions">
                    <button type="button" class="btn btn-soft btn-sm" data-open-claim="${esc(c.id)}">Xem thêm</button>
                  </div>
                </div>
              </article>
            `
                  )
                  .join('')
              : `<div class="empty-state">Chưa có hồ sơ bồi thường nào khớp với bộ lọc.</div>`
          }
        </div>
      </main>
    `;
  }

  /* ========================================================================
     View 7: Chi tiết hồ sơ bồi thường
     ======================================================================== */
  function renderClaimDetailView() {
    const c = state.claims.find((x) => x.id === state.selectedClaimId) || state.claims[0];
    if (!c) {
      state.view = 'claims';
      return renderClaimsView();
    }

    const stageIdx = c.status === 'processing' ? 0 : c.status === 'paying' ? 1 : 2;
    const stages = [
      { num: 'TRẠNG THÁI 01', title: 'Đang xử lý' },
      { num: 'TRẠNG THÁI 02', title: 'Đang xử lý thanh toán' },
      { num: 'TRẠNG THÁI 03', title: 'Hoàn tất · Đóng' }
    ];

    return `
      <main class="portal-main">
        <div class="view-head">
          <div class="view-title-row">
            <button type="button" class="back-icon-btn" data-nav="claims" aria-label="Quay lại Các yêu cầu bồi thường">&larr;</button>
            <h1 class="view-title">${esc(c.id)}</h1>
          </div>
          <span class="status-badge ${statusBadgeClass(c.status)}">${esc(c.statusLabel)}</span>
        </div>

        <div class="progress-steps">
          ${stages
            .map((st, i) => {
              const cls = i === stageIdx ? 'is-current' : i < stageIdx ? 'is-done' : '';
              return `
              <div class="p-step ${cls}">
                <div class="p-step-num">${st.num}</div>
                <div class="p-step-title">${st.title}</div>
              </div>
            `;
            })
            .join('')}
        </div>

        <div class="detail-grid">
          <section class="section-card">
            <h3>Thông tin yêu cầu bồi thường</h3>
            <div class="kv-list">
              <div class="kv-row"><span>Mã bồi thường</span><strong>${esc(c.id)}</strong></div>
              <div class="kv-row"><span>Số hợp đồng</span><strong>${esc(c.policyId)}</strong></div>
              <div class="kv-row"><span>Người được bảo hiểm</span><strong>${esc(c.passengerName)}</strong></div>
              <div class="kv-row"><span>Quyền lợi yêu cầu</span><strong>${esc(c.benefitName)}</strong></div>
              <div class="kv-row"><span>Ngày xảy ra sự kiện</span><strong>${esc(c.incidentDate)}</strong></div>
              <div class="kv-row"><span>Địa điểm</span><strong>${esc(c.incidentLocation)}</strong></div>
              <div class="kv-row"><span>Số tiền ước tính</span><strong>${esc(c.estimatedAmount || 'Theo hạn mức GCNBH')}</strong></div>
              <div class="kv-row"><span>Tài khoản nhận tiền</span><strong>${esc(c.bankAccountName)} · ${esc(c.bankAccountNo)}</strong></div>
              <div class="kv-row"><span>Ngân hàng</span><strong>${esc(c.bankName)}</strong></div>
            </div>
            <p class="card-foot-note" style="margin-top:12px"><strong>Mô tả:</strong> ${esc(c.description)}</p>
          </section>

          <div style="display:flex;flex-direction:column;gap:16px">
            <section class="section-card">
              <h3>Chứng từ đã nộp (${c.files.length})</h3>
              <div class="uploaded-files" style="margin-top:0">
                ${c.files
                  .map(
                    (f) => `
                  <div class="uploaded-chip">
                    <span class="uploaded-chip-name"><strong>${esc(f.slot)}:</strong> ${esc(f.name)}</span>
                    <span class="card-foot-note">${esc(f.size)}</span>
                  </div>
                `
                  )
                  .join('')}
              </div>
              ${
                c.status === 'processing'
                  ? `
                <div style="margin-top:12px">
                  <label class="upload-trigger">
                    <span>&#8679; Bổ sung chứng từ</span>
                    <input type="file" multiple data-supplement-claim="${esc(c.id)}" />
                  </label>
                </div>
              `
                  : ''
              }
            </section>

            <section class="section-card">
              <h3>Lịch sử xử lý</h3>
              <ul class="timeline-list">
                ${c.timeline
                  .map(
                    (t) => `
                  <li class="timeline-item">
                    <span class="timeline-dot"></span>
                    <div>
                      <div class="timeline-time">${esc(t.time)}</div>
                      <div>${esc(t.text)}</div>
                    </div>
                  </li>
                `
                  )
                  .join('')}
              </ul>
              ${
                c.status !== 'closed'
                  ? `
                <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--divider)">
                  <button type="button" class="btn btn-soft btn-sm" data-advance-claim="${esc(c.id)}">Mô phỏng chuyển bước xử lý tiếp theo (Demo)</button>
                </div>
              `
                  : ''
              }
            </section>
          </div>
        </div>
      </main>
    `;
  }

  /* ========================================================================
     Master Render
     ======================================================================== */
  function render() {
    syncHeader();
    let html = '';
    if (!state.loggedInEmail || state.view === 'auth') {
      html = renderAuthView();
    } else if (state.view === 'policies') {
      html = renderPoliciesView();
    } else if (state.view === 'policy-detail') {
      html = renderPolicyDetailView();
    } else if (state.view === 'new-claim') {
      html = renderNewClaimView();
    } else if (state.view === 'claim-success') {
      html = renderClaimSuccessView();
    } else if (state.view === 'claims') {
      html = renderClaimsView();
    } else if (state.view === 'claim-detail') {
      html = renderClaimDetailView();
    }
    rootEl.innerHTML = html;
    window.scrollTo(0, 0);
  }

  /* ========================================================================
     Wizard Helpers
     ======================================================================== */
  function syncWizardFormFromDom() {
    const form = document.getElementById('claim-submit-form');
    if (!form) return;
    const fd = new FormData(form);
    state.wizardForm.incidentDate = String(fd.get('incidentDate') || '');
    state.wizardForm.incidentLocation = String(fd.get('incidentLocation') || '');
    state.wizardForm.estimatedAmount = String(fd.get('estimatedAmount') || '');
    state.wizardForm.description = String(fd.get('description') || '');
    state.wizardForm.bankAccountName = String(fd.get('bankAccountName') || '');
    state.wizardForm.bankAccountNo = String(fd.get('bankAccountNo') || '');
    state.wizardForm.bankName = String(fd.get('bankName') || '');
    state.wizardForm.phone = String(fd.get('phone') || '');
    state.wizardForm.email = String(fd.get('email') || '');
    state.wizardForm.commit1 = form.querySelector('[name="commit1"]').checked;
    state.wizardForm.commit2 = form.querySelector('[name="commit2"]').checked;
    state.wizardForm.commit3 = form.querySelector('[name="commit3"]').checked;
  }

  function startClaimForPolicy(policyId) {
    const p = getPolicyById(policyId);
    state.selectedPolicyId = p.id;
    state.wizardStep = 1;
    state.wizardBenefitId = p.tripType === 'oneway' ? 'trip_delay' : 'medical';
    state.wizardFiles = {};
    state.wizardError = '';
    const pax = p.passengers[Math.min(state.selectedPassengerIdx, p.passengers.length - 1)];
    state.wizardForm = {
      incidentDate: p.startDate,
      incidentLocation: p.destination === 'Toàn cầu' ? '' : p.destination,
      estimatedAmount: '',
      description: '',
      bankAccountName: pax.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toUpperCase(),
      bankAccountNo: '',
      bankName: 'Vietcombank (Ngân hàng TMCP Ngoại thương Việt Nam)',
      phone: '',
      email: state.loggedInEmail,
      commit1: false,
      commit2: false,
      commit3: false
    };
    state.view = 'new-claim';
    render();
  }

  /* ========================================================================
     Event Delegation
     ======================================================================== */
  document.addEventListener('click', function (e) {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      state.view = navBtn.getAttribute('data-nav');
      closeModal();
      render();
      return;
    }

    const openPol = e.target.closest('[data-open-policy]');
    if (openPol) {
      state.selectedPolicyId = openPol.getAttribute('data-open-policy');
      state.selectedPassengerIdx = 0;
      state.view = 'policy-detail';
      render();
      return;
    }

    const startClaim = e.target.closest('[data-start-claim]');
    if (startClaim) {
      startClaimForPolicy(startClaim.getAttribute('data-start-claim'));
      return;
    }

    const openClaim = e.target.closest('[data-open-claim]');
    if (openClaim) {
      state.selectedClaimId = openClaim.getAttribute('data-open-claim');
      state.view = 'claim-detail';
      render();
      return;
    }

    const selectPax = e.target.closest('[data-select-pax]');
    if (selectPax) {
      state.selectedPassengerIdx = Number(selectPax.getAttribute('data-select-pax')) || 0;
      render();
      return;
    }

    const polFilter = e.target.closest('[data-policy-filter]');
    if (polFilter) {
      state.policyFilter = polFilter.getAttribute('data-policy-filter');
      render();
      return;
    }

    const claimFilter = e.target.closest('[data-claim-filter]');
    if (claimFilter) {
      state.claimFilter = claimFilter.getAttribute('data-claim-filter');
      render();
      return;
    }

    const delFile = e.target.closest('[data-del-file]');
    if (delFile) {
      syncWizardFormFromDom();
      const slotId = delFile.getAttribute('data-del-file');
      const idx = Number(delFile.getAttribute('data-del-idx'));
      if (state.wizardFiles[slotId]) {
        state.wizardFiles[slotId].splice(idx, 1);
      }
      render();
      return;
    }

    const advClaim = e.target.closest('[data-advance-claim]');
    if (advClaim) {
      const id = advClaim.getAttribute('data-advance-claim');
      const c = state.claims.find((x) => x.id === id);
      if (c) {
        if (c.status === 'processing') {
          c.status = 'paying';
          c.statusLabel = 'Đang xử lý thanh toán tiền bồi thường';
          c.timeline.push({ time: nowFormatted(), text: 'Hồ sơ đã được Bảo hiểm PVI phê duyệt và chuyển sang bước thanh toán.' });
          showToast('Đã chuyển trạng thái sang “Đang xử lý thanh toán”.');
        } else if (c.status === 'paying') {
          c.status = 'closed';
          c.statusLabel = 'Hoàn tất · Đóng';
          c.timeline.push({ time: nowFormatted(), text: 'Tiền bồi thường đã chuyển khoản thành công về tài khoản thụ hưởng. Hồ sơ hoàn tất.' });
          showToast('Đã chuyển trạng thái sang “Hoàn tất · Đóng”.');
        }
        savePersisted();
        render();
      }
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.getAttribute('data-action');
      if (action === 'back-to-email') {
        state.authStep = 'email';
        clearInterval(state.otpTimerId);
        render();
      } else if (action === 'resend-otp') {
        startOtpTimer();
        showToast(`Đã gửi lại mã OTP (${DEMO_OTP}) tới ${state.pendingEmail}`);
      } else if (action === 'fill-demo-otp') {
        const inputs = document.querySelectorAll('.otp-input');
        DEMO_OTP.split('').forEach((digit, idx) => {
          if (inputs[idx]) inputs[idx].value = digit;
        });
        if (inputs[5]) inputs[5].focus();
      } else if (action === 'wizard-next') {
        state.wizardStep = 2;
        state.wizardError = '';
        render();
      } else if (action === 'wizard-back') {
        syncWizardFormFromDom();
        state.wizardStep = 1;
        state.wizardError = '';
        render();
      } else if (action === 'attach-demo-files') {
        syncWizardFormFromDom();
        const b = getBenefitById(state.wizardBenefitId);
        b.uploadSlots.forEach((slot, i) => {
          if (slot.required || i === 0) {
            state.wizardFiles[slot.id] = [{ name: `${slot.id}_mau_PVI_GoTrip.pdf`, size: '520 KB' }];
          }
        });
        state.wizardError = '';
        render();
        showToast('Đã đính kèm bộ chứng từ mẫu cho quyền lợi đã chọn.');
      } else if (action === 'open-support') {
        openModal(`
          <h3>Tổng đài &amp; Hỗ trợ PVI GoTrip</h3>
          <div class="kv-list" style="margin-bottom:16px">
            <div class="kv-row"><span>Hotline hỗ trợ</span><strong><a href="tel:+84915482898">091 548 2898</a></strong></div>
            <div class="kv-row"><span>Văn phòng TP.HCM</span><strong><a href="tel:+842838246421">028 3824 6421</a></strong></div>
            <div class="kv-row"><span>Về đơn bảo hiểm</span><strong><a href="mailto:hnh.support@pvi.com.vn">hnh.support@pvi.com.vn</a></strong></div>
            <div class="kv-row"><span>Về hồ sơ bồi thường</span><strong><a href="mailto:claim.vn@iglooinsure.com">claim.vn@iglooinsure.com</a></strong></div>
          </div>
          <p class="card-foot-note" style="margin:0 0 16px">Với trường hợp cần bảo lãnh viện phí nội trú dự kiến &gt; 2.000 USD / 50.000.000 VNĐ, vui lòng gọi ngay Công ty cứu trợ ghi trên Giấy chứng nhận bảo hiểm.</p>
          <div style="display:flex;justify-content:flex-end">
            <button type="button" class="btn btn-accent btn-sm" data-action="close-modal">Đóng</button>
          </div>
        `);
      } else if (action === 'open-notifs') {
        const dot = document.getElementById('notif-dot');
        if (dot) dot.classList.add('is-hidden');
        openModal(`
          <h3>Thông báo gần đây</h3>
          <ul class="timeline-list" style="margin-bottom:16px">
            <li class="timeline-item"><span class="timeline-dot"></span><div><div class="timeline-time">Hồ sơ ${esc(state.claims[0] ? state.claims[0].id : 'PVI-GT')}</div><div>Cập nhật trạng thái: <strong>${esc(state.claims[0] ? state.claims[0].statusLabel : 'Đang xử lý')}</strong>.</div></div></li>
            <li class="timeline-item"><span class="timeline-dot"></span><div><div class="timeline-time">Nhắc nhở quy tắc</div><div>Thời hạn thông báo sự cố là 30 ngày; thời hạn gửi đầy đủ hồ sơ là 01 năm kể từ ngày xảy ra sự kiện.</div></div></li>
          </ul>
          <div style="display:flex;justify-content:flex-end">
            <button type="button" class="btn btn-accent btn-sm" data-action="close-modal">Đóng</button>
          </div>
        `);
      } else if (action === 'open-account') {
        openModal(`
          <h3>Tài khoản Cổng bồi thường</h3>
          <div class="kv-list" style="margin-bottom:16px">
            <div class="kv-row"><span>Email đăng nhập</span><strong>${esc(state.loggedInEmail)}</strong></div>
            <div class="kv-row"><span>Hợp đồng liên kết</span><strong>${state.policies.length} hợp đồng</strong></div>
            <div class="kv-row"><span>Hồ sơ bồi thường</span><strong>${state.claims.length} hồ sơ</strong></div>
          </div>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px">
            <button type="button" class="btn btn-outline btn-sm" data-action="reset-demo">Khôi phục dữ liệu mẫu</button>
            <div style="display:flex;gap:8px">
              <button type="button" class="btn btn-soft btn-sm" data-action="logout">Đăng xuất</button>
              <button type="button" class="btn btn-accent btn-sm" data-action="close-modal">Đóng</button>
            </div>
          </div>
        `);
      } else if (action === 'logout') {
        state.loggedInEmail = '';
        state.authStep = 'email';
        state.view = 'auth';
        savePersisted();
        closeModal();
        render();
      } else if (action === 'reset-demo') {
        state.claims = DEFAULT_CLAIMS.map((c) => ({ ...c, files: [...c.files], timeline: [...c.timeline] }));
        savePersisted();
        closeModal();
        render();
        showToast('Đã khôi phục dữ liệu mẫu ban đầu.');
      } else if (action === 'close-modal') {
        closeModal();
      }
      return;
    }

    if (e.target === modalEl) {
      closeModal();
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target && e.target.name === 'claim-benefit') {
      state.wizardBenefitId = e.target.value;
      state.wizardFiles = {};
      document.querySelectorAll('.radio-card').forEach((card) => {
        const inp = card.querySelector('input[type="radio"]');
        card.classList.toggle('is-selected', Boolean(inp && inp.checked));
      });
      return;
    }

    const uploadInp = e.target.closest('[data-upload-slot]');
    if (uploadInp && uploadInp.files && uploadInp.files.length) {
      syncWizardFormFromDom();
      const slotId = uploadInp.getAttribute('data-upload-slot');
      if (!state.wizardFiles[slotId]) state.wizardFiles[slotId] = [];
      Array.from(uploadInp.files).forEach((file) => {
        state.wizardFiles[slotId].push({ name: file.name, size: formatBytes(file.size) });
      });
      state.wizardError = '';
      render();
      return;
    }

    const suppInp = e.target.closest('[data-supplement-claim]');
    if (suppInp && suppInp.files && suppInp.files.length) {
      const claimId = suppInp.getAttribute('data-supplement-claim');
      const c = state.claims.find((x) => x.id === claimId);
      if (c) {
        Array.from(suppInp.files).forEach((file) => {
          c.files.push({ slot: 'Chứng từ bổ sung', name: file.name, size: formatBytes(file.size) });
        });
        c.timeline.push({ time: nowFormatted(), text: `Khách hàng đã bổ sung thêm ${suppInp.files.length} tệp chứng từ.` });
        savePersisted();
        render();
        showToast('Đã tải lên chứng từ bổ sung.');
      }
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target.id === 'policy-search') {
      state.policyQuery = e.target.value;
      render();
      const inp = document.getElementById('policy-search');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
      return;
    }

    if (e.target.id === 'claim-search') {
      state.claimQuery = e.target.value;
      render();
      const inp = document.getElementById('claim-search');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
      return;
    }

    if (e.target.classList && e.target.classList.contains('otp-input')) {
      const val = e.target.value.replace(/\D/g, '').slice(-1);
      e.target.value = val;
      const idx = Number(e.target.getAttribute('data-otp-idx'));
      if (val && idx < 5) {
        const next = document.querySelector(`.otp-input[data-otp-idx="${idx + 1}"]`);
        if (next) next.focus();
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      return;
    }
    if (e.key === 'Backspace' && e.target.classList && e.target.classList.contains('otp-input') && !e.target.value) {
      const idx = Number(e.target.getAttribute('data-otp-idx'));
      if (idx > 0) {
        const prev = document.querySelector(`.otp-input[data-otp-idx="${idx - 1}"]`);
        if (prev) prev.focus();
      }
    }
  });

  document.addEventListener('paste', function (e) {
    if (!e.target.classList || !e.target.classList.contains('otp-input')) return;
    const text = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 6);
    if (!text) return;
    e.preventDefault();
    const inputs = document.querySelectorAll('.otp-input');
    text.split('').forEach((digit, idx) => {
      if (inputs[idx]) inputs[idx].value = digit;
    });
    const last = inputs[Math.min(text.length, 5)];
    if (last) last.focus();
  });

  document.addEventListener('submit', function (e) {
    if (e.target.id === 'login-email-form') {
      e.preventDefault();
      const inp = document.getElementById('login-email-input');
      const err = document.getElementById('login-email-err');
      const val = (inp.value || '').trim();
      if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        err.textContent = 'Vui lòng nhập địa chỉ email hợp lệ.';
        err.classList.remove('is-hidden');
        inp.focus();
        return;
      }
      state.pendingEmail = val;
      state.authStep = 'otp';
      render();
      startOtpTimer();
      const firstOtp = document.querySelector('.otp-input[data-otp-idx="0"]');
      if (firstOtp) firstOtp.focus();
      showToast(`Đã gửi mã OTP mô phỏng (${DEMO_OTP}) tới ${val}`);
      return;
    }

    if (e.target.id === 'login-otp-form') {
      e.preventDefault();
      const inputs = Array.from(document.querySelectorAll('.otp-input'));
      const code = inputs.map((i) => i.value.trim()).join('');
      const err = document.getElementById('login-otp-err');
      if (code.length < 6) {
        err.textContent = 'Vui lòng nhập đủ 6 chữ số mã OTP.';
        err.classList.remove('is-hidden');
        return;
      }
      clearInterval(state.otpTimerId);
      state.loggedInEmail = state.pendingEmail;
      state.view = 'policies';
      savePersisted();
      render();
      showToast('Đăng nhập thành công vào Cổng bồi thường PVI GoTrip.');
      return;
    }

    if (e.target.id === 'claim-submit-form') {
      e.preventDefault();
      syncWizardFormFromDom();
      const f = state.wizardForm;
      const b = getBenefitById(state.wizardBenefitId);

      if (!f.incidentDate || !f.incidentLocation.trim() || !f.description.trim()) {
        state.wizardError = 'Vui lòng điền đầy đủ Ngày xảy ra sự kiện, Địa điểm và Diễn biến sự việc.';
        render();
        return;
      }
      if (!f.bankAccountName.trim() || !f.bankAccountNo.trim() || !f.bankName.trim() || !f.phone.trim() || !f.email.trim()) {
        state.wizardError = 'Vui lòng điền đầy đủ thông tin tài khoản nhận tiền, số điện thoại và email.';
        render();
        return;
      }

      const missingSlots = b.uploadSlots.filter((s) => s.required && !(state.wizardFiles[s.id] && state.wizardFiles[s.id].length));
      if (missingSlots.length) {
        state.wizardError = `Vui lòng tải lên đủ chứng từ bắt buộc (còn thiếu: ${missingSlots.map((s) => s.title).join(', ')}). Hoặc bấm “Đính kèm bộ chứng từ mẫu (Demo)” để thử nhanh.`;
        render();
        return;
      }

      if (!f.commit1 || !f.commit2 || !f.commit3) {
        state.wizardError = 'Vui lòng tích xác nhận đủ cả 3 cam kết trước khi gửi hồ sơ.';
        render();
        return;
      }

      const p = getPolicyById(state.selectedPolicyId);
      const pax = p.passengers[Math.min(state.selectedPassengerIdx, p.passengers.length - 1)];
      const flatFiles = [];
      b.uploadSlots.forEach((slot) => {
        (state.wizardFiles[slot.id] || []).forEach((file) => {
          flatFiles.push({ slot: slot.title, name: file.name, size: file.size });
        });
      });

      const newClaim = {
        id: generateClaimCode(),
        policyId: p.id,
        passengerName: pax.name,
        benefitId: b.id,
        benefitName: b.name,
        status: 'processing',
        statusLabel: 'Đang xử lý',
        incidentDate: f.incidentDate,
        incidentLocation: f.incidentLocation.trim(),
        estimatedAmount: f.estimatedAmount.trim() || 'Theo hạn mức GCNBH',
        description: f.description.trim(),
        submittedAt: nowFormatted(),
        bankAccountName: f.bankAccountName.trim().toUpperCase(),
        bankAccountNo: f.bankAccountNo.trim(),
        bankName: f.bankName.trim(),
        phone: f.phone.trim(),
        email: f.email.trim(),
        files: flatFiles,
        timeline: [
          { time: nowFormatted(), text: 'Khách hàng gửi hồ sơ yêu cầu bồi thường trực tuyến thành công.' },
          { time: nowFormatted(), text: 'Hồ sơ đã chuyển tới bộ phận thẩm định Bảo hiểm PVI.' }
        ]
      };

      state.claims.unshift(newClaim);
      state.lastCreatedClaimId = newClaim.id;
      state.selectedClaimId = newClaim.id;
      state.wizardError = '';
      state.view = 'claim-success';
      savePersisted();
      render();
    }
  });

  /* Bootstrap */
  render();
})();
