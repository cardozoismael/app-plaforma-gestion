"use client"
import "./jefe.css";
import React from 'react';
import BarraLateral from '@/componentes/BarraLatera';
import Inventario from '@/componentes/Inventario';
import { useState } from 'react';
import Producto from '@/componentes/Producto';
import Empleados from '@/componentes/Empleado';
import Reportes from '@/componentes/Reportes';


export default function Jefe() {

    const [inventario,setInventario] = useState(true);
    const [producto, setProducto] = useState(false);
    const [empleados, setEmpleados] = useState(false);
    const [reportes, setReportes] = useState(false);
    return(
        <>
        <div className='conteiner-jefe'>
        <h1>gestor de inventario</h1>
        </div>
            <div className='conteiner-contenido'>
                <BarraLateral>
                <button onClick={()=>{setInventario(true);setProducto(false);setEmpleados(false);setReportes(false)}} className="btn-secciones">inicio</button>
                <button onClick={()=>{setInventario(false);setProducto(true);setEmpleados(false);setReportes(false)}} className="btn-secciones">productos</button>
                <button onClick={()=>{setInventario(false);setEmpleados(true);setProducto(false);setReportes(false)}} className="btn-secciones">empleados</button>
                <button onClick={()=>{setInventario(false);setReportes(true);setProducto(false);setEmpleados(false)}} className="btn-secciones">ver reportes</button>
                </BarraLateral>
                {inventario && <Inventario/>}
                {producto &&<Producto/>}
                {empleados && <Empleados/>}
                {reportes && <Reportes/>}
            </div>
        
    </>
    )
}