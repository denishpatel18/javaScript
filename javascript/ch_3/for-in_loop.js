/// ******************* Only us in Object**************//

let student ={
    name : "Jone",
    age :20,
    cgpa : 9.69,
    isPass : true,
}

for (let key in student){
    console.log("key = ",key, "Value =", student[key])
}