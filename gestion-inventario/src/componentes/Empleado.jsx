"use client"
import React, { useEffect } from 'react';
import "./componentes.css";
import { useState } from 'react';
export default function Empleado() {

    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [fechaContratacion, setFechaContratacion] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {   
            const response = await fetch("http://localhost:4000/api/empleado", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nombre:nombre,
                    apellido:apellido,
                    fecha_de_contratacion:fechaContratacion
                })
            });
            if (response.ok) {
                alert("Empleado registrado correctamente");
            } else {
                alert("Error al registrar el empleado");
            }
            setNombre("");
            setApellido("");
            setFechaContratacion("");
        } catch (error) {
            console.error("Error al registrar el empleado:", error);
        }
    };

    const [empleados, setEmpleados] =useState([]);

useEffect(()=> {
    const fetchEmpleados = async () => {
    try {
        const response = await fetch("http://localhost:4000/api/empleados");   
        if (response.ok) {
            const data = await response.json();
            setEmpleados(data);
        } else {
            console.error("Error al obtener los empleados");
        }
    } catch (error) {
        console.error("Error al obtener los empleados:", error);
    }
    };
    fetchEmpleados();
}, []);

const eliminarEmpleado = async (id_empleado) => {
    try {
        const response = await fetch(`http://localhost:4000/api/eliminarEmpleado/${id_empleado}`, { 
            method: "DELETE"
        });
        if (response.ok) {
            alert("Empleado eliminado correctamente");
            setEmpleados(empleados.filter(empleado => empleado.id_empleado !== id_empleado));
        } else {
            alert("Error al eliminar el empleado");
        }
    } catch (error) {
        console.error("Error al eliminar el empleado:", error);
    }};


    return(
    <div className="conteiner-empleado">
        <h2 className='titulo-empleados'>empleados</h2>
        <form className='frm-empleado' action="">
            <input onChange={(e)=>setNombre(e.target.value)} className='inp-empleado' value={nombre} type="text" placeholder='nombre' />
            <input onChange={(e)=>setApellido(e.target.value)} className='inp-empleado'value={apellido}  type="text" placeholder='apellido'/>
            <input onChange={(e)=>setFechaContratacion(e.target.value)} className='inp-empleado'value={fechaContratacion}  type="date" placeholder='fecha de contratacion' />
            <button onClick={handleSubmit} className='btn-agregar-empleado'>añadir</button>
        </form>
        <table className='tabla empleados'>
            <thead>
                <tr>
                    <th>nombre</th>
                    <th>apellido</th>
                    <th>fecha de contratacion</th>
                    <th>acciones</th>
                </tr>
            </thead>
            <tbody>
                {
                    empleados.map((empleado,index)=>(
                        <tr key={index}>
                            <td>{empleado.nombre}</td>
                            <td>{empleado.apellido}</td>
                            <td>{new Date(empleado.fecha_de_contratacion).toLocaleDateString()}</td>
                            <td><button onClick={()=>eliminarEmpleado(empleado.id_empleado)} className='btn-acciones'>eliminar</button></td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    </div>
    )
}