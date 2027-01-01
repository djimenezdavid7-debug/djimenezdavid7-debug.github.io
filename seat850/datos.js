/* =====================================================================
   DATOS DE MI 850 · todo lo que es «mío» está aquí.
   La web funciona sin fotos ni sonidos: lo que falte usa el dibujo
   y un motor sintetizado. Al poner los archivos, aparecen solos.
   ===================================================================== */
window.MI850 = {

  /* ---------- FOTOS (carpeta img/) ---------- */
  fotos: {
    lateral:      "img/coche_lateral.jpg",   // de perfil, entero, a la altura de la puerta
    tresCuartos:  "img/coche_34.jpg",        // 3/4 delantero (portada)
    motor:        "img/motor.jpg",           // tapa trasera abierta
    distribuidor: "img/distribuidor.jpg",
    carburador:   "img/carburador.jpg",
    correa:       "img/correa.jpg",          // correa dinamo-bomba de agua
    radiador:     "img/radiador.jpg",
    cambio:       "img/palanca.jpg",         // palanca de cambios / interior
    frenos:       "img/rueda.jpg",           // rueda / tambor
    manual:       "img/manual.jpg"
  },

  /* ---------- SONIDOS (carpeta audio/) ----------
     Se sacan del vídeo del arranque con tools/preparar_medios.py      */
  sonidos: {
    arranque: "audio/arranque.mp3",   // llave → motor de arranque → arranca
    ralenti:  "audio/ralenti.mp3",    // 4–8 s al ralentí (se repite en bucle)
    aceleron: "audio/acelerar.mp3"    // un acelerón
  },

  /* ---------- PUNTOS SOBRE LA FOTO LATERAL ----------
     En % del ancho/alto de la foto (0–100). Para colocarlos con el ratón:
     abre la web con  ?editar  al final de la dirección, pulsa una pieza
     de la lista y haz clic en la foto. Luego «Copiar» y pégalo aquí.
     (Da igual hacia dónde mire el coche: los puntos se colocan a mano.)              */
  puntosFoto: {
    maletero: [17, 48],
    deposito: [64, 42],
    motor:    [84, 50],
    carbu:    [82, 38],
    agua:     [90, 42],
    cambio:   [71, 62],
    frenos:   [21, 78]
  },

  /* ---------- DIARIO DE RESTAURACIÓN ----------
     fecha libre ("2024", "mar 2025"…). foto opcional (img/...).
     estado: "hecho" | "ahora" | "pendiente"                            */
  diario: [
    { fecha: "Hace años", titulo: "El primer coche que conduje", texto: "Era el 850 de un familiar. Ahí empezó todo.", estado: "hecho" },
    { fecha: "",          titulo: "Me compro el mío",            texto: "Un SEAT 850 Especial azul de 1971.", estado: "hecho", foto: "" },
    { fecha: "",          titulo: "Encuentro el manual de taller", texto: "Y descubro que el motor se entiende entero con unos planos.", estado: "hecho", foto: "img/manual.jpg" },
    { fecha: "",          titulo: "¡Arranca!",                   texto: "Sigue en restauración, pero ya arranca.", estado: "ahora", foto: "" },
    { fecha: "Próximamente", titulo: "Pieza 1 impresa en 3D",    texto: "Una pieza que ya no se fabrica: medida, diseñada e impresa.", estado: "pendiente" }
  ],

  /* ---------- LO QUE ME PASÓ A MÍ EN EL PRIMER ARRANQUE ----------
     Texto tuyo (2–4 frases). Sale encima de la lista «Arrancar un clásico».
     Vacío = no se muestra.                                               */
  miPrimerArranque: "",

  /* ---------- PIEZAS 3D (carpeta piezas/) ----------
     stl: archivo .stl (se ve en 3D y se descarga). foto: opcional.
     Para el visor 3D la web tiene que abrirse con ver_local.cmd
     o estar publicada (con doble clic el navegador bloquea el .stl).   */
  piezas: [
// (vacío = la sección «Piezas» no se ve). Ejemplo:
    // { nombre: "Pieza 1", estado: "En diseño", texto: "Medida con calibre, diseñada en paramétrico e impresa. Con el archivo para descargar.", stl: "", foto: "" }
  ],

  /* ---------- PIE ---------- */
  autor: "David",
  edad: 26,
  linkedin: ""   // pega aquí la dirección de tu perfil si quieres el enlace
};
