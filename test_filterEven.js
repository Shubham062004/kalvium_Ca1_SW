const { filterEvenNumbers } = require('./functions.js');

const tests = [
  [1,2,3,4,5,6],
  [0, -2, 7, 8, '10', '3', NaN, Infinity],
  ['2','4','5','6.0','7.1'],
  [],
  null,
  [1.5, 2.0, 3.0, -4]
];

for (const t of tests) {
  console.log('IN :', t);
  console.log('OUT:', filterEvenNumbers(t));
  console.log('---');
}
