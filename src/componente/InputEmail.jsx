import React from "react"

export default function Email({ nome, setNome }) {
    return (
        <div className="">
            <label htmlFor="" className=" mb-1 text-light">Email</label>
            <input type="text" onChange={(e) => { setNome(e.target.value) }} className="form-control" placeholder=" Digite o seu nome" />
        </div>
    )
}
