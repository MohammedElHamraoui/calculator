# JavaScript Calculator Module

A simple JavaScript module that provides functions for all of the basic math operators you typically find on calculators.

## Features

- **Addition**: Sums two or more numbers.
- **Subtraction**: Finds the difference between two numbers.
- **Multiplication**: Multiplies two numbers.
- **Division**: Divides two numbers, with error handling for division by zero.

## Usage

First, import the module into your JavaScript file:

```javascript
const calculator = require("./calculator");
```

Then, you can use the provided functions:

### `add(...args)`

Returns the sum of all provided numbers.

```javascript
calculator.add(2, 3); // Returns 5
calculator.add(2, 3, 5, 10); // Returns 20
```

### `subtract(a, b)`

Returns the result of subtracting `b` from `a`.

```javascript
calculator.subtract(10, 4); // Returns 6
```

### `multiply(a, b)`

Returns the product of two numbers.

```javascript
calculator.multiply(4, 5); // Returns 20
```

### `div(a, b)`

Returns the result of dividing `a` by `b`. Throws an error if `b` is `0`.

```javascript
calculator.div(10, 2); // Returns 5
calculator.div(10, 0); // Throws Error: "Cannot divide by zero."
```

## Running Tests

This project uses Jest for testing. To run the tests:

1.  Install the development dependencies:
    ```bash
    npm install
    ```
2.  Run the test suite:
    ```bash
    npm test
    ```
