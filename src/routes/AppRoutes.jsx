import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home.jsx";
import AddIdea from "../pages/AddIdea.jsx";
import IdeaDetails from "../pages/IdeaDetails.jsx";
import UpdateIdea from "../pages/UpdateIdea.jsx";
function AppRoutes({ idees, setIdees }) {
    return(
        <Routes>
            <Route path="/" element={<Home setIdees={setIdees} idees={idees} />} />
            <Route path="/add-idea" element={<AddIdea setIdees={setIdees} />} />
            <Route path="/idea/:id" element={<IdeaDetails idees={idees} />} />
            {/* Quand tu es sur cette URL, React Router monte et affiche UpdateIdea */}
            <Route path="/idea/:id/update" element={<UpdateIdea setIdees={setIdees} idees={idees} />} />
        </Routes>
    )
}

export default AppRoutes