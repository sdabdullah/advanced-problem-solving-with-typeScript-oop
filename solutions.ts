// Problem 1
const filterEvenNumbers = (numberOfArr: number[]) => {
  return numberOfArr.filter((number) => number % 2 === 0);
}


// Problem 2
function reverseString(str: string) {
  return str.split('').reverse().join('');
}


// Problem 3

type StringOrNumber = string | number

function chekType(inp: StringOrNumber) {
  if (typeof inp === 'string') {
    return "String"
  }else{
    return "Number"
  }
}

