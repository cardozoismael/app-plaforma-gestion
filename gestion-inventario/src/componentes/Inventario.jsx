"use client"
import "./componentes.css"
import { useState,useEffect } from "react";
import useSWR from "swr";

const fetcher = (url) => fetch(url).then((res)=>res.json())

export default function Inventario (){

    const {data:inventario,error} = useSWR("http://localhost:4000/api/inventario",fetcher)
    if(!inventario) return <p>cargando...</p>
    if(error)return <p>error al cargar el inventario</p>

    return (
        <>
        <table className="tabla">
            <thead>
                <th>Producto</th>
                <th>categoria</th>
                <th>Cantidad</th>
                <th>Precio</th>
                <th>agregado</th>
            </thead>
            <tbody>
                {inventario.map((item,index)=>(
                <tr key={index}>
                    <td>{item.nombre}</td>
                    <td>{item.categoria}</td>
                    <td>{item.stock}</td>
                    <td>{item.precio}</td>
                    <td>{new Date(item.creado_en).toLocaleDateString()}</td>
                </tr>
                ))}
            </tbody>
        </table>
        </>
    )
}