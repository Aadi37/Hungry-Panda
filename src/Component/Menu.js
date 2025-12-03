import { useState } from "react";
import { foodData } from "../Data/FoodData";

const categories = ["All Foods", "Burger", "Pizza", "Sushi", "Chicken", "Fries"];

const Menu = () => {
   const [activeTab, setActiveTab] = useState("All Foods");

   const filteredData =
      activeTab === "All Foods"
         ? foodData
         : foodData.filter((item) => item.categories.includes(activeTab));

   return (
      <div className="container w-4/5 m-auto">
         <div className="row">

            {/* TAB BUTTONS */}
            <div className="tabButton flex flex-wrap gap-20 mb-6 justify-center">
               {categories.map((cat) => (
                  <button key={cat}
                     onClick={() => setActiveTab(cat)} 
                     className=
                     {`px-5 btn btnCustom btnDark ${activeTab === cat
                           ? "btn btnCustom btnDark active"
                           : "btn btnCustom btnDark"
                        }`}
                     ><span class="font-bold"> {cat}</span></button>
               ))}
            </div>

            {/* FILTERED ITEMS */}
            <div className="TabContent">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredData.map((food, index) => (
                     <div key={index} className="p-5 rounded-xl shadow-lg bg-white grid grid-cols-1 md:grid-cols-2 items-center">
                        <div className="menuImage">
                           <img src={food.img} alt={food.title} className="mb-4 rounded-xl" />

                        </div>
                        <div className="MenuDetails my-4">
                           <h3 className="text-xl font-semibold">{food.title}</h3>
                           <p className="text-sm text-gray-600 mt-1">{food.description}</p>
                           <p className="text-lg font-bold mt-3">${food.price}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>

         </div>
      </div>
   );
};

export default Menu;
