function longestCommonEnd(words) {
    if (words.length === 0) {
        return '';
    }

    let commonEnd = words[0];

    for (let i = 1; i < words.length; i++) {
        while (!words[i].endsWith(commonEnd)) {
            commonEnd = commonEnd.slice(1);
        }
    }

    if (commonEnd.length < 2) {
        return '';
    }

    return commonEnd;
}

console.log(longestCommonEnd(['цветок', 'поток', 'хлопок']));
console.log(longestCommonEnd(['собака', 'гоночная машина', 'машина']));