import { blogIdeas } from "../Data/BlogData"
const BlogPage = ({ heading, subheading }) => {
    return (
        <div className="container w-4/5 m-auto">
            <div className="row">
                <div className="TileWrapper">
                    <h5 className="subheading text-[20px]">{subheading}</h5>
                    <h4 className="heading my-5 text-[40px]">{heading}</h4>
                </div>
                <ul className='grid grid-cols-1 md:grid-cols-4 gap-10 masonry-gap-5'>
                    {blogIdeas.map((item, id) => (
                        <li key={id} className={`cardShape break-inside-avoid masonry-item ${id}`}>
                            <h4 className="my-3 p-3">{item.title}</h4>
                            <p>{item.description}</p>
                        </li>
                    ))}

                </ul>
            </div>
        </div>
    )
}
export default BlogPage;