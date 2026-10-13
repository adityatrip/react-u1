// import {add as sum} from 'path/to/file' // here we have renamed add as sum in this file only.

function firstFun(value = 'const') { // if no parameter is provided, const is used. this is used for a fallback value.
    console.log(value);
}

// while returning the object inside a single line arrow function, an extra set of paranthesis is required.
const value = t => ({age: t});
const t1 = value(5);
console.log(t1);

// We can also create a class using class keyword, and create an object with it.

class Users {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log('Hi, my name is ' + this.name);
    }
}

const user1 = new Users('Rahul', 44);
user1.greet();

/** Classes are used in javascript for blueprint purpose. If we have 3 or more objects with same construct, but different values.
 * Like same keys, but different values, then classes comes handy. 
 * Another benefit is less memory usage. Because same methods if exist, each method exist on prototype only once.
 * Classes help us in keeping the related logic at same place (Encapsulation).
 * In javascript, classes provide inheritence. It means, if a Class Animal is extended by Dog, then functions of Animal class are present in objects of Dog.
 */

// Objects can have variety of data. But Array can have data of same type. Arrays have multiple helper methods to perform various operations.

const [first, second] = [1,2]; // destructuring the array on variables. variable names can be different
const {name, age } = {name: 'd', age: 44};
const {name: username } = {name: 'd', age: 44};

// We also have spread operators for array and objects
const array1 = [1,2,3];
const array2 = [4,5,6];
const arr = [...array1, ...array2];

const user = {name: 'Rahul', age: 23}
const admin = {isAdmin: true, ...user};