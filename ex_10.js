doubleNumbers = (array) => {
    const doubled = array.map(n => n * 2);
    console.log(doubled);
}

filterEvenNumbers = (array) => {
    const evens = array.filter(n => n % 2 === 0);
    console.log(evens);
    return evens;
}

calculateSum = (array) => {
    const sum = array.reduce((total, n) => total + n, 0);
    console.log(sum);
    return sum;
}
