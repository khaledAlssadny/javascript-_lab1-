// take n values
// if 0 or sum 100 stop
//check data is numeric
// print the result in console

// Task 3: Sum values until 0 or sum exceeds 100
(function task3() {
  let sum = 0;

  while (true) {
    let input = prompt("Enter a number (0 to stop):");
    let value = Number(input);

    // Check if data is numeric
    if (isNaN(value)) {
      alert("Please enter a numeric value!");
      continue;
    }

    // Stop if user enters 0
    if (value === 0) {
      break;
    }

    // Add to sum
    sum += value;

    // Stop if sum exceeds 100
    if (sum > 100) {
      console.log(`Sum exceeded 100. Total sum: ${sum}`);
      break;
    }
  }

  console.log(`Total sum of entered values: ${sum}`);
})();
