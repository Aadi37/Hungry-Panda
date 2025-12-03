import AboutOne from "../Images/AboutOne.jpg";
import AboutTwo from "../Images/AboutTwo.jpg";
import { Link } from "react-router-dom";
const AboutCard = ({ heading, subheading }) => {
    return (
        <div className="container container w-4/5 m-auto">
            <div className="row grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="ColumOne">
                    <img src={AboutOne} alt="AboutOne" loading="lazy" className="rounded-[15px]"/>
                </div>
                <div className="ColumTwo">
                    <div className="TileWrapper">
                        <h5 className="subheading text-[20px]">{subheading}</h5>
                        <h4 className="heading my-5 text-[40px]">{heading}</h4>
                    </div>
                    <div className="AboutBottm">
                        <p className="text-[18px]">India’s most trusted healthy food delivery app designed for people who want to eat clean, feel energetic, and live better every day. 
                            We believe that good food should be fresh, nutritious, and easily accessible—no matter how busy your lifestyle is</p>
                        <div class="btn-group slideinu my-5">
                                                                        <Link to='/About'>
                                                                                        <button class="btn btnCustom btnDark">
                                <span class="font-bold">Read More</span>
                            </button>
                                            </Link>
                        </div>
                    </div>
                </div>
                <div className="ColumThree">
                    <p>“I've been coming to Hungry Panda for years, and I've never been disapply pointed. 
                        The food is always fresh and flavorful, and the ervice.</p>
                    <div className="topImage my-5">
                    <img src={AboutTwo} alt="AboutTwo" loading="lazy" className="rounded-[15px]"/>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default AboutCard;