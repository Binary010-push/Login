import React, { useEffect, useState } from "react";
import Butto from './componente/Button'
import data1 from "./componente/Dados";
import InputNome from "./componente/InputNome";
import InpuEmail from "./componente/InputEmail"

function Titulo() {
    return (
        <div>
            <h1 className=" text-light">Login</h1>
        </div>
    )
}

export default function App() {

    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [dados, setDados] = useState(data1)
    const [ckeck, setCheck] = useState(false)

    const Checado = (e) => {

        setCheck(e.target.Checked)
        console.log("Ola, mundo!")
    }

    function No(e) {

        e.preventDefault()

        if (email === "" || nome === "") {
            alert("preencha os campos")
            return;

        }

        if (!ckeck) {

            alert('Aceites os termos de condições, por favor')
            return;
        }

        const encontrado = dados.find((item) => {

            return item.nome === nome && item.email === email;
        })

        if (!encontrado) {

            alert('Usuário não encontrado')

        } else {

            alert('Usuário encontrado, seja bem vindo!')

        }

    }
    return (
        <div className="d-flex justify-content-center align-items-center vh-100 card-body bg-dark">
            <div className="col col-md-3 w-25">
                <Titulo />
                <form action="" >
                    <InpuEmail texto={email} setNome={setEmail} />
                    <InputNome texto={nome} setEmail={setNome} />
                    <div className="d-flex gap-2 mt-2">
                        <input type="checkbox" id="Check" />
                        <label htmlFor="Check" className=" text-light">Aceita os termos</label>
                    </div>
                    <div>
                        <Butto name={No} />
                    </div>

                </form>
            </div>
        </div>
    )
}