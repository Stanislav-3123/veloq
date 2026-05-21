import {Link} from "react-router-dom";
import {useState} from "react";
import {LetsTalkButton} from "./LetsTalkButton.tsx";


const MobileHeader = () => {


    const [isOpen, setIsOpen] = useState(true);
    const handleClick = () => {
        window.scrollTo({top: 0, behavior: 'smooth'})
        setIsOpen(true);
    }
    const scrollToTop = () => {
        window.scrollTo({top: 0, behavior: 'smooth'})
    }
    return (
        <>
            {
                isOpen ? <div
                        className="mb:hidden w-full fixed top-0 h-20 px-4 bg-white rounded-bl-[20px] rounded-br-[20px] shadow-lg justify-between items-center inline-flex z-40">
                        <div onClick={scrollToTop}
                            className=" w-28 h-[49px] bg-[url('/images/Veloq.svg')] bg-center bg-cover relative"/>
                        <div onClick={() => setIsOpen(false)}
                             className=" w-14 h-14 p-4 bg-neutral-50 rounded-[20px] justify-center items-center flex">
                            <div
                                className="w-6 h-6 relative bg-[url('/images/menu.svg')] bg-center bg-cover"/>
                        </div>
                    </div>
                    :
                    <div className="fixed w-full h-full z-40 bg-black bg-opacity-40">
                        <div
                            className="absolute right-0 animate-open-mobile-menu z-40 w-4/5 self-end h-full p-4 bg-white rounded-tl-[40px] rounded-bl-[40px] flex-col justify-between items-start inline-flex">
                            <div className="self-stretch h-[301px] flex-col justify-start items-start gap-[50px] flex">
                                <div className="w-full flex flex-row-reverse justify-between">
                                    <div
                                        className="w-14 h-14 p-4 bg-neutral-50 rounded-[20px] justify-start items-start gap-2.5 inline-flex">
                                        <div onClick={() => setIsOpen(true)}
                                             className="w-6 h-6 bg-[url('/images/close_FILL.svg')] relative "/>
                                    </div>
                                    <div onClick={handleClick}
                                          className="bg-[url('/images/Veloq.svg')] w-28 h-[49px] bg-cover relative "/>
                                </div>
                                <div
                                    className="self-stretch h-[202px] flex-col justify-start items-center gap-[11px] flex">
                                    <Link to={'/'} onClick={() => setIsOpen(true)}
                                          className="w-full h-[60px] rounded-[20px] border border-zinc-300 justify-center items-center inline-flex">
                                        <div className="text-stone950 text-base font-normal leading-relaxed">About
                                        </div>
                                    </Link>
                                    <Link to={'/policies'} onClick={() => setIsOpen(true)}
                                          className="w-full h-[60px] rounded-[20px] border border-zinc-300 justify-center items-center inline-flex">
                                        <div
                                            className="text-stone950 text-base font-normal leading-relaxed">Policies
                                        </div>
                                    </Link>
                                    <Link to={'/contacts'} onClick={() => setIsOpen(true)}
                                          className="w-full h-[60px] rounded-[20px] border border-zinc-300 justify-center items-center inline-flex">
                                        <div
                                            className="text-stone-950 text-base font-normal leading-relaxed">Contact
                                        </div>
                                    </Link>
                                </div>
                            </div>
                            <div className="self-stretch h-[212px] flex-col justify-start items-start gap-10 flex">
                                <div className="self-stretch h-[92px] flex-col justify-start items-start flex">
                                    <div className="self-stretch h-[0px] border border-zinc-300"></div>
                                    <div
                                        className="w-full p-2.5 rounded-[20px] justify-center items-center gap-2.5 inline-flex">
                                        <div
                                            className="text-stone900 text-base font-normal font-['Inter'] leading-relaxed">(555)
                                            888-22-33
                                        </div>
                                    </div>
                                    <div
                                        className="w-full p-2.5 rounded-[20px] justify-center items-center gap-2.5 inline-flex">
                                        <div
                                            className="text-stone900 text-base font-normal font-['Inter'] leading-relaxed">info.veloq@gmail.com
                                        </div>
                                    </div>
                                </div>
                                <LetsTalkButton setIsOpen={() => setIsOpen(true)}/>
                            </div>
                        </div>
                    </div>
            }
        </>
    );
};

export default MobileHeader;

