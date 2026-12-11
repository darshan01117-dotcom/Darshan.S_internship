const add = require('../src/calculator');

test('should correctly add two numbers', () => {
  expect(add(5, 10)).toBe(15);
});

test('should correctly add negative numbers', () => {
  expect(add(-5, -10)).toBe(-15);
});

test('should return zero when adding zero', () => {
  expect(add(0, 0)).toBe(0);
});
