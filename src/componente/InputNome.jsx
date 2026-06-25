import React from "react"
export default function InputNome({ email, setEmail }) {
    return (
        <div className=" mt-2">
            <label htmlFor="" className=" mb-1 form-label text-light">Nome</label>
            <input type="text" onChange={(e) => { setEmail(e.target.value) }} className=" form-control" placeholder="Digite o email" />
        </div>
    )
}
