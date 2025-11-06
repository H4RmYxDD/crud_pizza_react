import { useState } from "react";
import type { Pizza } from "../types/Pizza";
import apiClient from "../api/apiClient.ts";
import { Link, useNavigate } from "react-router";

function CreatePage() {
  const [nev, setNev] = useState<string>("");
  const [leiras, setLeiras] = useState<string>("");
  const [ar, setAr] = useState<number>(0);
  const [imageUrl, setImageUrl] = useState<string>("");
  let nav = useNavigate();
  function createPizza() {
    const pizza: Pizza = {
      nev,
      leiras,
      ar,
      imageUrl,
    };

    apiClient
      .post("/pizzak", pizza)
      .then((response) => {
        switch (response.status) {
          case 201:
            console.log("User created successfully");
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
    nav("/");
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
      <button onClick={createPizza}>add piza</button>
      <Link to={"/"}>
        <button>back to the fooldal</button>
      </Link>
    </>
  );
}

export default CreatePage;
