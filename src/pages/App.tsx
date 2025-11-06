import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import apiClient, { BACKEND_URL } from "../api/apiClient.ts";
import { Link } from "react-router";

function App() {
  const [pizzak, setPizzak] = useState<Array<Pizza>>([]);
  function fetchPizzas() {
    apiClient
      .get("/pizzak")
      .then((response) => setPizzak(response.data))
      .catch((reason) => console.error(reason));
  }
  useEffect(() => {
    fetchPizzas();
  }, []);

  return (
    <>
      <Link to={"/pizzak/create"}>
        <button>Create uj pizza</button>
      </Link>
      {pizzak.map((p) => (
        <tr>
          <Link to={`/pizzak/${p.id}`}>
            <td>{p.nev}</td>
          </Link>
          <td>{p.leiras}</td>
          <td>{p.ar}</td>
          <td>
            <img src={`${BACKEND_URL}/kepek/${p.imageUrl}`} width={150} />
          </td>
        </tr>
      ))}
    </>
  );
}

export default App;
