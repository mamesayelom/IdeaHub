import IdeaCard from "./IdeaCard";
import { deleteIdee } from "../services/ideaService";

function IdeaList({ idees, setIdees }) {
    async function supprimerIdee(id) {
        const ideeSupprimee = await deleteIdee(id);

        if (ideeSupprimee) {
            const nouvellesIdees = idees.filter(idee => idee.id !== id);
            setIdees(nouvellesIdees);
            console.log("Idée supprimée avec succès !", id);
        }

    }
    return (
        <div className="row g-3 px-5 py-4">
            {
                idees.map(idee=>(<IdeaCard supprimerIdee={supprimerIdee} key={idee.id} {...idee} />))
            }
        </div>

    )
}
export default IdeaList