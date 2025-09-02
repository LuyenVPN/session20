import React,{useState} from 'react'

export default function B1() {
    const [stringLength, setStringLength] = useState("")
    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const length= e.target.value.length
        if(length >5){
            setStringLength("Do dai chuoi lon hon 5")
        }else{
            setStringLength("")
        }
    }
  return (
    <div>
      <h2>Kiem tra chuoi nhap vao</h2>
      <input type="text" placeholder="Nhap vao day" onChange={handleChange}/>
      <p>{stringLength}</p>
    </div>
  )
}
