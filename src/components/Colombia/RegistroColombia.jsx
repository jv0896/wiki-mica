import { Colombia } from '@/constant/colombia';
import FormularioRegistro from '../commons/FormularioRegistro';

const RegistroColombia = () => {
    const dataColombia = Colombia[0];
    return (
      <FormularioRegistro pais="Colombia" datosRegistro={dataColombia} />
  )
}

export default RegistroColombia