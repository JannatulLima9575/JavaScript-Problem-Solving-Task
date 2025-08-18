function countVowels(str) {
  let vowels = "aeiou";
  let count = 0;

  str = str.toLowerCase();

  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("PrOgramming"));
