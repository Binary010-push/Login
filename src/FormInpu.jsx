import React from "react";

import InputNome from './componente/InputNome'
import AddEmail from './componente/InputEmail'
import Butto from './componente/Button'


function Titulo() {
    return (
        <div>
            <h1 className=" text-light">Login</h1>
        </div>
    )
}
export default function App() {
    return (
        <div className="d-flex justify-content-center align-items-center vh-100 card-body bg-dark">
            <div className="col col-md-3 w-25">
                <Titulo />
                <InputNome />
                <AddEmail />
                <div className="d-flex gap-2 mt-2">
                    <input type="checkbox" id="Check"/>
                    <label htmlFor="Check" className=" text-light">Aceita os termos</label>
                </div>
                <button className=" btn btn-info w-100 mt-2 rounded-2">Entrar</button>
            </div>
        </div>
    )
}