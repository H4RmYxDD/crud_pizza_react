import { useState } from "react";
import type { Pizza } from "../types/Pizza";
import apiClient from "../api/apiClient.ts";
import { Link, useNavigate, useParams } from "react-router";

function ModifyPage() {
  const [nev, setNev] = useState<string>("");
  const [leiras, setLeiras] = useState<string>("");
  const [ar, setAr] = useState<number>(0);
  const [imageUrl, setImageUrl] = useState<string>("");
  const { id } = useParams<{ id: string }>();
  let nav = useNavigate()
  function modPizza() {
    const pizza: Pizza = {
      nev,
      leiras,
      ar,
      imageUrl,
    };

    apiClient
      .put(`/pizzak/${id}`, pizza)
      .then((response) => {
        switch (response.status) {
          case 200:
            console.log("User updated successfully");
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
      });
      nav("/")
  }
  return (
    <>
      <input
        type="text"
        placeholder="name"
        id="name"
        onChange={(e) => setNev(e.target.value)}
      />
      <input
        type="text"
        placeholder="lerias"
        id="description"
        onChange={(e) => setLeiras(e.target.value)}
      />
      <input
        type="text"
        placeholder="ar"
        id="price"
        onChange={(e) => setAr(Number(e.target.value))}
      />
      <input
        type="text"
        placeholder="imgurl"
        id="imgurl"
        onChange={(e) => setImageUrl(e.target.value)}
      />
      <button onClick={modPizza}>szerkeszt piza</button>
      <Link to={"/"}>
        <button>back to the fooldal</button>
      </Link>
    </>
  );
}

export default ModifyPage;
