"use client"
import { useState } from "react";
import styles from "./page.module.css";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()
  
  // verificacion de usuario

  const [email,setEmail]=useState("")
  const [contraseña,setContraseña]=useState("")


  const verificacion = async()=>{
    const res = await fetch("http://localhost:4000/api/usuario",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email,contraseña})
    })

    if(res.ok){
      const data = await res.json()
          if(data.rol ==="jefe"){
            router.push("/jefe")
          }else if(data.rol ==="empleado"){
            router.push("/empleado")
          }else{
            alert("credenciales incorrectas")
          }
      }
}

  return (<>
    <div className={styles.conteinerPrincipal}>

      <h1 className={styles.titulo}>plataforma de gestion</h1>
    <div className={styles.conteiner}>
      <h2 className={styles.subTitulo}>iniciar session</h2>
      <h3 className={styles.subTitulo}>.email</h3>
      <input onChange={(e)=>setEmail(e.target.value)} value={email} className={styles.inp} type="email"/>
      <h3 className={styles.subTitulo}>.contraseña</h3>
      <input onChange={(e)=>setContraseña(e.target.value)} value={contraseña} className={styles.inp}  type="password"/>
      <button onClick={verificacion} className={styles.btn}>iniciar session</button>
    </div>

    <div className={styles.conteinerTabla}>
      <h3 className={styles.tituloTabla}>usuarios</h3>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>rol</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>jefe</td>
            <td><button className={styles.btnUsuario} onClick={()=>{setEmail("jefe@gmail.com");setContraseña("jefe123")}}>usar jefe</button></td>
          </tr>
          <tr>
            <td>empleado</td>
            <td><button className={styles.btnUsuario} onClick={()=>{setEmail("empleado@gmail.com");setContraseña("empleado123")}}>usar empleado</button></td>
          </tr>
        </tbody>
      </table>
    </div>
    </div>
  </>
  );
}
