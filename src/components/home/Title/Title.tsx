import {Link} from "react-scroll";

const Title = () => {
    return (
        <div className="w-full">
            <h1 className="animate-fade-right animate-once animate-duration-7000 animate-ease-out animate-normal
            mb:p-8 p-4 justify-center items-center inline-flex text-stone mb:text-8xl text-5xl font-bold">
                Marketing and Advertising:<br/>
                Key to Success</h1>
            <div className="relative mb:h-[500px]  h-[480px] overflow-hidden  rounded-[40px]">
                <div
                    className="mb:bg-[url('/images/corner.svg')] absolute bottom-6 w-10 h-10 right-3 top-[460px] left-[400px] z-10 bg-no-repeat"/>
                <div
                    className="mb:bg-[url('/images/corner.svg')] absolute bottom-6 w-10 h-10 right-[400px] top-0 z-10 bg-no-repeat rotate-[180deg]"/>
                <div
                    className="mb:bg-[url('/images/corner.svg')] absolute bottom-6 w-10 h-10 right-0 top-[120px] z-10 bg-no-repeat rotate-[180deg]"/>
                <div
                    className="mb:bg-[url('/images/corner.svg')] absolute bottom-6 w-10 h-10 right-3 top-[260px] left-[0px] z-10 bg-no-repeat"/>
                <div
                    className="bg-[url('/images/Mobile-home-min.png')]
                    w-full h-full overflow-y-scroll bg-cover bg-fixed mb:bg-fixed mb:bg-center bg-bottom bg-no-repeat mb:bg-[url('/images/top-min.jpg')]"/>
                <div
                    className="border-[16px] mb:border-t-0 border-neutral-100  absolute top-0 right-0 w-full mb:w-[400px] bg-neutral-100 rounded-bl-[40px] mb:rounded-br-[0px] rounded-br-[40px] mb:rounded-bl-[30px]">
                    <button
                        className="w-full cursor-pointer h-[104px] p-12 bg-white mb:rounded-[30px] rounded-[40px] backdrop-blur-[20.40px] flex-col justify-center items-center gap-2.5 inline-flex">
                        <div
                            className="mb:w-[244px] w-full text-stone mb:text-2xl text-lg font-bold leading-[38.40px]">
                            Marketing research
                        </div>
                    </button>
                </div>
                <div
                    className="hidden mb:block border-[16px] mb:border-b-0 mb:w-[400px] border-neutral-100 absolute bottom-0 w-full bg-neutral-100 rounded-tr-[40px] rounded-tl-[40px] mb:rounded-tl-[0px]">
                    <Link to={"contactForm"} offset={-120} smooth={true} duration={900}
                          className="hover:bg-stone duration-200 cursor-pointer w-full mb:h-[184px] relative mb:p-12 px-12 pt-8 pb-4 bg-rose rounded-[30px] backdrop-blur-[20.40px] flex-col justify-center items-center inline-flex">
                        <div className="text-white mb:text-2xl font-bold leading-[38.40px] text-lg ">Get started!
                        </div>
                        <svg
                            className="mb:w-[40px] mb:h-[40px] w-8 h-[25px] bg-[url('/images/arrow-white.svg')] bg-no-repeat bg-cover animate-bounce"/>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Title;