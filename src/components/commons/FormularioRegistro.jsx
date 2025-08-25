import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

const FormularioRegistro = ({ pais, datosRegistro }) => {
  const parte1 = datosRegistro?.registro?.parte_1 || [];
  const parte2 = datosRegistro?.registro?.parte_2 || [];

  return (
    <div className="container mx-auto p-2">
      <h1 className="text-2xl font-bold mb-4">
        Formulario de Registro de {pais}
      </h1>

      <p>El formulario de registro está dividido en dos partes:</p>

      <ol className="list-disc list-inside mb-4">
        <li>Parte 1: Información de la cuenta</li>
        <li>Parte 2: Información personal</li>
      </ol>

      <h2 className="text-xl font-semibold mb-2">
        Parte 1: Información de la cuenta
      </h2>

      <Table className="border">
        <TableCaption>Campos presentes en el formulario parte 1.</TableCaption>
        <TableHeader>
          <TableRow className="bg-zinc-200">
            <TableHead>Campo</TableHead>
            <TableHead>Detalles</TableHead>
            <TableHead className="text-center">¿Visible?</TableHead>
            <TableHead className="text-center">¿Obligatorio?</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {parte1.map((item, index) => (
            <TableRow key={index}>
              <TableCell>
                {item.campo || item.checkbox || item.select}
              </TableCell>
              <TableCell>
                {item.detalles || "No hay validaciones específicas"}
              </TableCell>
              <TableCell className="text-center">
                {item.visible === true ? "Si" : "No"}
              </TableCell>
              <TableCell className="text-center">
                {item.obligatorio === true ? "Si" : "No"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <h2 className="text-xl font-semibold mb-2">
        Parte 2: Información personal
      </h2>

      <Table className="border">
        <TableCaption>Campos presentes en el formulario parte 2.</TableCaption>
        <TableHeader>
          <TableRow className="bg-zinc-200">
            <TableHead>Campo</TableHead>
            <TableHead>Detalles</TableHead>
            <TableHead className="text-center">¿Visible?</TableHead>
            <TableHead className="text-center">¿Obligatorio?</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {parte2.map((item, index) => (
            <TableRow key={index}>
              <TableCell>{item.campo || item.checkbox}</TableCell>
              <TableCell>
                {item.detalles || "No hay validaciones específicas"}
              </TableCell>
              <TableCell className="text-center">
                {item.visible === true ? "Si" : "No"}
              </TableCell>
              <TableCell className="text-center">
                {item.obligatorio === true ? "Si" : "No"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default FormularioRegistro;
