# Calculator Project

A fully functional web-based calculator built with HTML, CSS, and vanilla JavaScript. This project demonstrates DOM manipulation, event handling, and separation of concerns between logic and UI.

## Features

- **Basic Arithmetic**: Support for addition, subtraction, multiplication, and division.
- **Keyboard Support**: Use your keyboard to type numbers, operators, backspace, and enter.
- **Floating Point Math**: Handles decimal numbers with precision rounding.
- **Error Handling**: Gracefully handles division by zero.
- **Clean UI**: Responsive design with visual feedback on button presses.

## Getting Started

To use the calculator, simply open the `index.html` file in your preferred web browser.

## Project Structure

- `index.html`: The structure of the calculator.
- `style.css`: Styling for the interface.
- `script.js`: Handles DOM interaction and user events.
- `calculator.js`: Contains the core mathematical logic (pure functions).
- `calculator.spec.js`: Jest tests for the core logic.

## Development

This project uses Jest for testing. To run the tests:

1.  Install the development dependencies:
    ```bash
    npm install
    ```
2.  Run the test suite:
    ```bash
    npm test
    ```
