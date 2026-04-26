export interface LearningRecord {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  rating: number;
  reviews: number;
  priceUsd: number;
  duration: string;
  level: string;
  features: string[];
}
