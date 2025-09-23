import React from "react";
import MainBanner from "../components/MainBanner";
import Categories from "../components/Categories";
import BestSeller from "../components/BestSeller";
import BottomBanner from "../components/BottomBanner";
import NewsLetter from "../components/NewsLetter";
import Recommendation from "../components/Recommendation";
import { useAppContext } from "../context/AppContext";

const Home = () => {
    const { user } = useAppContext();

    return (
        <div className="mt-10">
            <MainBanner />
            {user && <Recommendation />}
            <Categories />
            <BestSeller />
            <BottomBanner />
            <NewsLetter />
        </div>
    );
};

export default Home;
