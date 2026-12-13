
export interface AccordionItem {
  id: number;
  question: string;
  answer: string;
}

export const accordionData: AccordionItem[] = [
  {
    id: 1,
    question: "What is React?",
    answer:
      "React is a JavaScript library used to build interactive and reusable user interfaces, especially for web applications.",
  },
  {
    id: 2,
    question: "What is JSX?",
    answer:
      "JSX stands for JavaScript XML. It allows developers to write HTML-like syntax inside JavaScript or TypeScript code.",
  },
  {
    id: 3,
    question: "What are React Components?",
    answer:
      "Components are independent and reusable pieces of UI. They help divide a React application into smaller, manageable parts.",
  },
  {
    id: 4,
    question: "What are Props in React?",
    answer:
      "Props are used to pass data from a parent component to a child component. They are read-only.",
  },
  {
    id: 5,
    question: "What is useState?",
    answer:
      "useState is a React Hook that allows functional components to manage and update their state.",
  },
];
