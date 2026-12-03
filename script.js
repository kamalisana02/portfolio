
let name="kamali";
let age=20;
let course="FSD";
console.log("Name: "+name);
console.log("Age: "+age);   
console.log("Course: "+course);
function greet(){
    return "hello, "+name+"!";
}
console.log(greet(name));
let student={
    name:"kamali",
    age:20,
    course:"FSD",
    displayDetails:function(){
        console.log("Name: "+this.name);
        console.log("Age: "+this.age);
        console.log("Course: "+this.course);
    }
};
console.log(student.name);
console.log(student.age);
console.log(student.course);
student.displayDetails();