///rfc---------------------- 
//import React from 'react'

//export default function App() {
  //return (
    //<div>App</div>
 // )
//}

//rafc-----------------------------
//import React from 'react'
//
//export const App = () => {
//  return (
//    <div>App</div>
//  )
//}

//rfce-----------------------
//import React from 'react'
//
//function App() {
//  return (
//    <div>App</div>
//  )
//}
//
//export default App
//-----------------------------------
//ชื่อ component ต้องขึ้นต้นด้วยตัวใหญ่เสมอ
//ใช้ react fragment แทน div ถ้าไม่จำเป็นต้องใช้ div

import React from 'react'

export default function App() {
  const iotwow = {textAlign: "center", color: "red"}

  return (
    <>
    {/* <h1 style="color:red; textAlign:center"> */}
    <h1 style={{color:"purple", textAlign:"center"}}>
      Rapassara TAntichawaochanon
    </h1>
    <hr />
    <p style={iotwow}>
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic, eos!
    </p>
    <h3>
      Lorem, ipsum dolor.
    </h3>
    <p style={iotwow}>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex, nulla.
    </p>
    <hr />
    <span>
      Created by Rapassara
    </span>
    </>
  )
}
