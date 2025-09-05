import { useEffect, useState } from 'react'

import './favoritos.css'
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

function Favoritos() {

    const [ filmes, setFimes ] = useState([]);

    useEffect(()=>{

        const minhaLista = localStorage.getItem("@primeflix");
        setFimes(JSON.parse(minhaLista) || [])

    }, []);

    function excluirFilmes(id){
        let filtrarFilmes = filmes.filter((item) => {
            return( item.id !== id)
        });

        setFimes(filtrarFilmes)
        localStorage.setItem("@primeflix", JSON.stringify(filtrarFilmes))
        toast.success("Filme removido com sucesso")
    };

    return (
        <div className='meus-filmes'>
            <h1>Meus Filmes</h1>

            {filmes.length === 0 && <span>Você não possui nenhum filme salvo :(</span>}

            <ul>
                {filmes.map((item)=>{
                    return(
                        <li key={item.id}>
                            <span>{item.title}</span>
                            <div>
                                <Link to={`/filme/${item.id}`}>Ver detalhes</Link>
                                <button onClick={ (() => excluirFilmes(item.id))}>Excluir</button>
                            </div>
                        </li>
                    )
                })}
            </ul>
        </div>

    );

}

export default Favoritos;