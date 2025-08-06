var sentence = "hello world";
// Loại bỏ các ký tự trùng lặp
var filtered = "";
for (var _i = 0, sentence_1 = sentence; _i < sentence_1.length; _i++) {
    var char = sentence_1[_i];
    if (!filtered.includes(char)) {
        filtered += char;
    }
}
console.log("Chuỗi ban đầu:", sentence);
console.log("Chuỗi sau khi lọc ký tự trùng:", filtered);
