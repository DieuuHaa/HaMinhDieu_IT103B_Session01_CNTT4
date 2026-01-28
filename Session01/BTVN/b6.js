let tenSach = prompt("Mời nhập tên sách:");
let soThuTu = prompt ("Mời nhập số thứ tự của sách: ");
let tenSachChuanHoa = tenSach.trim().toUpperCase();
let maSach = "LTB - " +tenSachChuanHoa + " - " + soThuTu;
console.log("Tên sách gốc: " + tenSach);
console.log("Mã sách sau chuẩn hóa: " + maSach);
