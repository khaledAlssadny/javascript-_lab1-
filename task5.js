// Task 5: Check divisibility
(function checkDivisibility(x, y, z) {
  x = Number(prompt("Please enter your x :"));
  y = Number(prompt("Please enter your y :"));
  z = Number(prompt("Please enter your z :"));
  const divisibleByY = x % y === 0;
  const divisibleByZ = x % z === 0;

  if (divisibleByY && divisibleByZ) {
    console.log(`${x} is divisible by both ${y} and ${z}.`);
    document.write(`${x} is divisible by both ${y} and ${z}.`);
  } else if (divisibleByY) {
    console.log(`${x} is divisible by ${y} only.`);
    document.write(`${x} is divisible by ${y} only.`);
  } else if (divisibleByZ) {
    console.log(`${x} is divisible by ${z} only.`);
    document.write(`${x} is divisible by ${z} only.`);
  } else {
    console.log(`${x} is not divisible by ${y} or ${z}.
      `);
    document.write(`${x} is not divisible by ${y} or ${z}.
      `);
  }
})();
