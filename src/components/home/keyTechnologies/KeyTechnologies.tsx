import {Link} from "react-scroll";
import AOS from 'aos';
import 'aos/dist/aos.css';
import {useEffect} from "react";

const KeyTechnologies = () => {
    useEffect(() => {
        AOS.init({
            disable: false,
            once: true,
        });
    }, []);
    return (
        <div className="w-full mb:h-[640px] h-[868px] bg-white rounded-[40px] justify-center gap-8 mb:gap-0 flex flex-col mb:flex-row items-center mb:inline-flex">
            <div className="h-[572px] mb:h-[640px] gap-4 grow shrink basis-0 self-stretch mb:p-8 px-4 py-8 flex-col mb:gap-0 mb:justify-between items-start inline-flex">
                <div data-aos="fade-right"
                    className="self-stretch text-stone-900 mb:text-5xl text-[32px] font-bold leading-[38.40px] mb:leading-[57.60px]">Data-Driven decision making: Key to successful marketing strategies
                </div>
                <div data-aos="fade-right"
                    className="self-stretch mb:h-[158px] flex-col justify-start items-start gap-4 flex">
                    <div
                        className="self-stretch text-stone-900 mb:text-2xl text-lg font-bold leading-[38.40px]">
                        Data-driven decision making is crucial
                    </div>
                    <div
                        className="self-stretch text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">
                        Clients obtain valuable insights into their target market, identify trends, and make informed decisionsy conducting market research and analyzing the data collected.
                    </div>
                </div>
                <Link data-aos="fade-right" to={"contactForm"} offset={-120} smooth={true} duration={900}
                    className="hover:bg-stone duration-200 cursor-pointer self-stretch px-[69px] py-6 bg-rose rounded-[20px] justify-center items-center gap-2.5 inline-flex">
                    <div className="text-white text-xl font-bold leading-loose">Let’s Talk</div>
                </Link>
            </div>
            <div data-aos="zoom-in" className="mb:w-[800px] mb:h-[640px] w-full h-full bg-zinc rounded-[40px] justify-center items-center flex overflow-hidden">
                <div className="hover:scale-125 hover:transition w-full h-full hover:ease-in hover:duration-500 duration-300 mb:w-[800px] mb:h-[640px] rounded-[40px] bg-[url('/images/Frame95-min.jpg')] bg-center bg-cover" />
            </div>
        </div>
    );
};

export default KeyTechnologies;