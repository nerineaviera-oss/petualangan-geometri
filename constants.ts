import { ShapeData, ShapeType, QuizQuestion, StoryPage } from './types';

export const SHAPES: ShapeData[] = [
  {
    id: 'persegi',
    name: 'Persegi',
    type: ShapeType.FLAT,
    description: 'Bentuk datar dengan 4 sisi sama panjang dan 4 sudut siku-siku.',
    properties: ['4 sisi sama panjang', '4 sudut siku-siku (90°)'],
    examples: ['Jendela', 'Papan Catur', 'Ubin Lantai'],
    color: 'bg-red-400',
    icon: 'square'
  },
  {
    id: 'segitiga',
    name: 'Segitiga',
    type: ShapeType.FLAT,
    description: 'Bentuk datar dengan 3 sisi dan 3 sudut.',
    properties: ['3 sisi', '3 sudut', 'Bisa sama sisi, sama kaki, atau siku-siku'],
    examples: ['Potongan Pizza', 'Rambu Lalu Lintas', 'Penggaris Segitiga'],
    color: 'bg-yellow-400',
    icon: 'triangle'
  },
  {
    id: 'lingkaran',
    name: 'Lingkaran',
    type: ShapeType.FLAT,
    description: 'Bentuk datar dengan 1 sisi melengkung dan tanpa sudut.',
    properties: ['1 sisi melengkung', 'Tidak punya sudut'],
    examples: ['Roda', 'Jam Dinding', 'Koin'],
    color: 'bg-blue-400',
    icon: 'circle'
  },
  {
    id: 'kubus',
    name: 'Kubus',
    type: ShapeType.SOLID,
    description: 'Bangun ruang dengan 6 sisi persegi yang sama besar.',
    properties: ['6 sisi persegi', '12 rusuk', '8 titik sudut'],
    examples: ['Dadu', 'Kotak Kado', 'Rubik'],
    color: 'bg-green-400',
    icon: 'box'
  },
  {
    id: 'balok',
    name: 'Balok',
    type: ShapeType.SOLID,
    description: 'Mirip kubus tapi sisinya berbentuk persegi panjang.',
    properties: ['6 sisi (pasangan berhadapan sama)', '12 rusuk', '8 titik sudut'],
    examples: ['Buku', 'Lemari Es', 'Kotak Pensil'],
    color: 'bg-purple-400',
    icon: 'package'
  },
  {
    id: 'bola',
    name: 'Bola',
    type: ShapeType.SOLID,
    description: 'Bangun ruang bulat sempurna tanpa sudut.',
    properties: ['1 sisi lengkung', '0 rusuk', '0 titik sudut'],
    examples: ['Bola Sepak', 'Kelereng', 'Melon'],
    color: 'bg-orange-400',
    icon: 'globe'
  },
  {
    id: 'kerucut',
    name: 'Kerucut',
    type: ShapeType.SOLID,
    description: 'Bangun ruang dengan alas lingkaran dan ujung lancip.',
    properties: ['Alas lingkaran', '1 titik puncak', 'Selimut melengkung'],
    examples: ['Topi Ulang Tahun', 'Cone Es Krim', 'Tumpeng'],
    color: 'bg-pink-400',
    icon: 'triangle' 
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Bentuk apa yang punya 3 sisi dan 3 sudut?",
    options: ["Persegi", "Segitiga", "Lingkaran", "Bola"],
    correctAnswer: "Segitiga"
  },
  {
    id: 2,
    question: "Bangun ruang apa yang bentuknya seperti kotak dan bisa ditumpuk?",
    options: ["Bola", "Kerucut", "Kubus", "Lingkaran"],
    correctAnswer: "Kubus"
  },
  {
    id: 3,
    question: "Bentuk apa yang bulat sempurna dan bisa berguling?",
    options: ["Balok", "Persegi", "Bola", "Kubus"],
    correctAnswer: "Bola"
  },
  {
    id: 4,
    question: "Bangun datar apa yang punya 4 sisi sama panjang?",
    options: ["Segitiga", "Persegi", "Persegi Panjang", "Lingkaran"],
    correctAnswer: "Persegi"
  },
  {
    id: 5,
    question: "Bangun ruang apa yang punya alas lingkaran dan satu titik di atas?",
    options: ["Kubus", "Balok", "Bola", "Kerucut"],
    correctAnswer: "Kerucut"
  }
];

export const STORY_PAGES: StoryPage[] = [
  {
    text: "Dahulu kala, hiduplah dua sahabat, Si Bola yang bundar sempurna dan Si Kubus yang kokoh bersudut.",
    imagePlaceholder: "bola_kubus_meet"
  },
  {
    text: "Si Bola sangat suka berguling-guling dari bukit ke lembah, 'Hore! Aku bisa bergerak cepat tanpa hambatan!' serunya.",
    imagePlaceholder: "bola_rolling"
  },
  {
    text: "Sementara itu, Si Kubus merasa bangga. 'Aku kuat dan kokoh! Aku bisa ditumpuk tinggi-tinggi membentuk menara!'",
    imagePlaceholder: "kubus_stack"
  },
  {
    text: "Mereka sempat saling mengejek. 'Kamu tidak bisa ditumpuk!' kata Kubus. 'Kamu lambat!' kata Bola.",
    imagePlaceholder: "arguing"
  },
  {
    text: "Tapi akhirnya mereka sadar, perbedaan itulah yang membuat mereka istimewa. Bola bisa menggelinding, Kubus bisa membangun!",
    imagePlaceholder: "friends_forever"
  }
];