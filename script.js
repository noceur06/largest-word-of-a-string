// LARGEST WORD IN ASCENDING ORDER
// "ezzbyte explaining complicated javascript concepts in the simplest way possible for every developer"

function largestWord(str) {
  if (str.trim().length === 0) {
    return false;
  }

  let word = str.split(" ");
  let result = word.sort((a, b) => a.length - b.length);
  console.log(result[result.length - 1]);
  return result;
}

console.log(
  largestWord(
    "ezzbyte explaining complicated javascript concepts in the simplest way possible for every developer"
  )
);
