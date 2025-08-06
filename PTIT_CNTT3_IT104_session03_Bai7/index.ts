let sentence: string = "hello world";

// Loại bỏ các ký tự trùng lặp
let filtered: string = "";

for (let char of sentence) {
  if (!filtered.includes(char)) {
    filtered += char;
  }
}

console.log("Chuỗi ban đầu:", sentence);
console.log("Chuỗi sau khi lọc ký tự trùng:", filtered);