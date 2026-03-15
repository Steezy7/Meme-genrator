import Header from "./Components/Header"
import Form from "./Components/Form"
import React from "react"

export default function App(){
    return(
        <main>
            <Header/>
            <Form/>
        </main>
    )
}

// import React from "react";

// export default function App() {
//   const [starWars, setStarWars] = React.useState({});
//   const [count, setCount] = React.useState(1);

//   React.useEffect(() => {
//     const getData = async () => {
//       try {
//         const response = await fetch(`https://swapi.py4e.com/api/people/${count}`);
//         const data = await response.json();
//         setStarWars(data);
//       } catch (error) {
//         console.error("Failed to fetch character:", error);
//       }
//     };
//     getData();
//   }, [count]);

//   return (
//     <div>
//       <h2>The count is {count}</h2>
//       <button onClick={() => setCount(prevCount => prevCount + 1)}>
//         GET NEXT CHARACTER
//       </button>
//       <pre>{JSON.stringify(starWars, null, 2)}</pre>
//     </div>
//   );
// }
