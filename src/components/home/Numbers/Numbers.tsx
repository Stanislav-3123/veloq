import AOS from 'aos';
import 'aos/dist/aos.css';
import {useEffect, useState} from "react";

const Numbers = () => {
    const [customStyleFirst, setCustomStyleFirst] = useState<boolean>(true)
    const [customStyleSecond, setCustomStyleSecond] = useState<boolean>(true)
    const [customStyleThird, setCustomStyleThird] = useState<boolean>(true)
    const [customStyleFourth, setCustomStyleFourth] = useState<boolean>(true)

    const handleOpenDescriptionFirst = () => {
        setCustomStyleFirst(!customStyleFirst);
        setCustomStyleSecond(true)
        setCustomStyleThird(true)
        setCustomStyleFourth(true)
    }
    const handleOpenDescriptionSecond = () => {
        setCustomStyleSecond(!customStyleSecond);
        setCustomStyleFirst(true)
        setCustomStyleThird(true)
        setCustomStyleFourth(true)
    }
    const handleOpenDescriptionThird = () => {
        setCustomStyleThird(!customStyleThird);
        setCustomStyleSecond(true)
        setCustomStyleFirst(true)
        setCustomStyleFourth(true)
    }
    const handleOpenDescriptionFourth = () => {
        setCustomStyleFourth(!customStyleFourth);
        setCustomStyleSecond(true)
        setCustomStyleFirst(true)
        setCustomStyleThird(true)
    }

    useEffect(() => {
        AOS.init({
            disable: false,
            once: true,
        });
    }, []);
    return (
        <div className="overflow-y-hidden w-full flex-col justify-start items-start inline-flex mb:flex-row ">
            <div data-aos="fade-down-right" data-aos-duration={200}
                 className="px-4 py-8 grow shrink basis-0 mb:text-8xl text-stone-950 text-5xl font-bold mb:flex mb:self-start pt-[100px]">Frequently <br/>
                Asked <br/>
                Questions <br/>
            </div>
            <div className="cursor-pointer bg-white rounded-[40px] mb:w-[800px]">
                <div onClick={handleOpenDescriptionFirst}
                     className={customStyleFirst ? "p-8 justify-center items-center gap-[48px] flex flex-col" : "p-8 justify-center items-center gap-[48px] flex flex-col border rounded-[40px] shadow-2xl"}>
                    <div className="justify-center items-center mb:justify-between mb:w-full gap-2.5 inline-flex">
                        <div data-aos="fade-left"
                             className="grow shrink basis-0 text-stone-900 text-lg font-bold leading-snug">What is the
                            difference between marketing and advertising?
                        </div>
                        <div
                            className={customStyleFirst ? "duration-200 cursor-pointer bg-[url('/images/add_FILL.svg')] hover:scale-125 w-12 h-12 bg-cover"
                                : 'cursor-pointer bg-[url(\'/images/add_FILL.svg\')] hover:scale-125 w-12 h-12 bg-cover rotate-45 duration-500'}>

                        </div>
                    </div>
                    {customStyleFirst ? null : <div className="animate-slide-down duration-200
                    mb:w-[800] text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">Marketing is the
                        process of creating, promoting, and selling products or services to customers. Advertising is a
                        part of marketing and refers to the paid communication of a brand's message to its target
                        audience through various channels, such as television, radio, print, and digital media.
                    </div>}
                </div>
                <div onClick={handleOpenDescriptionSecond}
                     className={customStyleSecond ? "p-8 justify-center items-center gap-[48px] flex flex-col" : "p-8 justify-center items-center gap-[48px] flex flex-col border rounded-[40px] shadow-2xl"}>
                    <div className="justify-center items-center mb:justify-between mb:w-full gap-2.5 inline-flex">
                        <div data-aos="fade-left"
                             className="grow shrink basis-0 text-stone-900 text-lg font-bold leading-snug">What are the
                            benefits of digital marketing for business?
                        </div>
                        <div
                            className={customStyleSecond ? "duration-200 cursor-pointer bg-[url('/images/add_FILL.svg')] hover:scale-125 w-12 h-12 bg-cover"
                                : 'cursor-pointer bg-[url(\'/images/add_FILL.svg\')] hover:scale-125 w-12 h-12 bg-cover rotate-45 duration-500'}>

                        </div>
                    </div>
                    {customStyleSecond ? null : <div className="animate-slide-down duration-200
                    mb:w-[800] text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">- Increased
                        visibility and reach: Digital marketing allows businesses to target potential customers across
                        various online platforms.<br/> - Higher conversion rates: Digital marketing strategies, such as
                        search engine optimization (SEO) and pay-per-click (PPC) advertising, can help businesses
                        attract more qualified leads and convert them into customers.<br/> - Better customer engagement:
                        Digital marketing allows businesses to engage with their customers through social media and
                        other online channels, fostering stronger relationships and brand loyalty.
                    </div>}
                </div>
                <div onClick={handleOpenDescriptionThird}
                     className={customStyleThird ? "p-8 justify-center items-center gap-[48px] flex flex-col" : "p-8 justify-center items-center gap-[48px] flex flex-col border rounded-[40px] shadow-2xl"}>
                    <div className="justify-center items-center mb:justify-between mb:w-full gap-2.5 inline-flex">
                        <div data-aos="fade-left"
                             className="grow shrink basis-0 text-stone-900 text-lg font-bold leading-snug"> What are the
                            key elements of a successful marketing campaign?
                        </div>
                        <div
                            className={customStyleThird ? "duration-200 cursor-pointer bg-[url('/images/add_FILL.svg')] hover:scale-125 w-12 h-12 bg-cover"
                                : 'cursor-pointer bg-[url(\'/images/add_FILL.svg\')] hover:scale-125 w-12 h-12 bg-cover rotate-45 duration-500'}>

                        </div>
                    </div>
                    {customStyleThird ? null : <div className="animate-slide-down duration-200
                    mb:w-[800] text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">Clear objectives:
                        Defining specific goals and objectives for the campaign helps to measure its success and guide
                        the overall strategy. <br/> - Target audience: Identifying the target audience is crucial for
                        tailoring the message and reaching the right people. <br/> - Compelling message: A strong,
                        engaging message that resonates with the target audience is essential for capturing their
                        attention and encouraging action.
                    </div>}
                </div>
                <div onClick={handleOpenDescriptionFourth}
                     className={customStyleFourth ? "p-8 justify-center items-center gap-[48px] flex flex-col" : "p-8 justify-center items-center gap-[48px] flex flex-col border rounded-[40px] shadow-2xl"}>
                    <div className="justify-center items-center mb:justify-between mb:w-full gap-2.5 inline-flex">
                        <div data-aos="fade-left"
                             className="grow shrink basis-0 text-stone-900 text-lg font-bold leading-snug">How
                            do modern software development technologies enhance the user experience?
                        </div>
                        <div
                            className={customStyleFourth ? "duration-200 cursor-pointer bg-[url('/images/add_FILL.svg')] hover:scale-125 w-12 h-12 bg-cover"
                                : 'cursor-pointer bg-[url(\'/images/add_FILL.svg\')] hover:scale-125 w-12 h-12 bg-cover rotate-45 duration-500'}>

                        </div>
                    </div>
                    {customStyleFourth ? null : <div className="animate-slide-down duration-200
                    mb:w-[800] text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">- Awareness
                        campaigns: These strategies aim to increase brand awareness and recognition among potential
                        customers. <br/> - Direct response campaigns: These strategies focus on generating immediate
                        action, such as purchases or lead generation. <br/> - Branding campaigns: These strategies aim
                        to build a strong brand identity and create a lasting impression on customers.
                    </div>}
                </div>

            </div>
        </div>
    );
};

export default Numbers;