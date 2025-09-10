// task 1
// function makesTen(a,b) {
// return a === 10 || b === 10 || a + b === 10;
// }
// 
// console.log(makesTen(9,10));
// console.log(makesTen(9,9));
// console.log(makesTen(1,10));

// task 2
// function sumOfPrime(a,b) {
    // let n=a+b
    // for (let i = 2; i < n; i++) {
        // if (n% i ==0) {
            // return false
            // 
        // }        
        // return true
    // }
    // 
// }
// console.log(sumOfPrime(5,7));
// console.log(sumOfPrime(2,9));

//  task 3
// function fibonacciIterative(n) {
//   if (n <= 1) return n;
//   let prev = 0, curr = 1;
//   for (let i = 2; i <= n; i++) {
    // let next = prev + curr;
    // prev = curr;
    // curr = next;
//   }
//   return curr;
// }
// console.log(fibonacciIterative(8));
// console.log(fibonacciIterative(5));

// task 4
// function power(a, b) {
//   return Math.pow(a, b);
// }
// console.log(power(5,5));
// console.log(power(10,10));

// task 5

// function largestSwap(a) {
//  return a%10*10+a/10<a
// 
// }
// 
// console.log(largestSwap(27));
// console.log(largestSwap(43));

// task 6
//  function isPrime(n) {
    //  if (n < 2) return false;
    //  for (let i = 2; i <= Math.sqrt(n); i++) {
        //  if (n % i === 0) return false;
    //  }
    //  return true;
//  }
//  
//  function primeRange(a, b) {
    //  for (let i = a; i <= b; i++) {
        //  if (isPrime(i)) {
            //  return true;
        //  }
    //  }
    //  return false;
//  }
//  console.log(primeRange(10,15));
//  console.log(primeRange(62,66));

//task 7 

// function sumOfSquares(n) {
//   return (n * (n + 1) * (2 * n + 1)) / 6;
// }
// 
// console.log(sumOfSquares(2));

// task 8
// function findExponent(a, b) {
// 
//   let x = Math.log(b) / Math.log(a);
//   return x;
// }
// 
// console.log(findExponent(4, 1024))
// console.log(findExponent(2,1024)); 

// task 9
// function gcd(a, b) {
// while (b !== 0) {
// let temp = b;
// b = a % b;
// a = temp;
//   }
//   return a;
// }
// console.log(gcd(3,5));
// console.log(gcd(14,28));

// task 10

// function isIncreasingArithmeticSequence(num) {
//   let str = String(num);
// 
//   let firstDiff = Number(str[1]) - Number(str[0]);
// 
//   if (firstDiff <= 0) return false;
// 
//   for (let i = 1; i < str.length; i++) {
    // let diff = Number(str[i]) - Number(str[i - 1]);
    // if (diff !== firstDiff) {
    //   return false;
    // }
//   }
// 
//   return true;
// }
// 
// console.log(isIncreasingArithmeticSequence(2468));
// console.log(isIncreasingArithmeticSequence(1248)); 

// task 11
// function factorial(a) {
// let n=1
// for (let i = 1; i <= a; i++) {       
// n*=i
// }
// return n
// }
// console.log(factorial(5));
// console.log(factorial(4));

// task 12
// function sumOfNumber(a) {
// let sum = 0;
// for (let i = a; i > 0; i = Math.floor(i / 10)) {
// let n = i % 10;
// sum += n;
// }
// return sum;
// }
// console.log(sumOfNumber(12345));

// task 13
//function nTablesPlusOne (a){
//    let nTablesPlusOneCnt = "";
//    for (let i = 1;i<=10;i++){
//        nTablesPlusOneCnt += a*i+1;
//        if (i<10){
//        nTablesPlusOneCnt += ","
//        }
//    }
//    return nTablesPlusOneCnt;
//}
//console.log(nTablesPlusOne (7));
//console.log(nTablesPlusOne (1));

// task 14
// function palindrome(a) {
    // let rev=0
    // for (let i = a; i>0; i=Math.floor(i/10)) {
        // rev = rev *10 + i % 10        
        // for (let i=2; i<a; i++)
        // {
            // if (a % i == 0) {
                // return false
            // }
        // }
        // return true
    // }
    // 
// }
// console.log(palindrome(131));
// console.log(palindrome(122));


// task 15 
// function calculateFuel(a) {
// return a*10  
// }
// console.log(calculateFuel(15));
// console.log(calculateFuel(23.5));
// console.log(calculateFuel(3));
