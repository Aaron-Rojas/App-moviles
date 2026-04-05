import React, {useState} from 'react'
import slider from './Slider.module.css';
import final from './Final.module.css';

export default function Final() {

    const imgArray = [
    'https://imgs.search.brave.com/8PcrheG8bvPe7zaLK1fKFbuev2Vm3_d_MgGzsTNEpyI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9lcy53/ZWIuaW1nMi5hY3N0/YS5uZXQvY18zMDBf/MzAwL21lZGlhcy9u/bWVkaWEvMDAvMDAv/MDAvMzMvc3BpZGVy/bWFuLmpwZw',
    'https://imgs.search.brave.com/1eU0q53ozrbnHBTGULshgpSqSqsZb8026wHplYUkXa0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtbmEuc3NsLWlt/YWdlcy1hbWF6b24u/Y29tL2ltYWdlcy9J/LzUxLVlMTEVzaGRM/LmpwZw',
    'https://imgs.search.brave.com/m_ZlENkc8GA314Rz7izuUYQC8Q8uQjcf3cfZtcZSoww/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODE3ZUs1VitUNUwu/anBn'
    ]
    
    const [indice, setIndice] = useState(0);
    
    const imgDer = () => {
        if(indice === imgArray.length -1){
            setIndice(0)
        }else{
            setIndice(indice+1);
        }
    }
    
    const imgIzq = () =>{
        if(indice === 0){
            setIndice(imgArray.length-1)
        }else{
            setIndice(indice-1);
        }
    } 
    
  return (
    <div className={slider.contenedor}> 
        <h2 className={slider.title}> Carrusel con Desvanecimiento </h2>
        <img className={final.img}
        key={indice} 
        src={imgArray[indice]}
        alt={`Imagen número ${indice + 1}`} 
        /> 
{/*el key, fuerza a React trabajar desde 0, aplicando los efectos*/}

        <div className={slider.control}>
            <button className={slider.button} onClick={imgIzq}> Anterior </button>
            <span className={slider.indicador}> {indice} </span>
            <button className={slider.button} onClick={imgDer}> Siguiente </button>
        </div>
    </div>
  )
}
