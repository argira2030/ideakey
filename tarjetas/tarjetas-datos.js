/* ARGIRA · tarjetas-datos.js · FUENTE ÚNICA del árbol «necesidad → fichas» y de las ciudades.
   Se edita SOLO aquí. Luego: node inyectar.js  (copia este bloque dentro de tramites/index.html e ideakey/index.html,
   entre las marcas TARJETAS:INICIO y TARJETAS:FIN, para que cada app siga siendo un solo archivo).
   "mun":1 en un grupo de NEC = grupo municipal: ahí la persona puede elegir «Mostrar solo mi ciudad» (opcional).
   MUNS: [id, nombre, organismos del ayuntamiento, fichas del municipio, ficha para pedir información, alias al escribir el nombre]. */
const TARJ=(()=>{
const NEC={"inicio":{"t":"¿Qué trámite necesitas?","s":"Toca una tarjeta","k":[["dni"],["extranjeria"],["paro"],["empleo","Empleo y cursos"],["dependencia","Ayuda por dependencia"],["vivienda"],["empadronamiento"],["ayudas"],["info"],["avisos"]],"nf":1},"dni":{"t":"DNI, pasaporte y citas","k":[["dni-cita"],["segsocial-cita"],["lanbide-cita"],["sepe-cita"],["dni-electronico"]]},"extranjeria":{"t":"Extranjería","k":[["extranjeria-bizkaia"],["extranjeria-estado"]]},"paro":{"t":"Me he quedado en paro","s":"El orden (primero Lanbide, luego el SEPE) está comprobado con la web oficial de Lanbide. El plazo para pedir la prestación aún no: consúltalo hoy en el SEPE. Confirma cada ficha en la web oficial.","k":[["lanbide-paro"],["sepe-prestacion"],["lanbide-cita"],["sepe-cita"]]},"empleo":{"t":"Buscar empleo, cursos y empleo público","k":[["lanbide","Con Lanbide"],["ekintza","Con Bilbao Ekintza"]]},"lanbide":{"t":"Con Lanbide","k":[["lanbide-empleo"],["lanbide-buscar-ofertas-de-empleo"],["lanbide-renovar"],["lanbide-cursos"],["lanbide-empleo-publico"]]},"ekintza":{"t":"Con Bilbao Ekintza","k":[["bilbao-ekintza-buscar-trabajo"],["bilbao-ekintza-intermediacion-laboral"],["bilbao-ekintza-empleo-publico"],["bilbao-ekintza-quiero-emprender"],["bilbao-ekintza-ver-ayudas-y-convocatorias"],["bilbao-ekintza-contactar-con-bilbao-ekintza"]]},"vivienda":{"t":"Vivienda","k":[["etxebide-apuntarme"],["etxebide-adjudicaciones"],["etxebide-solicitud"],["etxebide-derecho"]]},"empadronamiento":{"t":"Empadronamiento","mun":1,"k":[["volante-getxo"],["volante-bilbao"]]},"ayudas":{"t":"Ayudas sociales","k":[["aes-bilbao"],["lanbide-rgi"],["discapacidad-bizkaia"],["familia-numerosa-bizkaia"],["becas-no-universitarias-euskadi"]]},"info":{"t":"Pedir información pública","k":[["ayuntamientos","En un ayuntamiento"],["euskadi","En el Gobierno Vasco"],["estado","En el Estado"]]},"ayuntamientos":{"t":"En un ayuntamiento","mun":1,"k":[["info-getxo"],["info-leioa"],["info-bilbao"],["info-bilbao-plazos"],["info-bilbao-seguimiento"]]},"euskadi":{"t":"En el Gobierno Vasco","k":[["info-euskadi"],["gardena-euskadi"],["reclamar-euskadi"]]},"estado":{"t":"En el Estado","k":[["info-estado"],["info-estado-pasos"],["reclamar-estado"]]},"avisos":{"t":"Avisar de un problema","mun":1,"k":[["avisar-problema-bilbao"],["avisos-getxo"],["avisos-basauri"],["avisos-leioa"],["avisos-vitoria-gasteiz"],["avisos-donostia"],["avisos-barakaldo"],["avisos-sestao"]]},"nada":{"t":"No encuentro lo mío","s":"Que Argira no tenga una ficha no significa que el trámite no exista ni que no haya solución.","k":[]}};
const NEC_LBL={'lanbide-paro':'Darme de alta en Lanbide'};
const NEC_SIN={extranjeria:'extranjeria extranjero extranjera inmigrante inmigracion nie tie residencia permiso trabajo arraigo nacionalidad asilo visado papeles regularizar',paro:'desempleo despido despedido echado echaron sin trabajo prestacion subsidio lanbide sepe',dni:'documento identidad carnet identificacion renovar caducado pasaporte',empleo:'trabajo curso cursos formacion oposiciones empleo publico lanbide',vivienda:'piso alquiler casa hogar etxebide protegida',empadronamiento:'padron empadronarme empadronar volante residencia',ayudas:'ayuda social renta ingresos rgi dinero economica urgencia emergencia discapacidad minusvalia grado familia numerosa titulo',info:'transparencia informacion publica solicitar',avisos:'incidencia queja sugerencia farola bache problema ciudad',dependencia:'dependiente cuidador cuidadora cuidados cuidar mayor mayores anciano anciana abuelo abuela madre padre discapacidad valoracion grado domicilio residencia'};
/* FICHAS: id → [título, organismo]. Solo sirve para pintar tarjetas fuera de Trámites (IDEAKEY). Copia de los títulos de Trámites: si se cambia un título allí, cambiarlo aquí. */
const FICHAS={
  "dependencia":["Ayuda por dependencia","Imserso"],
  "dni-cita":["Cita para el DNI o el pasaporte","DNI y pasaporte"],
  "dni-electronico":["Información del DNI electrónico","DNI"],
  "segsocial-cita":["Cita en la Seguridad Social","Seguridad Social"],
  "lanbide-paro":["Me he quedado en paro","Lanbide"],
  "sepe-prestacion":["Pedir la prestación por desempleo","SEPE"],
  "lanbide-cita":["Pedir cita en Lanbide","Lanbide"],
  "sepe-cita":["Pedir cita en el SEPE","SEPE"],
  "lanbide-empleo":["Buscar empleo","Lanbide"],
  "lanbide-buscar-ofertas-de-empleo":["Buscar ofertas de empleo","Lanbide"],
  "lanbide-renovar":["Renovar mi demanda de empleo","Lanbide"],
  "lanbide-cursos":["Buscar cursos","Lanbide"],
  "lanbide-empleo-publico":["Empleo público","Lanbide"],
  "bilbao-ekintza-buscar-trabajo":["Buscar trabajo","Bilbao Ekintza"],
  "bilbao-ekintza-intermediacion-laboral":["Intermediación laboral","Bilbao Ekintza"],
  "bilbao-ekintza-empleo-publico":["Empleo público","Bilbao Ekintza"],
  "bilbao-ekintza-quiero-emprender":["Quiero emprender","Bilbao Ekintza"],
  "bilbao-ekintza-ver-ayudas-y-convocatorias":["Ver ayudas y convocatorias","Bilbao Ekintza"],
  "bilbao-ekintza-contactar-con-bilbao-ekintza":["Contactar con Bilbao Ekintza","Bilbao Ekintza"],
  "etxebide-apuntarme":["Apuntarme como solicitante de vivienda","Etxebide"],
  "etxebide-adjudicaciones":["Adjudicaciones de vivienda","Etxebide"],
  "etxebide-solicitud":["Mi solicitud","Etxebide"],
  "etxebide-derecho":["Derecho a una vivienda","Etxebide"],
  "volante-getxo":["Volante de empadronamiento","Ayuntamiento de Getxo"],
  "volante-bilbao":["Volante de empadronamiento","Ayuntamiento de Bilbao"],
  "aes-bilbao":["Ayudas de Emergencia Social (AES)","Ayuntamiento de Bilbao"],
  "lanbide-rgi":["Renta de Garantía de Ingresos","Lanbide"],
  "discapacidad-bizkaia":["Reconocer el grado de discapacidad","Diputación Foral de Bizkaia"],
  "familia-numerosa-bizkaia":["Título de familia numerosa","Diputación Foral de Bizkaia"],
  "becas-no-universitarias-euskadi":["Pedir una beca de estudios no universitarios","Educación · Gobierno Vasco"],
  "extranjeria-bizkaia":["Pedir cita o presentar una solicitud de extranjería","Extranjería · Subdelegación del Gobierno en Bizkaia"],
  "extranjeria-alava":["Pedir cita de extranjería en Álava","Extranjería · Subdelegación del Gobierno en Álava"],
  "extranjeria-gipuzkoa":["Pedir cita de extranjería en Gipuzkoa","Extranjería · Subdelegación del Gobierno en Gipuzkoa"],
  "extranjeria-estado":["Consultar cómo va mi expediente de extranjería","Extranjería · Subdelegación del Gobierno en Bizkaia"],
  "info-getxo":["Pedir información pública al Ayuntamiento de Getxo","Ayuntamiento de Getxo"],
  "info-leioa":["Pedir información pública","Ayuntamiento de Leioa"],
  "info-bilbao":["Pedir información pública","Ayuntamiento de Bilbao"],
  "info-bilbao-plazos":["Cómo funciona y qué plazos hay","Ayuntamiento de Bilbao"],
  "info-bilbao-seguimiento":["Seguir mi solicitud","Ayuntamiento de Bilbao"],
  "info-euskadi":["Pedir información al Gobierno Vasco","Información pública · Euskadi"],
  "gardena-euskadi":["Ver la información ya publicada","Información pública · Euskadi"],
  "reclamar-euskadi":["Reclamar si me deniegan o no responden","Información pública · Euskadi"],
  "info-estado":["Pedir información pública al Estado","Transparencia del Estado"],
  "info-estado-pasos":["Ver los pasos de la solicitud","Transparencia del Estado"],
  "reclamar-estado":["Reclamar al Consejo de Transparencia","Transparencia del Estado"],
  "avisar-problema-bilbao":["Avisar de un problema","Ayuntamiento de Bilbao"],
  "avisos-getxo":["Avisos, quejas y sugerencias municipales","Ayuntamiento de Getxo"],
  "avisos-basauri":["Avisos, quejas y sugerencias","Ayuntamiento de Basauri"],
  "avisos-leioa":["Avisos e incidencias municipales","Ayuntamiento de Leioa"],
  "avisos-vitoria-gasteiz":["Buzón ciudadano: dudas, quejas y sugerencias","Ayuntamiento de Vitoria-Gasteiz"],
  "avisos-donostia":["Buzón de la Ciudadanía (Nire Karpeta)","Ayuntamiento de Donostia / San Sebastián"],
  "avisos-barakaldo":["Avisos, quejas, sugerencias, consultas y felicitaciones","Ayuntamiento de Barakaldo"],
  "avisos-sestao":["Buzón de sugerencias","Ayuntamiento de Sestao"]
};
const MUNS=[
  ["bilbao","Bilbao",["Ayuntamiento de Bilbao","Bilbao Ekintza"],
  ["avisar-problema-bilbao","info-bilbao"],"info-bilbao",[]],
  ["getxo","Getxo",["Ayuntamiento de Getxo"],
  ["avisos-getxo","info-getxo"],"info-getxo",[]],
  ["basauri","Basauri",["Ayuntamiento de Basauri"],
  ["avisos-basauri"],"avisos-basauri",[]],
  ["leioa","Leioa",["Ayuntamiento de Leioa"],
  ["avisos-leioa"],"info-leioa",[]],
  ["vitoria","Vitoria-Gasteiz",["Ayuntamiento de Vitoria-Gasteiz"],
  ["avisos-vitoria-gasteiz"],"avisos-vitoria-gasteiz",["vitoria-gasteiz","gasteiz"]],
  ["donostia","Donostia / San Sebastián",["Ayuntamiento de Donostia / San Sebastián"],
  ["avisos-donostia"],"avisos-donostia",["san sebastian"]],
  ["barakaldo","Barakaldo",["Ayuntamiento de Barakaldo"],
  ["avisos-barakaldo"],"avisos-barakaldo",[]],
  ["sestao","Sestao",["Ayuntamiento de Sestao"],
  ["avisos-sestao"],"avisos-sestao",[]]
];
return {NEC,NEC_LBL,NEC_SIN,MUNS,FICHAS}})();
const TRM={};TARJ.MUNS.forEach(m=>{TRM[m[0]]=m[4];m[5].forEach(a=>TRM[a]=m[4])});
