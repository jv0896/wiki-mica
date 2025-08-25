import { Mexico } from "@/constant/mexico";
import FormularioRegistro from "../commons/FormularioRegistro";

const RegistroMexico = () => {
    const dataMexico = Mexico[0];
    return (
      <FormularioRegistro pais="México" datosRegistro={dataMexico} />
  )
}

export default RegistroMexico