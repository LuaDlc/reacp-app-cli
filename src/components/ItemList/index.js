import React from "react"; 
import  "./styles.css"
 
 function ItemList({repo}) {
  return (
   <div className="itemList">
    <strong>{repo.name}</strong>
    <p>{repo.full_name}</p>
    <a href="#">Ver repositorio</a>
    <a href="#" className="remove">Remover</a>
    <hr />
   </div>
  )
}

export default ItemList;