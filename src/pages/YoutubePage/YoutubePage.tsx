import List from "../../widgets/List/List.tsx";
import {youtubeData} from "../../shared/data/youtube.ts";
import Header from "../../widgets/Header/Header.tsx";

const YoutubePage = () => {
    return (
        <>
            <Header title="ютуб" />
            <List items={youtubeData} />
        </>
    );
};

export default YoutubePage;