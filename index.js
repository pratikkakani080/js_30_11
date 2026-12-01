// string
// '', "", ``
// 'string', "uncle's", `string`
// template literals (Back tick)
const age = 32
const stmnt = `My age is ${age}`
console.log(stmnt);
// '4' + '5' = '45'
const num = '4'
console.log(Number(num), num);
// typeOf - to check the types
console.log(String(34));

const str = 'limdi game gadi mali'
console.log(str.length);
console.log(str.padStart(25, ' '));
console.log(str.replace('g', ' '));
console.log(str.split('m'));
console.log(str.indexOf('m'));
console.log(str.includes('z'));
console.log([...str]);


// Numbers

// null

// undefined

// bigInt

// Symbol


// Object
const obj = { key: 'value' }
Object.assign(obj, { name: 'pratik' })
console.log(obj);
console.log(Object.keys(obj))
console.log(Object.values(obj))
console.log(Object.entries(obj))
console.log(JSON.parse(JSON.stringify(obj)))

// spread operator
// ...

const dudh = { content: 'milk' }
const tapeli = { ...dudh }
console.log(tapeli);

console.log(obj.name);
console.log(obj['name']);

delete obj.key

console.log(obj);

// Array
// [3,5,6,7,5,3], ['rew', 'erw'], [true, false], [{}, {}]
const arr = [{ type: 'electronics'}, { type: 'clothing'}]
console.log(arr.toString());
console.log(JSON.stringify(arr))
console.log(arr.join('&'))

const arrOfNum = [4,5,67,7,5,3]
console.log(arrOfNum.pop());
arrOfNum.pop()
console.log(arrOfNum);
console.log(arrOfNum.push(45));
console.log(arrOfNum);
console.log(arrOfNum.shift());
console.log(arrOfNum);
console.log(arrOfNum.unshift(33));
console.log(arrOfNum);

