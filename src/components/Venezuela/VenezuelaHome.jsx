import { Link } from "react-router";

const VenezuelaHome = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-lg font-semibold mb-2">Explorar:</h2>
      <ul className="list-disc list-inside">
        <li>
          <Link
            to="/venezuela/registro"
            className="text-blue-500 hover:underline"
          >
            Formulario de registro
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default VenezuelaHome;
