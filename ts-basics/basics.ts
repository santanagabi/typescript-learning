let userName: string = "John";
let hasLoggedIn: boolean = true;

userName += " Oliveira";
console.log(userName);

let myNumber: number = 6;

let myRegex: RegExp = /foo/;

const names: string[] = userName.split(" ");
const myValues: Array<number> = [1,2,3];

//  interface para reutilizar tipos
interface Person {
  first: string;
  last: string;
  cool: boolean;
}

const myPerson: Person = {
  first: "John",
  last: "Oliveira",
  cool: true
};

// Record<number, string> é um tipo que representa um objeto com chaves numéricas e valores de string
const ids: Record<number, string>	 = {
  10: "a",
  20: "b"
}

ids[30] = "c";

if(ids[30] === "D") {
  
}

for(let i = 0; i < names.length; i++) {
  console.log(i);
}

[1,2,3,4,5].forEach(v => console.log(v));
const output: number[] = [1,2,3,4,5].map(v => v * 10);