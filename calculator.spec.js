const calculator = require("./calculator");

describe("add", () => {
  test("adds 0 and 0", () => {
    expect(calculator.add(0, 0)).toBe(0);
  });

  test("adds 2 and 2", () => {
    expect(calculator.add(2, 2)).toBe(4);
  });

  test("adds positive numbers", () => {
    expect(calculator.add(2, 6)).toBe(8);
  });
});

describe("subtract", () => {
  test("subtracts numbers", () => {
    expect(calculator.subtract(10, 4)).toBe(6);
  });

  test("subtracts negative numbers", () => {
    expect(calculator.subtract(-10, -4)).toBe(-6);
  });

  test("subtracts numbers of mixed parity", () => {
    expect(calculator.subtract(-8, 7)).toBe(-15);
  });
});

describe("div", () => {
  test("divides two numbers", () => {
    expect(calculator.div(10, 2)).toBe(5);
  });

  test("divides resulting in a decimal", () => {
    expect(calculator.div(7, 2)).toBe(3.5);
  });

  test("divides negative numbers", () => {
    expect(calculator.div(-9, -3)).toBe(3);
  });

  test("throws an error when dividing by zero", () => {
    expect(() => calculator.div(10, 0)).toThrow("Cannot divide by zero.");
  });

  describe("multiply", () => {
    test("multiplies two numbers", () => {
      expect(calculator.multiply(4, 5)).toBe(20);
    });

    test("multiplies by zero", () => {
      expect(calculator.multiply(7, 0)).toBe(0);
    });

    test("multiplies negative numbers", () => {
      expect(calculator.multiply(-3, 6)).toBe(-18);
    });
  });
});
