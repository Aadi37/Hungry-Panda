import { products } from "../Data/Product.js";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../Context/CartContext";
const ProductCard = ({ heading, subheading }) => {
   const { addToCart } = useContext(CartContext);
   
   return (
      <div className="container container w-4/5 m-auto">
         <div className="row">
            <div className="TileWrapper text-center">
                   <h5 class="subheading text-[20px]">{subheading}</h5>
                        <h4 className="heading my-5">{heading}</h4>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-10 my-10">
               {products.map((item, id) => (
                  
                  <li key={id} className="ProductCards">
                     <div className="ProductImage">
                        <img src={item.image} alt="{item.title}" loading="lazy" />
                     </div>
                     <div className="ProductInfo my-5 text-center">
                        <h4>{item.title}</h4>
                        <p className="my-3">{item.price}</p>
                     </div>
                     <div>
                        <div class="btn-group slideinup">
                           <button class="btn btnCustom" onClick={() => addToCart(item)}>
                              <span class="font-bold"> Add To Cart</span>
                           </button>
                        </div>
                     </div>
                  </li>
               ))}
            </ul>
         </div>
      </div>
   )
}
export default ProductCard;