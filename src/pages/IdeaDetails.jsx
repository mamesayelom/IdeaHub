import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function IdeaDetails({ idees }) {
    const { id } = useParams();
    const idea = idees.find((i) => i.id === Number(id));
    return(
        <>
            <Navbar />
            <div className=" d-flex justify-content-center align-items-center py-5 bg-light" style={{minHeight:"100vh"}}>
                <div className="card p-5 shadow-sm" style={{width:"50%"}}>
                    <Link to="/">Retour à l'accueil</Link>
                    <h1>{idea?.titre}</h1>
                    <img src={idea?.image} alt="Hero" />
                    <p>{idea?.description}</p>
                </div>
            </div>
        </>

    )
}

export default IdeaDetails