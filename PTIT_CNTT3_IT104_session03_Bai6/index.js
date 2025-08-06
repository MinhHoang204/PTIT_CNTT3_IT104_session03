// Khai báo biến
var num1 = 20;
var num2 = 5;
var num3;
var num4 = "10";
var num5 = true;
// Thực hiện các phép tính
num3 = num1 + num2;
console.log("Cộng:", num3);
num3 = num1 - num2;
console.log("Trừ:", num3);
num3 = num1 * num2;
console.log("Nhân:", num3);
num3 = num1 / num2;
console.log("Chia:", num3);
// Thực hiện phép cộng giữa chuỗi và boolean
var result = num4 + num5;
console.log("num4 + num5:", result);
/*
   Giải thích:
  - num4 là chuỗi "10"
  - num5 là boolean true
  - Khi thực hiện phép cộng giữa chuỗi và kiểu khác (number, boolean...),
    JavaScript/TypeScript sẽ ép kiểu tự động (type coercion).
  - `true` sẽ được ép thành chuỗi `"true"`, rồi nối với `"10"` ⇒ kết quả: "10true"
  - Tương tự, nếu num5 là false, kết quả sẽ là "10false"
*/
