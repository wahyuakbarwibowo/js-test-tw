function throttle(fn, interval) {
    let lastTime = 0;

    return function (...args) {
      const now = Date.now();

      if (now - lastTime >= interval) {
        lastTime = now;
        fn.apply(this, args);
      }
    };
  }

throttle(() => console.log('test'), 2)

function countOccurrences(arr, num) {
  let n = 0
  for (let index = 0; index < arr.length; index++) {
    if (arr[index] === num) {
      n += 1
    }
  }
  return n
}

console.log(countOccurrences([1, 2, 3, 3], 3))


function countWords(str) {
  const s = str.split(' ')
  let n = 0
  for (let index = 0; index < s.length; index++) {
    if (s[index] !== '') {
      n += 1
    }
  }
  return n
}

console.log(countWords("Hello world"))
console.log(countWords("  The quick   brown fox "))
console.log(countWords("  "))


function getAdults(obj) {
  const a = Object.entries(obj)
  const r = {}
  for (let index = 0; index < a.length; index++) {
    const element = a[index];
    if (element[1] >= 18) {
      r[element[0]] = element[1]
    }
  }
  return r
}

const people = {
  "Alice": 25,
  "Bob": 17,
  "Charlie": 19,
  "David": 18,
  "Frank": 22
}
getAdults(people)

function removeFalsy(arr) {
  const r = []
  for (let index = 0; index < arr.length; index++) {
    const element = arr[index];
    if (element || element === 0) {
      r.push(element)
    }
  }
  return r
}

removeFalsy([0, false, 1])

function sortBy(arr, key) {
  if (!Array.isArray(arr)) {
    return arr
  }
  const sb = arr.sort((a, b) => {
    return a[key] - b[key]
  })
  return sb
}

const sb = [
  { name: 'Alice', age: 30 },
  { name: 'Bob', age: 25 },
  { name: 'Charlie', age: 35 }
]

sortBy(sb, 'age')


function findTwoSum(arr, target) {
  for (let index = 0; index < arr.length - 1; index++) {
    const element = arr[index];
    if (element + arr[index + 1] === target) {
      return [index, index + 1]
    }
  }
}
console.log(findTwoSum([1, 2, 3], 3))
