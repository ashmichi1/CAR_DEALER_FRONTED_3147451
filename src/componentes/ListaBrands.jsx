import axios from 'axios'
import React,{useEffect,useState} from 'react'

export default function ListaBrands() {
    //estado para la lista de marcas
    const [brands,setBrands]= useState([])
   //useEffect para
    useEffect (() =>{

        async function fetchData() {
             let resultados = await axios.get("http://localhost:3000/usuarios")
             setBrands(resultados.data)
        }

        fetchData()
   }, [])

//almacenar en el estado
//la lista de marcas


   return (
    <><h1>ListaBrands</h1>
    <table>
          <thead>
            <tr>
                <th>Id</th>
                <th>Nombre</th>
            </tr>
          </thead>
          <tbody>
          {brands.map( (usuarios) => (
            <tr key={usuarios.id}>
                <td>{usuarios.id}</td>
                <td>{usuarios.name}</td>
            </tr>

          ) )}
          
          </tbody>
    </table></>
  )
}
