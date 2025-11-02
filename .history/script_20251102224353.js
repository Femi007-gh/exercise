// 1️⃣ Get Last Element(s)
function getLast(arr, n) {
  if (!Array.isArray(arr)) return "Not an array!";
  if (n === undefined) return arr[arr.length - 1];
  else return arr.slice(-n);
}
document.getElementById("result1").innerText =
  "Last 3 elements of [1,2,3,4,5]: " + getLast([1, 2, 3, 4, 5], 3);

// 2️⃣ Check if input is an array
function isArray(input) {
  return Array.isArray(input);
}
document.getElementById("result2").innerText =
  "'[1,2,3]' is array: " + isArray([1, 2, 3]);

// 3️⃣ Sort items of an array
let arr1 = [-3, 8, 7, 6, 5, -4, 3, 2, 1];
arr1.sort(function (a, b) {
  return a - b;
});
document.getElementById("result3").innerText =
  "Sorted array: " + arr1.join(", ");

// 4️⃣ Find most frequent item
function mostFrequent(arr) {
  let count = {};
  let maxItem = arr[0];
  let maxCount = 1;

  for (let i = 0; i < arr.length; i++) {
    let item = arr[i];
    count[item] = (count[item] || 0) + 1;
    if (count[item] > maxCount) {
      maxItem = item;
      maxCount = count[item];
    }
  }
  return maxItem + " appears " + maxCount + " times";
}
document.getElementById("result4").innerText = mostFrequent([
  1, 2, 2, 3, 3, 3, 4,
]);

// 5️⃣ Swap case of string
function swapCase(str) {
  let newStr = "";
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (ch === ch.toUpperCase()) {
      newStr += ch.toLowerCase();
    } else {
      newStr += ch.toUpperCase();
    }
  }
  return newStr;
}
document.getElementById("result5").innerText =
  "Swapped: " + swapCase("The Quick Brown Fox");

// 6️⃣ Sum and product of array
function sumAndProduct(arr) {
  let sum = 0;
  let product = 1;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    product *= arr[i];
  }
  return { sum, product };
}
let result = sumAndProduct([1, 2, 3, 4]);
document.getElementById("result6").innerText =
  "Sum: " + result.sum + ", Product: " + result.product;
