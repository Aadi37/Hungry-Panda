import emailjs from "@emailjs/browser";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { FaInstagram } from "react-icons/fa";
import { PiYoutubeLogo } from "react-icons/pi";
import { IoLogoDiscord } from "react-icons/io5";
import { FaMapMarkerAlt } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io5";
import { MdEmail } from "react-icons/md";

const Contact = () => {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            "service_fdt9cv6",
            "template_lfuu99p",
            form.current,
            {
                publicKey: "n0wlCxV3Oe648trfm",
            }
        )
            .then(() => {
                alert("Message sent successfully!");
            })
            .catch((error) => {
                console.error("Error:", error);
            });
    };
    return (
        <section id='PageContact'>
            <div className="container m-auto w-4/5 py-20">
                <div className="row grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-20 rounded-xl shadow-lg bg-white p-5">
                    <div className='ContactForm'>
                        <h4 className="font-bold">Feel Free to Write Our Experts</h4>
                        <form ref={form} onSubmit={sendEmail}>
                            <div className='flex gap-5'>
                                <div className='inputField my-5 w-full'>
                                    <label className="my-3">First Name</label>
                                    <input
                                        type="text"
                                        name="name"    // ✅ IMPORTANT
                                        placeholder="First Name"
                                        className="w-full my-2"
                                    />
                                </div>
                                <div className='inputField my-5 w-full'>
                                    <label className="my-3">Last Name</label>
                                    <input
                                        type="text"
                                        name="last_name"    // ✅ IMPORTANT
                                        placeholder="Last Name"
                                        className="w-full my-2"
                                    />
                                </div>
                            </div>

                            <div className='inputField'>
                                <label className="my-3">Email</label>
                                <input
                                    type="email"
                                    name="email"          // ✅ IMPORTANT
                                    placeholder="Email Id"
                                    className="w-full my-2"
                                />
                            </div>

                            <div className='inputField my-5'>
                                <label className="my-3">Description</label>
                                <textarea
                                    name="message"        // ✅ IMPORTANT
                                    className="w-full my-2"
                                ></textarea>
                            </div>

                            <div className='inputField my-5'>
                                <input type="submit" value="Send Request" />
                            </div>
                        </form>

                    </div>
                    <div className="ContactInfo">
                        <h4 className="font-bold ">Get in Touch And We’ll
                            Help Your Business</h4>
                        <div className="FollowUs mt-5">
                            <h4 className="py-2 text-black font-bold">Follow Us On</h4>
                            <ul className="flex gap-5">
                                <li className="text-black"><Link to='https://www.instagram.com/kamle7024/'><FaInstagram /></Link></li>
                                <li className="text-black"><Link to='https://www.linkedin.com/in/aaditya-kamle-43803067/'><IoLogoLinkedin /></Link></li>
                                <li className="text-black"><Link to='https://discord.com/users/aadi_42989'><IoLogoDiscord /> </Link></li>
                            </ul>
                        </div>
                        <div className='Email py-5'>
                          <h4 className="font-bold py-4 ">Email</h4>
                            <Link to='mailto:reactdev@myyahoo.com' className="flex items-center">
                            <span className="mr-4 text-[24px]"><MdEmail /></span>reactdev@myyahoo.com</Link>
                        </div>
                       
                    </div>
                </div>
            </div>
        </section>

    )
}
export default Contact;