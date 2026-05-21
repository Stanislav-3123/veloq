import Title from "./Title/Title.tsx";
import SoftwareEngineering from "./softwareEngineering/SoftwareEngineering.tsx";
import KeyTechnologies from "./keyTechnologies/KeyTechnologies.tsx";
import Cards from "./Cards/Cards.tsx";
import LetsTalk from "./LetsTalk/LetsTalk.tsx";
import Numbers from "./Numbers/Numbers.tsx";
import Questions from "./Questions/Questions.tsx";
import {useEffect} from "react";
import FloatingButton from "../FloatingButton/FloatingButton.tsx";

const Home = () => {
    useEffect(() => {
        window.scrollTo({top: 0});
    }, [])
    return (
        <div className="mb:mt-[140px] mt-[120px] flex flex-col mb:gap-[180px] gap-[120px] items-center w-full">
            <Title/>
            <FloatingButton/>
            <SoftwareEngineering/>
            <KeyTechnologies/>
            <Cards/>
            <LetsTalk/>
            <Numbers/>
            <Questions/>

        </div>
    );
};

export default Home;