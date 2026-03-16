import {  useEffect, useState } from "react"
import useSWR from "swr"

const fetcher = (url) => fetch(url).then((res)=>res.json())

export default function Reportes() {

    const {data:reportes,error,mutate}=useSWR("http://localhost:4000/api/reportes",fetcher)
    if(error) return <p>error al cargar los reportes</p>
    if(!reportes)return <p>cargandos</p>


    const actualizarEstado = async (id_reporte, nuevoEstado) => {
        try {
            const res = await fetch(`http://localhost:4000/api/actualizarReporte/${id_reporte}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ estado: nuevoEstado })
            })
            if (res.ok) {
                mutate()
            } else {
                console.error("Error al actualizar el estado del reporte")
            }
        } catch (error) {
            console.error(error)
        }
    }

    return(
        <div className="conteiner-reportes">
            <h2 className="titulo-reportes">reportes</h2>
            <table className="tabla reportes">
                <thead>
                    <tr>
                        <th>reporte</th>
                        <th>asunto</th>
                        <th>fecha</th>
                        <th>estado</th>
                        <th>acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {reportes.map((reporte)=>(
                        <tr key={reporte.id_reporte}>
                            <td>{reporte.descripcion}</td>
                            <td>{reporte.asunto}</td>
                            <td>{new Date(reporte.fecha).toLocaleDateString()}</td>
                            <td>{reporte.estado}</td>
                            <td><button onClick={() => actualizarEstado(reporte.id_reporte, "proceso")} className="btn-reporte">proceso</button> <button onClick={() => actualizarEstado(reporte.id_reporte, "cerrado")} className="btn-reporte">cerrado</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}