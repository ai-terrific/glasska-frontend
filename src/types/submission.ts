import { type GradingType } from './pay'

export type GradingItemType = 'standard card grading' | 'topps chrome special' | 'TCG Grading' | 'comic book & manazine'

export interface GradingDetailsType {
  itemType: GradingItemType
  cardAmount: number
  declValue: number
  serviceLevel: GradingType
}

export interface Shipping {
  address: string
  method: string
  paymentAccount: string
}
