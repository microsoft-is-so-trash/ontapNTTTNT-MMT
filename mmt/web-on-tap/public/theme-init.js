// Áp giao diện sáng/tối trước khi vẽ trang để không bị nháy màu.
try { var t = localStorage.getItem('ontap:theme'); if (t) document.documentElement.dataset.theme = t; } catch (e) { /* bỏ qua */ }
