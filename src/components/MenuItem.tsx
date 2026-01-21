import type { OrderActions } from '../reducers/order-reducer'
import type { menuItem, } from '../types'
import type { Dispatch } from 'react'

type MenuProps = {
    item : menuItem,
    dispatch :Dispatch< OrderActions>
}


const MenuItem = ({item, dispatch} : MenuProps) => {
  return (
    
    <button onClick={()=> dispatch({type : 'add-item', payload: {item} })} className='border-2 border-teal-400 hover:bg-teal-200 w-full p-3 flex justify-between mb-3 '>
      <p>{item.name}</p>
      <p  className='font-bold'>{item.price}</p>
    </button>
  )
}

export default MenuItem
