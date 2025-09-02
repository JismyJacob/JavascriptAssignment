//  1. Double values
const input = [1,2,3,4];
const output = input.map ((num)=>num*2);
console.log("Double values: ",output);



//  2. uppercase
const input1 = ["apple","banana","cherry"];
const output1 = input1.map((str)=>str.toUpperCase());
console.log("Uppercase string: ",output1);



//  3. length > 5
const input2 = ["hello","sunshine","world","javacsript"];
const output2 = input2.filter((str)=>str.length>5);
console.log("String length greater than 5: ",output2);



//  4. analyzing student scores
const students = [
  { name: 'Amit', scores: [80, 75, 90] },
  { name: 'Sara', scores: [60, 70, 65] },
  { name: 'John', scores: [85, 90, 92] },
  { name: 'Chetan', scores: [95, 99, 94] },
];
//Print the average score of each student using map.
const averages = students.map((student)=>{
    const avg = student.scores.reduce((a,b)=>a+b,0)/student.scores.length;
    console.log(`${student.name}: ${avg.toFixed(2)}`);
    return {...student, avg};
});
//Filter students whose average is above 85.
const above85 = averages.filter((student)=>student.avg>85);
console.log("Students with average greater than 85: ",above85.map(s=>s.name));
//Chain map → filter → forEach to print "Topper: <name> (avg: <avg>)".
students.map((student)=>{
    const avg = student.scores.reduce((a,b)=>a+b,0)/student.scores.length;
    return {...student, avg};
}).filter((student)=>student.avg>85).forEach((student)=>{
    console.log(`Topper: ${student.name}  (Avg: ${student.avg.toFixed(2)})`);
    
});
