// for
// while
// do while
// for in
const obj = {
    fName: 'Pratik',
    lName: 'Kakani',
    hobby: ['Reading', 'Riding']
}
const arr = [4, 5, 6, 7, 56, 4, 3, 4, 56, 7, 5, 23]
for (const key in obj) {
    console.log(key, obj[key]);
}
for (const i in arr) {
    console.log(i, arr[i]);
}

// for of
for (const element of arr) {
    console.log(element);

}