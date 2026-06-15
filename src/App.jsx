import { useState, useEffect } from 'react'
import { getIdees } from "./services/ideaService";
import AppRoutes from './routes/AppRoutes';
import { BrowserRouter } from "react-router-dom";

function App() {
  const [idees, setIdees] = useState([]);

  useEffect(() => {

    getIdees()
      .then(data => {
        console.log("DATA FROM SUPABASE:", data);
        setIdees(data);
      })
      .catch(err => {
        console.log(err);
      });

  }, []);


  return (
    <BrowserRouter>
      <AppRoutes setIdees={setIdees} idees={idees} />
    </BrowserRouter>
  )
}

export default App
