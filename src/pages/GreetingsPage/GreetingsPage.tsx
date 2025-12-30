import classes from "./GreetingsPage.module.css";
import { FaTree } from "react-icons/fa";

const GreetingsPage = () => {
    return (
        <div className={classes.wrapper}>
            <FaTree className={classes.icon} />

            <h1 className={classes.title}>
                С Новым годом
            </h1>

            <p className={classes.subtitle}>
                Здесь я собрал наши общие любимые места, фильмы,
                исполнителей и ютуб-каналы
            </p>
        </div>
    );
};

export default GreetingsPage;
