function group(m) {
  let result = [];
  for (let i = 0; i < m.length; i++) {
    let sorted = m[i].split('').sort().join('');
    let found = 0;
    for (let j = 0; j < result.length; j++) {
      let temp = result[j][0].split('').sort().join('');
      if (sorted === temp) {
        result[j].push(m[i]);
        found = 1;
        break;
      }
    }
    if (!found) {
      result.push([m[i]]);
    }
  }
  return result;
}
let inArr = ["eat", "tea", "tan", "ate", "nat", "bat"];
let outArr = group(inArr);
console.log(outArr);
