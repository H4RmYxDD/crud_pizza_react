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
  function deletePizza() {apiClient
  .delete(`/pizzak/${id}`)
  .then((response) => {
    switch (response.status) {
      case 204:
        console.log("User deleted successfully");
        break;
      case 400:
        console.error("Bad request");
        break;
      default:
        console.error("An error occurred");
    }
  })
  .catch((error) => {
    console.error(error);
  });}
  useEffect(() => {
    fetchPizza();
  }, [id]);

  return (
    <>
      <p>
        {pizza?.nev}
        <img src={`${BACKEND_URL}/kepek/${pizza?.imageUrl}`} width={150} />
        <Link to={`/pizzak/modify/${id}`}>
          <button>modify ezt a pizat</button>
        </Link>

        <button onClick={deletePizza}>torolni this pizat</button>
      </p>
      <Link to={"/"}>
        <button>back to the fooldal</button>
      </Link>
    </>
  );
}

export default PizzaPage;
