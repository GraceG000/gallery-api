const CategoryPill = ({category}) => {
    return(
        <>
          <div class="bg-amber-500 text-black rounded-full px-4 py-2 font-semibold">
            <p>{category.name}</p>
          </div>
        </>
    )
}
export default CategoryPill;