import {Link} from "react-scroll";
import AOS from 'aos';
import 'aos/dist/aos.css';
import {useEffect} from "react";

const LetsTalk = () => {
    useEffect(() => {
        AOS.init({
            disable: false,
            once: true,
        });
    }, []);
    return (
        <div
            className="overflow-y-hidden bg-center mb:h-full bg-cover bg-[url('/images/image-2-min.jpg')] w-full h-[656px] px-4 py-8 rounded-[40px] flex-col justify-start items-start gap-8 inline-flex">
            <div data-aos="zoom-out-left" data-aos-duration={200}
                 className="mb:text-8xl mb:text-bold mb:font-['Epilogue'] w-full text-white text-5xl font-bold">
                Boost Your Business with Effective Marketing
            </div>
            <div data-aos="flip-up" data-aos-duration={200}
                 className="mb:w-1/2 w-full text-white mb:text-2xl text-lg font-normal mb:font-bold  font-['Inter'] leading-[28.80px]">
                Increasing business through marketing is a process that allows companies to attract more customers and
                increase their profits. For this, various tools are used, such as advertising, social networks, email
                marketing, and other methods.
            </div>
            <Link data-aos="zoom-in-up" data-aos-duration={200}
                  to={"contactForm"} offset={-120} smooth={true} duration={900}
                  className="mb:mt-8 mb:w-1/2 w-full h-20 px-[69px] py-6 bg-rose rounded-[20px] hover:bg-stone duration-200 cursor-pointer justify-center items-center gap-2.5 inline-fle">
                <div className="text-white text-center text-xl font-bold leading-loose">Contact us</div>
            </Link>
        </div>
    );
};

export default LetsTalk;