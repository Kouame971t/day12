function countWords(sentence) {
    const words = sentence.split(/\s+/).filter(function (word) {
        return word !== "";
    });

    const counts = {};
    words.forEach(function (word) {
        counts[word] = (counts[word] || 0) + 1;
    });

    const sorted = {};
    Object.keys(counts)
        .sort(function (a, b) {
            return a.localeCompare(b);
        })
        .forEach(function (word) {
            sorted[word] = counts[word];
        });

    return sorted;
}
