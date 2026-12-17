// KÊNH PHẢN HỒI - TRƯỜNG TH&THCS VĨNH GIA 2 - phần máy chủ chạy trên Google (miễn phí)
// Dán vào Google Sheet > Tiện ích mở rộng > Apps Script. Xem HUONG-DAN.md.
const CFG = { NOTIFY_EMAIL: "hyn183995@gmail.com,huynhtridungvp@gmail.com", FOLDER: "Kênh phản hồi - Hình ảnh", BACKUP: "Kênh phản hồi - Sao lưu", TTL: 6 * 3600 };
const ST = ["Đã tiếp nhận","Đang phân loại","Đã chuyển phụ trách","Đang xử lý","Chờ bổ sung thông tin","Đã có kết quả phản hồi","Đã hoàn thành","Không thuộc thẩm quyền"];
const SH = { cases: "Hồ sơ", ev: "Lịch sử", staff: "Cán bộ", groups: "Nhóm nội dung" };
const CH = ["id","code","created_at","kind","audience","anonymous","sender_name","phone","email","unit","group_id","title","content","place_time","level","alert","status","assignee","due_at","result","published","images","updated_at"];
const SC = ["id","full_name","username","role","active","new_pass","salt","hash"];
const GH = ["id","name","audience","sla_days"];
const EH = ["case_id","at","actor","action","note"];
const ALERT_GROUPS = ["hs_baoluc","hs_tamly","hs_antoan","hs_mang"];
const MORE = [["hs_mang","An toàn trên không gian mạng","Học sinh",2],["hs_hoatdong","Hoạt động Đoàn, Đội, câu lạc bộ","Học sinh",7],["hs_chinhsach","Chế độ chính sách, hoàn cảnh khó khăn","Học sinh",7],["hs_csvc","Lớp học, nhà vệ sinh, nước uống","Học sinh",7],["ph_thuchi","Các khoản thu, chi","Cha mẹ học sinh",7],["ph_antoan","An toàn, đưa đón học sinh","Cha mẹ học sinh",3],["ph_ungxu","Ứng xử của cán bộ, giáo viên, nhân viên","Cha mẹ học sinh",5],["ph_thutuc","Thủ tục học vụ, chuyển trường, hồ sơ","Cha mẹ học sinh",5],["vc_chedo","Chế độ, chính sách, phúc lợi","Viên chức, người lao động",10],["vc_chuyenmon","Phân công chuyên môn, thời khóa biểu","Viên chức, người lao động",7],["vc_thidua","Thi đua, khen thưởng","Viên chức, người lao động",10],["vc_cds","Công nghệ thông tin, chuyển đổi số","Viên chức, người lao động",10],["vc_danchu","Thực hiện dân chủ, công khai","Viên chức, người lao động",10],["nd_moitruong","Vệ sinh môi trường quanh trường","Người dân",7],["khen","Khen ngợi người tốt, việc tốt","Chung",10],["hoidap","Hỏi đáp, cung cấp thông tin","Chung",5]];
function boSungNhom() { const g = sh_(SH.groups, GH), have = rows_(SH.groups, GH).map(x => x.id); MORE.filter(r => have.indexOf(r[0]) < 0).forEach(r => g.appendRow(r)); }

function onOpen() { SpreadsheetApp.getUi().createMenu("Kênh phản hồi").addItem("1. Cài đặt lần đầu","setup").addItem("2. Áp dụng mật khẩu mới","apDungMatKhau").addItem("3. Bổ sung nhóm nội dung","boSungNhom").addItem("Sao lưu ngay","saoLuu").addToUi(); }
function sh_(n, head) { const ss = SpreadsheetApp.getActiveSpreadsheet(); let s = ss.getSheetByName(n) || ss.insertSheet(n);
  if (s.getLastRow() === 0 && head) { s.appendRow(head); s.getRange(1,1,1,head.length).setFontWeight("bold").setBackground("#0f3d91").setFontColor("#ffffff"); s.setFrozenRows(1); } return s; }
function rows_(n, head) { const v = sh_(n, head).getDataRange().getValues(); return v.slice(1).map((r,i) => { const o = { _row: i + 2 }; head.forEach((h,j) => o[h] = r[j]); return o; }); }
const on_ = v => v === true || String(v).toUpperCase() === "TRUE";
const safe_ = (v, n) => { v = String(v == null ? "" : v).slice(0, n || 300); return /^[=+\-@]/.test(v) ? "'" + v : v; };
const out_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
function lock_(f) { const l = LockService.getScriptLock(); l.waitLock(25000); try { return f(); } finally { l.releaseLock(); } }
function hash_(salt, pass) { let h = salt + pass; const n = String(salt).indexOf("v2") === 0 ? 20 : 300; for (let i = 0; i < n; i++) h = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, h + salt, Utilities.Charset.UTF_8)); return h; }

// ---------- CÀI ĐẶT LẦN ĐẦU ----------
function setup() {
  sh_(SH.cases, CH); sh_(SH.ev, EH); const st = sh_(SH.staff, SC); const g = sh_(SH.groups, GH);
  if (g.getLastRow() === 1) [["dh_giangday","Chất lượng giảng dạy","Viên chức, người lao động",7],["dh_kiemtra","Kiểm tra, đánh giá","Học sinh",7],["hs_tamly","Tâm lý học đường","Học sinh",3],["hs_baoluc","Bạo lực học đường, bắt nạt","Học sinh",2],["hs_antoan","An toàn trường học","Học sinh",2],["hs_hotro","Nhu cầu hỗ trợ học tập","Học sinh",7],["ph_phoihop","Phối hợp giáo dục gia đình, nhà trường","Cha mẹ học sinh",7],["ph_thongtin","Thông tin học tập, rèn luyện","Cha mẹ học sinh",5],["ph_csvc","Cơ sở vật chất, vệ sinh","Cha mẹ học sinh",10],["vc_quanly","Công tác quản lý, điều hành","Viên chức, người lao động",10],["vc_dieukien","Điều kiện làm việc, trang thiết bị","Viên chức, người lao động",10],["vc_dexuat","Đề xuất, sáng kiến","Viên chức, người lao động",15],["nd_hoatdong","Hoạt động của nhà trường","Người dân",7],["nd_antrat","An ninh, trật tự khu vực trường","Người dân",5],["nd_phoihop","Phối hợp với địa phương","Người dân",10],["khac","Nội dung khác","Chung",10]].forEach(r => g.appendRow(r));
  if (st.getLastRow() === 1) st.appendRow(["","Hiệu trưởng","hieutruong","admin",true,"","",""]);
  st.getRange("D2:D100").setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(["admin","leader","handler"], true).build());
  st.getRange("E2:E100").insertCheckboxes();
  boSungNhom();
  folder_(CFG.FOLDER); folder_(CFG.BACKUP);
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("saoLuu").timeBased().everyWeeks(1).onWeekDay(ScriptApp.WeekDay.SUNDAY).atHour(2).create();
  ScriptApp.newTrigger("nhacViec").timeBased().everyDays(1).atHour(7).create();
  try { SpreadsheetApp.getUi().alert("Đã cài đặt xong. Bước tiếp theo: vào trang Cán bộ, nhập mật khẩu vào cột new_pass rồi chọn menu Kênh phản hồi > Áp dụng mật khẩu mới."); } catch (e) {}
}
function folder_(name) { const it = DriveApp.getFoldersByName(name); return it.hasNext() ? it.next() : DriveApp.createFolder(name); }
function apDungMatKhau() {
  const s = sh_(SH.staff, SC), v = s.getDataRange().getValues(); let n = 0;
  for (let i = 1; i < v.length; i++) { const r = v[i]; if (!r[1] || !r[2]) continue;
    if (!r[0]) s.getRange(i + 1, 1).setValue(Utilities.getUuid());
    if (r[5] !== "" && r[5] != null) { const salt = "v2" + Utilities.getUuid(); s.getRange(i + 1, 7).setValue(salt); s.getRange(i + 1, 8).setValue(hash_(salt, String(r[5]))); s.getRange(i + 1, 6).clearContent(); n++; } }
  try { SpreadsheetApp.getUi().alert("Đã áp dụng mật khẩu cho " + n + " tài khoản. Cột new_pass đã được xóa."); } catch (e) {}
}
function saoLuu() {
  const f = folder_(CFG.BACKUP), file = DriveApp.getFileById(SpreadsheetApp.getActiveSpreadsheet().getId());
  file.makeCopy("Sao lưu " + Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "yyyy-MM-dd"), f);
  const all = []; const it = f.getFiles(); while (it.hasNext()) all.push(it.next());
  all.sort((a, b) => b.getDateCreated() - a.getDateCreated()).slice(8).forEach(x => x.setTrashed(true)); // giữ 8 bản gần nhất
}
function nhacViec() {
  const now = new Date(), open = rows_(SH.cases, CH).filter(c => ST.indexOf(c.status) < 6);
  const od = open.filter(c => c.due_at && new Date(c.due_at) < now), soon = open.filter(c => c.due_at && new Date(c.due_at) >= now && new Date(c.due_at) - now < 864e5), al = open.filter(c => on_(c.alert));
  if (!od.length && !soon.length && !al.length) return;
  MailApp.sendEmail(CFG.NOTIFY_EMAIL, "Nhắc việc Kênh phản hồi: " + od.length + " quá hạn, " + soon.length + " sắp đến hạn, " + al.length + " khẩn cấp",
    "Quá hạn: " + od.map(c => c.code).join(", ") + "\nSắp đến hạn (24 giờ): " + soon.map(c => c.code).join(", ") + "\nCần xử lý ngay: " + al.map(c => c.code).join(", ") + "\n\nĐăng nhập kênh phản hồi để xử lý.");
}

// ---------- API ----------
function doGet() { return out_({ ok: true, name: "Kênh phản hồi Trường TH&THCS Vĩnh Gia 2" }); }
function doPost(e) {
  let d; try { d = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false }); }
  try {
    const a = d.a;
    if (a === "groups") return out_({ ok: true, groups: rows_(SH.groups, GH).map(g => ({ id: g.id, name: g.name, audience: g.audience, sla_days: g.sla_days })) });
    if (a === "submit") return out_(lock_(() => submit_(d.p || {})));
    if (a === "lookup") return out_(lookup_(d.code));
    if (a === "otp") return out_(lock_(() => otp_(d.email)));
    if (a === "mine") return out_(lock_(() => mine_(d.email, d.otp)));
    if (a === "login") return out_(login_(d.u, d.p));
    const u = auth_(d.tk); if (!u) return out_({ ok: false, msg: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại." });
    if (a === "me") return out_({ ok: true, me: { full_name: u.full_name, role: u.role } });
    if (a === "logout") { CacheService.getScriptCache().remove("t_" + d.tk); return out_({ ok: true }); }
    if (a === "list") return out_(list_(u));
    if (a === "events") return out_(events_(u, d.id));
    if (a === "image") return out_(image_(u, d.id, d.k));
    if (a === "update") return out_(lock_(() => update_(u, d.id, d.p || {})));
  } catch (err) { return out_({ ok: false, msg: "Lỗi hệ thống, vui lòng thử lại." }); }
  return out_({ ok: false });
}
const em_ = v => String(v || "").trim().toLowerCase();
const mail_ = (to, sub, body) => { try { MailApp.sendEmail(to, sub, body + "\n\nTrường TH&THCS Vĩnh Gia 2\n(Thư tự động, vui lòng không trả lời.)", { name: "Kênh phản hồi Vĩnh Gia 2" }); return true; } catch (e) { return false; } };
function otp_(email) {
  const m = em_(email), c = CacheService.getScriptCache();
  if (m.length > 120 || !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(m)) return { ok: false, msg: "Email chưa hợp lệ." };
  const all = Number(c.get("oa") || 0), one = Number(c.get("on_" + m) || 0);
  if (c.get("ow_" + m) || one >= 5 || all >= 30) return { ok: false, msg: "Bạn hoặc hệ thống đã yêu cầu quá nhiều mã. Vui lòng thử lại sau." };
  const code = String(parseInt(Utilities.getUuid().slice(0, 8), 16) % 1000000).padStart(6, "0");
  if (!mail_(m, "Mã xác thực (OTP): " + code, "Mã OTP của bạn là " + code + ", hiệu lực 10 phút. Nếu bạn không yêu cầu, hãy bỏ qua thư này.")) return { ok: false, msg: "Chưa gửi được email, vui lòng thử lại sau." };
  c.put("o_" + m, code, 600); c.remove("ox_" + m); c.put("ow_" + m, "1", 60); c.put("on_" + m, String(one + 1), 3600); c.put("oa", String(all + 1), 600);
  return { ok: true };
}
function checkOtp_(m, otp) {
  const c = CacheService.getScriptCache(), code = c.get("o_" + m), n = Number(c.get("ox_" + m) || 0);
  if (!code || n >= 5) return false;
  if (code !== String(otp || "").trim()) { c.put("ox_" + m, String(n + 1), 600); return false; }
  c.remove("o_" + m); return true;
}
function mine_(email, otp) {
  const m = em_(email); if (!m || !checkOtp_(m, otp)) return { ok: false, msg: "Mã OTP không đúng hoặc đã hết hạn." };
  return { ok: true, list: rows_(SH.cases, CH).filter(c => em_(c.email) === m).map(c => ({ code: c.code, title: c.title, status: c.status })).reverse() };
}
function submit_(p) {
  if (p.hp) return { ok: true, code: "PH-0000" };
  const title = String(p.title || "").trim(), content = String(p.content || "").trim();
  if (title.length < 3 || content.length < 10 || content.length > 5000) return { ok: false };
  const cache = CacheService.getScriptCache(), rk = "r" + Math.floor(Date.now() / 60000), cnt = Number(cache.get(rk) || 0);
  if (cnt > 20) return { ok: false, msg: "Hệ thống đang bận." }; cache.put(rk, String(cnt + 1), 120);
  const g = rows_(SH.groups, GH).find(x => x.id === p.group_id); if (!g) return { ok: false };
  const lv = ["Bình thường","Cần sớm","Khẩn cấp"].indexOf(p.level) >= 0 ? p.level : "Bình thường";
  const al = lv === "Khẩn cấp" || ALERT_GROUPS.indexOf(g.id) >= 0, an = p.anonymous !== false, s = sh_(SH.cases, CH);
  const code = "PH-" + new Date().getFullYear() + "-" + String(s.getLastRow()).padStart(4, "0") + "-" + Math.random().toString(36).slice(2, 7).toUpperCase();
  const mail = em_(p.email);
  if (mail && !checkOtp_(mail, p.otp)) return { ok: false, msg: "Mã OTP không đúng hoặc đã hết hạn." };
  const ids = []; (p.images || []).slice(0, 3).forEach((b, k) => { if (typeof b !== "string" || b.length > 2800000) return;
    const bytes = Utilities.base64Decode(b); if (!(bytes[0] === -1 && bytes[1] === -40)) return;      // chỉ nhận JPEG
    ids.push(folder_(CFG.FOLDER).createFile(Utilities.newBlob(bytes, "image/jpeg", code + "-" + (k + 1) + ".jpg")).getId()); });
  const now = new Date(), due = new Date(now.getTime() + (al ? 2 : Number(g.sla_days) || 7) * 864e5);
  const row = { id: Utilities.getUuid(), code, created_at: now, kind: safe_(p.kind, 30), audience: safe_(p.audience, 40), anonymous: an,
    sender_name: an ? "" : safe_(p.name, 100), phone: an ? "" : safe_(p.phone, 20), email: safe_(mail, 120), unit: an ? "" : safe_(p.unit, 100),
    group_id: g.id, title: safe_(title, 200), content: safe_(content, 5000), place_time: safe_(p.place_time, 200), level: lv, alert: al, status: ST[0],
    assignee: "", due_at: due, result: "", published: false, images: JSON.stringify(ids), updated_at: now };
  s.appendRow(CH.map(k => row[k]));
  event_(row.id, "Hệ thống", "Đã tiếp nhận", al ? "Nội dung cần xử lý ngay (cảnh báo tự động)" : "");
  try { MailApp.sendEmail(CFG.NOTIFY_EMAIL, (al ? "[KHẨN CẤP] " : "") + "Phản hồi mới " + code, "Mã: " + code + "\nNhóm: " + g.name + "\nMức độ: " + lv + "\nẨn danh: " + (an ? "Có" : "Không") + "\n\nĐăng nhập kênh phản hồi để xử lý."); } catch (x) {}
  if (mail) mail_(mail, "Đã tiếp nhận phản hồi " + code, "Nhà trường đã tiếp nhận ý kiến của bạn.\nMã tra cứu: " + code);
  return { ok: true, code };
}
function lookup_(code) {
  const c = rows_(SH.cases, CH).find(x => String(x.code).toUpperCase() === String(code || "").trim().toUpperCase());
  if (!c) return { ok: true, d: null };
  const g = rows_(SH.groups, GH).find(x => x.id === c.group_id);
  return { ok: true, d: { code: c.code, created_at: new Date(c.created_at).toISOString(), updated_at: new Date(c.updated_at).toISOString(), group: g ? g.name : "", status: c.status, result: on_(c.published) ? c.result : null } };
}
function login_(user, pass) {
  const t0 = Date.now();
  const cache = CacheService.getScriptCache(), key = "f_" + String(user || "").toLowerCase(), fails = Number(cache.get(key) || 0);
  if (fails >= 5) return { ok: false, msg: "Đăng nhập sai nhiều lần. Vui lòng thử lại sau 15 phút." };
  const s = rows_(SH.staff, SC).find(x => x.id && on_(x.active) && String(x.username).toLowerCase() === String(user || "").trim().toLowerCase() && x.hash && x.hash === hash_(x.salt, String(pass || "")));
  if (!s) { cache.put(key, String(fails + 1), 900); return { ok: false, msg: "Tên đăng nhập hoặc mật khẩu chưa đúng." }; }
  const t1 = Date.now();
  if (String(s.salt).indexOf("v2") !== 0) { const salt = "v2" + Utilities.getUuid(); sh_(SH.staff, SC).getRange(s._row, 7, 1, 2).setValues([[salt, hash_(salt, String(pass))]]); } // tự chuyển sang cách kiểm tra nhanh
  cache.remove(key); const tk = Utilities.getUuid() + Utilities.getUuid(); cache.put("t_" + tk, s.id, CFG.TTL);
  const u = { id: s.id, full_name: s.full_name, role: s.role };
  const res = Object.assign({ tk, me: { full_name: s.full_name, role: s.role } }, list_(u));
  console.log("Kiểm tra mật khẩu: " + (t1 - t0) + " ms; tải hồ sơ: " + (Date.now() - t1) + " ms");
  return res;
}
function auth_(tk) { if (!tk) return null; const id = CacheService.getScriptCache().get("t_" + tk); if (!id) return null;
  const s = rows_(SH.staff, SC).find(x => x.id === id && on_(x.active)); return s ? { id: s.id, full_name: s.full_name, role: s.role } : null; }
const vis_ = (u, c) => u.role !== "handler" || c.assignee === u.id;
function pub_(c) { const o = {}; CH.forEach(k => { const v = c[k]; o[k] = v instanceof Date ? v.toISOString() : v; });
  o.anonymous = on_(c.anonymous); o.alert = on_(c.alert); o.published = on_(c.published); if (o.anonymous) o.email = ""; o.images = JSON.parse(c.images || "[]"); return o; }
function list_(u) { return { ok: true, cases: rows_(SH.cases, CH).filter(c => vis_(u, c)).map(pub_).reverse(),
  staff: rows_(SH.staff, SC).filter(s => s.id && on_(s.active)).map(s => ({ id: s.id, full_name: s.full_name, role: s.role })) }; }
function event_(id, actor, action, note) { sh_(SH.ev, EH).appendRow([id, new Date(), actor, safe_(action, 200), safe_(note, 1000)]); }
function events_(u, id) { const c = rows_(SH.cases, CH).find(x => x.id === id); if (!c || !vis_(u, c)) return { ok: false };
  return { ok: true, ev: rows_(SH.ev, EH).filter(e => e.case_id === id).map(e => ({ at: new Date(e.at).toISOString(), actor_name: e.actor, action: e.action, note: e.note })) }; }
function image_(u, id, k) { const c = rows_(SH.cases, CH).find(x => x.id === id); if (!c || !vis_(u, c)) return { ok: false };
  const ids = JSON.parse(c.images || "[]"); if (!ids[k]) return { ok: false };
  return { ok: true, d: Utilities.base64Encode(DriveApp.getFileById(ids[k]).getBlob().getBytes()) }; }
function update_(u, id, p) {
  const s = sh_(SH.cases, CH), c = rows_(SH.cases, CH).find(x => x.id === id), adm = u.role !== "handler";
  if (!c || !vis_(u, c)) return { ok: false, msg: "Không có quyền." };
  const ns = p.status || c.status; if (ST.indexOf(ns) < 0) return { ok: false };
  if (!adm && [ST[3], ST[4], c.status].indexOf(ns) < 0) return { ok: false, msg: "Không có quyền." };
  const set = (k, v) => s.getRange(c._row, CH.indexOf(k) + 1).setValue(v);
  set("status", ns);
  if (adm) { if ("assignee" in p) { const a = p.assignee || ""; if (a && !rows_(SH.staff, SC).some(x => x.id === a)) return { ok: false }; set("assignee", a); }
    if (p.due_at) set("due_at", new Date(p.due_at)); }
  if ("result" in p) { set("result", safe_(p.result, 5000)); if (!adm) set("published", false); }
  if (adm && "published" in p) set("published", !!p.published);
  set("updated_at", new Date()); event_(id, u.full_name, p.action || "Cập nhật", p.note);
  const res = "result" in p ? String(p.result) : String(c.result);
  const moi = adm && p.published && res && (!on_(c.published) || safe_(res, 5000) !== c.result);
  if (c.email && (moi || (ns !== c.status && (ns === ST[4] || ns === ST[7])))) {
    const ok = mail_(c.email, "Cập nhật phản hồi " + c.code, "Mã: " + c.code + "\nTình trạng: " + ns + (moi ? "\n\nKết quả giải quyết:\n" + res : "") + (ns === ST[4] ? "\n\nVui lòng gửi thêm một phản hồi mới, ghi kèm mã trên." : ""));
    event_(id, "Hệ thống", ok ? "Đã gửi email cho người gửi" : "Gửi email chưa thành công", "");
  }
  return { ok: true };
}
