// Hàm kiểm tra và chuyển đổi giá trị về số
function parseToNumber(value: number | string): number | null {
  const num = typeof value === "string" ? Number(value) : value;
  return isNaN(num) ? null : num;
}

// Hàm cộng
function add(a: number | string, b: number | string): number | string {
  const num1 = parseToNumber(a);
  const num2 = parseToNumber(b);

  if (num1 === null || num2 === null) {
    return "Dữ liệu không hợp lệ để thực hiện phép cộng.";
  }

  return num1 + num2;
}

// Hàm trừ
function subtract(a: number | string, b: number | string): number | string {
  const num1 = parseToNumber(a);
  const num2 = parseToNumber(b);

  if (num1 === null || num2 === null) {
    return "Dữ liệu không hợp lệ để thực hiện phép trừ.";
  }

  return num1 - num2;
}

// Hàm nhân
function multiply(a: number | string, b: number | string): number | string {
  const num1 = parseToNumber(a);
  const num2 = parseToNumber(b);

  if (num1 === null || num2 === null) {
    return "Dữ liệu không hợp lệ để thực hiện phép nhân.";
  }

  return num1 * num2;
}

// Hàm chia
function divide(a: number | string, b: number | string): number | string {
  const num1 = parseToNumber(a);
  const num2 = parseToNumber(b);

  if (num1 === null || num2 === null) {
    return "Dữ liệu không hợp lệ để thực hiện phép chia.";
  }

  if (num2 === 0) {
    return "Không thể chia cho 0.";
  }

  return num1 / num2;
}

console.log("Cộng:", add("10", 5));           
console.log("Trừ:", subtract(20, "3"));        
console.log("Nhân:", multiply("4", "2"));     
console.log("Chia:", divide(10, "2"));         
console.log("Lỗi:", add("abc", 5));      