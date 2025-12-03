import { Link } from "react-router-dom"
import Logo from "../Images/Logo-white.png"
import { FaInstagram } from "react-icons/fa";
import { PiYoutubeLogo } from "react-icons/pi";
import { IoLogoDiscord } from "react-icons/io5";
import { FaMapMarkerAlt } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { FaGooglePlay } from "react-icons/fa";
import { IoLogoAppleAppstore } from "react-icons/io5";

const Footer = () => {
    return (
        <div className="container container w-4/5 m-auto bg-custom py-10">
            <div className="row grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-10 sm:px-5">
                <div className="FooterOne">
                    <div className="my-5">
                      <img src={Logo} alt="FooterLogo" loading="lazy"/>
                    </div>
                    <p className="text-white px-4">India’s most trusted healthy food delivery app designed for people who want to eat clean, feel energetic, and live better every day. We believe that good food should be fresh, nutritious, and easily accessible—no matter how busy your lifestyle is

</p>

                </div>
                <div className="FooterTwo">
                    <h4 className="FooterHeading my-5 text-white">Quick Links</h4>
                    <ul>
                        <li className="mb-3">
                            <Link to='/' className="font-bold text-white">Home</Link>
                        </li>
                        <li className="mb-3">
                            <Link to='/About' className="font-bold text-white">About</Link>
                        </li>
                        <li className="mb-3">
                            <Link to='/Menu' className="font-bold text-white">Menu</Link>
                        </li>
                        <li className="mb-3">
                            <Link to='/Blog' className="font-bold text-white">Blog</Link>
                        </li>
                        <li className="mb-3">
                            <Link to='/Contact' className="font-bold text-white">Contact</Link>
                        </li>
                    </ul>
                </div>
                <div className="FooterThree">
                   <h4 className="FooterHeading my-5 text-white">Contact Info</h4>
                    <ul>

                        <li className="mb-3 text-white flex items-center">
                            <span className="mr-4 text-[24px]"><MdEmail /></span><Link to='mailto:reactdev@myyahoo.com'>reactdev@myyahoo.com</Link>
                        </li>
                        
                    </ul>
                                            <div className="FollowUs mt-5">
                            <h4 className="py-2 text-black font-bold text-white">Follow Us On</h4>
                            <ul className="flex gap-5">
                                <li className="text-white"><Link to='https://www.instagram.com/kamle7024/'><FaInstagram /></Link></li>
                                <li className="text-white"><Link to='https://www.linkedin.com/in/aaditya-kamle-43803067/'><IoLogoLinkedin /></Link></li>
                                <li className="text-white"><Link to='https://discord.com/users/aadi_42989'><IoLogoDiscord /> </Link></li>
                            </ul>
                        </div>

                </div>
                <div className="FooterFour">
                                       <h4 className="FooterHeading my-5 text-white">Download</h4>
                    <p className="text-white">We blend timeless culinary traditions with modern flair to bring you a dining.</p>
                    <ul className="flex gap-5 my-5">
                                <li className="text-white text-[24px]"><FaGooglePlay /></li>
                                <li className="text-white text-[24px]"><IoLogoAppleAppstore /></li>
                            </ul>
                </div>
            </div>
        </div>
    )
}
export default Footer;