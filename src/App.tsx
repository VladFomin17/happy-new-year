import {BrowserRouter, Route, Routes} from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage.tsx";
import YoutubePage from "./pages/YoutubePage/YoutubePage.tsx";
import MoviesPage from "./pages/MoviesPage/MoviesPage.tsx";
import MusicPage from "./pages/MusicPage/MusicPage.tsx";
import PlacesPage from "./pages/PlacesPage/PlacesPage.tsx";
import GreetingsPage from "./pages/GreetingsPage/GreetingsPage.tsx";

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />}>
                    <Route index element={<GreetingsPage />} />
                    <Route path="movies" element={<MoviesPage />} />
                    <Route path="youtube" element={<YoutubePage />} />
                    <Route path="music" element={<MusicPage />} />
                    <Route path="places" element={<PlacesPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default App;