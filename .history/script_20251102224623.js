// 1️⃣ Get last element(s)
function getLast(arr, n) {
  if (!Array.isArray(arr)) {
    return "Not an array!";
  } else if (n) {
    return arr.slice(-n);
  } else {
    return arr[arr.length - 1];
  }
}
document.getElementById("result1").innerText =
  "Last 2 elements: " + getLast([1, 2, 3, 4, 5], 2);

// 2️⃣ Check if input is an array
function isArray(input) {
  if (Array.isArray(input)) {
    return "Yes, it's an array!";
  } else {
    return "No, it's not an array!";
  }
}
document.getElementById("result2").innerText = isArray([1, 2, 3]);

// 3️⃣ Sort items of an array
let arr1 = [-3, 8, 7, 6, 5, -4, 3, 2, 1];
for (let i = 0; i < arr1.length; i++) {
  for (let j = i + 1; j < arr1.length; j++) {
    if (arr1[i] > arr1[j]) {
      let temp = arr1[i];
      arr1[i] = arr1[j];
      arr1[j] = temp;
    }
  }
}
document.getElementById("result3").innerText = "Sorted: " + arr1;

// 4️⃣ Find most frequent item
function mostFrequent(arr) {
  let maxCount = 0;
  let item = null;
  for (let i = 0; i < arr.length; i++) {
    let count = 0;
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++;
      }
    }
    if (count > maxCount) {
      maxCount = count;
      item = arr[i];
    }
  }
  return item + " appears " + maxCount + " times";
}
document.getElementById("result4").innerText = mostFrequent([
  1, 2, 2, 3, 3, 3, 4,
]);

// 5️⃣ Swap case of string
function swapCase(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (ch === ch.toUpperCase()) {
      result += ch.toLowerCase();
    } else {
      result += ch.toUpperCase();
    }
  }
  return result;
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
  return "Sum: " + sum + ", Product: " + product;
}
document.getElementById("result6").innerText = sumAndProduct([1, 2, 3, 4]);
