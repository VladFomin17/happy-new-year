import List from "../../widgets/List/List.tsx";
import {moviesData} from "../../shared/data/movies.ts";
import Header from "../../widgets/Header/Header.tsx";

const MoviesPage = () => {
    return (
        <>
            <Header title="Фильмы" />
            <List items={moviesData} />
        </>
    );
};

export default MoviesPage;
