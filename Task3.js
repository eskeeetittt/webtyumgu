function spinWords(text) {
    const words = text.split(' ');

    for (let i = 0; i < words.length; i++) {
        if (words[i].length >= 5) {
            words[i] = words[i].split('').reverse().join('');
        }
    }

    return words.join(' ');
}

console.log(spinWords('Привет от Legacy'));
console.log(spinWords('This is a test'));