import List from "../../widgets/List/List.tsx";
import {placesData} from "../../shared/data/places.ts";
import Header from "../../widgets/Header/Header.tsx";

const PlacesPage = () => {
    return (
        <>
            <Header title="Места" />
            <List items={placesData} />
        </>
    );
};

export default PlacesPage;