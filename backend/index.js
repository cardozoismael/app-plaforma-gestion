const express = require("express");
const app = express();
const {Pool} = require("pg")
const bcrypt = require("bcrypt")
const cors = require("cors")

app.use(cors({
    origin:"http://localhost:3000",
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
}))


require ("dotenv").config()

app.use(express.json());

const pool = new Pool({
    user:process.env.DB_USUARIO,
    host:process.env.DB_HOST,
    database:process.env.DB_DATABASE,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT,
})

app.get("/",(req,res)=>{
    res.send("hola mundo")
})

app.post("/api/usuario",async(req,res)=>{
    const {email,contraseña}=req.body;
    try{
        const resultado = await pool.query("SELECT email,contraseña,rol FROM usuario WHERE email=$1",[email])
        if (resultado.rows.length >0 ) {
            const usuario = resultado.rows[0]
            const contraseñaValida = await bcrypt.compare(contraseña,usuario.contraseña)
            if(contraseñaValida){
                res.status(200).json({message:"usuario verificado",rol:usuario.rol})
            }else{
                res.status(401).json({message:"contraseña incorrecta"})
            }
        }
    }catch(error){
        console.error(error)
    }
})

app.get("/obtener",async(req,res)=>{
    try{
        const resultado = await pool.query("SELECT * FROM usuario")
        res.status(200).json(resultado.rows)
    }catch(error){
        res.status(500).json({message:"error al obtener resultado"})
        console.error(error)
    }
})

app.post("/registrar",async(req,res)=>{
    try{
        const {email,contraseña,rol} = req.body

        const saltRounds = 10;
        const contraseñaHasheada = await bcrypt.hash(contraseña,saltRounds)

        await pool.query("INSERT INTO usuario (email,contraseña,rol) VALUES($1,$2,$3) ",[email,contraseñaHasheada,rol])
        res.status(201).send("usuario creado correctamente")
    }catch(error){
        res.status(500).json({message:"hubo un error al crear el usuario",error})
    }
})

app.post("/api/empleado",async(req,res)=>{
    const {nombre,apellido,fecha_de_contratacion} = req.body
    if (!nombre || !apellido || !fecha_de_contratacion) {
        return res.status(400).json({message:"todos los campos son obligatorios"})
    }
    try{
        await pool.query("INSERT INTO empleado (nombre,apellido,fecha_de_contratacion) VALUES($1,$2,$3) RETURNING *",[nombre,apellido,fecha_de_contratacion])
        res.status(201).send("empleado creado correctamente")
    }   catch(error){
        res.status(500).json({message:"hubo un error al crear el empleado",error})
    }
})

app.get("/api/empleados",async(req,res)=>{
    try{
        const resultado = await pool.query("SELECT * FROM empleado ORDER BY id_empleado DESC")
        res.status(200).json(resultado.rows)
    }catch(error){
        res.status(500).json({message:"error al obtener resultado"})
        console.error(error)
    }
})

app.delete("/api/eliminarEmpleado/:id_empleado",async(req,res)=>{
    const {id_empleado}= req.params;
    try{
        const resultado = await pool.query("DELETE FROM empleado WHERE id_empleado=$1 RETURNING *",[id_empleado])
        res.status(200).json({message:"empleado eliminado correctamente",empleado:resultado.rows[0]})
    }catch(error){
        res.status(500).json({message:"error al eliminar el empleado",error})
    }
})

app.get("/api/inventario",async(req,res)=>{
    try{
        const resultado = await pool.query("SELECT * FROM inventario ORDER BY id DESC")
        res.status(200).json(resultado.rows)
    }catch(error){
        res.status(500).json({message:"error al obtener resultado"})
        console.error(error)
    }
})

app.post("/api/agregarInventario",async(req,res)=>{
    const {nombre,categoria,precio,stock,creado_en} = req.body
    if (!nombre || !categoria || !stock || !precio || !creado_en) {
        return res.status(400).json({message:"todos los campos son obligatorios"})
    }
    try{
        const resultado = await pool.query("INSERT INTO inventario (nombre,categoria,precio,stock,creado_en) VALUES($1,$2,$3,$4,$5) RETURNING *",[nombre,categoria,precio,stock,creado_en])
        res.status(201).json({message:"producto agregado correctamente",producto:resultado.rows[0]})
    }
    catch(error){
        res.status(500).json({message:"hubo un error al agregar el producto",error})
    }
})

app.get("/api/reportes",async(req,res)=>{
    try{
        const resultado = await pool.query("SELECT * FROM reporte ORDER BY id_reporte DESC")
        res.status(200).json(resultado.rows)
    }catch(error){
        res.status(500).json({message:"error al obtener resultado"})
        console.error(error)
    }})

app.post("/api/agregarReporte",async(req,res)=>{
    const {descripcion,asunto} = req.body
    if (!descripcion || !asunto) {
        return res.status(400).json({message:"todos los campos son obligatorios"})
    }
    try{
        const resultado = await pool.query("INSERT INTO reporte (descripcion,asunto) VALUES($1,$2) RETURNING *",[descripcion,asunto])
        res.status(201).json({message:"reporte agregado correctamente",reporte:resultado.rows[0]})
    }
    catch(error){
        res.status(500).json({message:"hubo un error al agregar el reporte",error})
    }
})
app.put("/api/actualizarReporte/:id",async(req,res)=>{
    const {id} = req.params
    const {estado} = req.body
    if (!estado) {
        return res.status(400).json({message:"el estado es obligatorio"})
    }
    try{
        const resultado = await pool.query("UPDATE reporte SET estado=$1 WHERE id_reporte=$2 RETURNING *",[estado,id])
        if (resultado.rows.length === 0) {
            return res.status(404).json({message:"reporte no encontrado"})
        }
        res.status(200).json({message:"reporte actualizado correctamente",reporte:resultado.rows[0]})
    }catch(error){
        res.status(500).json({message:"hubo un error al actualizar el reporte",error})
    }
})

app.get("/api/stock",async(req,res)=>{
    try{
        const resultado = await pool.query("SELECT COUNT(*) AS stock FROM inventario WHERE stock > 5")
        res.status(200).json(resultado.rows[0])
    }catch(error){
        res.status(500).json({message:"error al obtener el stock"})
        console.error(error)
    }
})

app.get("/api/porAgotarse",async(req,res)=>{
    try{
        const resultado = await pool.query("SELECT COUNT(*) AS por_agotarse FROM inventario WHERE stock <= 5 ")
        res.status(200).json(resultado.rows[0])
    }catch(error){
        res.status(500).json({message:"error al obtener productos por agotarse"})
        console.error(error)
    }
})

app.get("/api/ultimosMovimientos",async(req,res)=>{
    try{
    const resultado = await pool.query("SELECT COUNT(*)::integer AS ultimos_movimientos FROM inventario WHERE DATE(creado_en) = CURRENT_DATE")
        res.status(200).json(resultado.rows[0])
    }catch(error){
        res.status(500).json({message:"error al obtener ultimos movimientos"})
        console.error(error)
    }
})

const PORT = 4000;

app.listen(PORT,()=>{
    console.log(`servidor corriendo en el puerto ${PORT}`)
})