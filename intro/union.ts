let score: number | string = 33;

score = 44;
score = "55";

type User = {
  name: string;
  id: number;
};
type Admin = {
  name: string;
  id: number;
};

let hitesh: User | Admin = { name: "hitesh", id: 3334 };

function geDbId(id: number | string) {
  if (typeof id === "string") {
    id.toLowerCase();
  }
}
//arrays
const data: (number | string)[] = [1, 2, 3, 4, "5"];
