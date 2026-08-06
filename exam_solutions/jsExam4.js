function questionName(input) {
  let isPresent = input[0];
let isDisplayed = input[1];
let isEnabled = input[2];

let finalStatus;
let action;

if (isPresent === false) {
  finalStatus = "NOT FOUND";
  severity = "CRITICAL"
  action = "Element not found. Verify locator or page load.";
} else if (isDisplayed === false) {
  finalStatus = "HIDDEN";
  severity = "WARNING"
  action = "Element is present but hidden. Wait for visibility.";
} else if (isEnabled === false) {
  finalStatus = "DISABLED";
  severity = "WARNING"
  action = "Element is visible but disabled. Wait for enable state or check preconditions.";
} else {
  finalStatus = "READY";
  severity = "OK"
  action = "Element is ready for interaction.";
}

let answer = `Status: ${finalStatus} Severity: ${severity} Action: ${action}`;
return answer
}

isPresent = true
isDisplayed = true
isEnabled = true
console.log(questionName([isPresent, isDisplayed, isEnabled]))