export type Profile = {
  level: string;
  sports: string[];
  frequency: string;
  injuries: string;
  goals: string[];
};

export type Product = {
  name: string;
  price: number;
  url: string;
};

export type Exercise = {
  id: number;
  name: string;
  category: string;
  difficulty: string;
  duration: string;
  muscles: string[];
  benefits: string[];
  instructions: string[];
  mistakes: string[];
  products: Product[];
};

export type QcmQuestion = {
  id: keyof Profile;
  question: string;
  options: string[];
  multiple?: boolean;
};
