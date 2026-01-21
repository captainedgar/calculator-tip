export type menuItem ={
    id: number,
    name: string, 
    price: number,
    quantity: number,
    category: string
} 

export type OrderState = {
  order: OrderItem[]
  tip: number
}


export type OrderItem = menuItem
export type currencyAmount = menuItem
