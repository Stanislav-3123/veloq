import {Link} from "react-scroll";

export const LetsTalkButton = ({setIsOpen}: any) => {
    return (
        <Link to={'contactForm'} offset={-120} smooth={true} duration={900} onClick={() => setIsOpen(true)}
              className="animate-flip-up animate-once animate-duration-500 animate-delay-500 animate-ease-in animate-normal self-stretch px-[69px] py-6 bg-rose rounded-[20px] justify-center items-center gap-2.5 inline-flex">
            <div className="text-white text-xl font-bold  leading-loose">Let’s Talk</div>
        </Link>
    )
};
