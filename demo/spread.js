let number = [1, 2, 3];
let numberClone = [...number];
function print(a,b,c){
    console.log(a, b, c);
}
print(...number);