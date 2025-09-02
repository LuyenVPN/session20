import React,{useEffect} from 'react'

export default function B3() {
    console.log("Dau function");
    
    useEffect(() => {
      console.log("reder lan dau");
      
    
      return () => {
        console.log("render trong return effic");
        
      }
    }, [])
    
  return (
    <div>
      <p>Chao mung ban den voi chung toi</p>
    </div>
  )
}
