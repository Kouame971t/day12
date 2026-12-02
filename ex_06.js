function myMap(array, func) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        result.push(func(array[i], i, array));
    }
    return result;
}
