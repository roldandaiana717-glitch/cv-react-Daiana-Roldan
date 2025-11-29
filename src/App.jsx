import Cabecera from "./components/Cabecera";
import Perfil from "./components/Perfil";
import Experiencias from "./components/Experiencias";
import Educacion from "./components/Educacion";

function App() {
  return (
    <div className="cv-container">
      <Cabecera />

      <h2 className="section-title">Perfil Profesional</h2>
      <Perfil />

      <h2 className="section-title">Experiencia</h2>
      <Experiencias />

      <h2 className="section-title">Educación</h2>
      <Educacion />
    </div>
  );
}

export default App;
