/**
 * ======================================================================
 * UTILITY.JS - VERSI FINAL YANG SUDAH DIPERBAIKI
 * ======================================================================
 */

// === FUNGSI BANTUAN ===
const randint = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const shuffleArray = (array) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

const randomBits = (minLen, maxLen = minLen) => {
  const len = randint(minLen, maxLen);
  const maxVal = Math.pow(2, len) - 1;
  const num = randint(0, maxVal);
  return num.toString(2).padStart(len, '0');
};

const randomChar = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  return chars.charAt(randint(0, chars.length - 1));
};

const generateUniqueOptions = (correctAnswer, generatorFunc, count = 5) => {
  const options = new Set();
  options.add(correctAnswer);
  while (options.size < count) {
    options.add(generatorFunc());
  }
  return Array.from(options);
};

// === GENERATOR SOAL DENGAN TEMPLATE LATEX YANG BENAR ===
// GANTI SELURUH BLOK questionGenerators DI utility.js DENGAN INI:

const questionGenerators = {
  // Kategori: Konversi
  binaryToDecimal: () => {
    const bin = randomBits(4, 8);
    const correctAnswer = parseInt(bin, 2).toString();
    const question = `Konversikan ${bin}<sub>2</sub> ke desimal.`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randint(0, 255).toString()) };
  },
  decimalToBinary: () => {
    const dec = randint(0, 255);
    const correctAnswer = dec.toString(2);
    const question = `Ubah ${dec}<sub>10</sub> menjadi bilangan biner.`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randomBits(4, 8)) };
  },
  asciiToHex: () => {
    const char = randomChar();
    const correctAnswer = char.charCodeAt(0).toString(16).toUpperCase();
    const question = `Ubah '${char}' ke heksadesimal.`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randint(0x41, 0x7A).toString(16).toUpperCase()) };
  },
  hexToAscii: () => {
    const decVal = randint(0x41, 0x7A);
    const hexVal = decVal.toString(16).toUpperCase();
    const correctAnswer = String.fromCharCode(decVal);
    const question = `Konversi 0x${hexVal}<sub>16</sub> ke ASCII.`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randomChar()) };
  },
  // Kategori: Aritmatika Biner
  binaryAddition: () => {
    const a = randomBits(4, 6);
    const b = randomBits(4, 6);
    const correctAnswer = (parseInt(a, 2) + parseInt(b, 2)).toString(2);
    const question = `Hitung hasil ${a}<sub>2</sub> + ${b}<sub>2</sub>.`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randomBits(4, 7)) };
  },
  binarySubtraction: () => {
    let a_dec = parseInt(randomBits(4, 6), 2);
    let b_dec = parseInt(randomBits(4, 6), 2);
    if (a_dec < b_dec) [a_dec, b_dec] = [b_dec, a_dec];
    const a_bin = a_dec.toString(2);
    const b_bin = b_dec.toString(2);
    const correctAnswer = (a_dec - b_dec).toString(2);
    const question = `Hitung hasil ${a_bin}<sub>2</sub> - ${b_bin}<sub>2</sub>.`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randomBits(3, 6)) };
  },
  binaryMultiplication: () => {
    const a = randomBits(4, 6);
    const b = randomBits(4, 6);
    const correctAnswer = (parseInt(a, 2) * parseInt(b, 2)).toString(2);
    const question = `Hitung hasil ${a}<sub>2</sub> · ${b}<sub>2</sub>.`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randomBits(8, 12)) };
  },
  binaryDivision: () => {
    const quotient = parseInt(randomBits(2, 4), 2);
    let divisor = parseInt(randomBits(2, 4), 2);
    if (divisor === 0) divisor = 1;
    const dividend = quotient * divisor;
    const a_bin = dividend.toString(2);
    const b_bin = divisor.toString(2);
    const correctAnswer = quotient.toString(2);
    const question = `Hitung hasil ${a_bin}<sub>2</sub> ÷ ${b_bin}<sub>2</sub>.`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randomBits(2, 4)) };
  },
  // Kategori: Operasi Bitwise (8-bit)
  bitwiseAND: () => {
    const a = randomBits(8);
    const b = randomBits(8);
    const correctAnswer = (parseInt(a, 2) & parseInt(b, 2)).toString(2).padStart(8, '0');
    const question = `Tentukan hasil dari ${a}<sub>2</sub> · ${b}<sub>2</sub> (Bitwise AND).`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randomBits(8)) };
  },
  bitwiseOR: () => {
    const a = randomBits(8);
    const b = randomBits(8);
    const correctAnswer = (parseInt(a, 2) | parseInt(b, 2)).toString(2).padStart(8, '0');
    const question = `Tentukan hasil dari ${a}<sub>2</sub> + ${b}<sub>2</sub> (Bitwise OR).`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randomBits(8)) };
  },
  bitwiseXOR: () => {
    const a = randomBits(8);
    const b = randomBits(8);
    const correctAnswer = (parseInt(a, 2) ^ parseInt(b, 2)).toString(2).padStart(8, '0');
    const question = `Tentukan hasil dari ${a}<sub>2</sub> ⊕ ${b}<sub>2</sub>.`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randomBits(8)) };
  },
  bitwiseNOT: () => {
    const a = randomBits(8);
    const correctAnswer = (255 - parseInt(a, 2)).toString(2).padStart(8, '0');
    const question = `Tentukan hasil dari ~${a}<sub>2</sub> (8-bit).`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randomBits(8)) };
  },
  // Kategori: Pergeseran Bit (8-bit)
  shiftLeft: () => {
    const a = randomBits(8);
    const n = randint(1, 3);
    const correctAnswer = ((parseInt(a, 2) << n) & 255).toString(2).padStart(8, '0');
    const question = `Tentukan hasil dari ${a}<sub>2</sub> SHL ${n}.`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randomBits(8)) };
  },
  shiftRight: () => {
    const a = randomBits(8);
    const n = randint(1, 3);
    const correctAnswer = (parseInt(a, 2) >> n).toString(2).padStart(8, '0');
    const question = `Tentukan hasil dari ${a}<sub>2</sub> SHR ${n}.`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randomBits(8)) };
  },
  rotateRight: () => {
    const a = randomBits(8);
    const n = randint(1, 3);
    const correctAnswer = ((parseInt(a, 2) >> n) | (parseInt(a, 2) << (8 - n)) & 255).toString(2).padStart(8, '0');
    const question = `Rotasikan ${a}<sub>2</sub> ke kanan sebanyak ${n} bit (ROR).`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randomBits(8)) };
  },
  rotateLeft: () => {
    const a = randomBits(8);
    const n = randint(1, 3);
    const correctAnswer = (((parseInt(a, 2) << n) & 255) | (parseInt(a, 2) >> (8 - n))).toString(2).padStart(8, '0');
    const question = `Rotasikan ${a}<sub>2</sub> ke kiri sebanyak ${n} bit (ROL).`;
    return { question, correctAnswer, options: generateUniqueOptions(correctAnswer, () => randomBits(8)) };
  },
};

// === LOGIKA GENERATOR UTAMA ===
function generateQuestion(type) {
  const generator = questionGenerators[type];
  if (!generator) {
    throw new Error(`Tipe soal "${type}" tidak ditemukan.`);
  }
  const { question, correctAnswer, options } = generator();
  const shuffledOptions = shuffleArray(options);
  const correctIndex = shuffledOptions.indexOf(correctAnswer);
  const correctOptionLetter = String.fromCharCode(65 + correctIndex);
  const formattedOptions = {};
  shuffledOptions.forEach((opt, index) => {
    const letter = String.fromCharCode(65 + index);
    formattedOptions[letter] = opt;
  });

  return {
    question: question,
    options: formattedOptions,
    correctOption: correctOptionLetter,
  };
}

function generateUniqueQuizSet(totalQuestions) {
  const quizSet = [];
  const generatedQuestions = new Set();
  const allQuestionTypes = Object.keys(questionGenerators);
  if (totalQuestions <= 0) return [];
  console.log(`Memulai pembuatan ${totalQuestions} soal unik...`);
  while (quizSet.length < totalQuestions) {
    const randomType = allQuestionTypes[randint(0, allQuestionTypes.length - 1)];
    const newQuiz = generateQuestion(randomType);
    if (!generatedQuestions.has(newQuiz.question)) {
      generatedQuestions.add(newQuiz.question);
      quizSet.push(newQuiz);
    }
  }
  console.log(`Berhasil membuat ${quizSet.length} soal unik.`);
  return quizSet;
}