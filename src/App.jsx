import { UseState } from "react";
import Products from "./components/Products";

function App(){
  const products = [
    { id:1, title:"Nike", price:"2000", discount:"50%" },
    { id:2, title:"Adidas", price:"4000", discount:"60%" },
    { id:3, title:"Puma", price:"6000", discount:"20%" },
    { id:4, title:"Reebok", price:"6000", discount:"10%" },
    { id:5, title:"Brooks", price:"6000", discount:"30%" },
    { id:6, title:"Saucony", price:"6000", discount:"10%" }
  ];
  return(
    <>
       <div className="card_wrapper">
          {products.map(product => (
            <Products key={product.id} {...product} />
          ))}
        </div>
    </>
  );
}

export default App