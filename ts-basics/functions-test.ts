import addNumbers, { addStrings, getName } from "./functions.ts";

console.log(addNumbers(1, 2));
console.log(addStrings("Hello", "World"));
console.log(addStrings("Hello"));

console.log(getName({first: "Gabi", last: "Oliveira"}));