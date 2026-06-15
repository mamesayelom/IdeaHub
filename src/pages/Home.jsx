import FilterIdees from "../components/FilterIdees";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import IdeaList from "../components/IdeaList";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";


function Home({idees, setIdees}) {
    //permet de connaître où tu te trouves dans l’application et de récupérer des infos liées à la navigation
    const location = useLocation();
    const [message, setMessage] = useState(location.state?.message || "");

    //Un state appartient à un composant, donc toute mise à jour redessine ce composant
    //quand un state change, le composant qui le possède se re-render, Quand ce composant se re-render : tous ses enfants aussi se re-render (par défaut)
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("Toutes");
    //const ideesFiltrees =
    //filter === "Toutes"
     // ? idees
     // : idees.filter(i => i.categorie === filter);
    

    // On retourne un tableau contenant seulement les idées qui passent les conditions
    const ideesFiltrees = idees.filter(idee => {

    //stock true si une des condition est verifier
    const bonneCategorie =
        filter === "Toutes" || idee.categorie === filter;

    // stock true si le titre contient le texte recherché
    const bonneRecherche =
        idee.titre.toLowerCase().includes(search.toLowerCase());

    //on garde l’idée seulement si les 2 conditions sont vraies(si bonneCategorie=true et bonneRecherche=true )
    return bonneCategorie && bonneRecherche;
    });

    useEffect(() => {
        if (message) {
            
            //timer = un compteur de temps qui permet d’exécuter une action après un certain délai
            const timer = setTimeout(() => {
                setMessage("");
            }, 3000); // disparaît après 3 secondes

            // Fonction de nettoyage (cleanup)
            // Elle est exécutée avant que le useEffect soit relancé
            // ou quand le composant est détruit
            //
            // Elle évite d'avoir plusieurs timers qui tournent en même temps
            //Avant de lancer un nouveau timer, annule l'ancien
            return () => clearTimeout(timer);

        }
    }, [message]);
    return(
        <>
        <Navbar />
        
        <main className="bg-light" style={{minHeight:"100vh"}}>
            {message && (
                <div className="alert alert-success">
                {message}
                </div>
            )}

            <div className="px-5 py-3 d-flex align-items-center gap-3">
                <FilterIdees setFilter={setFilter} />
                <SearchBar search={search} setSearch={setSearch} />
                <Link to="/add-idea" className="btn btn-primary">Ajouter une idée</Link>
            </div>
            <div>
                {ideesFiltrees.length === 0 ?(

                    <p className="px-5">Aucune idée trouvée</p>

                ): (

                    <IdeaList setIdees={setIdees} idees={ideesFiltrees} />

                )}
            </div>

        </main>

        </>
    )
}

export default Home