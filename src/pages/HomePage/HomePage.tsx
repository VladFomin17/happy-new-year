import NavigationPanel from "../../widgets/NavigationPanel/NavigationPanel.tsx";
import {Snowfall} from "react-snowfall";
import {Outlet} from "react-router-dom";

const HomePage = () => {
    return (
        <div>
            <Snowfall/>
            <div style={{ paddingBottom: 90 }}>
                <Outlet />
            </div>
            <NavigationPanel/>
        </div>
    );
};

export default HomePage;