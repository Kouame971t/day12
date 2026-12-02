function UsersManagement(users) {
    const continents = {
        "Europe": ["France", "Germany", "Italy", "Czech Republic", "Sweden", "Austria", "Greece", "Bulgaria", "United Kingdom", "Russia"],
        "North America": ["United States", "Canada", "Mexico"],
        "South America": ["Uruguay", "Argentina", "Brazil"],
        "Africa": ["Ghana", "Nigeria", "Morocco", "Kenya", "Niger"],
        "Asia": ["Japan", "China", "India", "Korea, Republic of", "Korea Republic of", "Saudi Arabia", "Pakistan"],
        "Antarctica": ["Antarctica"],
        "Oceania": ["Australia", "New Zealand", "Fiji"]
    };

    function countBy(list, getKey) {
        return list.reduce((counts, item) => {
            const key = getKey(item);
            counts[key] = (counts[key] || 0) + 1;
            return counts;
        }, {});
    }

    function mostFrequent(counts) {
        return Object.keys(counts).reduce((best, key) => {
            return best === null || counts[key] > counts[best] ? key : best;
        }, null);
    }

    function toTimestamp(date) {
        if (date.includes("/")) {
            const parts = date.split("/");
            return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`).getTime();
        }
        return new Date(date).getTime();
    }

    const valid = users.filter(user => user.age >= 13);

    const usersPerContinent = {};
    Object.keys(continents).forEach(name => {
        usersPerContinent[name] = 0;
    });
    valid.forEach(user => {
        const name = Object.keys(continents).find(c => continents[c].includes(user.country));
        if (name !== undefined) {
            usersPerContinent[name]++;
        }
    });

    const totalAge = valid.reduce((sum, user) => sum + user.age, 0);

    return {
        totalNumberOfUsers: valid.length,
        domain: countBy(valid, user => user.domain || user.emailDomain || user.email.split("@")[1]),
        lastLoggedUser: valid.reduce((best, user) => {
            return best === null || toTimestamp(user.lastLoginDate) > toTimestamp(best.lastLoginDate) ? user : best;
        }, null),
        oldestUser: valid.reduce((best, user) => {
            return best === null || user.age > best.age ? user : best;
        }, null),
        youngestUser: valid.reduce((best, user) => {
            return best === null || user.age < best.age ? user : best;
        }, null),
        averageAge: valid.length > 0 ? Math.ceil(totalAge / valid.length) : 0,
        mostRepresentedCountry: mostFrequent(countBy(valid, user => user.country)),
        mostCommonFirstName: mostFrequent(countBy(valid, user => user.firstName)),
        numberOfMinorUsers: valid.filter(user => user.age < 18).length,
        numberOfMajorUsers: valid.filter(user => user.age >= 18).length,
        usersPerContinent: usersPerContinent
    };
}
