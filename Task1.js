function pickPropArray(objects, property) {
    const result = [];

    for (const object of objects) {
        if (Object.hasOwn(object, property)) {
            result.push(object[property]);
        }
    }

    return result;
}

const students = [
    { name: 'Павел', age: 20 },
    { name: 'Иван', age: 20 },
    { name: 'Эдем', age: 20 },
    { name: 'Денис', age: 20 },
    { name: 'Виктория', age: 20 },
    { age: 40 },
];

console.log(pickPropArray(students, 'name'));