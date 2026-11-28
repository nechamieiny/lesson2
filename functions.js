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