import logo from './logo.svg';
import './App.css';
import Contador  from './componente/Contador';
import Image from './componente/Image';
import Slider from './componente/Slider';
import Desvanecimiento from './componente/Desvanecimiento';
import Final from './componente/Final';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
      <h2> Tareas de la semana 1 </h2>
      </header>
      <h2> Contador </h2>
        <Contador> </Contador>
      <h2> Spidy </h2>
        <Image> </Image>
      <h2> Carrusel del Spidy </h2>
      <Slider> </Slider>
      <h2> Efecto de Desvanecimiento </h2>
      <Desvanecimiento></Desvanecimiento>
      <h2> Aplicando ambos </h2>
      <Final> </Final>
      <footer> <h3>Aaron Rojas Olano </h3>  </footer>
    </div>
  );
}

export default App;
