import { Perú } from "@/constant/peru";
import FormularioRegistro from "../commons/FormularioRegistro";

const RegistroPeru = () => {
  const dataPeru = Perú[0];
  return (
      <FormularioRegistro pais="Perú" datosRegistro={dataPeru} />
  );
};

export default RegistroPeru;
