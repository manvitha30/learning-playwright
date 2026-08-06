function questionName(input) {
  let answer;
  let totalTests = input.length
  let passed =0
  let failed=0
  let skipped=0

  for (let i = 0; i < totalTests; i++){
    if (input[i] == 'pass') {
      passed++
    }else if (input[i] == 'fail') {
      failed++
    } else if (input[i] == 'skip') {
      skipped++
    } 
  }
  let passrate
  passrate = (passed / totalTests) * 100
  passrate =passrate.toFixed(2)

  let verdict
  if (failed === 0) {
    verdict = 'ready for release'
  } else if (failed <= 2 ){
    verdict = 'review'
  } else {
    verdict = 'block release'
  }
  
  answer = `Total Tests : ${totalTests} Passed: ${passed} Failed: ${failed} Skipped: ${skipped} Pass Rate: ${passrate}% VERDICT:  ${verdict}`  
  return answer;
}

console.log(questionName(["pass", "pass", "fail", "pass", "skip", "pass", "fail", "pass"]))