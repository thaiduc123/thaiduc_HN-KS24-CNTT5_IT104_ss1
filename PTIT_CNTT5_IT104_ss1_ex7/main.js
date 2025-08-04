const sum = (...arrays) => {
  const result = [];
  for (let i = 0; i < arrays.length; i++) {
    const arr = arrays[i];
    if (Array.isArray(arr)) {
      let total = 0;
      for (let j = 0; j < arr.length; j++) {
        total += arr[j];
      }
      result.push(total);
    } else {
      result.push(0);
    }
  }
  return result;
};
console.log(sum([1, 2], [6, 7, 8], [12, 8]));
