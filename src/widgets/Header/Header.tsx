import * as React from "react";
import classes from "./Header.module.css";

interface HeaderProps {
    title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
    return (
        <header className={classes.header}>
            <h1 className={classes.title}>{title}</h1>
        </header>
    );
};

export default Header;
