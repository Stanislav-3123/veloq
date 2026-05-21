import AOS from 'aos';
import 'aos/dist/aos.css';
import {useEffect} from "react";


const Questions = () => {
    useEffect(() => {
        AOS.init({
            disable: false,
            once: true,
        });
    }, []);
    return (
        <div
            className="mb:flex-row  bg-center bg-[url('/images/image-3-min.jpg')] bg-cover w-full mb:h-[490px] h-[435px] rounded-[40px] p-8 flex-col justify-start items-start gap-4 inline-flex">
            <div data-aos="flip-up" aos-data-duration={200}
                 className="mb:self-center w-[296px] mb:w-1/2 mb:text-8xl text-white text-5xl font-bold mb:px-8 mb:pt-8 ">With Marketing you will
            </div>
            <div
                className="mb:w-1/2 mb:p-8 mb:content-center overflow-y-scroll inline-flex flex-row self-stretch gap-[1px] mb:px-8 mb:flex-col mb:flex-wrap">
                <div data-aos="fade-down-right" aos-data-duration={200} aos-data-delay={750}
                     className="w-[300px] mb:w-[368px] ] md:-[204-px] mb:h-[204px] p-4 bg-white bg-opacity-50 rounded-[20px] backdrop-blur-lg flex-col justify-start items-start gap-4 inline-flex">
                    <div className="mb:text-[64px] text-stone text-[40px] font-bold">01/</div>
                    <div
                        className="w-[236px] text-stone text-lg mb:w-auto font-normal font-['Inter'] leading-[28.80px]">Reach a wider audience
                    </div>
                </div>
                <div data-aos="fade-up-right" aos-data-duration='800' aos-data-delay='3000'
                    className="w-[300px] mb:w-[368px] mb:h-[204px] p-4 bg-white bg-opacity-50 rounded-[20px] backdrop-blur-lg flex-col justify-start items-start gap-4 inline-flex">
                    <div className="mb:text-[64px] text-stone text-[40px] font-bold">03/</div>
                    <div
                        className="w-[236px] text-stone text-lg mb:w-auto font-normal font-['Inter'] leading-[28.80px]">Gain a competitive edge and stand out in the market
                    </div>
                </div>
                <div data-aos="fade-down-left" aos-data-duration={400} aos-data-delay={1500}
                    className="w-[300px] mb:w-[368px] mb:h-[204px] p-4 bg-white bg-opacity-50 rounded-[20px] backdrop-blur-lg flex-col justify-start items-start gap-4 inline-flex">
                    <div className="mb:text-[64px] text-stone text-[40px] font-bold">02/</div>
                    <div
                        className="w-[236px] text-stone mb:w-auto text-lg font-normal font-['Inter'] leading-[28.80px]">Create a strong brand identity
                    </div>
                </div>
                <div data-aos="fade-up-left" aos-data-duration={600} aos-data-delay={2250}
                    className="w-[300px] mb:w-[368px] mb:h-[204px] p-4 bg-white bg-opacity-50 rounded-[20px] backdrop-blur-lg flex-col justify-start items-start gap-4  inline-flex">
                    <div className="mb:text-[64px] text-stone text-[40px] font-bold">04/</div>
                    <div
                        className="w-[236px] mb:w-auto text-stone text-lg font-normal font-['Inter'] leading-[28.80px]">Generate leads and convert prospects into clients
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Questions;