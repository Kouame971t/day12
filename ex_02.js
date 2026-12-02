function filterEvenNumbers(array) {
    const evens = array.filter(function (n) {
        return n % 2 === 0;
    });
    console.log(evens);
    return evens;
}
