import { Honduras } from '@/constant/honduras';
import FormularioRegistro from '../commons/FormularioRegistro';

const RegistroHonduras = () => {
    const dataHonduras = Honduras[0];
    return (
      <FormularioRegistro pais="Honduras" datosRegistro={dataHonduras} />
  )
}

export default RegistroHonduras