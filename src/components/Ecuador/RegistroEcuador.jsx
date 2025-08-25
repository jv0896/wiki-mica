import { Ecuador } from "@/constant/ecuador";
import FormularioRegistro from "../commons/FormularioRegistro";

const RegistroEcuador = () => {
  const dataEcuador = Ecuador[0];
  return (
    <FormularioRegistro pais="Ecuador" datosRegistro={dataEcuador} />
  );
};

export default RegistroEcuador;
