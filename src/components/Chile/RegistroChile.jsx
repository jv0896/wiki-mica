import { Chile } from "@/constant/chile";
import FormularioRegistro from "../commons/FormularioRegistro";

const RegistroChile = () => {
  const dataChile = Chile[0];
  return (
    <FormularioRegistro pais="Chile" datosRegistro={dataChile} />
  );
};

export default RegistroChile;
