import { categoryData } from "../Data/categoryData.js"
const Collection = ({ subheading, heading }) => {
    return (
        <>
            <div className="container container w-4/5 m-auto">
                <div className="row">
                    <div className="TileWrapper text-center">

                        <h5 class="subheading text-[20px]">{subheading}</h5>
                        <h4 className="heading my-5">{heading}</h4>
                    </div>
                    <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 my-10">
                        {categoryData.slice(0, 6).map((item, id) => (
                            <li key={id} className="collectionCard">
                                <div className="CollectionImage">
                                    <img src={item.icon} alt="" loading="lazy" />
                                </div>
                                <div className="collectionTitle">
                                    <h5 className="my-2">{item.title}</h5>
                                    <h6>{item.subtitle}</h6>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Collection;