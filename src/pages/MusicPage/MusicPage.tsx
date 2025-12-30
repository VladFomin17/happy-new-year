import {musicData} from "../../shared/data/music.ts";
import List from "../../widgets/List/List.tsx";
import Header from "../../widgets/Header/Header.tsx";

const MusicPage = () => {
    return (
        <>
            <Header title="Музыка" />
            <List items={musicData} />
        </>
    );
};

export default MusicPage;