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
 * GỬI HỒ SƠ ONLINE (thêm 09/12/2026): dán mã mới, chọn hàm "setupHoso", bấm Chạy, cấp thêm quyền Google Drive,
 *   rồi Triển khai > Quản lý triển khai > Sửa > Phiên bản mới. Xem docs/google-sheet/README.md mục 5.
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
  'Trạng thái xử lý',
  'Link hồ sơ'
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

// --- Hồ sơ đính kèm (09/12/2026): tệp lưu vào Google Drive, link thư mục ghi vào cột cuối của dòng đăng ký ---
var HOSO_ROOT_NAME = 'Hồ sơ đăng ký online';   // chỉ dùng khi chưa đặt HOSO_FOLDER_ID: tự tạo thư mục này trong Drive
var HOSO_MAX_BODY_LENGTH = 30000000;           // ký tự JSON (tệp mã hóa base64), khoảng 22MB tệp gốc
var HOSO_MAX_FILES = 15;                       // mỗi đợt gửi (website chia cả bộ tối đa 60 tệp / 100MB thành các đợt)
var HOSO_EXT = { jpg: 1, jpeg: 1, png: 1, webp: 1, pdf: 1, doc: 1, docx: 1 };

/** Kiểm tra dịch vụ còn hoạt động (mở URL /exec trên trình duyệt). */
function doGet() {
  return json_({ ok: true, service: 'vworld-register' });
}

/** Nhận dữ liệu đăng ký từ website. */
function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) || '';
    if (raw.length > HOSO_MAX_BODY_LENGTH) {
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
    // Phần chữ ngắn; chỉ trường `files` (hồ sơ đính kèm, base64) mới được dài.
    if (raw.length > MAX_BODY_LENGTH && !(data.files && data.files.length)) {
      return json_({ ok: false, error: 'too_large' });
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

    // Đợt tệp gửi trước (cả bộ hồ sơ lớn được website chia thành nhiều đợt): chỉ lưu tệp, chưa ghi dòng Sheet.
    if (data.step === 'files') {
      return saveFilesStep_(data);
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

    // Hồ sơ đính kèm (nếu có): kiểm tra đuôi tệp trước khi ghi bất cứ thứ gì.
    var files = (data.files && data.files.length) ? data.files : [];
    var uploadId = cleanId_(data.uploadId);
    if (!filesValid_(files)) {
      return json_({ ok: false, error: 'bad_file' });
    }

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
      'Mới',
      ''
    ];

    var lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      if (files.length || uploadId) {
        // Có uploadId: gom vào thư mục đã tạo ở các đợt trước (nếu hết hạn nhớ đệm thì tạo thư mục mới).
        row[HEADERS.length - 1] = saveFiles_(clean.hoTen, clean.soDienThoai, files, uploadId);
      }
      var sheet = getSheet_();
      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }

    return json_({ ok: true });
  } catch (error) {
    // Ghi lỗi vào nhật ký Thực thi (Executions) của Apps Script để dễ tìm nguyên nhân (không có dữ liệu người dùng).
    console.error('doPost lỗi: ' + (error && error.message ? error.message : error));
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

// ---------- Hồ sơ đính kèm ----------

/** Kiểm tra danh sách tệp website gửi lên (số lượng, đuôi, có dữ liệu). */
function filesValid_(files) {
  if (files.length > HOSO_MAX_FILES) {
    return false;
  }
  for (var k = 0; k < files.length; k++) {
    var f = files[k] || {};
    var ext = String(f.name || '').split('.').pop().toLowerCase();
    if (!HOSO_EXT[ext] || typeof f.data !== 'string' || !f.data) {
      return false;
    }
  }
  return true;
}

function cleanId_(value) {
  var id = String(value || '');
  return /^[a-f0-9-]{16,40}$/.test(id) ? id : '';
}

/** Đợt tệp gửi trước: lưu vào thư mục của phiên tải (uploadId), chưa ghi Sheet. */
function saveFilesStep_(data) {
  var name = cleanText_(data.hoTen, 100);
  var phone = normalizePhone_(cleanText_(data.soDienThoai, 20));
  var uploadId = cleanId_(data.uploadId);
  var files = (data.files && data.files.length) ? data.files : [];
  if (!name || !phone || !uploadId || !files.length || !filesValid_(files)) {
    return json_({ ok: false, error: 'bad_file' });
  }
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    saveFiles_(name, phone, files, uploadId);
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

/**
 * Lưu các tệp vào thư mục Drive riêng của học viên và trả về link thư mục (ghi vào cột "Link hồ sơ").
 * Cùng uploadId thì dùng chung một thư mục (nhớ trong CacheService 6 giờ). Tên tệp có thể kèm thư mục con.
 */
function saveFiles_(name, phone, files, uploadId) {
  var cache = CacheService.getScriptCache();
  var folder = null;
  if (uploadId) {
    var known = cache.get('up_' + uploadId);
    if (known) {
      try {
        folder = DriveApp.getFolderById(known);
      } catch (err) {
        folder = null;
      }
    }
  }
  if (!folder) {
    var stamp = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyyMMdd-HHmmss');
    folder = getHosoRoot_().createFolder(stamp + '_' + folderSafe_(name) + '_' + phone);
    if (uploadId) {
      cache.put('up_' + uploadId, folder.getId(), 21600);
    }
  }
  for (var i = 0; i < files.length; i++) {
    var file = files[i];
    // Tên có thể kèm thư mục con (cả bộ thư mục): "Thu muc/con/tep.pdf" => dựng lại thư mục con.
    var parts = String(file.name).split('/');
    var target = folder;
    for (var j = 0; j < parts.length - 1 && j < 4; j++) {
      var sub = folderSafe_(parts[j]);
      var it = target.getFoldersByName(sub);
      target = it.hasNext() ? it.next() : target.createFolder(sub);
    }
    var blob = Utilities.newBlob(Utilities.base64Decode(file.data), String(file.mime || 'application/octet-stream'), folderSafe_(parts[parts.length - 1]));
    target.createFile(blob);
  }
  return folder.getUrl();
}

/**
 * Chạy một lần sau khi dán mã mới: kiểm tra thư mục gốc và xin quyền Google Drive.
 * Muốn lưu vào thư mục có sẵn: Cài đặt dự án > Thuộc tính tập lệnh > thêm HOSO_FOLDER_ID = đoạn mã sau
 * ".../folders/" trong link thư mục. Không đặt thì tự tạo thư mục "Hồ sơ đăng ký online" ở Drive của tài khoản chạy script.
 */
function setupHoso() {
  var root = getHosoRoot_();
  getSheet_();
  Logger.log('Thư mục gốc hồ sơ: ' + root.getUrl());
  return root.getUrl();
}

function getHosoRoot_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('HOSO_FOLDER_ID');
  if (id) {
    return DriveApp.getFolderById(id);
  }
  var folder = DriveApp.createFolder(HOSO_ROOT_NAME);
  props.setProperty('HOSO_FOLDER_ID', folder.getId());
  return folder;
}

/** Tên thư mục/tệp an toàn trên Drive. */
function folderSafe_(text) {
  return String(text).replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, ' ').trim().substring(0, 80) || 'tep';
}

// ---------- Hàm hỗ trợ ----------

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() > 0 && sheet.getRange(1, HEADERS.length).getValue() === '') {
    // Trang tính tạo từ bản cũ: thêm tiêu đề cột "Link hồ sơ" ở cuối.
    sheet.getRange(1, HEADERS.length).setValue(HEADERS[HEADERS.length - 1])
      .setFontWeight('bold').setBackground('#0B45A8').setFontColor('#FFFFFF');
    sheet.setColumnWidth(HEADERS.length, 320);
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
    var widths = [150, 180, 80, 120, 260, 120, 180, 180, 140, 220, 200, 160, 120, 320];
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
