import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import apiClient, { BACKEND_URL } from "../api/apiClient";
import { Link, useParams } from "react-router";

function PizzaPage() {
  const { id } = useParams();
  const [pizza, setPizza] = useState<Pizza>();
  function fetchPizza() {
    apiClient
      .get(`/pizzak/${id}`)
      .then((response) => setPizza(response.data))
      .catch((reason) => console.error(reason));
  }
  function deletePizza(){
    
  }
  useEffect(() => {
    fetchPizza();
  }, [id]);

  return (
    <>
      <p>
        {pizza?.nev}
        <img src={`${BACKEND_URL}/kepek/${pizza?.imageUrl}`} width={150} />
        <Link to={"/modify"}>
          <button>modify ezt a pizat</button>
        </Link>

          <button onClick={deletePizza}>torolni this pizat</button>
      </p>
    </>
  );
}

export default PizzaPage;
