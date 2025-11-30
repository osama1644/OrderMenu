import { useState } from "react";
import { data } from "../data";
import { UseMealContext } from "../hooks";
function CategoryFiltration() {
  const { filterByCat } = UseMealContext();
  const tags = ["الكل", ...new Set(data.map((meal) => meal.cat))];
  const [tagTitle, setTagTitle] = useState<string>("الكل");
  const handleClick = (tag: string) => {

    setTagTitle(tag);
    filterByCat(tag);
  };
  console.log(tags);
  return (
    <div className="mt-4">
      <ul className="flex gap-1 md:gap-3 justify-center items-center" dir="rtl">
        {tags.map((tag, i) => (
          <li
            key={i}
            className={`py-2 px-2 md:px-3 border rounded cursor-pointer  hover:bg-gray-500 transition border-gray-500 ${
              tag === tagTitle ? "bg-gray-500" : "bg-gray-200"
            }`}
            onClick={() => handleClick(tag)}
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CategoryFiltration;
