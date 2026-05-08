// Problem Solution 1

const filterEvenNumbers = (numberOfArr: number[]) => {
  return numberOfArr.filter(number => number % 2 === 0);
}


// Problem Solution 2

const reverseString = (str: string) => {
  return str.split('').reverse().join('');
}


// Problem Solution 3

type StringOrNumber = string | number

const chekType = (inp: StringOrNumber) => {
  if (typeof inp === 'string') {
    return "String"
  } else {
    return "Number"
  }
}



// Problem Solution 4

const user = { id: 1, name: "John Doe", age: 21 };

const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
  return obj[key];
}


// Problem Solution 5

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (book: Book) => {
  return { ...book, isRead: true };
}



// Problem Solution 6 

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}


class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}


// Problem Solution 7

const getIntersection = (arr1: number[], arr2: number[]): number[] => {
  return arr1.filter(num => arr2.includes(num));
}

