import Navbar from "../components/Navbar"
import { Link } from "react-router-dom";
import { useState } from "react";
import { categories } from "../constants/categories";
import { supabase } from "../supabase/clients";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { updateIdee } from "../services/ideaService";

function UpdateIdea({ setIdees, idees }) {
    const { id } = useParams();
    const idea = idees.find((i) => i.id === Number(id));
    const [titre, setTitre] = useState(idea?.titre || "");
    const [categorie, setCategorie] = useState(idea?.categorie || "");
    const [image, setImage] = useState(idea?.image || null);
    const [description, setDescription] = useState(idea?.description || "");
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    function validate() {
        let newErrors = {};

        if (titre.trim().length < 3) {
            newErrors.title = "Le titre est obligatoire et doit contenir au moins 3 caractères";
        }

        if (description.trim().length < 80) {
            newErrors.description = "La description est obligatoire et doit contenir au moins 80 caractères";
        }

        if (!categories.includes(categorie)) {
            newErrors.category = "Catégorie invalide";
        }

        setErrors(newErrors);

        //Object.keys(newErrors) récupère les clés de l’objet newErrors et les stocke dans un tableau.
        //on vérifie si la longueur de ce tableau est égale à 0.
        //si c'est le cas, on retourne true, sinon on retourne false.
        return Object.keys(newErrors).length === 0;
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!validate()) return;

        // On prépare une variable pour stocker l’URL de l’image (si elle existe)
        let imageUrl = null;

        // Si l'utilisateur a choisi une image, on la télécharge sur Supabase Storage
        if (image) {
            // On crée un nom unique pour éviter les conflits dans Storage
            const fileName = `${Date.now()}-${image.name}`;

            //storage → service de stockage de fichiers
            //supabase.storage permet d'accéder à la partie Storage de Supabase
            //from("images") spécifie que nous voulons travailler avec le bucket "images" dans Supabase Storage
            //upload(fileName, image) télécharge le fichier image dans le bucket "images" avec le nom fileName
            const { error: uploadError } = await supabase.storage
            .from("images")
            .upload(fileName, image);

            if (uploadError) {
            console.log(uploadError);
            return;
            }

            //console.log("Image uploaded successfully!",supabase.storage.from("images").getPublicUrl(fileName));

            
            //data contient des informations sur le fichier que nous avons téléchargé, y compris son URL publique
            const { data } = supabase.storage
            .from("images")
            .getPublicUrl(fileName);
            
            // On récupère le lien public de l’image uploadée et on le stocke dans imageUrl
            imageUrl = data.publicUrl;
        }

        const newIdea = {
            titre,
            categorie,
            description,
            image: imageUrl
        };

        const newIdeaFromDB = await updateIdee(Number(id), newIdea);

        setIdees(prev =>
        prev.map(idee =>
            idee.id === Number(id) ? newIdeaFromDB : idee
        )
        );

        // redirection vers l'accueil
        navigate("/", { state: { message: "Idée mise à jour avec succès !" } });
    };

    return(
        <>

        <Navbar />
        <div className="bg-light pt-5">
            <Link to="/">Retour à l'accueil</Link>
        </div>
        <div className=" d-flex justify-content-center align-items-center bg-light pb-5" style={{ minHeight: "calc(100vh - 80px)" }}>
            <form onSubmit={handleSubmit} className="mb-4 bg-white p-4 w-50 rounded shadow-sm">
        
                <div className="d-flex align-items-center gap-2 fw-bold mb-3" style={{ color: "#333", fontSize: "0.95rem" }}>
                    <span  className="d-flex justify-content-center align-items-center" style={{ height: "25px", width: "25px", borderRadius: "100%", background: "#5b3fde", color: "white" }}>+</span>
                    <span>Modifier l'idée</span>
                </div>
        
                <div className="mb-3">
                    <label className="form-label small fw-semibold" style={{ color: "#555" }}>
                        TITRE DE L'IDÉE <span style={{ color: "red" }}>*</span>
                    </label>
                    
                    <input
                        value={titre}
                        //onChange se déclenche à chaque fois que la valeur change dans un champ de formulaire
                        onChange={(e) => setTitre(e.target.value)}
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Ex: Système de ..."
                        required
                    />
                    {/* && en JavaScript veut dire:
                    - Si la condition avant && est vraie, alors on affiche ce qui est après &&
                    - Si la condition avant && est fausse, alors on n'affiche rien
                     */}
                    {errors.title && (
                    <small style={{ color: "red" }}>
                        {errors.title}
                    </small>
                    )}
                </div>

                <div className="mb-3">
                    <label className="form-label small fw-semibold" style={{ color: "#555" }}>
                        CATÉGORIE
                    </label>
                    <select 
                        value={categorie} 
                        onChange={(e)=>setCategorie(e.target.value)} 
                        className="form-select form-select-sm"
                    >
                        {categories.map(cat=>(
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                    {errors.category && (
                    <small style={{ color: "red" }}>
                        {errors.category}
                    </small>
                    )}
                </div>

                <div className="mb-3">
                    <label className="form-label small fw-semibold" style={{ color: "#555" }}>
                        IMAGE
                    </label>
                    <input
                    // e.target.files c’est la liste des fichiers sélectionnés
                    // e.target.files[0] pour accéder au premier fichier sélectionné
                        onChange={(e) => setImage(e.target.files[0])}
                        type="file"
                        className="form-control form-control-sm"
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label small fw-semibold" style={{ color: "#555" }}>
                        DESCRIPTION <span style={{ color: "red" }}>*</span>
                    </label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="form-control form-control-sm"
                        rows="4"
                        placeholder="Décrivez votre idée en détail..."
                        required
                    ></textarea>
                    {errors.description && (
                    <small style={{ color: "red" }}>
                        {errors.description}
                    </small>
                    )}
                </div>
            
                <button type="submit" className="btn btn-sm w-100" style={{ backgroundColor: "#5b3fde", color: "white", borderRadius: "20px" }}>
                   Modifier l'idée
                </button>
            
            </form>
        </div>
    </>
    )
}

export default UpdateIdea