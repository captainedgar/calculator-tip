import MenuItem from "./components/MenuItem.js"
import {menuItems} from "./data/db"
import ConsumoItem from './components/ConsumoItem.js'
import OrderTotal from "./components/OrderTotal.js"
import TipPercentage from "./components/TipPercentage.js"
import { useReducer } from "react"
import { initialState, orderReducer } from "./reducers/order-reducer.js"





function App() {
  


  const [ state, dispatch] = useReducer(orderReducer, initialState)


  return (
    <>
  <header  className=" bg-green-400 py-4 ">
      <h1 className="text-4xl text-center">Calculadora de propinas</h1> 
   </header>

   <main className=" max-w-7xl mx-auto py-20 grid md:grid-cols-2 space-x-4">  
    {/* max-w-7xl (Limita el ancho máximo del elemento. Evita que el contenido se estire demasiado en pantallas grandes.) 
        mx-auto  (el contenedor queda centrado horizontalmente)
        py-20( padding arriba y abajo)
        grid (Convierte el contenedor en un grid container. Permite usar columnas y filas con grid-cols-*.)
    */}
    <div>
       <h2 className="font-bold text-3xl mt-7 " >Menu</h2>
       <div  className=" mb-2.5">
       {menuItems.map(item =>(
        <MenuItem
         item={item}
         dispatch = {dispatch}
        key={item.id}

        
        
        />
        
       ))}
       </div>
    </div>
   
    <div>
     
      
    
{state.order.length > 0 ?(
<>
  <ConsumoItem 
      order={state.order}
     dispatch={dispatch}
      />

      <TipPercentage
      
      dispatch={dispatch}
        tip ={state.tip}
       
      />
       

       <OrderTotal
       order={state.order}
       tip={state.tip}
       dispatch = {dispatch}
       />
</>
      

     ) : (
 
  <p className="text-center">La orden está vacia. </p>

)}
    </div>
    <div>

      

    </div>

   </main>
   
    </>
  )
}

export default App
