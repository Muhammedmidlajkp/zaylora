import type { FaqItem } from '@/types';

export const FAQS: FaqItem[] = [
  {
    id: 'sizing',
    question: 'Sizing and length',
    answer:
      'Choose your usual size from XS to XL. For a purdah, choose a length from 52 to 58 inches: measure from the top of your shoulder to the floor in the shoes you will wear, and pick the closest length. The product page also lists the coverage details for every piece: sleeve, length, lining and sheerness.',
  },
  { id: 'delivery', question: 'Delivery', answer: 'Delivery details are shown at checkout and after you place your order.' },
  { id: 'cod', question: 'Cash on delivery', answer: 'In India you can pay when your order arrives. Choose Cash on delivery at checkout.' },
  {
    id: 'exchanges',
    question: 'Exchanges',
    answer:
      'If the size or length is not right, you can request an exchange from your account. Choose the piece, tell us why, and pick the size and length you would like instead.',
  },
  {
    id: 'care',
    question: 'Care',
    answer: 'Care steps are listed on each product page. For delicate fabrics such as Chanderi, we recommend gentle care.',
  },
];

export interface HelpTopic {
  /** The FAQ item this card opens. */
  faqId: string;
  title: string;
  text: string;
}

export const HELP_TOPICS: HelpTopic[] = [
  { faqId: 'sizing', title: 'Sizing and length', text: 'Find your size and your purdah length.' },
  { faqId: 'delivery', title: 'Delivery', text: 'Where we deliver and when to expect your order.' },
  { faqId: 'cod', title: 'Cash on delivery', text: 'How paying on delivery works.' },
];
