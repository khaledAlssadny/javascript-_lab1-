// Task 1: Write "welcome to my page" 6 times using h1 to h6 headers
function task1() {
  for (let i = 1; i <= 6; i++) {
    document.write(`<h${i}>welcome to my page</h${i}>`);
  }
}
task1();
