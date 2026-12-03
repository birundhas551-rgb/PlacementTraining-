// // import './App.css'
// // import { useState } from 'react'

// // function App() {
// //     const [count, setCount] = useState(0)

// //     const increment = () => {
// //         setCount(count + 1)
// //         console.log(count + 1)
// //     }

// //     const decrement = () => {
// //         setCount(count - 1)
// //         console.log(count - 1)
// //     }

// //     const reset = () => {
// //         setCount(0)
// //         console.log(0)
// //     }

// //     return (
// //         <>
// //             <h1>Counter: {count}</h1>

// //             <button onClick={increment}>Increment +</button>
// //             <button onClick={decrement}>Decrement -</button>
// //             <button onClick={reset}>Reset</button>
// //         </>
// //     )
// // }

// // export default App
// // import './App.css'
// // import { useState } from 'react'

// // function App() {
// //     const [score, setScore] = useState(0)

// //     return (
// //         <div className="cricket">
// //             <h1> Cricket Score Game</h1>
// //             <h2>{score} Runs</h2>

// //             <button onClick={() => setScore(score + 4)}>4 Runs</button>
// //             <button onClick={() => setScore(score + 6)}>6 Runs</button>
// //             <button onClick={() => setScore(0)}>Reset Score</button>
// //         </div>
// //     )
// // }
// ///////render-calling usereffect func here.

// // export default App
// import { useState, useEffect } from 'react'
//   function App(){
//      const [count, setCount] = useState(0)
//     //1.Without Dependency Array:
//     //it will run at initial render
//   //   //after every subsequentrender
//   //   userEffect(()=>{
//   //     console.log("Use Effect is Working");
//   //    })
//   //    return(
//   //     <div>
//   //     <h1>Hello World!</h1>
//   //     </div>
//   //    )
//   // }
//   // export default App;

//   //2.with Dependency Array:
//   //it will run at initial render
//   //it will never render

//   //  userEffect(()=>{
//   //     console.log("Use Effect is Working");
//   //    },[])
//   //    return(
//   //     <div>
//   //     <h1>Hello World!</h1>
//   //     </div>
//   //    )

//   //3.Dependency Array with Values
//   //it will run at initial render
//   //if we update the count,then it will render
//    userEffect(()=>{
//       console.log("Use Effect is Working");
//      },[count])
//      return(
//       <div>
//       <h1>Count:{count}</h1>
//       <button onClick={()=>setCount(count+1)}>Increment</button>
//       </div>
//      )
//   }
//   export default App; 



// import { useState, useEffect } from 'react'

// function App() {
//     const [count, setCount] = useState(0)

//     useEffect(() => {
//         console.log("Use Effect is Working")
//     }, [count])

//     return (
//         <>
//             <h1>Count: {count}</h1>

//             <button onClick={() => setCount(count + 1)}>
//                 Increment
//             </button>
//         </>
//     )
// }

// export default App


// // import { useEffect } from 'react'

// // function App() {
// //     // Tab changing
// //     useEffect(() => {
// //         document.title = "React App"
// //     }, [])

// //     return (
// //         <div>
// //             <h1>Hello World!</h1>
// //         </div>
// //     )
// // }

// // export default App




import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";
import Page3 from "./pages/Page3";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Page1 />} />
          <Route path="/page2" element={<Page2 />} />
          <Route path="/page3" element={<Page3 />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>© 2026 NOVA. All rights reserved.</p>
        <p>Designed with React & passion.</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
