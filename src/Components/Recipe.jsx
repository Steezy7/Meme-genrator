import React from "react"
import Markdown from 'react-markdown'
export default function Recipe(props){
    return (
        <div>
        { props.shown && <section className="suggested-recipe-container">
            <h2>Chef Claude Recommends:</h2>
            <Markdown>{props.shown}</Markdown>
        </section>} 
        </div>
    )
}