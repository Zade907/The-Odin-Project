const reverseString = function (word) {
  let size = word.length;
  let reversedString = "";
  for (let i = size - 1; i >= 0; i--) {
    reversedString += word[i];
  }

  return reversedString;
};

// Do not edit below this line
module.exports = reverseString;
