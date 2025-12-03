import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Logo from "../Images/Logo.png";
import Logowhite from "../Images/Logo-white.png"
import security from "../Images/security.png";
import menuImage from "../Images/menu.png"
import bag from "../Images/bag.png"
import closewindow from "../Images/close-window.png"
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { FaBarsStaggered } from "react-icons/fa6";

const Header = () => {
    const { cart } = useContext(CartContext);

    const totalItems = cart.reduce((total, item) => total + item.qty, 0);

    // Total quantity (sum of all items)

    const [username, setUsername] = useState(null);
    const [menu, SetMenu] = useState(false);
    const MenuOpen = () => {
        SetMenu(!menu)
    }
    const MenuClose = () => {
        SetMenu(false)
    }
    useEffect(() => {
        const savedUser = JSON.parse(localStorage.getItem("user"));
        setUsername(savedUser?.fname || null);
    }, []);
    const handleLogout = () => {
        localStorage.removeItem("user"); // remove user data
        window.location.href = "/login"; // redirect to login page
    };

    // Runs on page load
    return (
        <header>
            <div className="container w-4/5 m-auto">
                <div className="row flex items-center  justify-between py-5">
                    <div className="logo md:basis-[20%] basic-1/2">
                        <Link to='/'>
                            <img src={Logowhite} alt="logo" loading="lazy" width={300} />
                        </Link>
                    </div>
                    <nav className="basis-[70%]  hidden md:block">
                        <ul className="flex gap-10 self-center justify-self-center">
                            <li>
                                <Link to='/' className="font-bold text-white">Home</Link>
                            </li>
                            <li>
                                <Link to='/About' className="font-bold text-white">About</Link>
                            </li>
                            <li>
                                <Link to='/Menu' className="font-bold text-white">Menu</Link>
                            </li>
                            <li>
                                <Link to='/Blog' className="font-bold text-white">Blog</Link>
                            </li>
                            <li>
                                <Link to='/Contact' className="font-bold text-white">Contact</Link>
                            </li>
                        </ul>
                    </nav>

                    <div className="md:basis-[10%] flex md:block basic-1/2 gap-5">
                        <div className="ToggalNav block md:hidden">
                            <div className="ToggleMenu" onClick={MenuOpen}>
                                <span className="text-white size-[24px]">

                                    <FaBarsStaggered />

                                </span>
                            </div>

                            <ul className={`${menu ? "menublock" : "menuHide "}  mobile-menu`}>
                                <li>
                                    <img src={closewindow} alt="closemenu" loading="lazy" onClick={MenuClose} className="closeMenu" />
                                </li>
                                <li>
                                    <Link to='/' className="font-bold">Home</Link>
                                </li>
                                <li>
                                    <Link to='/About' className="font-bold">About</Link>
                                </li>
                                <li>
                                    <Link to='/Menu' className="font-bold">Menu</Link>                                </li>
                                <li>
                                    <Link to='/Blog' className="font-bold">Blog</Link>
                                </li>
                                <li>
                                    <Link to='/Contact' className="font-bold">Contact</Link>
                                </li>
                            </ul>
                        </div>
                        {username ? (
                            <div>
                                <ul className="flex gap-5 self-center ">
                                    <li>
                                        <span className="font-bold">Hello, {username}</span>
                                    </li>
                                    <li>
                                        <button onClick={handleLogout}>Logout</button>
                                    </li>
                                </ul>
                            </div>

                        ) : (
                            <ul className="flex gap-5 self-center ">
                             

                                <li>
                                    <button className="relative">
                                        <img src={bag} alt='cart' loading="lazy" width={32} />
                                        <span className="cartCount ml-1 bg-red-500 text-white px-2 py-0.5 rounded-full">
                                            {totalItems}
                                        </span>
                                    </button>
                                </li>
                            </ul>
                        )}

                    </div>
                </div>
            </div>
        </header>
    )
}
export default Header;