import React from "react";

export default function Pads(props){
    const style = {
        backgroundColor : props.color
    }
    return(
        <main>
            <button 
            style={style} 
            className= {props.state ? "on": ""}
            onClick={()=> props.click(props.id)}> 

            </button>
        </main>
    )
}