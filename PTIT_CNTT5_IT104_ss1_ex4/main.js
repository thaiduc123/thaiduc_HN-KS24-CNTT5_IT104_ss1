const checkParity = (n) => {
  const number = Number(n);
  if (Number.isNaN(number)) {
    console.log("not a number");
  } else {
    if (number % 2 === 0) {
      console.log("%d is an even number", number);
    } else {
      console.log("%d is an odd number", number);
    }
  }
};

const num = prompt("Nhập một số:");
checkParity(num);
