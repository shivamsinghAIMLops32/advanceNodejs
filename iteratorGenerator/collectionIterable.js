const myCollection = {
  values: [10, 20, 80, 46],

  [Symbol.iterator]() {
    let index = 0;
    const values = this.values; // [10,20,80,46] this represents current object

    return {
      next() {
        if (index < values.length) {
          return {
            value: values[index++],
            done: false,
          };
        }
        return {
          value: undefined,
          done: true,
        };
      },
    };
  },
};

for (const v of myCollection) {
  // it gets converted to => const iterator = myCollection[Symbol.iterator]()
  console.log(v);
}

// making an object iterable and iterator
const moviesDB = {
  data: [
    { title: "darth vader", rating: 5 },
    { title: "transformers", rating: 10 },
    { title: "prisnors", rating: 9 },
  ],
  [Symbol.iterator]() {
    let idx = 0;
    const copyData = this.data;

    return {
      next() {
        if (idx < copyData.length) {
          return { value: copyData[idx++], done: false };
        }
        return { value: undefined, done: true };
      },
    };
  },
};

for (const m of moviesDB) {
  console.log(m.title);
}
