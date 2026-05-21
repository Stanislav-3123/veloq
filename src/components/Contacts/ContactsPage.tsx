import {useEffect} from "react";

const ContactsPage = () => {
    useEffect(() => {
        window.scrollTo({top: 0});
    }, [])

    return (
        <div className="w-full flex flex-col mt-[120px]">
            <div className="mb:hidden w-full flex flex-col justify-start items-start">
                <div className="
                w-full text-stone-950 text-5xl font-bold px-4 p-8">Contact
                </div>
                <div className="w-full p-4 text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">We
                    appreciate your interest in reaching out to us. Whether you have a question, feedback, or want to
                    explore potential collaborations, we're here to assist you.
                </div>
            </div>
            <div
                className=" overflow-y-scroll bg-fixed bg-no-repeat mb:relative gap-4 mb:gap-[1px] flex flex-col mb:flex-row mb:flex-wrap py-[32px] mb:py-0 rounded-[40px] relative w-full mb:h-[620px] h-[790px] bg-[url('/images/Mobile-contacts-min.png')] mb:bg-[url('/images/image-contact-min.jpg')] bg-cover bg-center">
                <div
                    className="hidden mb:flex mb:bg-[url('/images/corner.svg')] rotate-90 mb:absolute bottom-6 w-10 h-10 right-3 top-[300px] left-[0px] z-10 bg-no-repeat"/>
                <div
                    className="hidden mb:flex mb:bg-[url('/images/corner.svg')] rotate-90 mb:absolute bottom-6 w-10 h-10 left-[573px] top-0 z-10 bg-no-repeat"/>

                <div className="mb:w-full mb:flex mb:justify-between">
                    <div
                        className="hidden w-[600px] h-[300px] px-4 py-8 bg-neutral-100 rounded-tl-[40px] rounded-br-[40px] flex-col justify-start items-start gap-2.5 mb:inline-flex">
                        <div
                            className="h-[236px] rounded-br-[40px] flex-col justify-center items-start gap-[60px] flex">
                            <div className="w-[541px] text-stone-950 text-8xl font-bold font-['Epilogue']">Contacts
                            </div>
                            <div
                                className="self-stretch text-neutral-500 text-base font-normal font-['Inter'] leading-relaxed">We
                                appreciate your interest in reaching out to us. Whether you have a question, feedback,
                                or want
                                to explore potential collaborations, we're here to assist you.
                            </div>
                        </div>
                    </div>
                    <div
                        className="animate-fade-left animate-once animate-duration-300 animate-delay-[300ms] animate-ease-linear animate-normal
                        shadow-lg w-full mb:w-full mb:m-4 mb:justify-between mb:h-[283px] h-auto bg-white rounded-[40px] p-8 gap-8 flex flex-col">
                        <div className="flex justify-between">
                            <div className="text-stone950 text-2xl mb:text-4xl font-bold leading-[38.40px]">Write us</div>
                            <div
                                className="mb:w-[150px] w-[100px] h-[38px] mb:h-[68px] bg-white rounded-[40px] border border-zinc-300 justify-center items-center gap-2.5 inline-flex">
                                <div className="mb:w-[50px] mb:h-[50px] w-6 h-6 relative bg-[url('/images/arrow_forward.svg')] bg-cover"/>
                            </div>
                        </div>
                        <div className="flex flex-col mb:flex-row mb:justify-between gap-4">
                            <div className="text-neutral-500 text-lg font-normal font-['Inter'] leading-[28.80px]">Email
                                address:
                            </div>
                            <div
                                className="text-stone-900 text-lg font-normal font-['Inter'] leading-[28.80px]">Info.veloq@gmail.com
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mb:flex mb:flex-row-reverse mb:w-full mb:gap-4 mb:mx-4">
                    <div
                        className="animate-fade-left animate-once animate-duration-300 animate-delay-[1200ms] animate-ease-linear animate-normal
                        mb:justify-between shadow-lg mb:w-full mb:h-[272px] w-full h-auto bg-white rounded-[40px] p-8 gap-8 flex flex-col">
                        <div className="flex justify-between">
                            <div className="text-stone950 text-2xl mb:text-4xl font-bold leading-[38.40px]">Call us</div>
                            <div
                                className="mb:w-[150px] w-[100px] h-[38px] mb:h-[68px] bg-white rounded-[40px] border border-zinc-300 justify-center items-center gap-2.5 inline-flex">
                                <div className="w-6 h-6 mb:w-[50px] mb:h-[50px] relative bg-[url('/images/arrow_forward.svg')] bg-cover"/>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4 mb:flex-row mb:justify-between">
                            <div className="text-neutral-500 text-lg font-normal font-['Inter'] leading-[28.80px]">Email
                                address:
                            </div>
                            <div
                                className="text-stone-900 text-lg font-normal font-['Inter'] leading-[28.80px]">Info.veloq@gmail.com
                            </div>
                        </div>

                    </div>
                    <div
                        className=" animate-fade-right animate-once animate-duration-300 animate-delay-[800ms] animate-ease-linear animate-normal
                        mb:justify-between  mt-4 mb:mt-0 shadow-lg mb:w-[865px] mb:h-[272px] w-full h-auto bg-white rounded-[40px] p-8 gap-8 flex flex-col">
                        <div className="flex justify-between">
                            <div className="text-stone950 text-2xl mb:text-4xl font-bold leading-[38.40px]">Find us</div>
                            <div
                                className="mb:w-[150px] w-[100px] h-[38px] mb:h-[68px] bg-white rounded-[40px] border border-zinc-300 justify-center items-center gap-2.5 inline-flex">
                                <div className="w-6 h-6 mb:w-[50px] mb:h-[50px] relative bg-[url('/images/arrow_forward.svg')] bg-cover"/>
                            </div>
                        </div>
                        <div className="flex flex-col mb:flex-row mb:justify-between mb:gap-4">
                            <div className="text-neutral-500 text-lg font-normal font-['Inter'] leading-[28.80px] mb:self-center">
                                Address:
                            </div>
                            <div
                                className="text-stone-900 text-lg font-normal font-['Inter'] leading-[28.80px]">IIn
                                morbi arcu
                                amet, hac urna venenatis sodales odio. Et. Et. Consectetur et eleifend orci, non ipsum
                                morbi
                                dictumst.
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactsPage;