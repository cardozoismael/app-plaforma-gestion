"use client"
import  { useState}  from "react";
import "./componentes.css";
import { useRouter } from "next/navigation";
import useSWR from "swr"

const fetcher = (url)=>fetch(url).then((res)=>res.json())

export default function BarraLateral({children}) {
    
    const router = useRouter()
    const {mutate} = useSWR("http://localhost:4000/api/inventario",fetcher)
    const {mutate: mutateReportes} = useSWR("http://localhost:4000/api/agregarReporte",fetcher)

    const [addProducto,setAddProducto]= useState(false);
    const [reportes,setReportes]= useState(false);

    const [producto,setProducto]= useState("")
    const [categoria,setCategoria]= useState("")
    const [stock,setStock]= useState("")
    const [precio,setPrecio]= useState("")
    const [fecha,setFecha]= useState("")

        const añadirProductos = async()=>{
            try{
                const response = await fetch("http://localhost:4000/api/agregarInventario",{
                    method:"POST",
                    headers:{"Content-Type":"application/json"},
                    body:JSON.stringify({
                        nombre:producto,
                        categoria,
                        precio,
                        stock,
                        creado_en:fecha})
                })
                if(response.ok){
                    alert("Producto agregado correctamente")
                    setAddProducto(false)
                    setProducto("")
                    setCategoria("")
                    setStock("")
                    setPrecio("")
                    setFecha("")
                    mutate();
                }else{
                    alert("Error al agregar producto")
                }
            }catch(error){
                console.error("error al agregar producto",error)
            }
        }
    
    const [descripcion,setDescripcion] = useState("")
    const [asunto,setAsunto] = useState("")

        const generarReporte = async () => {
            try {
                const response = await fetch("http://localhost:4000/api/agregarReporte",{
                    method:"POST",
                    headers:{"Content-Type":"application/json"},
                    body:JSON.stringify({
                        descripcion:descripcion,
                        asunto:asunto
                    })
                })
                if(response.ok){
                    alert("Reporte generado correctamente")
                    setReportes(false)
                    setDescripcion("")
                    setAsunto("")
                    mutateReportes();
                }else{
                    alert("Error al generar reporte")
                }
            } catch (error) {
                console.error("error al generar reporte", error)
            }
        }


    return(
        <div className="barra-lateral">
            <h2 className="barra-titulo">Menu</h2>


            <div className="barra-contenido">
                <button onClick={()=>setAddProducto(true)} className="btn-secciones">+ agregar producto</button>
                    {
                        addProducto && (<>
                            <div className="modal-overlay">  </div>
                                <div className="modal-content"> 
                                    <button className="btn-cancelar" onClick={()=>setAddProducto(false)}>x</button>
                                    <h3>Agregar Producto</h3>
                                    <input onChange={(e)=>setProducto(e.target.value)} className="inp" type="text" placeholder="Nombre del producto" />
                                    <select onChange={(e)=>setCategoria(e.target.value)} className="inp" name="" id="">
                                        <option value="">categoria</option>
                                        <option value="tecnologia">tecnologia</option>
                                        <option value="alimentos">alimentos</option>
                                        <option value="ropa">ropa</option>
                                        <option value="hogar">hogar</option>
                                    </select>
                                    <input onChange={(e)=>setStock(e.target.value)} className="inp" type="number" placeholder="Stock" />
                                    <input onChange={(e)=>setPrecio(e.target.value)} className="inp" type="number" placeholder="Precio" />
                                    <input type="date" onChange={(e)=>setFecha(e.target.value)} />
                                    <button onClick={añadirProductos} className="btn-agregar">Agregar</button>
                                </div>
                            </>
                        )
                    }





                <button onClick={()=>setReportes(true)} className="btn-secciones">+ agregar reporte</button>
                {
                    reportes && (<>
                        <div className="modal-overlay">  </div>
                            <div className="modal-content">
                                <button className="btn-cancelar" onClick={()=>setReportes(false)}>x</button>
                                <h3 className="titulo-reportes">Reportes</h3>
                                <input onChange={(e)=>setDescripcion(e.target.value)} value={descripcion} className="inp" type="text" placeholder="descripcion del reporte" />
                                <select onChange={(e)=>setAsunto(e.target.value)} value={asunto} className="inp" name="" id="">
                                    <option value="">asunto</option>
                                    <option value="tecnologia">tecnologia</option>
                                    <option value="alimentos">alimentos</option>
                                    <option value="ropa">ropa</option>
                                    <option value="hogar">hogar</option>
                                    <option value="otros">otros</option>
                                </select>
                                <button onClick={generarReporte} className="btn-agregar">Generar Reporte</button>
                            </div>
                        </>
                    )
                }










                {children}
                <button onClick={()=>{router.push("/")}} className="btn-secciones">cerrar sesion</button>
            </div>
        </div>
    )
}