#!/usr/bin/env node

function modulo(a, b) {
  const dividend = Number(a);
  const divisor = Number(b);

  if (!Number.isFinite(dividend) || !Number.isFinite(divisor)) {
    throw new Error("Both operands must be valid numbers.");
  }
  if (divisor === 0) {
    throw new Error("Cannot calculate modulo by zero.");
  }

  return dividend % divisor;
}

function power(base, exponent) {
  const numericBase = Number(base);
  const numericExponent = Number(exponent);

  if (!Number.isFinite(numericBase) || !Number.isFinite(numericExponent)) {
    throw new Error("Both operands must be valid numbers.");
  }

  return numericBase ** numericExponent;
}

function squareRoot(n) {
  const number = Number(n);

  if (!Number.isFinite(number)) {
    throw new Error("The operand must be a valid number.");
  }
  if (number < 0) {
    throw new Error("Cannot calculate the square root of a negative number.");
  }

  return Math.sqrt(number);
}

// Supported operations: addition (+), subtraction (-), multiplication (*), division (/), modulo (%), and power (**).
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
    case "%":
      return modulo(first, second);
    case "**":
      return power(first, second);
    default:
      throw new Error(`Unsupported operation "${operator}". Use +, -, *, /, %, or **.`);
  }
}

if (require.main === module) {
  const [first, ...args] = process.argv.slice(2);

  if (first === "sqrt") {
    const [number, ...extraArgs] = args;
    if (number === undefined || extraArgs.length > 0) {
      console.error("Usage: node src/calculator.js sqrt <number>");
      process.exitCode = 1;
    } else {
      try {
        console.log(squareRoot(number));
      } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exitCode = 1;
      }
    }
  } else {
    const [operator, right, ...extraArgs] = args;
    if (first === undefined || operator === undefined || right === undefined || extraArgs.length > 0) {
      console.error("Usage: node src/calculator.js <number> <operator> <number> (or sqrt <number>)");
      process.exitCode = 1;
    } else {
      try {
        console.log(calculate(first, operator, right));
      } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exitCode = 1;
      }
    }
  }
}

module.exports = { calculate, modulo, power, squareRoot };
