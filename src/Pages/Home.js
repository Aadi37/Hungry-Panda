import Banner from "../Component/Banner"
import Collection from "../Component/Collection"
import AboutCard from "../Component/AboutCard"
import ProductCard from "../Component/ProductCard"
import ClientFeedback from "../Component/ClientFeedback"
import shapebg from "../Images/shapebg.png"
import Blogs from "../Component/Blogs"
const Home = () => {
    return (
      <div className="HomePage">
         <section className="BannerWrapper" style={{backgroundImage:`url(${shapebg})`,backgroundColor:`#0d1e2b`}}>
            <Banner/>
         </section>
         <section id="CollectionData" className="py-10">
            <Collection subheading="Category" heading="Browse Our Category"/>
         </section>
         <section id='AboutCard' className="py-10">
             <AboutCard subheading="About Us" heading="delicious Foods Awaits"/>
         </section>
       <section id='ProductCard' className="py-10">
             <ProductCard subheading="Our Foods" heading="Our Delicious Foods"/>
         </section>
         <section id="ClientFeedback" className="py-10">
             <ClientFeedback subheading="Customer Feedback & Review" heading="Real Stories. Real Experiences. Real Healthy Living."/>
         </section>
         <section id="Blog" className="py-10">
           <Blogs subheading="News & Blogs" heading="Our Latest News & Blogs
"/>
         </section>
      </div>
    )
}
export default Home;