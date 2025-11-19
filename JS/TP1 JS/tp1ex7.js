const notes = [12, 5, 17, 9, 20];
//1
const moyenne = notes.reduce((acc, n) => acc + n, 0) / notes.length;
console.log("Moyenne:", moyenne);

//2
const triDesc = [...notes].sort((a, b) => b - a);
console.log("Tri décroissant:", triDesc);

//3
const admis = notes.filter(n => n >= 10);
console.log("Notes admises:", admis);


