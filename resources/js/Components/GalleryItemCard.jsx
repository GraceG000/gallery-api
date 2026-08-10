import CategoryPill from "./CategoryPill";

const GalleryItemCard = ({categories}) => {
    return(
        <>
          <div>
             <div class="image-section">
                <img src={galleryItem.image} alt={galleryItem.name} />
             </div>
             <div>
                <div class="info-section">
                { category && 
                 categories.map(category => (
                    <CategoryPill key={category.id} category={category} />
                ))}
                </div>
               
             </div>
          </div>
        </>
    )
}
export default GalleryItemCard;