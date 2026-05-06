// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
// import Student from "./Student";

// function App() {
// //definition of props:
//   //Props are used to pass data from one component (parent) to another (child). They are read-only (cannot be changed inside the child).
//   return (
//     <div>
//       <h1>Welcome!</h1>
//       <Student name="Divya" course="B.Tech CSE" />
//       <Student name="Rahul" course="BBA" />
//     </div>
//   );
// }

// export default App




// import React from 'react'
// import { useState } from 'react'

// const App = () => {
//   const[number,setNumber]=useState(0)
//   //UseState:-It is a React Hook used to store and update data inside a component. When state changes, the component re-renders automatically.
//   return (
//     <div>
//         <h1>{number}</h1>
//         <button onClick={()=>setNumber(number+1)}>incre</button>
//         <button onClick={()=>setNumber(number-1)}>decre</button>
//     </div>
//   )
// }

// export default App




import React from 'react'
import { useState,useEffect} from 'react'
//UseEffect:-It is used to perform side effects like:
//Fetching data from API
//Updating DOM
//Setting timers

const App = () => {
  const[data,setData]=useState([]);

  const getData =async()=>{
    try{
      const a=await fetch("https://dummyjson.com/posts");
      const b=await a.json();
      console.log(b.posts);
      setData(b.posts);//storing data inside state


    }catch(error){
      console.log("error");
    }
  }

  useEffect(()=>{
    getData();

  },[]);
  return (
    <div>
      {data.map((each)=>(
        <div key={each.id}>
          <h2>{each.title}</h2>
          <p>{each.body}</p>
          <div>
            {each.tags.map((item)=>(//for mapping over array
            <h5 key={item}>{item}</h5>//h5 is a block element
          ))}
          </div>
          </div>
      ))}
    </div>
  );
};

export default App