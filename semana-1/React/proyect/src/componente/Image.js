import React from 'react'
import styles from './General.module.css';
import style from './Image.module.css';

export default function Image() {
  return (
    <div className={styles.contedor}>
        <h2 className={styles.title}> Imagen con Rotación </h2>
        <img className={style.img} src='https://geekireland.com/wp-content/uploads/2021/09/spider-man-1994-animated-series.jpg' alt='spider'   >
        </img>
    </div>
  )
}

