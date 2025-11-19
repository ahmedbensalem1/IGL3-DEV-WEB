function somme(a, b) {
    return a + b;
}

const sommeArrow = (a, b) => {
    return a + b;
};

const sommeImplicite = (a, b) => a + b; 

console.log(somme(3, 5));
console.log(sommeArrow(3,5));
console.log(sommeImplicite(3,5));