import CategoryFiltration from "./CategoryFiltration";

function MealsMenu() {
  return (
    <div className="pt-5 bg-gray-200">
      <h1 className=" mx-auto border-b-4 text-slate-600 border-b-slate-800 w-fit pb-3 text-3xl font-bold">
        قائمه الطعام
      </h1>
      <CategoryFiltration />
    </div>
  );
}

export default MealsMenu;
