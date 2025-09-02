// import React,{useState} from 'react'

// export default function B2() {
//     const [user, setUser] = useState("");
//     const [displays, setDisplay]=useState(false)
//     const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
//         const {name,value}=target.value
//         setUser((...user,[name]: value))
//     }
//     const handleClick=(e:React.FormEvent<HTMLFormElement>)=>{
//         e.prevenDefault()
//         setDisplay(true)
//     }
//   return (
//     <div>
//       <h1>Thong tin nguoi dung</h1>
//       <input type="text" value={user.name} name="name" onChange={handleChange} placeholder="Nhap ten"/>
//       <input type="text" value={user.email} name="email" onChange={handleChange} placeholder="Email"/>
//       <button onClick={handleClick}>Gui</button>

//     </div>
//   )
// }
// import React, { useState } from "react";

// type User = {
//   name: string;
//   email: string;
// };

// export default function B2() {
//   const [user, setUser] = useState<User>({ name: "", email: "" });
//   const [display, setDisplay] = useState(false);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setUser({ ...user, [name]: value });
//   };

//   const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
//     e.preventDefault();
//     setDisplay(true);
//   };

//   return (
//     <div>
//       <h1>Thong tin nguoi dung</h1>
//       <input
//         type="text"
//         value={user.name}
//         name="name"
//         onChange={handleChange}
//         placeholder="Nhap ten"
//       />
//       <br />
//       <input
//         type="text"
//         value={user.email}
//         name="email"
//         onChange={handleChange}
//         placeholder="Email"
//       />
//       <button onClick={handleClick}>Gui</button>

//       {display && (
//         <div>
//           <p>Name: {user.name}</p>
//           <p>Email: {user.email}</p>
//         </div>
//       )}
//     </div>
//   );
// }
import React, { useState } from "react";

type User = {
  name: string;
  email: string;
};

export default function B2() {
  const [user, setUser] = useState<User>({ name: "", email: "" });
  const [display, setDisplay] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setDisplay(true);
  };

  return (
    <div>
      <h1>Thong tin nguoi dung</h1>
      <input
        type="text"
        value={user.name}
        name="name"
        onChange={handleChange}
        placeholder="Nhap ten"
      />
      <br />
      <input
        type="text"
        value={user.email}
        name="email"
        onChange={handleChange}
        placeholder="Email"
      />
      <button onClick={handleClick}>Gui</button>

      <div style={{ display: display ? "block" : "none" }}>
        <p>Name: {user.name}</p>
        <p>Email: {user.email}</p>
      </div>
    </div>
  );
}
