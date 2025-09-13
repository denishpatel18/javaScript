
let marks = [90,80,90,88,95,90];
sum =0;
for (let val of marks){
    sum+= val;
}
console.log(sum)

let avg = sum / marks.length
console.log(`Avg marks of all students is ${avg}`)