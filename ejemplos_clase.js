function factorial(n) {
    if (n === 0) {
        return 1;
    }
    return n * factorial(n - 1);
}

function generateCombinations(letters, current, index, results) {
    results.push(current);

    for (let i = index; i < letters.length; i++) {
        generateCombinations(letters, current + letters[i], i + 1, results);
    }
}

function findAllCombinations(letters) {
    const results = [];
    generateCombinations(letters, '', 0, results);
    return results;
}

console.log("Factorial de 5:", factorial(5));
const letters = ['a', 'b', 'c'];
console.log("Combinaciones:", findAllCombinations(letters));
