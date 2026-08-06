function questionName(input) {
    let isSuccess = false
    let attemptNumber = 0
    let answer = "";
    MAX_ATTEMPTS = input

    do{
        attemptNumber++
        let successRate = Math.random() 
        if (successRate > 0.6){
            isSuccess = true
            answer += `Attempt ${attemptNumber}: ✅ SUCCESS (Response 200 OK)\n`;
        } else{
            isSuccess = false
            answer += `Attempt ${attemptNumber}: ❌ FAILED (Timeout/Error)\n`;
        }
    }while(!isSuccess && attemptNumber < MAX_ATTEMPTS)
if (isSuccess) {
    answer += `API call PASSED after ${attemptNumber} attempt(s).`;
  } else {
    answer += `API call FAILED after ${MAX_ATTEMPTS} attempt(s).`;
  }

  return answer;
}

MAX_ATTEMPTS = 5
console.log(questionName(MAX_ATTEMPTS))