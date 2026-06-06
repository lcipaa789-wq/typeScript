const user = {
  name: "tsydyp",
  email: "@mail.com",
  isActive: true,
};
function createUser({ name: string, isPaid: boolean }) {}

createUser({ name: "tsydyp", isPaid: false });

function createCourse(): { name: string; price: number } {
  return { name: "", price: 2 };
}
export {};
