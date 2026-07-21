export interface Lead {
  name: string;
  email: string;
  phone: string;
  company: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Program {
  id: string;
  title: string;
  category: string;
  duration: string;
  format: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
}
