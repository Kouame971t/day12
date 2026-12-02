function calculateSum(array) {
    const sum = array.reduce(function (total, n) {
        return total + n;
    }, 0);
    console.log(sum);
    return sum;
}
