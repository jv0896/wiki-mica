
import { RegistroArgentina, ProveedoresRetiroArgentina, ProveedoresDepositoArgentina } from "@/components/Argentina";
import { ProveedoresRetiroChile, ChileHome, RegistroChile, ProveedoresDepositoChile } from "@/components/Chile";
import { RegistroColombia } from "@/components/Colombia";
import { ProveedoresRetiroBolivia, ProveedoresDepositoBolivia } from "@/components/Bolivia";
import { ProveedoresRetiroCanada, ProveedoresDepositoCanada } from "@/components/Canada";
import { RegistroCostaRica, ProveedoresRetiroCostaRica, ProveedoresDepositoCostaRica } from "@/components/CostaRica";
import { RegistroEcuador, ProveedoresRetiroEcuador, ProveedoresDepositoEcuador } from "@/components/Ecuador";
import { RegistroGuatemala, ProveedoresRetiroGuatemala, ProveedoresDepositoGuatemala } from "@/components/Guatemala";
import { RegistroHonduras, ProveedoresRetiroHonduras,  ProveedoresDepositoHonduras } from "@/components/Honduras";
import { RegistroMexico, ProveedoresRetiroMexico, ProveedoresDepositoMexico } from "@/components/Mexico";
import { PeruHome, RegistroPeru, ProveedoresRetiroPeru, ProveedoresDepositoPeru } from "@/components/Peru";
import { RegistroVenezuela, VenezuelaHome, ProveedoresRetiroVenezuela, ProveedoresDepositoVenezuela } from "@/components/Venezuela";
import { Argentina, Chile, Colombia, Bolivia, CostaRica, Ecuador, Guatemala, Honduras, Mexico, Peru, Venezuela, Canada } from "@/pages";

const paisRoutes = [
    {
      path: "/venezuela",
      element: <Venezuela />,
      routes: [
        { index: true, element: <VenezuelaHome /> },
        { path: "registro", element: <RegistroVenezuela /> },
        { path: "ProveedoresRetiroVenezuela", element: <ProveedoresRetiroVenezuela /> },
        { path: "ProveedoresDepositoVenezuela", element: <ProveedoresDepositoVenezuela /> },
      ],
    },
    {
      path: "/chile",
      element: <Chile />,
      routes: [
        { index: true, element: <ChileHome /> },
        { path: "registro", element: <RegistroChile /> },
        { path: "proveedoresRetiro", element: <ProveedoresRetiroChile /> },
        { path: "ProveedoresDepositoChile", element: <ProveedoresDepositoChile /> },

      ],
    },
    {
      path: "/peru",
      element: <Peru />,
      routes: [
        { index: true, element: <PeruHome /> },
        { path: "registro", element: <RegistroPeru /> },
        { path: "proveedoresRetiro", element: <ProveedoresRetiroPeru/> },
        { path: "ProveedoresDepositoPeru", element: <ProveedoresDepositoPeru /> },

      ],
    },
    {
      path: "/ecuador",
      element: <Ecuador />,
      routes: [
        { path: "registro", element: <RegistroEcuador /> },
        { path: "proveedoresRetiro", element: <ProveedoresRetiroEcuador /> },
        { path: "ProveedoresDepositoEcuador", element: <ProveedoresDepositoEcuador /> },
      ],
    },
    {
      path: "/mexico",
      element: <Mexico />,
      routes: [
        { path: "registro", element: <RegistroMexico /> },
        { path: "proveedoresRetiro", element: <ProveedoresRetiroMexico /> },
        { path: "ProveedoresDepositoMexico", element: <ProveedoresDepositoMexico /> },

      ],
    },
    {
      path: "/costarica",
      element: <CostaRica />,
      routes: [
        { path: "registro", element: <RegistroCostaRica /> },
        { path: "proveedoresRetiro", element: <ProveedoresRetiroCostaRica/> },
        { path: "ProveedoresDepositoCostaRica", element: <ProveedoresDepositoCostaRica /> },
      ],
    },
    {
      path: "/guatemala",
      element: <Guatemala />,
      routes: [
        { path: "registro", element: <RegistroGuatemala /> },
        { path: "proveedoresRetiro", element: <ProveedoresRetiroGuatemala/> },
        { path: "ProveedoresDepositoGuatemala", element: <ProveedoresDepositoGuatemala /> },

      ],
    },
    {
      path: "/honduras",
      element: <Honduras />,
      routes: [
        { path: "registro", element: <RegistroHonduras /> },
        { path: "proveedoresRetiro", element: <ProveedoresRetiroHonduras/> },
        { path: "ProveedoresDepositoHonduras", element: <ProveedoresDepositoHonduras /> },
      ],
    },
    {
      path: "/argentina",
      element: <Argentina />,
      routes: [
        { path: "registro", element: <RegistroArgentina /> },
        { path: "proveedoresRetiro", element: <ProveedoresRetiroArgentina /> },
        { path: "ProveedoresDepositoArgentina", element: <ProveedoresDepositoArgentina /> },
      ],
    },
    {
      path: "/colombia",
      element: <Colombia />,
      routes: [
        { path: "registro", element: <RegistroColombia /> },
      ],
    },
    {
      path: "/Bolivia",
      element: <Bolivia />,
      routes: [
        { path: "proveedoresRetiro", element: <ProveedoresRetiroBolivia /> },
        { path: "ProveedoresDepositoBolivia", element: <ProveedoresDepositoBolivia /> },

      ],
    },
    {
      path: "/Canada",
      element: <Canada />,
      routes: [
        { path: "proveedoresRetiro", element: <ProveedoresRetiroCanada /> },
        { path: "ProveedoresDepositoCanada", element: <ProveedoresDepositoCanada /> },

      ],
    },
  ];
  
  export default paisRoutes;