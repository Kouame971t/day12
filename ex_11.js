function handleData(users, countries, today = new Date()) {
    function capitalize(text) {
        return text.charAt(0).toUpperCase() + text.slice(1);
    }

    function formatDate(date) {
        const parts = date.split("-");
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }

    function censor(text) {
        return text.charAt(0) + "x".repeat(Math.max(text.length - 1, 0));
    }

    return users
        .filter(user => user.age >= 13)
        .map(user => {
            const names = user.fullName.trim().split(/\s+/);
            const firstName = capitalize(names[0]);
            const lastName = capitalize(names.slice(1).join(" "));
            const majority = user.age >= 18;
            const country = countries.find(c => c.name === user.country);
            const daysSinceLastLogin = Math.floor(
                (today - new Date(user.lastLoginDate)) / 86400000
            );

            return {
                firstName: firstName,
                lastName: majority ? lastName : censor(lastName),
                initials: (firstName.charAt(0) + lastName.charAt(0)).toUpperCase(),
                email: user.email,
                emailDomain: user.email.split("@")[1],
                age: user.age,
                majority: majority,
                country: user.country,
                countryCode: country ? country.ISO : null,
                birthdate: formatDate(user.birthdate),
                birthYear: Number(user.birthdate.split("-")[0]),
                lastLoginDate: formatDate(user.lastLoginDate),
                isActive: daysSinceLastLogin < 30
            };
        });
}
