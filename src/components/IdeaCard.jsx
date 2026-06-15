import { colors } from "../constants/colors";
import { Link } from "react-router-dom";
function IdeaCard({ id, created_at, titre, description, categorie, supprimerIdee}) {
    const couleur = colors[categorie];
    return(
        <div className="col-4">

            <div className="card h-100 border-0 shadow-sm p-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge rounded-pill" style={{ backgroundColor: couleur?.bg, color: couleur?.text }}>
                        {categorie}
                    </span>
                    <small className="text-muted">
                        {created_at ? created_at.split("T")[0] : ""}
                    </small>
                </div>
                <h6 className="fw-bold mb-1">{titre}</h6>
                <p className="text-muted small mb-2">{description}</p>
                <div className="d-flex gap-2">
                    <Link to={`/idea/${id}/update`} className="btn btn-sm btn-outline-primary">
                        Modifier
                    </Link>

                    <button onClick={() => supprimerIdee(id)} className="btn btn-sm btn-outline-danger">
                        Supprimer
                    </button>

                    <Link to={`/idea/${id}`} className="btn btn-sm btn-outline-info">
                        Voir Details
                    </Link>

                </div>
            </div>
            
        </div>

    )
}

export default IdeaCard