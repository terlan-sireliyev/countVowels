function countVowels(str) {
  const vowels = "aeiouəöüı";
  let count = 0;

  for (const char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

console.log(countVowels("Hello"));
console.log(countVowels("Javascript"));
console.log(countVowels("React"));
