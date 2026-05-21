import {NavLink} from "react-router-dom";
import {Link} from "react-scroll";

const scrollToTop = () => window.scrollTo({top: 0, behavior: 'smooth'})

const Header = () => {
    return (
        <header className="mb:mx-auto mb:max-w-[1920px] hidden mb:block mb:bg-white mb:bg-opacity-50 mb:backdrop-blur-[20px] mb:rounded-b-[20px] mb:fixed mb:top-0 mb:left-0 mb:right-0 z-40 mb:z-[40]">
            <nav className="flex flex-row items-center w-full justify-between">
                <div className="rounded-[20px] flex border border-black border-opacity-10">
                    <NavLink to={'/veloq'} onClick={scrollToTop} className="border-r rounded-l-[20px] duration-200 flex w-48 h-20 p-2.5 hover:bg-white  justify-center items-center cursor-pointer">
                        About
                    </NavLink>
                    <NavLink to={'/policies'} onClick={scrollToTop} className="duration-200 hover:bg-white rounded-r-[20px] border-l flex w-48 h-20 p-2.5 justify-center items-center cursor-pointer">
                        Policies
                    </NavLink>
                </div>
                <Link to={'/'} smooth={true} duration={900} onClick={() =>  window.scrollTo({ top: 0 })} className="cursor-pointer w-[112px] h-[49px] bg-[url('/images/Veloq.svg')] bg-center bg-cover my-3.5"></Link>
                <div className="rounded-[20px] flex border border-black border-opacity-10">
                    <NavLink onClick={scrollToTop} to={'/contacts'} className="duration-200 hover:bg-white rounded-[20px] flex w-48 h-20 p-2.5 justify-center items-center cursor-pointer">Contacts</NavLink>
                    <Link to={"contactForm"} offset={-120} smooth={true} duration={900} className="hover:bg-stone duration-200 flex w-48 h-20 p-2.5 justify-center items-center cursor-pointer bg-rose rounded-[20px] text-white text-xl font-bold">
                        Let's talk
                    </Link>
                </div>
            </nav>
        </header>
    );
};

export default Header;

