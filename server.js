//Double All Values

function doubleVal(arr) {
  return arr.map((val) => val * 2);
}

let arr = [1, 2, 3, 4];
console.log(arr);

console.log(doubleVal(arr));

//Convert to Uppercase

function convertToUpper(letters) {
  return letters.map((letter) => letter.toUpperCase());
}
let letters = ["apple", "banana", "cherry"];
console.log(letters);

console.log(convertToUpper(letters));

// Filter by Length > 5

function checkLen(words) {
  return words.filter((word) => word.length > 5);
}

let words = ["hello", "sunshine", "world", "javascript"];
console.log(words);

console.log(checkLen(words));

//Analyze Student Scores
const students = [
  { name: "Amit", scores: [80, 75, 90] },
  { name: "Sara", scores: [60, 70, 65] },
  { name: "John", scores: [85, 90, 92] },
  { name: "Chetan", scores: [95, 99, 94] },
];


// 1. Print average score of each student using map
const withAverages = students.map(student => {
  const avg = student.scores.reduce((a, b) => a + b, 0) / student.scores.length;
  console.log(`${student.name}'s average: ${avg}`);
  return { ...student, avg };
});

// 2. Filter students whose average is above 85
const toppers = withAverages.filter(student => student.avg > 85);


//Chain map → filter → forEach to print "Topper: <name> (avg: <avg>)".
students
  .map(student => {
    const avg = student.scores.reduce((a, b) => a + b, 0) / student.scores.length;
    return { ...student, avg };
  })
  .filter(student => student.avg > 85)
  .forEach(student => {
    console.log(`Topper: ${student.name}, avg: ${student.avg}`);
  });