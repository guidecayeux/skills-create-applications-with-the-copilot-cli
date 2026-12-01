const assert = require("node:assert/strict");
const { test } = require("node:test");
const { calculate, modulo, power, squareRoot } = require("../calculator");

test("adds numbers", () => {
  assert.equal(calculate(2, "+", 3), 5);
  assert.equal(calculate(-2, "+", 3), 1);
  assert.equal(calculate(1.5, "+", 2.25), 3.75);
});

test("subtracts numbers", () => {
  assert.equal(calculate(10, "-", 4), 6);
  assert.equal(calculate(3, "-", 7), -4);
  assert.equal(calculate(5.5, "-", 2.25), 3.25);
});

test("multiplies numbers", () => {
  assert.equal(calculate(45, "*", 2), 90);
  assert.equal(calculate(-3, "*", 4), -12);
  assert.equal(calculate(1.5, "*", 2), 3);
});

test("divides numbers", () => {
  assert.equal(calculate(20, "/", 5), 4);
  assert.equal(calculate(7, "/", 2), 3.5);
  assert.equal(calculate(-9, "/", 3), -3);
});

test("calculates modulo", () => {
  assert.equal(modulo(5, 2), 1);
  assert.equal(modulo(10, 3), 1);
  assert.equal(modulo(-10, 3), -1);
  assert.equal(calculate(5, "%", 2), 1);
  assert.equal(calculate(10, "%", 3), 1);
  assert.throws(() => modulo(1, 0), /modulo by zero/);
});

test("calculates powers", () => {
  assert.equal(power(2, 3), 8);
  assert.equal(power(2, -2), 0.25);
  assert.equal(calculate(2, "**", 3), 8);
});

test("calculates square roots and rejects negative numbers", () => {
  assert.equal(squareRoot(16), 4);
  assert.equal(squareRoot(9), 3);
  assert.equal(squareRoot(0), 0);
  assert.throws(() => squareRoot(-1), /square root of a negative number/);
});

test("accepts numeric strings", () => {
  assert.equal(calculate("2", "+", "3"), 5);
});

test("rejects division by zero, including negative zero", () => {
  assert.throws(() => calculate(1, "/", 0), /Cannot divide by zero/);
  assert.throws(() => calculate(1, "/", -0), /Cannot divide by zero/);
});

test("rejects non-numeric and non-finite operands", () => {
  assert.throws(() => calculate("not a number", "+", 1), /valid numbers/);
  assert.throws(() => calculate(1, "-", "not a number"), /valid numbers/);
  assert.throws(() => calculate(Infinity, "*", 2), /valid numbers/);
});

test("rejects unsupported operations", () => {
  assert.throws(() => calculate(5, "sqrt", 2), /Unsupported operation/);
});
