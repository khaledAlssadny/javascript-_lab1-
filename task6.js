// Task 6: Contact page with validation
(function task6() {
  let name, birthYear, age;

  // Validate name
  while (true) {
    name = prompt("Enter your name:");
    if (name && typeof name === "string" && name.trim() !== "") {
      break;
    }
    alert("Please enter a valid name (string)!");
  }

  // Validate birth year (must be number and less than 2010)
  while (true) {
    let input = prompt("Enter your birth year:");
    birthYear = Number(input);

    if (!isNaN(birthYear) && birthYear < 2010) {
      break;
    }
    alert("Please enter a valid birth year (number less than 2010)!");
  }

  // Calculate age
  const currentYear = new Date().getFullYear();
  age = currentYear - birthYear;

  // Write to page
  document.write(`<strong>Name:</strong> ${name}<br>`);
  document.write(`<strong>Birth year:</strong> ${birthYear}<br>`);
  document.write(`<strong>Age:</strong> ${age}<br>`);
})();
