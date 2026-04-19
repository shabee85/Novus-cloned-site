export interface ServiceCard {
  title: string;
  description: string;
  bullets: string[];
  href: string;
  iconName: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface CapabilityItem {
  title: string;
  description: string;
  iconName: string;
}

export interface IndustryCard {
  title: string;
  description: string;
  href: string;
}

export interface OutcomeItem {
  title: string;
  description: string;
  href: string;
}

export interface FrameworkStep {
  number: string;
  title: string;
  description: string;
}

export interface BlogPost {
  href: string;
  title: string;
  description: string;
  category: string;
  date: string;
  readTime: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
