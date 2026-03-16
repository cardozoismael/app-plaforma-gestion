import React, { useEffect } from 'react';
import './componentes.css';
import Inventario from './Inventario';

export default function Producto() {

    const [stock, setStock] = React.useState(0);
    useEffect(() => {
        const obtenerStock = async () => {
            try{
                const resultado = await fetch("http://localhost:4000/api/stock")
                if (resultado.ok) {
                    const data = await resultado.json();
                    setStock(data.stock);   
                }
            else {
                console.error("Error al obtener el stock:", resultado.status);
            }} catch(error) {
                console.error("Error al obtener el stock:", error);
            }
    } 
    obtenerStock()}, []);

    const [porAgotarse, setPorAgotarse] = React.useState(0);
    useEffect(() => {
        const obtenerPorAgotarse = async () => {
            try{
                const resultado = await fetch("http://localhost:4000/api/porAgotarse")
                if (resultado.ok) {
                    const data = await resultado.json();
                    setPorAgotarse(data.por_agotarse);
                }   
            else {
                console.error("Error al obtener productos por agotarse:", resultado.status);
            }
            } catch(error) {
                console.error("Error al obtener productos por agotarse:", error);
            }
    }
    obtenerPorAgotarse()}, []);


    const [ultimosMovimientos, setUltimosMovimientos] = React.useState(0);
    useEffect(() => {
        const obtenerUltimosMovimientos = async () => {
            try{
                const resultado = await fetch("http://localhost:4000/api/ultimosMovimientos")
                if (resultado.ok) {
                    const data = await resultado.json();
                    setUltimosMovimientos(data.ultimos_movimientos);
                }
            else {
                console.error("Error al obtener ultimos movimientos:", resultado.status);
            }
            } catch(error) {
                console.error("Error al obtener ultimos movimientos:", error);
            }
    }
    obtenerUltimosMovimientos()}, []);


    return(
        <div className='conteiner-producto'>
        <div className="cards-container">
            <div className='cards'>
                <h2 className='card-titulo'>productos en stock</h2>
                <p className='card-descripcion'>{stock}</p>
            </div>
            <div className='cards'>
                <h2 className='card-titulo'>productos por agotarse</h2>
                <p className='card-descripcion'>{porAgotarse}</p>
            </div>
            <div className='cards'>
                <h2 className='card-titulo'>ultimos movimientos</h2>
                <p className='card-descripcion'>{ultimosMovimientos}</p>
            </div>
        </div>
        <Inventario/>
        </div>
    )
}