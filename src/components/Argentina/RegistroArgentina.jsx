import { Argentina } from '@/constant/argentina';
import FormularioRegistro from '../commons/FormularioRegistro';

const RegistroArgentina = () => {
    const dataArgentina = Argentina[0];
    return (
      <FormularioRegistro pais="Argentina" datosRegistro={dataArgentina} />
  )
}

export default RegistroArgentina