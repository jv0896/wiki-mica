export const Venezuela = [
  {
    registro: {
      parte_1: [
        {
          campo: "Correo electrónico",
          obligatorio: true,
          visible: true,
          detalles: "Formato de correo electrónico",
        },
        {
          campo: "Alias de usuario",
          obligatorio: true,
          visible: true,
          detalles: "Sólo letras y números sin espacios (4-12 caracteres)",
        },
        {
          campo: "Contraseña",
          obligatorio: true,
          visible: true,
          detalles: "Mínimo 8 caracteres, 1 letra y 1 número",
        },
        {
          campo: "Moneda",
          obligatorio: true,
          visible: false,
          detalles: "No está presente en el formulario, se registrará en la moneda local por defecto",
        },
        {
          campo: "Código promocional",
          obligatorio: false,
          visible: true,
          detalles: "Opcional",
        },
        {
          campo: "¿Dónde nos conociste?",
          obligatorio: false,
          visible: true,
          detalles: "Opcional",
        },
        {
          checkbox: "Términos y condiciones",
          obligatorio: true,
          visible: true,
          detalles: "Aceptar los términos y condiciones",
        },
      ],
      parte_2: [
        {
          campo: "Nombre",
          obligatorio: true,
          visible: true,
          detalles: "Formato de nombre",
        },
        {
          campo: "Apellido",
          obligatorio: true,
          visible: true,
          detalles: "Formato de apellido",
        },
        {
          campo: "Documento de identidad",
          obligatorio: true,
          visible: true,
          detalles: "Formato de documento de identidad",
        },
        {
          campo: "Teléfono",
          obligatorio: true,
          visible: true,
          detalles: "Formato de teléfono",
        },
        {
          campo: "Fecha de nacimiento",
          obligatorio: true,
          visible: true,
          detalles: "Solo mayor de edad",
        },
        {
          checkbox: "Recibir notificaciones",
          obligatorio: false,
          visible: true,
          detalles: "Aceptar recibir notificaciones por correo o sms",
        },
      ],
    },
  },
  {
    login: {
      campo: "Correo electrónico",
      obligatorio: true,
    },
  },
  {
    campo: "Contraseña",
    obligatorio: true,
  },
  {
    checkbox: "Recordar sesión",
    obligatorio: false,
  },
  {
    link: "¿Olvidaste tu contraseña?",
    obligatorio: false,
  },
  {
    depositos: {
      proveedores: [
        {
          nombre: "Banco de Venezuela",
          descripcion: "Pago móvil BDV",
          monto_minimo: "1 Bs.S",
          tiempo: "Inmediato",
        },
        {
          nombre: "Banco R4",
          descripcion: "Pago móvil R4",
          monto_minimo: "1 Bs.S",
          tiempo: "Inmediato",
        },
        {
          nombre: "TotalPagos",
          descripcion: "Pago móvil",
          monto_minimo: "1 Bs.S",
          tiempo: "Inmediato",
        },
      ],
    },
  },
  {
    retiros: {
      proveedores: [
        {
          nombre: "Banco de Venezuela",
          descripcion: "Retiro a cuenta bancaria",
          metodo: "Transferencia bancaria",
          tiempo: "1-3 días hábiles",
        },
      ],
    },
  },
  {
    juegos: {
      proveedores: [
        {
          nombre: "Altenar",
          descripcion: "Proveedor de apuestas deportivas",
        },
        {
          nombre: "El Inmejorable",
          descripcion: "Proveedor de hipismo",
        },
      ],
    },
  },
];
