function FilterIdees({ setFilter }) {

    return(
                
            <div className="bg-white">
              
                <ul className="border d-flex align-items-center gap-2 mb-0 p-0" style={{fontSize: "0.85rem"}}>
            
                    <li onClick={()=>setFilter("Toutes")} className="active-categorie colorText categorie-item d-flex justify-content-between align-items-center px-2 py-1 rounded"
                        style={{cursor: "pointer"}}>
                        <span>Toutes</span>
                        <span id="count-all" className="badge bg-light text-dark"></span>
                    </li>
            
                  
                    <li onClick={()=>setFilter("Innovation")} className="categorie-item colorText d-flex justify-content-between align-items-center px-2 py-1 rounded"
                        style={{cursor: "pointer"}}>
                        <span>🔵 Innovation</span>
                        <span id="count-innovation" className="badge bg-light text-dark"></span>
                    </li>
            
                  
                    <li onClick={()=>setFilter("Amélioration")} className="categorie-item colorText d-flex justify-content-between align-items-center px-2 py-1 rounded"
                        style={{cursor: "pointer"}}>
                        <span>🟢 Amélioration</span>
                        <span id="count-amelioration" className="badge bg-light text-dark"></span>
                    </li>
            
                   
                    <li onClick={()=>setFilter("Problème")} className="categorie-item colorText d-flex justify-content-between align-items-center px-2 py-1 rounded"
                        style={{cursor: "pointer"}}>
                        <span>🔴 Problème</span>
                        <span id="count-probleme" className="badge bg-light text-dark"></span>
                    </li>
            
                  
                    <li onClick={()=>setFilter("Projet")} className="categorie-item colorText d-flex justify-content-between align-items-center px-2 py-1 rounded"
                        style={{cursor: "pointer"}}>
                        <span>🟡 Projet</span>
                        <span id="count-projet" className="badge bg-light text-dark"></span>
                    </li>
            
                    
                    <li onClick={()=>setFilter("Feedback")} className="categorie-item colorText d-flex justify-content-between align-items-center px-2 py-1 rounded"
                        style={{cursor: "pointer"}}>
                        <span>🟣 Feedback</span>
                        <span id="count-feedback" className="badge bg-light text-dark"></span>
                    </li>
            
                 
                    <li onClick={()=>setFilter("Autre")} className="categorie-item colorText d-flex justify-content-between align-items-center px-2 py-1 rounded"
                        style={{cursor: "pointer"}}>
                        <span>⚪ Autre</span>
                        <span id="count-autre"  className="badge bg-light text-dark"></span>
                    </li>
            
                </ul>
            </div>
    )
}

export default FilterIdees