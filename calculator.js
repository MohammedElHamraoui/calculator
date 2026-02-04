// Your calculator is going to contain functions for all of the basic math operators
// you typically find on calculators, so start by creating functions for the following
// items and testing them in your browser’s console:
// add
// subtract
// multiply
// divide

const add = function (...args) {
  return args.reduce((sum, current) => sum + current, 0);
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

module.exports = {
  add,
  subtract,
  multiply,
  div,
};
