export enum ShapeType {
  FLAT = 'FLAT', // Bangun Datar
  SOLID = 'SOLID' // Bangun Ruang
}

export interface ShapeData {
  id: string;
  name: string;
  type: ShapeType;
  description: string;
  properties: string[];
  examples: string[];
  color: string;
  icon: string; // Simple representative char or emoji
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface StoryPage {
  text: string;
  imagePlaceholder: string; // URL or type for local rendering
}

export enum AppSection {
  HOME = 'HOME',
  LEARN_2D = 'LEARN_2D',
  LEARN_3D = 'LEARN_3D',
  COMPARE = 'COMPARE',
  STORY = 'STORY',
  ACTIVITY = 'ACTIVITY',
  QUIZ = 'QUIZ',
  TUTOR = 'TUTOR'
}