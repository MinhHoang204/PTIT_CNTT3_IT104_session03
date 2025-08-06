let strValue: string = "2";  
let numValue: number = 2;     

// So sánh lỏng (==)
console.log(strValue == numValue); 

// So sánh chặt (===)
console.log(strValue === numValue); 

/*
  Giải thích:

  1. strValue == numValue:
     - Đây là so sánh lỏng (loose equality).
     - JavaScript/TypeScript sẽ ép kiểu ngầm trước khi so sánh.
     - "2" (string) sẽ được chuyển thành số 2 ⇒ 2 == 2 ⇒ kết quả: true

  2. strValue === numValue:
     - Đây là so sánh chặt (strict equality).
     - JavaScript/TypeScript sẽ không ép kiểu.
     - So sánh cả giá trị và kiểu dữ liệu.
     - "2" (string) !== 2 (number) ⇒ kết quả: false
*/