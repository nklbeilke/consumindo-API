import React, { useEffect, useState, usestate} from "react";
import Card from "../components/Card";
import axios from "axios";

export default function Home(){
    const [characters, setCharacters] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrormsg] = useState("");

    async function fetchCharacters(p){
        setLoading(true);
        setErrormsg("");

        try{
            const response = await axios.get(
                `https://dragonball-api.com/api/characters?page=${p}&limit=12`
            );

            if(!response.data.items || responde.data.itens.lenght === 0){
                setErrormsg("Página inválida! Tente outra.");
                setCharacters([]);
            }else{
                setCharacters(response.data.items)
            }
        }catch(error){
            setErrormsg("Erro ao buscar personagens!")
        }
        setLoading(false);
    }

    useEffect(() =>{
        async function loadFirstPage(){
            setLoading(true);
            setErrormsg("");

            try{
                const response = await axios.get(
                    "https://dragonball-api.com/api/characters?page=1&limit=12"
                );
                setCharacters(response.data.items);
            }catch(error){
                setErrormsg("Erro ao buscar personagens!");
            }
            setLoading(false);
        }
        loadFirstPage();
    }, []);

    function handleSearch(){
        if(!page || page < 1){
            setErrormsg("Digite um número de página");
            return;
        }
        fetchCharacters(page);
    }

    return(
        <div className="container">
            <h1>Dragon Ball Characters</h1>

            <div className="search-box">
            <input
             type="number" placeholder="Digite uma página de (1/20)" value={page} onChange={(e) => setPage(e.target.value)}/>
             <button onClick={handleSearch}>Buscar</button>
            </div>

            {loading && <p className="loading">Carrgando...</p>}
            {errorMsg && <p className="loading">{errorMsg}</p>}

            <div className="cards-grid">
                {characters.map((char) =>(
                    <Card
                        key={char.id}
                        name={char.name}
                        image={char.image}
                        race={char.race}
                        ki={char.ki}
                    />
                ))}
            </div>
        </div>
    );
}