import React, { useMemo, useState } from "react";
import { ProductData } from "../data/ProductData";
import Productcard from "../component/product/Productcard";

function Shoppage() {

  const [product, setproduct] = useState(ProductData);
  const [selectbrand, setselectbrand] = useState("");
  const [selectcategory, setselectcategory] = useState("");

  const filterproduct = product.filter((item) => {
  const Brand =
    selectbrand === "" || item.brand === selectbrand;

  const Category =
    selectcategory === "" || item.category === selectcategory;

  return Brand && Category;
});

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <select 
      value={selectbrand}
      onChange={(e)=>setselectbrand(e.target.value)}
      >
        <option value="">ALL</option>
        <option value="ASUS">ASUS</option>
        <option value="Samsung">Samsung</option>
      </select>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {filterproduct.map((item) => (
          <Productcard
            key={item.id}
            product={item}
          />
        ))}

      </div>

    </div>
  );
}

export default Shoppage;