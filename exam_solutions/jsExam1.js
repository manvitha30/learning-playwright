function questionName(input) {
  let statusCode = input;
  let answer;

  switch (statusCode) {
    case 200:
      answer = `Status Code : ${statusCode} Result : PASS - OK: Request successful`;
      break;

    case 201:
      answer = `Status Code : ${statusCode} Result : PASS - Created: Resource created successfully`;
      break;

    case 301:
      answer = `Status Code : ${statusCode} Result : WARNING - Moved Permanently: URL has changed`;
      break;

    case 400:
      answer = `Status Code : ${statusCode} Result : FAIL - Bad Request: Check request payload`;
      break;

    case 401:
      answer = `Status Code : ${statusCode} Result : FAIL - Unauthorized: Check auth token`;
      break;

    case 403:
      answer = `Status Code : ${statusCode} Result : FAIL - Forbidden: Insufficient permissions`;
      break;

    case 404:
      answer = `Status Code : ${statusCode} Result : FAIL - Not Found: Check endpoint URL`;
      break;

    case 500:
      answer = `Status Code : ${statusCode} Result : FAIL - Internal Server Error: Backend issue`;
      break;

    default:
      answer = `Status Code : ${statusCode} Result : UNKNOWN - Unhandled status code`;
  }
  return answer;
}

console.log(questionName(401))