import { CostaRica } from '@/constant/costaRica';
import FormularioRegistro from '../commons/FormularioRegistro';

const RegistroCostaRica = () => {
    const dataCostaRica = CostaRica[0];
    return (
      <FormularioRegistro pais="Ecuador" datosRegistro={dataCostaRica} />
  )
}

export default RegistroCostaRica