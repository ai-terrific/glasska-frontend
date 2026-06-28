import Hero01 from '@/assets/img/banner/banner01.webp'
import Hero02 from '@/assets/img/banner/banner02.webp'

export const submissionStep = [
  { step: 'grading', title: 'grading type' },
  { step: 'add', title: 'add items' },
  { step: 'service', title: 'service level' },
  { step: 'shipping', title: 'shipping' },
  { step: 'billing', title: 'billing' },
  { step: 'confirm', title: 'confirmation' }
]

export const gradingTypeList = [
  { title: 'standard card grading', detail: 'Standard size, memorabilia & Tallboy cards', icon: 'award' },
  {
    title: 'topps chrome special',
    detail: 'Pricing for standard size raw card grading, crossover & reviews',
    icon: 'award-01'
  },
  { title: 'TCG Grading', detail: 'A grading business specializing in Pokemon and sports cards.', icon: 'star' },
  { title: 'comic book & manazine', detail: 'Tailored grading for comics and magazines', icon: 'bug' }
]

export const addedItem = [
  {
    title: '1952 Topps 275 Pat Mullin',
    img: Hero01
  },
  {
    title: 'Donruss 1923 Mat Mullier',
    img: Hero02
  }
]

export const serviceLevel = [
  {
    title: 'economy',
    detail: 'Ideal for  Casual collectors or large sets who prefer low-cost grading options.',
    minCards: '25 cards',
    turnAround: '30 Business',
    price: 5
  },
  {
    title: 'standard',
    detail: 'Ideal for Bulk submitters and collectors who want reliable grading at an affordable price.',
    minCards: '10 cards',
    turnAround: '5-10 Business ',
    price: 10
  },
  {
    title: 'express',
    detail: 'Ideal for High-value cards, time-sensitive grading, or those who want quick results.',
    minCards: '25 cards',
    turnAround: '5-10 Business ',
    price: 39.99
  }
]
