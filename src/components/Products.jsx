import { useState} from "react";
function Products(props){
    const [like,setLiked] = useState(false);
    const handleClick = () =>{
        setLiked(!like);
    }
    return(
    <>
        
            <div className="card">
                <h3>{props.title}</h3>
                <p>{props.price}/-</p>
                <p className="highlight">Discount {props.discount}</p>
                <button className="plain" onClick={handleClick}> 
                    <span className={`material-icons ${like ? "fill" : "" }`}>
                        {like ? "favorite" : "favorite_border"}
                    </span>
                </button>
            </div>
      
    </>
)}
export default Products;