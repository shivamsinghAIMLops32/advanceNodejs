const a = function linearSearch(arr, target) {
  let i = 0;

  while (i < arr.length) {
    if (target == arr[i]) {
      return target;
    }
    i++;
  }
  return undefined;
};

function binarySearch(arr, target) {
  return helper(arr, target, 0, arr.length - 1);
}

function helper(arr, target, i, j) {
  // Base case: target is not in the array
  if (i > j) {
    return undefined;
  }

  const mid = Math.floor((i + j) / 2);

  if (arr[mid] === target) {
    return target;
  }

  if (arr[mid] > target) {
    return helper(arr, target, i, mid - 1);
  } else {
    return helper(arr, target, mid + 1, j);
  }
}

module.exports = {
  a,
  binarySearch,
};

// module.exports.binarySearch = binarySearch or module.exports.binarySearch
