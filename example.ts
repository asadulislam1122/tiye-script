function devided(a, b) {
  if (b === 0) {
    throw new Error("Division by zero is not allowed.");
  }
  return a / b;
}

console.log(devided(2, 5)); // Output: 0.4
