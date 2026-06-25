import React from "react"


export default function Buttonn({ name }) {
    return (
        <div>
            <div>
                <button type=" submit" onClick={name} className=" btn btn-info w-100 mt-2 rounded-2">Entrar</button>
            </div>
        </div>
    )
}
