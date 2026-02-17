class NameConverter {
    constructor(word) {
        this.word = word;

        if (!word || typeof word !== "string") {
            return console.log("Please enter a valid statement");
        }

    }

    toCamelCase() {
        const words = this.word.split(/[' '.,_*&^%$#@!?|+=-]/);
        let camelCased = words.map(text => text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()).join('');
        camelCased = camelCased.charAt(0).toLowerCase() + camelCased.slice(1);
        console.log(camelCased);
    }
    toKebabCase() {
        const words = this.word.split(/[' '.,_*&^%$#@!?|+=-]/);
        const kabebCased = words.map(text => text.toLowerCase()).join('-');
        console.log(kabebCased);
    }
    toSnakeCase() {
        const words = this.word.split(/[' '.,_*&^%$#@!?|+=-]/);
        const snakeCased = words.map(text => text.toLowerCase()).join('_');
        console.log(snakeCased);
    }
    toPascalCase() {
        const words = this.word.split(/[' '.,_*&^%$#@!?|+=-]/);
        const pascalCased = words.map(text => text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()).join('');
        console.log(pascalCased);
    }
}

const test1 = new NameConverter(12);
const test2 = new NameConverter(null);
const test3 = new NameConverter('hello world'); test3.toCamelCase();
const test4 = new NameConverter('heLlo World'); test4.toCamelCase();
const test5 = new NameConverter('heLlo_World'); test5.toCamelCase(); test5.toKebabCase(); test5.toPascalCase();
const test6 = new NameConverter('heLlo_W*o&rld'); test6.toPascalCase();