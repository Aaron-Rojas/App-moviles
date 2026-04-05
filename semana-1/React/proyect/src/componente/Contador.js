import React, {useState} from 'react';
import styles from './Contador.module.css';
import styless from './General.module.css';

export default function Contador () {
    const [count, setCount] = useState(0);
    //Funciones anónimas
    const incrementarCount = () =>  setCount(count + 1);
    const decrementarCount = () => setCount(count-1);
    const reiniciarCount = () => setCount(0);

  return (
    <div className={styless.contenedor}>
      <h1 className={styless.titulo}>Juegue con los botones</h1>
      <h2 className={styles.contadorTexto}>Cuenta actual: {count}</h2>
      
      <button className={styles.boton} onClick={incrementarCount}>
        Incrementar
      </button>

      <button className={styles.boton} onClick={decrementarCount}>
        Decrementar
      </button>

      <button className={`${styles.boton} ${styles.botonReinicio}`} onClick={reiniciarCount}>        
       Reiniciar
      </button>
    </div>
  );
}

