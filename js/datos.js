/* ============================================================
   DATOS DEL NEGOCIO: lo único que hay que tocar para actualizar
   teléfono, correo, direcciones u horario en toda la página.
   ============================================================ */
const NEGOCIO = {
  propuesta: true,              // false = esconde la cinta y las notas «por confirmar»
  nombre: "EXTINRAM",
  whatsapp: "59173067097",      // con 591 y sin espacios
  telefono: "73067097",
  correo: "extinram.segu@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=100038573066789",
  horario: "",                  // ej. "Lunes a viernes, 8:30 a 18:30". Vacío = no se muestra
  sucursales: [
    { nombre: "Avenida Beni", direccion: "Av. Beni y Calle 128, N.º 30", ciudad: "El Alto",
      mapa: "Avenida Beni y Calle 128, El Alto, Bolivia" },
    { nombre: "Puente Bolivia", direccion: "Av. 6 de Marzo (Puente Bolivia), N.º 100", ciudad: "El Alto",
      mapa: "Puente Bolivia, Avenida 6 de Marzo, El Alto, Bolivia" }
  ]
};

/* ¿Qué extintor necesito? Cada lugar con su recomendación. clases: A, B, C, K */
const LUGARES = [
  { id: "auto", nombre: "Auto o minibús", tipo: "Polvo químico seco ABC", franja: "#f2c200", clases: ["A", "B", "C"],
    porque: "Un solo equipo cubre lo que arde en un vehículo: combustible, tapicería y cables.",
    ojo: "Va fijo en su soporte y al alcance del conductor. Suelto en la maletera no llega a tiempo." },
  { id: "casa", nombre: "Casa", tipo: "Polvo químico seco ABC", franja: "#f2c200", clases: ["A", "B", "C"],
    porque: "Sirve para muebles, líquidos inflamables y aparatos conectados.",
    ojo: "Cuélgalo cerca de la salida, no al lado de la cocina: si el fuego empieza ahí, no podrías alcanzarlo." },
  { id: "restaurante", nombre: "Restaurante o snack", tipo: "Químico húmedo, clase K", franja: "#17803d", clases: ["A", "K"],
    porque: "Enfría el aceite caliente y forma una capa que evita que se vuelva a prender.",
    ojo: "Nunca eches agua al aceite prendido. Para el resto del local se suma uno de polvo ABC." },
  { id: "tienda", nombre: "Tienda u oficina", tipo: "Polvo químico seco ABC", franja: "#f2c200", clases: ["A", "B", "C"],
    porque: "Papel, cartón, ropa, muebles y enchufes: el polvo ABC cubre todo eso.",
    ojo: "El polvo ensucia los equipos. Donde hay computadoras conviene sumar uno de CO₂." },
  { id: "tablero", nombre: "Tableros y servidores", tipo: "Dióxido de carbono, CO₂", franja: "#1a1a1a", clases: ["B", "C"],
    porque: "No conduce electricidad y no deja residuos sobre los equipos.",
    ojo: "En un cuarto cerrado desplaza el aire: descarga, sal y ventila antes de volver a entrar." },
  { id: "taller", nombre: "Taller o garaje", tipo: "Polvo químico seco ABC", franja: "#f2c200", clases: ["A", "B", "C"],
    porque: "Aceites, gasolina, pintura y trapos: es un fuego que crece rápido y pide más capacidad.",
    ojo: "Aleja los trapos con aceite del área de soldadura y deja el extintor a la vista." },
  { id: "deposito", nombre: "Depósito o almacén", tipo: "Polvo químico seco ABC", franja: "#f2c200", clases: ["A", "B", "C"],
    porque: "Cubre cartón, madera y plástico. La cantidad depende de los metros y de lo que guardas.",
    ojo: "No lo tapes con mercadería. Se tiene que ver y sacar sin mover nada." },
  { id: "industria", nombre: "Industria u obra", tipo: "Polvo químico seco, 20 o 30 libras", franja: "#f2c200", clases: ["A", "B", "C"],
    porque: "Más carga significa más segundos de descarga frente a un fuego grande.",
    ojo: "Cada área puede necesitar un equipo distinto. Lo mejor es revisar el lugar antes de comprar." }
];
