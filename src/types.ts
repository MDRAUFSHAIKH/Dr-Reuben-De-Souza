export interface Procedure {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  category: 'Face' | 'Body' | 'Breast' | 'Reconstructive';
  details: {
    overview: string;
    candidates: string[];
    benefits: string[];
    steps: string[];
    recovery: string;
    risks: string[];
    faqs: { question: string; answer: string }[];
  };
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}
