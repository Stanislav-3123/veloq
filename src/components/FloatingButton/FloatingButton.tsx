import {Link} from "react-scroll";
import {useEffect, useState} from "react";

const FloatingButton = () => {
    const [showButton, setShowButton] = useState(true);
    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);
    const handleScroll = () => {
        if (window.scrollY < 4900) {
            setShowButton(true);
        } else {
            setShowButton(false);
        }
    };
    return (
        <>
            {showButton ? <div className="animate-fade-up animate-once animate-duration-300 animate-delay-1000 animate-ease-in
            mb:hidden fixed bottom-[30px] right-[30px] z-30 bg-neutral-100 rounded-[40px]">
                    <Link to={"contactForm"} offset={-120} smooth={true} duration={900}
                          className="w-[163px] h-[75px] px-8 py-4 bg-rose  rounded-[20px] shadow flex-col justify-center items-center inline-flex">
                        <div className="text-white text-base font-semibold font-['Epilogue'] leading-tight">Get started!
                        </div>
                        <svg
                            className=" mb:w-[40px] mb:h-[30px] w-8 h-[30px] bg-[url('/images/arrow-white.svg')] bg-no-repeat bg-cover animate-bounce"/>
                    </Link>
                </div>
                : null}
        </>
    );
};

export default FloatingButton;