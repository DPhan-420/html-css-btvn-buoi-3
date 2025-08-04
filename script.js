// function giaiPhuongTrinhBat1(a, b) {
//     console.log(`Phuong trinh co dang: ${a}x + (${b}) = 0`);

//     if (a == 0) {
//         if (b == 0) {
//             console.log(`Phuong trinh vo so nghiem`);
//         }
//         else {
//             console.log(`Phuong trinh vo nghiem`);
//         }
//     }
//     else {
//         const result = -b / a;
//         console.log(`Phuong trinh co mot nghiem duy nhat x = ${-b}/${a} = ${result}`);
//     }
// }


// //giaiPhuongTrinhBat1(20,-11) 
// function giaiPhuongTrinhBat2(a, b, c) {
//     console.log(`Phuong trinh co dang: ${a}x^2 + (${b}x) + (${c}) = 0`);

//     if (a == 0) {
//         console.log(`Giai phuong trinh theo dang: ${b} + ${c} = 0`);
//     }
//     else {
//         const delta = Math.pow(b, 2) - (4 * a * c);
//         console.log(`Tinh delta = ${b}^2 - 4*${a}*${c} = ${delta}`);

//         switch (true) {
//             case (delta > 0):
//                 console.log(`Delta > 0 => Phuong trinh co 2 nghiem rieng biet x1,x2`);
//                 const x1 = (-b + Math.sqrt(delta)) / (2 * a);
//                 const x2 = (-b - Math.sqrt(delta)) / (2 * a);
//                 console.log(`x1 = (${-b} + delta^1/2) / 2*${a} = ${x1}`);
//                 console.log(`x2 = (${-b} - delta^1/2) / 2*${a} = ${x2}`);
//                 break;

//             case delta < 0:
//                 console.log(`Delta < 0 => Phuong trinh vo nghiem`);
//                 break;

//             default:
//                 console.log(`Delta = 0 => Phuong trinh co nghiem kep x1=x2`);
//                 const x = -b / 2 * a;
//                 console.log(`x1,x2 = ${x} `);
//                 break;
//         }
//     }
// }

// // giaiPhuongTrinhBat2(3,2,5)

// //Nam nhuan
// function tinhNamNhuan(year) {
//     if (year % 4 == 0 || year % 100 != 0 && year % 400 == 0) {
//         if (year % 400 == 0) {
//             console.log(`Day la nam nhuan: ${year}`);
//         }
//         else {
//             console.log(`Day khong la nam nhuan`);
//         }
//     }
// }


// // tinhNamNhuan(2000);

// //Giai bai toan can,chi

// function tinhCanChi(year) {
//     const thienCan = ["Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỉ"];
//     const diaChi = ["Thân", "Dậu", "Tuất", "Hợi", "Tí", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi"];

//     const Can = thienCan[year % 10];   
//     const Chi = diaChi[year % 12];

//     console.log(`Thien Can: ${Can}`);
//     console.log(`Dia Chi: ${Chi}`);
// }


// // tinhCanChi(2050)

// //Nhap vao ngay thang nam -> in ra thu trong tuan cua ngay do

// function thuTrongTuan(dateString) {
//   const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
//   const date = new Date(dateString);
//   const dayIndex = date.getDay();
//   return days[dayIndex];
// }

// // const dateString = "2005-06-04";
// // const ngayTrongTuan = thuTrongTuan(dateString);
// // console.log(`Ngày ${dateString} là ${thuTrongTuan}`);


// function uCLN(a, b) {
//   a = Math.abs(a);
//   b = Math.abs(b);
//   while (b !== 0) {
//     let temp = b;
//     b = a % b;
//     a = temp;
//   }
//   return a;
// }

// function bCNN(a, b) {
//   return Math.abs(a * b) / uCLN(a, b);
// }

// // console.log(uCLN(32, 8));
// // console.log(bCNN(6, 48));



// function isPrime(n) {
//     if (n < 2) return false;
//     for (let i = 2; i <= Math.sqrt(n); i++) {
//         if (n % i === 0) return false;
//     }
//     return true;


//     let primes = [];
//     let num = 2;
//     while (primes.length < count) {
//         if (isPrime(num)) {
//             primes.push(num);
//         }
//         num++;
//     }
//  }   
 
// let n = parseInt(prompt("Nhập một số nguyên dương: "));
// if (isNaN(n) || n <= 0) {
//     console.log("Vui lòng nhập một số nguyên dương hợp lệ!");
// } else {
//     console.log(isPrime(n));
// }