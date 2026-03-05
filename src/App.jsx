import {useState} from "react";
import "./App.css";
function App(){
  const [qr,setQr]=useState("");

  const getQr=()=>{
    
     const randomText = Math.random().toString(36).substring(7);
   const url = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${randomText}`;
    setQr(url);
  }
   return(
    <>
    <div className="container">
    <h1>Here is your <span style={{color:"#2C82F6"}}>Random </span> QR Code</h1>
    <div className="qrimg">
      {qr && <img src={qr} alt="qr"></img>}
    </div>
    <button onClick={getQr}>Generate Qr</button>
    <p style={{color:"#3B82F6"}}>Take me to the QR Generator</p>
    
    </div>
    </>
  )
}
export default App;