import { useState } from 'react'
import './App.css'




function App() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [count, setCount] = useState(0);
  const [setup, setSetup] =useState();
  const [delivery, setDelivery] = useState();
  
  function chamelion(isActive){
    
  return{
    backgroundColor: isActive ? '#cc0000' : 'white',
    color: isActive ? 'white' : 'black',
    border: '1px solid #ccc',
    padding: '10px 20px',
    marginRight: '10px',
    cursor: 'pointer',
    borderRadius: '4px',
    fontWeight: 'bold',
  };
  }

  async function getJoke(){
    const url ="https://v2.jokeapi.dev/joke/Any?type=twopart";
    try{
    const joks=await fetch(url);
    const data=await joks.json();
    console.log(data);

    setSetup(data.setup);
    setDelivery(data.delivery);       
    }
    catch{
      console.log("U STUPID NO WORK")
    }
    
  }

  return (
    <>
      <h1>Joke+buttons</h1>
      <div className="card">
        <button onClick={() => {setCount((count) => count + 1);setActiveIndex(0);}}style={chamelion(activeIndex === 0)}>
          count is {count}
        </button>
        <button onClick={()=>{getJoke();setActiveIndex(1);}}style={chamelion(activeIndex === 1)}>Comedy</button>
        <div>
          <p>{setup}</p>
          <p>{delivery}</p>
        </div>
        
      </div>
      
      
    </>
  )
}

export default App

