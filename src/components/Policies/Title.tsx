

const Title = () => {
    return (
        <div className="mt-[180px] mb:mt-[140px] w-full flex-col justify-start items-start">
            <div className="mb:hidden px-4 py-8 w-full text-stone950 text-5xl font-bold ">Privacy Policies
            </div>
            <div className="relative mb:h-[500px] h-[300px] overflow-hidden  rounded-[40px]">
                <div
                    className="mb:top-0 mb:right-0 mb:z-20 mb:absolute mb:p-8 mb:bg-neutral-100 mb:rounded-bl-[40px] mb:justify-center mb:items-center mb:gap-2.5 mb:inline-flex hidden">
                    <div className=" mb:text-stone900 mb:text-8xl mb:font-bold">Privacy Policies
                    </div>
                </div>
                <div
                    className="mb:hidden mb:bg-[url('/images/corner.svg')] absolute bottom-6 w-10 h-10 right-3 top-[460px] left-[400px] z-10 bg-no-repeat"/>
                <div
                    className=" mb:bg-[url('/images/corner.svg')] absolute bottom-6  w-10 h-10 right-[400px] mb:right-[816px]  top-0 z-10 bg-no-repeat rotate-[180deg]"/>
                <div
                    className="mb:top-[160px] mb:bg-[url('/images/corner.svg')] absolute bottom-6 w-10 h-10 right-0 top-[120px] z-10 bg-no-repeat rotate-[180deg]"/>
                <div
                    className="mb:hidden mb:bg-[url('/images/corner.svg')] absolute bottom-6 w-10 h-10 right-3 top-[260px] left-[0px] z-10 bg-no-repeat"/>
                <div
                    className=" w-full h-full  overflow-y-scroll bg-cover bg-fixed bg-bottom bg-no-repeat bg-[url('/images/image-policity-min.jpg')]"/>
                <div
                    className="mb:w-[180px] mb:h-[180px] justify-center items-center inline-flex m-4 mb:m-8 mb:border-t-0 border-neutral-100  absolute top-0 mb:top-[260px] left-0 w-[140px] h-20  bg-neutral-100 rounded-[40px] ">
                    <div
                        className="bg-[url('/images/arrow-down.svg')] animate-bounce mb:w-[50px] mb:h-[50px] w-[30px] h-[30px] bg-cover"></div>
                </div>
            </div>
        </div>
    );
};

export default Title;