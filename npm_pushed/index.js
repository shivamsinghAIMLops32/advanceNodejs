export function linearSearch(arr, target) {
  let i = 0;
  for (i; i < arr.length; i++) {
    if (arr[i] == target) {
      return i;
    }
  }
}
