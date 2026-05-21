import NavTabs from "./NavTabs.tsx";
import Title from "./Title.tsx";
import Description from "./Description.tsx";
import {useEffect} from "react";

const PoliciesPage = () => {
    useEffect(() => {
        window.scrollTo({top: 0});
    }, [])
    return (
        <div className="flex flex-col gap-[120px]">
            <NavTabs/>
            <Title/>
            <Description/>
        </div>
    );
};

export default PoliciesPage;