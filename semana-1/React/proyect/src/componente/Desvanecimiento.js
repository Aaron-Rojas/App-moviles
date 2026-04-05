import React from 'react'
import desv from './Desvanecimiento.module.css';

export default function Desvanecimiento() {

    const imgArray = [
    'https://imgs.search.brave.com/8PcrheG8bvPe7zaLK1fKFbuev2Vm3_d_MgGzsTNEpyI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9lcy53/ZWIuaW1nMi5hY3N0/YS5uZXQvY18zMDBf/MzAwL21lZGlhcy9u/bWVkaWEvMDAvMDAv/MDAvMzMvc3BpZGVy/bWFuLmpwZw',
    'https://imgs.search.brave.com/1eU0q53ozrbnHBTGULshgpSqSqsZb8026wHplYUkXa0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtbmEuc3NsLWlt/YWdlcy1hbWF6b24u/Y29tL2ltYWdlcy9J/LzUxLVlMTEVzaGRM/LmpwZw',
    'https://imgs.search.brave.com/m_ZlENkc8GA314Rz7izuUYQC8Q8uQjcf3cfZtcZSoww/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODE3ZUs1VitUNUwu/anBn'
    ];

  return (
    <div className={desv.marco}>
        <h2 className={desv.tittle}> Otra vez, pero de manera automática</h2>
        <div className={desv.pista}>
        <img  className={desv.imagen} src={imgArray[0]} alt='spiderman - 1' /> 
        <img className={desv.imagen} src={imgArray[1]} alt='spiderman - 2 ' />
        <img className={desv.imagen} src={imgArray[2]} alt='spiderman - 3' />

        </div>

    </div>
  );
}
