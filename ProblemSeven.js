// Problem 7: Find Even Numbers in an Array
function findEven(arr) {
  return arr.filter(num => num % 2 === 0);
}
console.log(findEven([1, 2, 3, 4, 5, 6])); // Output: [2, 4, 6]