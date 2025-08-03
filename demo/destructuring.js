let number = [1, 2, 3];
let [a, b, c] = number;

function getStudent() {
  let student = {
    id: 1,
    fullName: "Dude",
    email: "dude@example.com",
  };
  return student;
}
let { id } = getStudent();
console.log(a, b, c);
console.log(id);
