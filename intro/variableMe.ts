let greetings: string = "Hello Tsydyp";
let mynum = 6;

console.log(greetings);

//number
let userId = 334455;

userId.toFixed();
//boolean

let isLoggedIn: boolean = false;

// any
let hero: string;

function getHero() {
  return true;
}
// hero = getHero();

function addTwo(num: number): number {
  return num + 2;
}
const getUpper = (val: string) => {
  return val.toUpperCase();
};
getUpper("Tsydyp");

const signUpUser = (
  name: string,
  email: string,
  password: string,
  isPaid: boolean = false,
) => {};

signUpUser("tsydyp", "tsydyp", "123", true);

addTwo(5);
let loginUser = (name: string, email: string, isPaid: boolean) => {};

// const getValue = (myVal: number): boolean => {
//   if (myVal > 5) {
//     return true;
//   }
//   return " 200 ok";
// };
const getHello = (s: string): string => {
  return "";
};

const heros = ["thor", "spiderman", "ironman"];
// const heros = [1, 2, 3];

heros.map((hero): string => {
  return `hero is ${hero}`;
});

function consoleError(errmsg: string): void {
  console.log(errmsg);
}

export {};
