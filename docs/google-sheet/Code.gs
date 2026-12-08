/**
 * V World Group - Nhận đăng ký tư vấn từ website và lưu vào Google Sheet.
 *
 * CÁCH DÙNG (làm một lần):
 * 1. Tạo Google Sheet mới (ví dụ: "Đăng ký tư vấn V World").
 * 2. Trong Sheet: Tiện ích mở rộng (Extensions) > Apps Script. Xóa code mẫu, dán toàn bộ file này vào.
 * 3. Bấm Lưu, chọn hàm "setup" ở thanh trên rồi bấm Chạy (Run). Cho phép quyền khi Google hỏi.
 *    Hàm này tạo sẵn trang tính "Đăng ký" và dòng tiêu đề.
 * 4. (Tùy chọn, có thể bỏ qua) Cài đặt dự án (biểu tượng bánh răng) > Thuộc tính tập lệnh (Script properties)
 *    > Thêm thuộc tính: tên SECRET, giá trị là một chuỗi ngẫu nhiên dài do bạn tự đặt.
 *    Nếu đặt SECRET thì website phải gửi đúng chuỗi này mới được ghi vào Sheet.
 *    Nếu không đặt, URL ứng dụng web (rất dài, khó đoán) chính là "chìa khóa" nên không đưa URL lên chỗ công khai.
 * 5. Triển khai (Deploy) > Triển khai mới (New deployment) > loại "Ứng dụng web" (Web app):
 *      - Thực thi dưới tên: Tôi (Me)
 *      - Ai có quyền truy cập: Bất kỳ ai (Anyone)
 *    Bấm Triển khai, copy "URL ứng dụng web" (kết thúc bằng /exec) rồi gửi cho người cài đặt website.
 * 6. Thử nghiệm: chọn hàm "testSubmit", bấm Chạy, kiểm tra Sheet có thêm 1 dòng thử.
 *
 * LƯU Ý:
 * - Mỗi lần sửa code phải Triển khai > Quản lý triển khai > Sửa > Phiên bản mới thì thay đổi mới có hiệu lực.
 * - Dữ liệu có thông tin cá nhân của học sinh và phụ huynh: chỉ chia sẻ Sheet cho nhân sự công ty,
 *   KHÔNG đặt Sheet ở chế độ công khai.
 */

var SHEET_NAME = 'Đăng ký';

var HEADERS = [
  'Thời gian',
  'Họ và tên',
  'Giới tính',
  'Ngày tháng năm sinh',
  'Địa chỉ',
  'Số điện thoại',
  'Trường THPT',
  'Họ và tên bố hoặc mẹ',
  'Số điện thoại bố hoặc mẹ',
  'Đăng ký trường Cao đẳng',
  'Đăng ký ngành',
  'Trang gửi',
  'Trạng thái xử lý'
];

// Khóa dữ liệu website gửi lên và độ dài tối đa của từng trường.
var FIELDS = [
  { key: 'hoTen', max: 100 },
  { key: 'gioiTinh', max: 20 },
  { key: 'ngaySinh', max: 20 },
  { key: 'diaChi', max: 250 },
  { key: 'soDienThoai', max: 20 },
  { key: 'truongThpt', max: 150 },
  { key: 'tenPhuHuynh', max: 100 },
  { key: 'sdtPhuHuynh', max: 20 },
  { key: 'truongCaoDang', max: 150 },
  { key: 'nganh', max: 150 },
  { key: 'trang', max: 200 }
];

var MAX_BODY_LENGTH = 10000;

/** Kiểm tra dịch vụ còn hoạt động (mở URL /exec trên trình duyệt). */
function doGet() {
  return json_({ ok: true, service: 'vworld-register' });
}

/** Nhận dữ liệu đăng ký từ website. */
function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) || '';
    if (raw.length > MAX_BODY_LENGTH) {
      return json_({ ok: false, error: 'too_large' });
    }

    var data;
    try {
      data = JSON.parse(raw);
    } catch (err) {
      data = (e && e.parameter) || {};
    }
    if (!data || typeof data !== 'object') {
      return json_({ ok: false, error: 'invalid' });
    }

    // Khóa bí mật (nếu có đặt SECRET trong Thuộc tính tập lệnh).
    var secret = PropertiesService.getScriptProperties().getProperty('SECRET');
    if (secret && String(data.secret || '') !== secret) {
      return json_({ ok: false, error: 'unauthorized' });
    }

    // Ô bẫy chống spam: người thật không điền, bot thường điền.
    if (data.website) {
      return json_({ ok: true });
    }

    var clean = {};
    for (var i = 0; i < FIELDS.length; i++) {
      clean[FIELDS[i].key] = cleanText_(data[FIELDS[i].key], FIELDS[i].max);
    }

    var phone = normalizePhone_(clean.soDienThoai);
    if (!clean.hoTen || !phone) {
      return json_({ ok: false, error: 'missing_required' });
    }
    clean.soDienThoai = phone;
    clean.sdtPhuHuynh = normalizePhone_(clean.sdtPhuHuynh) || clean.sdtPhuHuynh;

    var row = [
      Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss'),
      clean.hoTen,
      clean.gioiTinh,
      clean.ngaySinh,
      clean.diaChi,
      clean.soDienThoai,
      clean.truongThpt,
      clean.tenPhuHuynh,
      clean.sdtPhuHuynh,
      clean.truongCaoDang,
      clean.nganh,
      clean.trang,
      'Mới'
    ];

    var lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      var sheet = getSheet_();
      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }

    return json_({ ok: true });
  } catch (error) {
    return json_({ ok: false, error: 'server_error' });
  }
}

/** Chạy một lần để tạo trang tính và dòng tiêu đề. */
function setup() {
  var sheet = getSheet_();
  SpreadsheetApp.flush();
  return sheet.getName();
}

/** Chạy thử: thêm một dòng mẫu để kiểm tra. */
function testSubmit() {
  var fake = {
    postData: {
      contents: JSON.stringify({
        hoTen: 'Nguyễn Văn Thử Nghiệm',
        gioiTinh: 'Nam',
        ngaySinh: '01/01/2008',
        diaChi: 'Bắc Ninh',
        soDienThoai: '0900000000',
        truongThpt: 'THPT Thử Nghiệm',
        tenPhuHuynh: 'Nguyễn Thị Thử',
        sdtPhuHuynh: '0911111111',
        truongCaoDang: 'Cần tư vấn thêm',
        nganh: 'Điện công nghiệp',
        trang: '/lien-he (dòng thử, có thể xóa)'
      })
    }
  };
  var result = doPost(fake);
  Logger.log(result.getContent());
}

// ---------- Hàm hỗ trợ ----------

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#0B45A8')
      .setFontColor('#FFFFFF')
      .setWrap(true)
      .setVerticalAlignment('middle');
    sheet.setFrozenRows(1);
    // Đặt toàn bộ cột là dạng văn bản để giữ số 0 đầu của số điện thoại và ngày sinh.
    sheet.getRange(1, 1, sheet.getMaxRows(), HEADERS.length).setNumberFormat('@');
    var widths = [150, 180, 80, 120, 260, 120, 180, 180, 140, 220, 200, 160, 120];
    for (var i = 0; i < widths.length; i++) {
      sheet.setColumnWidth(i + 1, widths[i]);
    }
  }
  return sheet;
}

/** Làm sạch chuỗi: bỏ ký tự điều khiển, cắt độ dài, chặn công thức độc hại trong Sheet. */
function cleanText_(value, max) {
  var text = value === undefined || value === null ? '' : String(value);
  text = text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/\s+/g, ' ').trim();
  if (text.length > max) {
    text = text.substring(0, max);
  }
  // Chuỗi bắt đầu bằng = + - @ có thể bị Sheet hiểu là công thức: thêm khoảng trắng đầu.
  if (/^[=+\-@]/.test(text)) {
    text = ' ' + text;
  }
  return text;
}

/** Chuẩn hóa số điện thoại: bỏ khoảng trắng, dấu chấm, gạch; chỉ nhận 8-15 chữ số, có thể có + đầu. */
function normalizePhone_(value) {
  var text = String(value || '').replace(/[\s.\-()]/g, '');
  if (/^\+?\d{8,15}$/.test(text)) {
    return text;
  }
  return '';
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
