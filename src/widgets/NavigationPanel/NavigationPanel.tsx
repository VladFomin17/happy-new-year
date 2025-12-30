import classes from './NavigationPanel.module.css';
import {type ReactNode, useState} from "react";
import { FaYoutube } from "react-icons/fa";
import { MdMovie } from "react-icons/md";
import { FaSpotify } from "react-icons/fa";
import { FaCoffee } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

type TabType = {
    value: string;
    icon: ReactNode;
}

const navTabs: TabType[] = [
    {value: '/movies', icon: <MdMovie/>},
    {value: '/youtube', icon: <FaYoutube/>},
    {value: '/', icon: <FaRegHeart/>},
    {value: '/music', icon: <FaSpotify/>},
    {value: '/places', icon: <FaCoffee/>},
];

const NavigationPanel = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('/');

    return (
        <div className={classes.panel}>
            {navTabs.map(tab =>
                <div
                    className={`${classes.panelItem} ${activeTab === tab.value ? classes.panelItemActive : ''}`}
                    key={tab.value}
                    onClick={() => {
                        navigate(tab.value)
                        setActiveTab(tab.value)
                    }}
                >
                    {tab.icon}
                </div>
            )}
        </div>
    );
};

export default NavigationPanel;