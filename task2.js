// Task 2: Temperature checker function
// it is iife func
(function checkTemperature() {
  // using prompt to take an input
  let temp = Number(prompt("Enter today's temperature:"));
  //ternary operator
  const result = temp >= 30 ? "HOT" : "Cold";
  //print on console
  console.log(result);
  // print on the screen
  document.writeln(`<h1>${result}</h1>`);
  return result;
})();
