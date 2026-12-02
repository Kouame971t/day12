function filter(tableau, condition) {
    const result = [];
    for (let i = 0; i < tableau.length; i++) {
        if (condition(tableau[i], i, tableau)) {
            result.push(tableau[i]);
        }
    }
    return result;
}
