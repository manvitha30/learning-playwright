function questionName(input) {
    let frequency = input[0];
    let impact = input[1];

    let severity;

if (frequency === "always") {
  if (impact === "blocker") {
    severity = "P0 - Critical: Stop release immediately";
  } else if (impact === "major") {
    severity = "P1 - High: Fix before release";
  } else if (impact === "minor") {
    severity = "P2 - Medium: Fix in upcoming sprint";
  } else {
    severity = "Unknown Impact";
  }
} else if (frequency === "often") {
  if (impact === "blocker") {
    severity = "P1 - High: Fix before release";
  } else if (impact === "major") {
    severity = "P2 - Medium: Fix in upcoming sprint";
  } else if (impact === "minor") {
    severity = "P3 - Low: Can be deferred";
  } else {
    severity = "Unknown Impact";
  }
} else if (frequency === "rarely") {
  if (impact === "blocker") {
    severity = "P2 - Medium: Fix in upcoming sprint";
  } else if (impact === "major") {
    severity = "P3 - Low: Can be deferred";
  } else if (impact === "minor") {
    severity = "P4 - Very Low: Fix when time permits";
  } else {
    severity = "Unknown Impact";
  }
} else {
  severity = "Unknown Frequency";
}

let answer = `BUG Severity Classifier: Frequency: ${frequency} Impact: ${impact} Severity: ${severity}`;

  return answer;
}
input = ['always', 'blocker'] 
console.log(questionName(input))