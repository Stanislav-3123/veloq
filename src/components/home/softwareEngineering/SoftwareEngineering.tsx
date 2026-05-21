import {useEffect} from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';
const SoftwareEngineering = () => {
    useEffect(() => {
        AOS.init({
            disable: false,
            once: true,
        });
    }, []);
    return (
        <div className="w-full mb:h-full h-[587pxpx] flex-col justify-start items-start inline-flex">
            <div data-aos="fade-right" className="self-stretch p-8 justify-start items-start gap-2.5 inline-flex">
                <div className="grow shrink basis-0 text-stone-900 mb:text-8xl text-5xl font-bold">
                    Boost Your Business
                    and Reach Your Target Audience
                </div>
            </div>
            <div
                className="overflow-y-hidden self-stretch bg-white rounded-[40px] h-full justify-start  items-start inline-flex">
                <div className="flex mb:justify-between mb:w-full">
                    <div data-aos="zoom-in" data-aos-delay={200}
                        className="
                        w-[300px] h-full mb:grow mb:shrink mb:basis-0 p-8 flex-col justify-start items-start gap-5 inline-flex">
                        <div className="self-stretch text-stone-900 text-5xl font-bold">/01</div>
                        <div
                            className="self-stretch text-stone-900 text-2xl font-bold leading-[38.40px]">
                            Market Monitoring
                        </div>
                        <div
                            className="self-stretch text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">
                            We watch the market changes and adjust our strategies accordingly, help our clients stay ahead of the competition.
                        </div>
                    </div>
                    <div data-aos="zoom-in" data-aos-delay={500}
                        className="w-[300px] h-full grow shrink basis-0 p-8 flex-col justify-start items-start gap-5 inline-flex">
                        <div className="self-stretch text-stone-900 text-5xl font-bold font-['Epilogue']">/02</div>
                        <div
                            className="self-stretch text-stone-900 text-2xl font-bold font-['Epilogue'] leading-[38.40px]">Consumer Behavior
                        </div>
                        <div
                            className="self-stretch text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">Clients can gather valuable information about their target audience which helps them By conducting market research.
                        </div>
                    </div>
                    <div data-aos="zoom-in" data-aos-delay={700}
                        className="w-[300px] h-full grow shrink basis-0 p-8 flex-col justify-start items-start gap-5 inline-flex">
                        <div className="self-stretch text-stone-900 text-5xl font-bold font-['Epilogue']">/03</div>
                        <div
                            className="self-stretch text-stone-900 text-2xl font-bold font-['Epilogue'] leading-[38.40px]">The Benefits of Data-Driven
                        </div>
                        <div
                            className="self-stretch text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">Data-driven decision making is crucial for success in today's competitive business environment.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SoftwareEngineering;