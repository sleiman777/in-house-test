const fs = require('fs');

function decryptXor(key, encryptedText) {
    const textArr = encryptedText.trim().split(',').map(Number);

    let decryptedText = '';
    for (let i = 0; i < textArr.length; i++) {
        //get key char ascii code
        const keyChar = key.charCodeAt(i % key.length);
        //xor textArr char with the key char
        decryptedText += String.fromCharCode(textArr[i] ^ keyChar);
    }
    return decryptedText;
}
function getKey(textArr, keyLength) {
    let key = '';
    for (let i = 0; i < keyLength; i++) {
        // collect all cipher bytes at this key position
        const bytes = [];
        for (let j = i; j < textArr.length; j += keyLength) {
            bytes.push(textArr[j]);
        }

        // find the most frequent byte
        const freq = {};
        let maxCount = 0;
        let mostFrequent = 0;
        for (const byte of bytes) {
            freq[byte] = (freq[byte] || 0) + 1;
            if (freq[byte] > maxCount) {
                maxCount = freq[byte];
                mostFrequent = byte;
            }
        }

        // xor the most frequent byte with space to get the key byte
        key += String.fromCharCode(mostFrequent ^ 32);
    }
    return key;
}


const encryptedText = fs.readFileSync('text.txt', 'utf8');
const key=getKey(encryptedText.split(','),3)
console.log(key)
// console.log(decryptXor('exp', encryptedText));