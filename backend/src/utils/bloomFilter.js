class BloomFilter {
  constructor(size = 10000) {
    this.size = size;
    this.bitArray = new Array(size).fill(0);
  }
  hash1(str) {
    let hash = 0;

    for (let i = 0; i < str.length; i++) {
      hash = (hash * 31 + str.charCodeAt(i)) % this.size;
    }

    return hash;
  }

  hash2(str) {
    let hash = 0;

    for (let i = 0; i < str.length; i++) {
      hash = (hash * 37 + str.charCodeAt(i)) % this.size;
    }

    return hash;
  }

  hash3(str) {
    let hash = 0;

    for (let i = 0; i < str.length; i++) {
      hash = (hash * 41 + str.charCodeAt(i)) % this.size;
    }

    return hash;
  }
  add(str) {
    const index1 = this.hash1(str);
    const index2 = this.hash2(str);
    const index3 = this.hash3(str);

    this.bitArray[index1] = 1;
    this.bitArray[index2] = 1;
    this.bitArray[index3] = 1;
  }

  contains(str) {
    const index1 = this.hash1(str);
    const index2 = this.hash2(str);
    const index3 = this.hash3(str);

    return (
      this.bitArray[index1] === 1 &&
      this.bitArray[index2] === 1 &&
      this.bitArray[index3] === 1
    );
  }
}

module.exports = BloomFilter;
