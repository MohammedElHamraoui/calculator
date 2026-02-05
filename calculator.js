const add = function (param1, param2) {
  return param1 + param2;
};

const subtract = function (param1, param2) {
  return param1 - param2;
};

const multiply = function (param1, param2) {
  return param1 * param2;
};

const div = function (param1, param2) {
  if (param2 === 0) {
    throw new Error("Cannot divide by zero.");
  }
  return param1 / param2;
};

const operate = function (operator, num1, num2) {
  switch (operator) {
    case "+":
      return add(num1, num2);
    case "-":
      return subtract(num1, num2);
    case "*":
      return multiply(num1, num2);
    case "/":
      return div(num1, num2);
    default:
      throw new Error("Invalid operator.");
  }
};

// Export for Node.js (tests) without breaking the browser
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    add,
    subtract,
    multiply,
    div,
    operate,
  };
}
