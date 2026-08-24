const prisma = require("../config/prisma");
// const BloomFilter = require("../utils/bloomFilter");

// const bloomFilter = new BloomFilter();
const bloomFilter = require("../utils/bloomInstance");

const CHARSET = "abcdefghjkmnpqrstuvwxyz23456789";

const generateShortCode = () => {
  let shortCode = "";

  for (let i = 0; i < 4; i++) {
    const randomIndex = Math.floor(
      Math.random() * CHARSET.length
    );

    shortCode += CHARSET[randomIndex];
  }

  return shortCode;
};

const generateUniqueShortCode = async () => {
  while (true) {
    const shortCode = generateShortCode();

    if (!bloomFilter.contains(shortCode)) {
      const existingLink = await prisma.link.findUnique({
        where: {
          shortCode,
        },
      });

      if (!existingLink) {
        bloomFilter.add(shortCode);
        return shortCode;
      }
    }
  }
};
const loadBloomFilter = async () => {
  try {
    const links = await prisma.link.findMany({
      select: {
        shortCode: true,
      },
    });

    links.forEach((link) => {
      bloomFilter.add(link.shortCode);
    });

    console.log(
      `Bloom Filter Loaded: ${links.length} links`
    );
  } catch (error) {
    console.error(
      "Error loading bloom filter:",
      error
    );
  }
};
module.exports = {
  bloomFilter,
  generateShortCode,
  generateUniqueShortCode,
  loadBloomFilter,
};