class NameConverter {
    constructor() {

    }

    toPascalCase(input_str) {
        let words = input_str.split(" ")
        let words2 = input_str.split("_");
        //check if user used space or _
        const n = words.length > words2.length ? words.length : words2.length;
        const result = words.length > words2.length ? words : words2;
        for (let i = 0; i < n; i++) {
            result[i] = result[i][0].toUpperCase() + result[i].slice(1);
        }
        return result.join("");
    }

    toKebabCase(input_str){
        let words = input_str.split(" ")
        let words2 = input_str.split("_");
        //use built in function join on created arrays
        return words.length > words2.length ? words.join("-") : words2.join("-");
    }

    toSnackCase(input_str){
        let words = input_str.split(" ")
        //check if user used space if not return the string as it is
        return words.length > 1 ? words.join("_") : input_str;
    }

    toCamelCase(input_str){
        let words = input_str.split(" ")
        let words2 = input_str.split("_");

        const n = words.length > words2.length ? words.length : words2.length;
        const result = words.length > words2.length ? words : words2
        //same as pascal but start with the second word instead of the first
        for (let i = 1; i < n; i++) {
            result[i] = result[i][0].toUpperCase() + result[i].slice(1);
        }
        
        return result.join("");
    }

}
//test cases
const name_converter = new NameConverter();

const input= "hello word word"
console.log(name_converter.toPascalCase(input)) //HelloWord
console.log(name_converter.toKebabCase(input)) //hello-word
console.log(name_converter.toSnackCase(input)) //hello_word
console.log(name_converter.toCamelCase(input)) //helloWord

const input2="hello_word_word"
console.log(name_converter.toPascalCase(input2)) //HelloWord
console.log(name_converter.toKebabCase(input2)) //hello-word
console.log(name_converter.toSnackCase(input2)) //hello_word
console.log(name_converter.toCamelCase(input2)) //helloWord