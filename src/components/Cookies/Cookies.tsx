import {FC, useEffect, useState} from "react";
import { useLocalStorage } from './../../utils/useLocalStorage.ts'
import {classNames} from "../../utils/classNames.ts";
const Cookies: FC = () => {
    const [agreed, setAgreed] = useLocalStorage('agreedCookies', false)
    const [classes, setClasses] = useState("")
    useEffect(() => {
        setClasses(classNames({ ["hidden"]: agreed, ["z-[1] mb:px-8 mb:w-[810px] mb:h-[150px] mb:rounded-[40px] mb:bottom-[17px] mb:flex-row w-full \n" +
            "            h-[175px] p-4 bg-white rounded-tl-[40px] rounded-tr-[40px] shadow border border-gray-100 flex-col \n" +
            "            justify-center items-center gap-4 inline-flex fixed bottom-0"]: !agreed }))
    }, [agreed])
    return (
        <div
            className={classes}>
            <div className="self-stretch mb:self-center">
                <span className="mb:text-base mb:leading-relaxed
                text-zinc text-xs font-normal font-['Inter'] leading-tight">
                    We care about your data, and we’d love to use cookies
                    to make your experience better. You can read more information about our </span>
                <span
                    className="mb:text-base mb:leading-relaxed
                    text-rose text-xs font-bold font-['Inter'] leading-tight">Cookie Policy</span>
                <span
                    className="mb:text-base mb:leading-relaxed
                    text-stone text-xs font-normal font-['Inter'] leading-tight">.</span>
            </div>
            <div onClick={() => setAgreed(true)}
                className="cursor-pointer mb:h-20 mb:w-[230px] mb:whitespace-nowrap
                w-[328px] h-[54px] px-[69px] py-6 bg-rose rounded-[20px] justify-center items-center gap-2.5 inline-flex">
                <div className="mb:text-xl mb:leading-loose
                 text-white text-sm font-bold leading-snug">Accept Cookies</div>
            </div>

        </div>
    );
};

export default Cookies;

