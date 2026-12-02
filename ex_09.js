function sortByAge(users) {
    users.sort(function (a, b) {
        return a.age - b.age;
    });
    console.log(users);
    return users;
}
