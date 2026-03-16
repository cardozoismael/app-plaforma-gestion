import React from 'react';
import BarraLateral from '@/componentes/BarraLatera';
import Inventario from '@/componentes/Inventario';
import "./empleado.css"
export default function Empleado() {
    return(<>
        <h1>gestor de inventario</h1>
                <BarraLateral />
                <Inventario/>
    </>
    )
}