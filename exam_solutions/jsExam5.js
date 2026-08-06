function questionName(input) {
const roles = ["admin", "editor", "viewer", "tester", "manager"];
var totalUsers = input;
let answer = "";

for (let i = 1; i <= totalUsers; i++) {
  const id = `USR-${String(i).padStart(4, "0")}`;
  const name = `TestUser_${i}`;
  const email = `testuser${i}@testingacademy.com`;
  const role = roles[(i - 1) % roles.length];
  const status = (i % 3 === 0) ? "INACTIVE" : "ACTIVE";

  answer += `${id} | ${name} | ${email} | ${role} | ${status}`;

  if (i < totalUsers) {
    answer += "\n";
  }
}
return answer;
}
console.log(questionName(8))
