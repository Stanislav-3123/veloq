import AOS from 'aos';
import 'aos/dist/aos.css';
import {useEffect} from "react";

const Cards = () => {
    useEffect(() => {
        AOS.init({
            disable: false,
            once: true,
        });
    }, []);
    return (
        <div
            className="overflow-y-hidden w-full h-[531px] mb:h-[680px] mb:justify-around justify-start items-start inline-flex mb:gap-[1px]">
            <div data-aos="fade-down" data-aos-delay={400}
                 className="mb:w-1/3 hover:shadow-lg duration-300 rounded-[40px] flex-col justify-start items-start inline-flex">
                <div
                    className="bg-cover mb:bg-center bg-[url('/images/Frame110-min.jpg')] mb:w-full w-80 mb:h-[500px] h-80 px-4 pt-8 mb:p-8 pb-4 rounded-t-[40px] flex-col justify-end items-start gap-4 inline-flex">
                    <div className="w-72 text-white text-[32px] font-bold">Marketing research
                    </div>
                </div>
                <div
                    className="w-80 h-[194px] mb:h-36 mb:w-full  rounded-b-[40px] px-4 py-8 bg-white flex-col justify-start items-start gap-4 inline-flex">
                    <div
                        className="self-stretch text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">Marketing
                        research is essential for understanding consumer behavior and meeting their needs.
                    </div>
                </div>
            </div>
            <div data-aos="fade-down" data-aos-delay={400}
                 className="mb:w-1/3 hover:shadow-lg duration-300 rounded-[40px] flex-col justify-start items-start inline-flex">
                <div
                    className="bg-cover mb:bg-center bg-[url('/images/Frame111-min.jpg')] mb:w-full w-80 mb:h-[500px] h-80 px-4 pt-8 mb:p-8 pb-4 rounded-t-[40px] flex-col justify-end items-start gap-4 inline-flex">
                    <div className="w-72 text-white text-[32px] font-bold">Testing & QA
                    </div>
                </div>
                <div
                    className="w-80 h-[194px] mb:w-full mb:h-36 rounded-b-[40px] px-4 py-8 bg-white flex-col justify-start items-start gap-4 inline-flex">
                    <div
                        className="self-stretch text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">Testing
                        and QA in marketing identify resolve potential issues, improve user experience, and ultimately
                        achieve the business aims
                    </div>
                </div>
            </div>
            <div data-aos="fade-down" data-aos-delay={600}
                 className="mb:w-1/3 hover:shadow-lg duration-300 rounded-[40px] flex-col justify-start items-start inline-flex">
                <div
                    className="bg-cover mb:bg-center bg-[url('/images/Frame112-min.jpg')] mb:w-full w-80 mb:h-[500px] h-80 px-4 pt-8 mb:p-8 pb-4 rounded-t-[40px] flex-col justify-end items-start gap-4 inline-flex">
                    <div className="w-72 text-white text-[32px] font-bold">Data-driven decision making
                    </div>
                </div>
                <div
                    className=" w-80 h-[194px] mb:w-full mb:h-36 rounded-b-[40px] px-4 py-8 bg-white flex-col justify-start items-start gap-4 inline-flex">
                    <div
                        className="self-stretch text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">Data-driven
                        decision leads to valuable insights, identify trends, and analyze their marketing strategies,
                        product development, and pricing.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cards;