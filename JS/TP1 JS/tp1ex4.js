const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const fusion = [...arr1, ...arr2];
console.log(fusion); 


const user1 = { name: "Ali", age: 25 };
const user2 = { ...user1, age: 30 };
console.log(user2); 