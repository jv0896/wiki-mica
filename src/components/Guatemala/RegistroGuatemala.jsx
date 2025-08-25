import { Guatemala } from '@/constant/guatemala';
import FormularioRegistro from '../commons/FormularioRegistro';

const RegistroGuatemala = () => {
    const dataGuatemala = Guatemala[0];
    return (
      <FormularioRegistro pais="Guatemala" datosRegistro={dataGuatemala} />
  )
}

export default RegistroGuatemala