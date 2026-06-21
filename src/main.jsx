import React from "react";

import reactDom from "react-dom/client"
import Order from './OrderForm'
import "../bootstrap/css/bootstrap.cs"


const root = document.querySelector('#root')
reactDom.createRoot(root).render(


    <>
        <Order/>
    </>

)