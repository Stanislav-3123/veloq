import {Link} from "react-router-dom";

const Footer = () => {
    return (
    <div
        className="mt-[120px] mb:mt-[180px] w-full h-[567px] mb:h-[269px] p-8 bg-stone rounded-t-[40px] flex-col mb:flex-row justify-start mb:justify-between items-start gap-16 inline-flex">
        <Link to={"/"} onClick={() => window.scrollTo({ top: 0 })} className="w-28 mb:w-28 mb:h-[49px] h-[49px] bg-[url('/images/Veloq.svg')] bg-cover relative"/>
        <div
            className="self-stretch h-[300px] mb:h-[173px] flex-col mb:flex-row mb:justify-between justify-start items-start gap-8 md:gap-[300px] flex mb:inline-flex">
            <div className="self-stretch h-[155px] flex-col justify-start items-start gap-4 mb:gap-6 flex">
                <div className="self-stretch  text-white text-2xl font-bold font-['Epilogue'] mb:leading-[38.40px]">Navigation</div>
                <Link to={"/"} onClick={() => window.scrollTo({ top: 0 })} className="hover:text-rose duration-200 self-stretch text-white text-base mb:text-lg font-normal font-['Urbanist'] leading-relaxed mb:leading-[28.80px]">Home</Link>
                <Link to={"/policies"} onClick={() => window.scrollTo({ top: 0 })} className="hover:text-rose duration-200 self-stretch text-white text-base mb:text-lg font-normal font-['Urbanist'] leading-relaxed mb:leading-[28.80px]">Policies</Link>
                <Link to={"/contacts"} onClick={() => window.scrollTo({ top: 0 })} className="hover:text-rose duration-200 self-stretch text-white text-base mb:text-lg font-normal font-['Urbanist'] leading-relaxed mb:leading-[28.80px]">Contact
                </Link>
            </div>
            <div className="self-stretch h-[113px] mb:w-96 flex-col justify-start items-start gap-4 mb:gap-6 flex">
                <div className="self-stretch text-white text-2xl font-bold font-['Epilogue'] mb:leading-[38.40px]">Contact</div>
                <a href="tel:+15558882233" className="self-stretch text-white text-base mb:text-lg font-normal font-['Urbanist'] leading-relaxed mb:leading-[28.80px]">(555) 888-22-33</a>
                <a href="mailto:info.veloq@gmail.com" className="self-stretch text-white text-base mb:text-lg font-normal font-['Urbanist'] leading-relaxed mb:leading-[28.80px]">info.veloq@gmail.com</a>
                <div className="w-[254px] text-neutral-500 text-base mb:text-lg font-normal font-['Epilogue'] leading-relaxed mb:leading-[28.80px] mb:whitespace-nowrap">Veloq © 2024 All rights reserved</div>
            </div>
        </div>
    </div>
    );
};

export default Footer;