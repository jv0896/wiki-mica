import { Venezuela } from "@/constant/venezuela";
import FormularioRegistro from "../commons/FormularioRegistro";

const RegistroVenezuela = () => {
  const dataVenezuela = Venezuela[0];
  return (
    <FormularioRegistro pais="Venezuela" datosRegistro={dataVenezuela} />
  );
};

export default RegistroVenezuela;
