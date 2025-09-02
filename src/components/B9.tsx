import { useReducer } from "react"

type Product = {
    id: number,
    name: string,
    description: string,
}
type State = {
    keyword: string,
}
type Action = { type: "SET_KEYWORD", payload: string }
const products: Product[] = [
     { id: 1, name: "Apple iPhone 13", description: "Smartphone moi nhat cua Apple" },
    { id: 2, name: "Samsung Galaxy S21", description: "Smartphone flagship cua Samsung" },
    { id: 3, name: "OnePlus 9 Pro", description: "Smartphone hieu suat cao tu OnePlus" },
    { id: 4, name: "Google Pixel 6", description: "Dien thoai thong minh cua Google" },
    { id: 5, name: "Xiaomi Mi 11", description: "Dien thoai thong minh gia re" },
]
const initialState : State = {
    keyword: ""
}
const reducer = (state: State, action: Action): State =>{
    switch (action.type) {
        case "SET_KEYWORD":
            return {...state, keyword: action.payload}
    
        default:
            return state
    }
}
export default function B9() {
    const [state, dispatch] = useReducer(reducer, initialState)
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        dispatch({type: "SET_KEYWORD", payload: e.target.value.toLowerCase()})
    }
    const filtered = products.filter((pr)=> pr.name.toLowerCase().includes(state.keyword))
    return (
        <>
         <h3>Tim kiem san pham</h3>
         <input type="text " value={state.keyword} onChange={handleChange}/>
         <div>  
            {filtered.length>0?(    
                filtered.map((pr)=>(
                        <div key={pr.id}>   
                        <p>{pr.name}</p>
                        <p>{pr.description}</p>
                        </div>
                ))
            ):( 
                <div>   
                    khong tim thay san phm
                </div>
            )}
         </div>
        </>
    )
}