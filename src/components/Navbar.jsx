function Navbar() {
    return (

    <nav className="navbar-custom d-flex align-items-center justify-content-between px-5 py-4">

        <div className="d-flex align-items-center gap-2 ">
            <div style={{width:"36px", height:"36px", background:"#5b3fde", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center"}}>
                <span style={{color:"white", fontSize:"1rem"}}>SI</span>
            </div>
            <div>
                <div className="navbar-brand-text">Sunu-Idées</div>
            </div>
        </div>
         <div style={{padding: "10px", backgroundColor: "rgba(91, 63, 222,0.2)", borderRadius: "20px"}}><span id="totalIdees" className="badge-published"></span></div>

    </nav>
    )
}

export default Navbar