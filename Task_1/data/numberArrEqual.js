const isNumberArrsEqual = (arr1, arr2) => {
  if (arr1.length !== arr2.length) return false;

  const count = {};

  for (const num of arr1) {
    count[num] = (count[num] || 0) + 1;
  }

  for (const num of arr2) {
    if (!count[num]) return false;
    count[num]--;
  }

  return true;
};

module.exports = isNumberArrsEqual;
