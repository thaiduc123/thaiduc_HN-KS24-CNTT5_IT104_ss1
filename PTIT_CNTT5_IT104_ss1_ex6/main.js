function createUser(name, age = 18, role = "user") {
  return {
    name,
    age,
    role,
  };
}

console.log(createUser("Dev"))