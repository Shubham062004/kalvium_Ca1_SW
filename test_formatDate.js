const { formatDateToMMDDYYYY } = require('./functions.js');

const tests = [
  new Date('2025-11-01'),
  new Date(1999, 0, 1), // Jan 1, 1999
  new Date('invalid'),
  null
];

for (const t of tests) {
  console.log('IN :', t);
  console.log('OUT:', formatDateToMMDDYYYY(t));
  console.log('---');
}
