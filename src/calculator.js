#!/usr/bin/env node

// Supported operations: addition (+), subtraction (-), multiplication (*), and division (/).
function calculate(left, operator, right) {
  const first = Number(left);
  const second = Number(right);

  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    throw new Error("Both operands must be valid numbers.");
  }

  switch (operator) {
    case "+":
      return first + second;
    case "-":
      return first - second;
    case "*":
      return first * second;
    case "/":
      if (second === 0) {
        throw new Error("Cannot divide by zero.");
      }
      return first / second;
    default:
      throw new Error(`Unsupported operation "${operator}". Use +, -, *, or /.`);
  }
}

if (require.main === module) {
  const [, , left, operator, right, ...extraArgs] = process.argv;

  if (left === undefined || operator === undefined || right === undefined || extraArgs.length > 0) {
    console.error("Usage: node src/calculator.js <number> <operator> <number>");
    process.exitCode = 1;
  } else {
    try {
      console.log(calculate(left, operator, right));
    } catch (error) {
      console.error(`Error: ${error.message}`);
      process.exitCode = 1;
    }
  }
}

module.exports = { calculate };
