import { useState } from "react"

function SearchBar({search, setSearch}) {

    return(
        <div className="position-relative d-flex align-items-center justify-content-between ">
            <span className="small text-muted" style={{position:"absolute", right:"30px", top:"5px"}}><i className="bi bi-search"></i></span>
            <input
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            type="text"
            className="form-control form-control-sm me-3 py-1"
            placeholder="Rechercher une idée..."
            style={{borderRadius: "20px", borderColor: "#d0cbf5", maxWidth: "100%"}}
            />
        </div>
    )
}

export default SearchBar