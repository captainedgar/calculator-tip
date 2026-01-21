import type { menuItem, OrderItem } from "../types"; 

// 1️⃣ ESTADO DEL REDUCER
export type OrderState = {
  order: OrderItem[]
  tip: number
}

// 2️⃣ ACCIONES
export type OrderActions =
  | { type: 'add-item'; payload: { item: menuItem } }
  | { type: 'remove-item'; payload: { id: OrderItem['id'] } }
  | { type: 'place-order' }
  | { type: 'add-tip'; payload: { value: number } }

// 3️⃣ ESTADO INICIAL (EXPORTADO Y TIPADO)
export const initialState: OrderState = {
  order: [],
  tip: 0
}

// 4️⃣ REDUCER
export const orderReducer = (
  state: OrderState = initialState,
  action: OrderActions
): OrderState => {

  switch (action.type) {

    case 'add-item': {
      const itemExists = state.order.find(
        orderItem => orderItem.id === action.payload.item.id
      )

      let updatedOrder: OrderItem[]

      if (itemExists) {
        updatedOrder = state.order.map(orderItem =>
          orderItem.id === action.payload.item.id
            ? { ...orderItem, quantity: orderItem.quantity + 1 }
            : orderItem
        )
      } else {
        const newItem: OrderItem = {
          ...action.payload.item,
          quantity: 1
        }
        updatedOrder = [...state.order, newItem]
      }

      return {
        ...state,
        order: updatedOrder
      }
    }

    case 'remove-item':
      return {
        ...state,
        order: state.order.filter(
          item => item.id !== action.payload.id
        )
      }

    case 'place-order':
      return initialState

    case 'add-tip':
      return {
        ...state,
        tip: action.payload.value
      }

    default:
      return state
  }
}
