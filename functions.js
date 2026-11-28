//א
function square(n) {
    return n * n;
}

console.log(square(5));
//ב
function greet(name, greeting = "שלום") {
    return `${greeting} ${name}`;
}
console.log(greet("NECHAMI"));
console.log(greet("NECHAMI", "HAVE A GOOD DAY!"));
//ג
const calculate = (a, b, operation) => {
    return operation(a, b);
}
console.log(calculate(6, 3, (x, y) => x + y));
console.log(calculate(6, 3, (x, y) => x - y));
console.log(calculate(6, 3, (x, y) => x * y));
