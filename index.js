// string
// '', "", ``
// 'string', "uncle's", `string`
// template literals (Back tick)
const age = 32
const stmnt = `My age is ${age}`
// console.log(stmnt);
// '4' + '5' = '45'
const num = '4'
// console.log(Number(num), num);
// typeOf - to check the types
// console.log(String(34));

const str = 'limdi game gadi mali'
// console.log(str.length);
// console.log(str.padStart(25, ' '));
// console.log(str.replace('g', ' '));
// console.log(str.split('m'));
// console.log(str.indexOf('m'));
// console.log(str.includes('z'));
// console.log([...str]);


// Numbers

// null

// undefined

// bigInt

// Symbol


// Object
const obj = { key: 'value' }
Object.assign(obj, { name: 'pratik' })
// console.log(obj);
const { key, name: test } = obj
// console.log(key, test);

// console.log(Object.keys(obj))
// console.log(Object.values(obj))
// console.log(Object.entries(obj))
// console.log(JSON.parse(JSON.stringify(obj)))

// spread operator
// ...

const dudh = { content: 'milk' }
const tapeli = { ...dudh }
// console.log(tapeli);

// console.log(obj.name);
// console.log(obj['name']);

delete obj.key

// console.log(obj);

// Array
// [3,5,6,7,5,3], ['rew', 'erw'], [true, false], [{}, {}]
const arr = [{ type: 'electronics'}, { type: 'clothing'}]
// console.log(arr.toString());
// console.log(JSON.stringify(arr))
// console.log(arr.join('&'))

const arrOfNum = [4,5,67, [555, 666, [777, [888]]], 7,5,3].flat(3)
// console.log(arrOfNum.pop());
// arrOfNum.pop()
// console.log(arrOfNum);
// console.log(arrOfNum.push(45));
// console.log(arrOfNum);
// console.log(arrOfNum.shift());
// console.log(arrOfNum);
// console.log(arrOfNum.unshift(33));
// console.log(arrOfNum);
// console.log(arrOfNum.concat([33, 55], [66, 77], [88, 99]));
// console.log(arrOfNum.flat(3));
// console.log(arrOfNum.slice(-3, -1));
// console.log(arrOfNum.splice(2, 0, 111, 222 ));
// console.log(arrOfNum.toSpliced(2, 0, 111, 222 ));
// console.log(arrOfNum);
// console.log(arrOfNum.indexOf(888));
// console.log(arrOfNum.includes(8888));
// console.log(arrOfNum.find((el, i, arr) => el > 100));
// console.log(arrOfNum.findIndex((el, i, arr) => {
//     console.log(el, i, arr);
//  return el === 666
// }));
const arrOfStr = ['a', 'b', 'aa', 'bb']
// const [str1, str2, ...rest] = arrOfStr
// console.log(str1, str2, rest, arrOfStr);

// console.log(arrOfNum.toSorted((a, b) => b - a));
// console.log(arrOfNum);
// console.log(arrOfNum.reverse());
// console.log(arrOfNum.toReversed());
// console.log(arrOfNum);
// console.log(Math.random() * 200);
// console.log(Math.floor(23.5678));
// console.log(Math.ceil(23.5678));
// console.log(Math.min(23,45,45657,3,2342,4,56,456,567,45,3,2342,4));
// console.log(Math.max(23,45,45657,3,2342,4,56,456,567,45,3,2342,4));
// console.log(Math.sqrt(64));
// console.log(Math.pow(2, 6));
let a = []
// let aa = arrOfNum.forEach((el, i, arr) => {
//     console.log(el, i, arr);
//     a.push(el * 2)
// })
// console.log(aa);

// let aaa = arrOfNum.map((el, i, arr) => el * 2);
// console.log(aaa);

// let filArr = arrOfNum.filter((el, i, arr) => el > 100)
// console.log(filArr);

// console.log(arrOfNum.every((el) => el < 1000));
// console.log(arrOfNum.some((el) => el > 100));
// console.log(Array.from(10));
// console.log(arrOfNum);

// console.log(arrOfNum.reduce((accumulator, currentValue) => {
//     console.log(accumulator, currentValue);
//     return accumulator + currentValue
// }, 0))



// functions
function functionName(p1, p2, p3, p4, p5, p6, p7) {
    p7('test')
    return ''
}

const functionName2 = (p1) => {
console.log('callback function called', p1);

}

functionName('test', [], {}, true, 67, 1n, functionName2)
// functionName('test', [], true, 67, 1n)