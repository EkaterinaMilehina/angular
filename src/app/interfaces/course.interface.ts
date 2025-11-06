export interface Course {
  id: number;
  title: string;
  creationDate: Date;
  duration: number; // в минутах
  description: string;
  topRated?: boolean;
  authors: string[];
}
