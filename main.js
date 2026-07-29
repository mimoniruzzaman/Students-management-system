// স্টুডেন্ট লিস্ট
let students = [
  { name: "Rahim", marks: 85 },
  { name: "Karim", marks: 32 },
  { name: "Suman", marks: 95 },
  { name: "Jasim", marks: 45 },
];

// ১. ওয়েলকাম মেসেজ (do-while loop)
let count = 0;
do {
  console.log("Welcome to Student Grade Management System");
  count++;
} while (count < 1);

// গ্রেড ক্যালকুলেশন (if-else)
const getGrade = (marks) => {
  if (marks >= 80) return "A+";
  else if (marks >= 70) return "A";
  else if (marks >= 60) return "A-";
  else if (marks >= 40) return "B";
  else return "F";
};

// ২. স্টুডেন্ট লিস্ট প্রদর্শন (for loop)
const tableBody = document.querySelector("#student-table tbody");
for (let i = 0; i < students.length; i++) {
  let row = `<tr>
        <td>${students[i].name}</td>
        <td>${students[i].marks}</td>
        <td>${getGrade(students[i].marks)}</td>
    </tr>`;
  tableBody.innerHTML += row;
}

// ৩. ফাস্ট পজিশন (switch case)
let topStudent = students.reduce((prev, curr) =>
  curr.marks > prev.marks ? curr : prev,
);
document.getElementById("first-position").innerText =
  `First Position: ${topStudent.name} (Marks: ${topStudent.marks})`;

// ৪. মোট এবং গড় মার্কস (while loop & arrow function)
let total = 0;
let i = 0;
while (i < students.length) {
  total += students[i].marks;
  i++;
}
const avg = () => total / students.length;
document.getElementById("total-avg").innerText =
  `Total Marks: ${total}, Average: ${avg()}`;

// ৫. ফেইল করা স্টুডেন্ট বাদ দেওয়া (anonymous function)
students = students.filter(function (s) {
  return s.marks >= 40;
});
console.log("Only Passed Students:", students);
