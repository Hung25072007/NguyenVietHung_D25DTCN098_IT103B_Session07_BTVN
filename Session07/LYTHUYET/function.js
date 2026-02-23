// Các loại function

// 1. function declaration
function sayHello(params) {
    console.log("Xin chao");
}
sayHello();

function login() {
    console.log("Nhap email");
    console.log("Mat khau");
}
// 2. function expression 
const sum = function () {
    let a = 5;
    let b = 6;
    console.log(`tong ${a} + ${b} = ${a+b}`);
};
sum();
// 3. arrow function
const addToCart = () => {
}

let score1 = [4,7,5,9];
let score2 = [6,7,8,3];
function totalScore(param1,param2) {
    let sum = 0;
    for (let i = 0; i < param1.length; i++) {
        sum += param1[i]
    }
    console.log(`ket qua: ${sum}`);
}
totalScore(score1);
totalScore(score2);

let students = ["hoa", "thu", "lan", "ngoc"];
let result = [];

// viet ham hien thi danh sach sinh vien
function renderStudent(arr) {
    for (let i = 0; i < arr.length; i++) {
        document.writeln(`${arr[i]} <br>`)
    }
}
renderStudent(students);

// dung prompt cho nguoi dung nhap tu khoa tim kiem sinh vien sau do hien thi sv
let studentName = prompt("Nhap tu khoa tim kiem");
console.log("studentName", studentName);

for(let i = 0 ; i < students.length; i++) {
    if(students[i].includes(studentName)) {
        result.push(students[i]);
    }
}
document.writeln("********** <br>");
console.log("result", result);
renderStudent(result);

function checkEmail(email) {
    if (email.includes("@")) {
        return true;
    } 
        return false;
}

let inputEmail = prompt("Nhap vao email:");

if (checkEmail(inputEmail)) {
    console.log("Email hop le");
} else {
    console.log("Email khong hợp le");
}
