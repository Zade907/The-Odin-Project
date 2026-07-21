const sumAll = function (num1, num2) {
  let sum = 0;
  if (!Number.isInteger(num1) || !Number.isInteger(num2)) {
    return "ERROR";
  }
  if (num1 < 0 || num2 < 0) return "ERROR";
  lowerLimit = Math.min(num1, num2);
  upperLimit = Math.max(num1, num2);
  for (let i = lowerLimit; i <= upperLimit; i++) {
    sum += i;
  }
  return sum;
};

// Do not edit below this line
module.exports = sumAll;
