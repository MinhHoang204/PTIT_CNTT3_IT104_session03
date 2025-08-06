// Khai báo biến
let num1: number = 20;
let num2: number = 5;
let num3: number;
let num4: string = "10";
let num5: boolean = true;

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
let result = num4 + num5;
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
