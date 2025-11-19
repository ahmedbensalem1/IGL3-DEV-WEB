var x = 1;
let y = 2;
const z = 3;

{
    var x = 10;
    let y = 20;
    const z = 30;
    console.log("Dans le bloc:", x, y, z); 
}

console.log("Hors du bloc:", x, y, z); 