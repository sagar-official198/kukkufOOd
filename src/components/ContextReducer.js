import React,{createContext, useContext,useReducer} from 'react'
const CartStateContext= createContext();
const CartDispatchContext= createContext();

const reducer =(state, action)=>{
switch (action.type) {
    case "ADD"://add  only 1 item by index
        return [...state,{id:action.id,name:action.name,qty:action.qty,size:action.size,price:action.price,img:action.img}]
        break;

    case 'REMOVE':
      return state.filter((_, index) => index !== action.index); //removes only 1 item by index
      
    case "DROP":
      return [];

    default:
      return state;
}
}

export const CartProider=({children})=>{

    const [ state, dispatch]=useReducer(reducer,[])
    return(
<CartDispatchContext.Provider value={dispatch}>
    <CartStateContext.Provider value={state}>
            {children}
    </CartStateContext.Provider>
</CartDispatchContext.Provider>

    )
}
export const useCart=()=> useContext(CartStateContext);
export const useDispatchcart=()=> useContext(CartDispatchContext);
