type User1 = {
  name: string;
  email: string;
  isActive: boolean;
};

type Mystring = string;

// function createUser(user: User): User {
//   //   return { name: " ", email: "", isActive: true };
// }

// createUser({ name: " ", email: "", isActive: true });

type User = {
  readonly _id: string;
  name: string;
  email: string;
  isActive?: boolean;
};

let myUSer: User = {
  _id: "1234",
  name: "h",
  email: "g@mail.com",
  isActive: false,
};

myUSer.email = "h@gmail.com";

type cardNumber = {
  cardnumber: string;
};
type cardDate = {
  cardDate: string;
};
type cardDetails = cardNumber &
  cardDate & {
    cvv: number;
  };

export {};
