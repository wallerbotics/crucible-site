// Spanish (Rioplatense, voseo). Keys are the exact English strings shown on the page,
// with whitespace collapsed. A string without an entry stays in English.
// Regions are feminine adjectives agreeing with "ascendencia".

export default {
  // <head>
  "Crucible: what a face can and can't tell you about ancestry": 'Crucible: lo que una cara puede y no puede decir sobre tu ascendencia',
  "Selfie ethnicity apps sell country-level percentages from a face. Crucible puts that machine on trial: it reads your age, which a face does show, and your ancestry, which it mostly doesn't.":
    'Las apps de "etnia por selfie" venden porcentajes por país a partir de una cara. Crucible pone a esa máquina en el banquillo: lee tu edad, que una cara sí muestra, y tu ascendencia, que casi no muestra.',

  // top bar
  'Crucible, home': 'Crucible, inicio',
  'Sections': 'Secciones',
  '01 THESIS': '01 TESIS',
  '02 THE TRIAL': '02 EL JUICIO',
  "03 WHAT A FACE CAN'T TELL YOU": '03 LO QUE UNA CARA NO DICE',
  '04 METHODS': '04 MÉTODOS',
  'FACE MODULE': 'MÓDULO CARA',
  'STORAGE': 'ALMACENAMIENTO',
  'NONE': 'NINGUNO',
  'MOTION': 'MOVIMIENTO',
  'LANGUAGE': 'IDIOMA',
  'AUTO follows your system setting; ON or OFF overrides it': 'AUTO sigue la configuración de tu sistema; ON u OFF la reemplazan',
  'Switch language': 'Cambiar idioma',
  'Switching language reloads the page and clears your result (it is never stored). Continue?': 'Cambiar el idioma recarga la página y borra tu resultado (nunca se guarda). ¿Seguir?',

  // states (set from JS)
  'OFFLINE': 'FUERA DE LÍNEA',
  'READY': 'LISTO',
  'LIVE': 'EN VIVO',
  'DONE': 'HECHO',
  'NOT DEPLOYED': 'NO INSTALADO',
  'Face model not deployed on this host.': 'El modelo de cara no está instalado en este sitio.',
  'UNSUPPORTED BROWSER': 'NAVEGADOR NO COMPATIBLE',
  "This browser has WebAssembly turned off, so the face model can't run here. On an iPhone, Lockdown Mode does this.":
    'Este navegador tiene WebAssembly desactivado y el modelo de cara no puede correr. En iPhone, eso lo hace el Modo de Aislamiento.',
  "This browser is too old to run the face model (it lacks WebAssembly SIMD). On an iPhone or iPad, update to iOS 16.4 or later; any browser there uses the same engine. Elsewhere, update the browser.":
    'Este navegador es demasiado viejo para correr el modelo de cara (no tiene WebAssembly SIMD). En iPhone o iPad, actualizá a iOS 16.4 o posterior: ahí todos los navegadores usan el mismo motor. En otros equipos, actualizá el navegador.',
  "This browser doesn't let websites use the camera.": 'Este navegador no deja que los sitios web usen la cámara.',

  // hero
  'CASE FILE 000 // FACE INFERENCE AUDIT // AGE + ANCESTRY': 'EXPEDIENTE 000 // AUDITORÍA DE INFERENCIA FACIAL // EDAD + ASCENDENCIA',
  'A face is a': 'Una cara es un',
  'weak witness.': 'testigo débil.',
  'Selfie "ethnicity estimator" apps sell country-level percentages from a photo, with a disclaimer that says':
    'Las apps que "estiman tu etnia" con una selfie venden porcentajes por país a partir de una foto, con una advertencia que dice',
  'for entertainment only': 'solo para entretenimiento',
  '. Crucible puts that machine on trial. It measures how much a face actually says about ancestry, compared with a surname and the birthplaces of four grandparents, against a commercial DNA ethnicity summary used as the reference.':
    '. Crucible pone a esa máquina en el banquillo. Mide cuánto dice de verdad una cara sobre la ascendencia, comparada con un apellido y el lugar de nacimiento de los cuatro abuelos, contra un resumen étnico de un test de ADN comercial usado como referencia.',
  "Two readings from one selfie: your age, which a face does show (the machine is off by about five years on average), and your ancestry, which it mostly doesn't. Age is the control. Ancestry is on trial.":
    'Dos lecturas de una sola selfie: tu edad, que una cara sí muestra (la máquina le erra por unos cinco años en promedio), y tu ascendencia, que casi no muestra. La edad es el control. La ascendencia está en el banquillo.',
  'OPEN THE TRIAL': 'ABRIR EL JUICIO',
  'READ THE LIMITS': 'LEER LOS LÍMITES',


  // spec sheet (the machine as advertised)
  'Claimed versus measured': 'Lo prometido contra lo medido',
  'DEVICE SPEC // AS ADVERTISED': 'FICHA TÉCNICA // SEGÚN LA PUBLICIDAD',
  'UNSUPPORTED': 'SIN SUSTENTO',
  'Mock of a typical selfie ethnicity app output, struck through': 'Imitación tachada del resultado típico de una app de etnia por selfie',
  'TYPICAL SELFIE APP OUTPUT (MOCK)': 'RESULTADO TÍPICO DE UNA APP DE SELFIE (IMITACIÓN)',
  'SPANISH': 'ESPAÑOL',
  'ITALIAN': 'ITALIANO',
  'PORTUGUESE': 'PORTUGUÉS',
  'GREEK': 'GRIEGO',
  '+ 9 MORE COUNTRIES': '+ 9 PAÍSES MÁS',
  'INPUT': 'ENTRADA',
  '1 photo of a face': '1 foto de una cara',
  'CLAIMED': 'PROMETE',
  '13 countries, 0.1% precision': '13 países, precisión de 0,1%',
  'VALIDATION': 'VALIDACIÓN',
  'NOT PUBLISHED': 'NO PUBLICADA',
  'CRUCIBLE REPORTS': 'CRUCIBLE INFORMA',
  "8 broad regions, calibrated intervals, and how often it's wrong": '8 regiones amplias, intervalos calibrados y cuántas veces se equivoca',
  'The machine that claimed too much.': 'La máquina que prometió demasiado.',

  // the trial
  'THE TRIAL': 'EL JUICIO',
  'Four witnesses, one reference. Each witness gives broad regions with intervals. The verdict checks each one against the DNA summary.':
    'Cuatro testigos, una referencia. Cada testigo da regiones amplias con intervalos. El veredicto contrasta cada uno con el resumen de ADN.',
  'ILLUSTRATIVE DATA, NOT A RESULT': 'DATOS ILUSTRATIVOS, NO UN RESULTADO',

  // step 1
  'STEP 1 // LIVE SELFIE': 'PASO 1 // SELFIE EN VIVO',
  'NO CAMERA REQUESTED': 'CÁMARA NO SOLICITADA',
  'CAMERA OFF': 'CÁMARA APAGADA',
  'Your camera, live preview': 'Tu cámara, vista en vivo',
  'START CAMERA': 'ENCENDER CÁMARA',
  'RUN THE MACHINE': 'CORRER LA MÁQUINA',
  'STOP': 'DETENER',
  'LIVE // WHAT THE MACHINE SAYS ABOUT THIS FRAME': 'EN VIVO // LO QUE LA MÁQUINA DICE DE ESTE CUADRO',
  'Range = how much the answer moves across 9 crops of the same frame. Not calibrated against DNA: that is what the trial is for. Nothing was stored or sent.':
    'Rango = cuánto cambia la respuesta entre 9 recortes del mismo cuadro. No está calibrado contra ADN: para eso es el juicio. No se guardó ni se envió nada.',
  'DISCARD RESULT': 'DESCARTAR RESULTADO',
  'MACHINE': 'MÁQUINA',
  'RANGE': 'RANGO',
  'Runs on your device. Your face never leaves the browser and is never stored.': 'Corre en tu dispositivo. Tu cara nunca sale del navegador y nunca se guarda.',
  'Live selfie only. No uploads, no photos of other people.': 'Solo selfie en vivo. Sin subir archivos, sin fotos de otras personas.',
  'LOADING RUNTIME': 'CARGANDO EL MOTOR',
  'VERIFYING MODEL': 'VERIFICANDO EL MODELO',
  'LOADING MODEL': 'CARGANDO EL MODELO',
  'LOADING FACE DETECTOR': 'CARGANDO EL DETECTOR DE CARAS',
  'REQUESTING CAMERA…': 'PIDIENDO LA CÁMARA…',
  'FACE THE CAMERA, GOOD LIGHT, NOTHING COVERING YOUR FACE.': 'MIRÁ A LA CÁMARA, CON BUENA LUZ Y SIN NADA QUE TE TAPE LA CARA.',
  'CAMERA PERMISSION DENIED.': 'NO SE DIO PERMISO PARA LA CÁMARA.',
  'COULD NOT START: ': 'NO SE PUDO INICIAR: ',
  'RUNNING…': 'PROCESANDO…',
  'RESULT DISCARDED.': 'RESULTADO DESCARTADO.',
  'ERROR: ': 'ERROR: ',
  'No face found. Face the camera, in good light.': 'No se encontró ninguna cara. Mirá a la cámara, con buena luz.',
  'One face at a time: only yours.': 'Una cara por vez: solo la tuya.',
  'Move closer to the camera.': 'Acercate a la cámara.',
  'Look straight at the camera.': 'Mirá de frente a la cámara.',
  'Hold your head level.': 'Mantené la cabeza derecha.',

  // step 2
  'STEP 2 // SURNAME + GRANDPARENTS': 'PASO 2 // APELLIDO + ABUELOS',
  'MOCK': 'MAQUETA',
  'Surname and grandparents (disabled mock)': 'Apellido y abuelos (maqueta desactivada)',
  'SURNAMES': 'APELLIDOS',
  'paternal, maternal': 'paterno, materno',
  "GRANDPARENTS' BIRTHPLACES": 'LUGAR DE NACIMIENTO DE LOS ABUELOS',
  'PATERNAL 1': 'PATERNO 1',
  'PATERNAL 2': 'PATERNO 2',
  'MATERNAL 1': 'MATERNO 1',
  'MATERNAL 2': 'MATERNO 2',
  'Italy': 'Italia',
  'Spain': 'España',
  'Birthplaces at country or province level. Nothing is stored unless you give separate consent to the research set.':
    'Lugares de nacimiento a nivel país o provincia. No se guarda nada salvo que des un consentimiento aparte para la investigación.',

  // step 3
  'STEP 3 // DNA SUMMARY (OPTIONAL)': 'PASO 3 // RESUMEN DE ADN (OPCIONAL)',
  'REGION': 'REGIÓN',
  'European': 'Europea',
  'Middle Eastern & North African': 'Mesooriental y norafricana',
  'Sub-Saharan African': 'Africana subsahariana',
  'Indigenous American': 'Indígena americana',
  'South Asian': 'Surasiática',
  'East & Southeast Asian': 'Asiática oriental y del sudeste',
  'Oceanian': 'Oceánica',
  'Unassigned': 'Sin asignar',
  'Type in the ethnicity summary from your vendor report, or load a raw genotype file. Either way it stays in this browser: never uploaded, never stored.':
    'Copiá el resumen étnico del informe de tu test, o cargá un archivo de genotipo crudo. En los dos casos queda en este navegador: no se sube y no se guarda.',

  // age
  "I'M 18 OR OLDER": 'TENGO 18 AÑOS O MÁS',
  'YOUR AGE, TO SCORE THE MACHINE (OPTIONAL, NOT STORED)': 'TU EDAD, PARA PUNTUAR A LA MÁQUINA (OPCIONAL, NO SE GUARDA)',
  'READING 1 // AGE': 'LECTURA 1 // EDAD',
  'SOMETHING A FACE DOES SHOW': 'ALGO QUE UNA CARA SÍ MUESTRA',
  'READING 2 // ORIGIN': 'LECTURA 2 // ORIGEN',
  'WHAT THE APPS SELL': 'LO QUE VENDEN LAS APPS',
  'No way to check this one without DNA: paste a summary or load a raw file in step 2. In the lab, when this model was 85% sure about a Latin American face, it was right only 53% of the time.':
    'Esto no se puede verificar sin ADN: pegá un resumen o cargá un archivo crudo en el paso 2. En el laboratorio, cuando este modelo estaba 85% seguro sobre una cara latinoamericana, acertaba solo el 53% de las veces.',
  'Ranges = how much the answer moves across 9 crops of the same frame (origin) and where the model puts 80% of its confidence (age). Nothing was stored or sent.':
    'Rangos = cuánto cambia la respuesta entre 9 recortes del mismo cuadro (origen) y dónde pone la máquina el 80% de su confianza (edad). No se guardó ni se envió nada.',
  'Live selfie only. No uploads, no photos of other people. Adults only.': 'Solo selfie en vivo. Sin subir archivos, sin fotos de otras personas. Solo mayores de edad.',
  'YOU': 'VOS',
  'Machine confidence by age range': 'Confianza de la máquina por rango de edad',
  'years': 'años',
  'year': 'año',
  'MOST LIKELY': 'MÁS PROBABLE',
  '80% of its confidence falls between': 'El 80% de su confianza cae entre',
  'In the lab its typical error was about': 'En el laboratorio, su error típico fue de unos',
  'years, the same for every group.': 'años, igual para todos los grupos.',
  'Type your age above to score this reading.': 'Escribí tu edad arriba para puntuar esta lectura.',
  'Your age': 'Tu edad',
  'Off by': 'Le erró por',
  'inside its 80% range.': 'dentro de su rango del 80%.',
  'outside its 80% range.': 'fuera de su rango del 80%.',

  // step 3 + DNA map
  'EMPTY': 'VACÍO',
  'MAPPED': 'MAPEADO',
  'NO LINES FOUND': 'NO HAY RENGLONES',
  'TEST': 'TEST',
  'Other': 'Otro',
  'PASTE THE LINES OF YOUR REPORT': 'PEGÁ LOS RENGLONES DE TU INFORME',
  'Spain 41% Southern Italy 30% Indigenous Americas—Andean 22%': 'España 41%\nSur de Italia 30%\nPueblos indígenas de las Américas: Andes 22%',
  'MAP IT': 'MAPEAR',
  'UPLOAD SCREENSHOT': 'SUBIR CAPTURA',
  'READING': 'LEYENDO',
  'LOADING THE TEXT READER': 'CARGANDO EL LECTOR DE TEXTO',
  'READING SCREENSHOT': 'LEYENDO CAPTURA',
  'NO TEXT FOUND IN THE SCREENSHOT.': 'NO ENCONTRÉ TEXTO EN LA CAPTURA.',
  'READ. CHECK THE NUMBERS AGAINST YOUR REPORT: TEXT RECOGNITION CAN MISREAD A DIGIT. YOU CAN EDIT THE TEXT AND MAP IT AGAIN.':
    'LISTO. COMPARÁ LOS NÚMEROS CON TU INFORME: EL RECONOCIMIENTO DE TEXTO PUEDE LEER MAL ALGÚN DÍGITO. PODÉS EDITAR EL TEXTO Y VOLVER A MAPEAR.',
  'COULD NOT READ THE SCREENSHOT: ': 'NO SE PUDO LEER LA CAPTURA: ',
  'Paste a vendor summary, or load your own raw genotype file (23andMe, AncestryDNA, MyHeritage, FamilyTreeDNA; .txt, .csv or .zip). Either one is read only in this browser: never uploaded, never stored. Screenshots of a report are read here too, one or several. Nothing is sent.':
    'Pegá un resumen del proveedor, o cargá tu archivo de genotipo crudo (23andMe, AncestryDNA, MyHeritage, FamilyTreeDNA; .txt, .csv o .zip). Las dos cosas se leen solo en este navegador: no se suben y no se guardan. Las capturas del informe también se leen acá, una o varias. No se envía nada.',
  'OR YOUR RAW GENOTYPE FILE': 'O TU ARCHIVO DE GENOTIPO CRUDO',
  "I'M 18 OR OLDER. READ THIS FILE ONLY IN MY BROWSER. NEVER UPLOAD IT. NEVER STORE IT.":
    'TENGO 18 AÑOS O MÁS. LEÉ ESTE ARCHIVO SOLO EN MI NAVEGADOR. NO LO SUBAS. NO LO GUARDES.',
  'LOAD RAW FILE': 'CARGAR ARCHIVO CRUDO',
  'DISCARD FILE': 'DESCARTAR ARCHIVO',
  'FILE DISCARDED. THE FILE IS GONE FROM THIS PAGE.': 'ARCHIVO DESCARTADO. YA NO ESTÁ EN ESTA PÁGINA.',
  'READING THE FILE IN THIS BROWSER…': 'LEYENDO EL ARCHIVO EN ESTE NAVEGADOR…',
  'TOO FEW PANEL SNPS': 'MUY POCOS SNPS DEL PANEL',
  'HAPLOGROUP ONLY': 'SOLO HAPLOGRUPO',
  'NO REGION PERCENTAGES FROM THIS FILE: IT DOES NOT CARRY THE AUTOSOMAL PANEL. THE HAPLOGROUP ABOVE IS THE COARSE CALL FROM THE MARKERS IT DOES HAVE. THE MAP NEEDS THE FULL CHIP RAW DATA.':
    'ESTE ARCHIVO NO TIENE LOS MARCADORES AUTOSÓMICOS DEL PANEL, ASÍ QUE NO HAY PORCENTAJES POR REGIÓN. EL HAPLOGRUPO DE ARRIBA ES LA LECTURA GRUESA DE LOS MARCADORES QUE SÍ TRAE. EL MAPA NECESITA EL ARCHIVO CRUDO COMPLETO DEL CHIP.',
  'NO AUTOSOMAL PANEL SNPS, AND NO COARSE HAPLOGROUP MARKER MATCHED. A Y-ONLY LIST CAN USE SNP NAMES SUCH AS M269. THE REGION MAP NEEDS THE FULL CHIP RAW DATA.':
    'NO HAY SNPS AUTOSÓMICOS DEL PANEL, Y NINGÚN MARCADOR GRUESO DE HAPLOGRUPO COINCIDIÓ. UNA LISTA SOLO DEL CROMOSOMA Y PUEDE USAR NOMBRES COMO M269. EL MAPA NECESITA EL ARCHIVO CRUDO COMPLETO DEL CHIP.',
  'COULD NOT READ THE FILE.': 'NO SE PUDO LEER EL ARCHIVO.',
  'COULD NOT READ THE FILE: ': 'NO SE PUDO LEER EL ARCHIVO: ',
  'COMPUTED FROM YOUR RAW FILE': 'CALCULADO DESDE TU ARCHIVO CRUDO',
  'MID': 'MEDIO',
  'MAP // COMPUTED FROM YOUR RAW FILE': 'MAPA // CALCULADO DESDE TU ARCHIVO CRUDO',
  'MAP // WHAT THE FACE SAID': 'MAPA // LO QUE DIJO LA CARA',
  'Computed from your raw file in this browser. A region is kept only when the genotypes fit worse without it, and a small reference is not treated as exact. Europe is one block. The number is the middle of an 80% bootstrap interval, not a vendor percentage.':
    'Calculado desde tu archivo crudo en este navegador. Una región queda solo cuando los genotipos ajustan peor sin ella, y una referencia chica no se toma como exacta. Europa queda en un solo bloque. El número es el medio de un intervalo bootstrap del 80%, no un porcentaje del proveedor.',
  'FEW PANEL SNPS: THE INTERVAL IS WIDE.': 'POCOS SNPS DEL PANEL: EL INTERVALO ES ANCHO.',
  'STRAND FLIPS': 'CAMBIOS DE HEBRA',
  'ALLELES THAT DID NOT MATCH THE PANEL': 'ALELOS QUE NO COINCIDEN CON EL PANEL',
  'PANEL SNPS USED': 'SNPS DEL PANEL USADOS',
  'NOT A VENDOR PERCENTAGE. A REGION STAYS ONLY IF THE GENOTYPES NEED IT. EUROPE IS ONE BLOCK. HAPLOGROUPS ARE COARSE.':
    'NO ES UN PORCENTAJE DEL PROVEEDOR. UNA REGIÓN QUEDA SOLO SI LOS GENOTIPOS LA NECESITAN. EUROPA ES UN SOLO BLOQUE. LOS HAPLOGRUPOS SON GRUESOS.',
  'LEFT OUT, THE GENOTYPES FIT WITHOUT THEM': 'QUEDARON AFUERA: LOS GENOTIPOS ENTRAN SIN ELLOS',
  'RAW FILE': 'ARCHIVO CRUDO',
  'NO GENOTYPE TABLE IN THE ZIP': 'NO HAY UNA TABLA DE GENOTIPOS EN EL ZIP',
  'COULD NOT READ THE ZIP': 'NO SE PUDO LEER EL ZIP',
  'UNSUPPORTED ZIP COMPRESSION': 'COMPRESIÓN ZIP NO SOPORTADA',
  'NO PANEL SNPS IN THIS FILE': 'NO HAY SNPS DEL PANEL EN ESTE ARCHIVO',
  'PANEL MISSING': 'FALTA EL PANEL',
  'WORKER FAILED': 'FALLÓ EL CÁLCULO',
  'PATERNAL LINE (Y)': 'LÍNEA PATERNA (Y)',
  'MATERNAL LINE (mtDNA)': 'LÍNEA MATERNA (mtDNA)',
  'NOT IN THIS FILE': 'NO ESTÁ EN ESTE ARCHIVO',
  'NO DERIVED MARKER ON THIS TREE': 'NINGÚN MARCADOR DEFINIDOR ESTÁ EN ESTADO DERIVADO',
  'CONFLICTING MARKERS': 'MARCADORES EN CONFLICTO',
  'Coarse haplogroup from the markers in this file. A chip does not reach a terminal branch. Nothing was stored or sent.':
    'Haplogrupo grueso, con los marcadores que trae este archivo. Un chip no llega a la rama terminal. No se guardó ni se envió nada.',
  'The raw-file reading is not a vendor test.': 'La lectura del archivo crudo no es un test de un proveedor.',
  'It is a supervised admixture projection on a few hundred ancestry SNPs. Intervals are an 80% bootstrap over those SNPs. Europe stays one block: these markers do not separate northwest from south. Paternal and maternal haplogroups are coarse, and stop at the defining marker the chip actually carries. Indigenous American is one broad region. That reference and the Oceanian one are small public samples, so their frequencies are shrunk off 0 and 1, and a region is kept only when the genotypes fit worse without it. A shared East-Eurasian signal is not reported as Oceania unless the markers that distinguish Oceania support it.':
    'Es una proyección de mezcla supervisada sobre unos cientos de SNPs de ancestría. Los intervalos son un bootstrap del 80% sobre esos SNPs. Europa queda en un solo bloque: estos marcadores no separan el noroeste del sur. Los haplogrupos paterno y materno son gruesos, y se detienen en el marcador definidor que el chip realmente trae. Indígena americana es una sola región amplia. Esa referencia y la oceánica son muestras públicas chicas, así que sus frecuencias se alejan del 0 y del 1, y una región queda solo cuando los genotipos ajustan peor sin ella. Una señal compartida del este de Eurasia no se informa como Oceanía salvo que la sostengan los marcadores que distinguen a Oceanía.',
  'Supervised admixture on published ancestry SNPs, using public aggregate frequencies. Computed in the browser from your file.':
    'Mezcla supervisada sobre SNPs de ancestría publicados, con frecuencias agregadas públicas. Se calcula en el navegador a partir de tu archivo.',
  'CLEAR': 'BORRAR',
  'Paste a vendor summary, or load your own raw genotype file. Either one is read only in this browser: never uploaded, never stored.':
    'Pegá un resumen del proveedor, o cargá tu archivo de genotipo crudo. Las dos cosas se leen solo en este navegador: no se suben y no se guardan.',
  'MAP // YOUR DNA SUMMARY BY BROAD REGION': 'MAPA // TU RESUMEN DE ADN POR REGIÓN AMPLIA',
  'Map source': 'Fuente del mapa',
  'EUROPE, ENLARGED': 'EUROPA, AMPLIADA',
  "Each line of your report and the region it was grouped into. Change the region or untick a line if it's wrong; the map follows. Map data: Natural Earth (public domain).":
    'Cada renglón de tu informe y la región donde quedó. Si algo está mal, cambiá la región o destildá el renglón: el mapa se actualiza. Datos del mapa: Natural Earth (dominio público).',
  'Southern European': 'Europea del sur',
  'Northwestern European': 'Europea del noroeste',
  'Eastern European': 'Europea del este',
  'Ashkenazi / Sephardic Jewish': 'Judía asquenazí / sefaradí',
  'European, not specified': 'Europea sin especificar',
  '— not recognised —': '— no reconocida —',
  'YOUR REPORT': 'TU INFORME',
  'GROUPED AS': 'AGRUPADO COMO',
  'USE': 'USAR',
  '(groups other lines)': '(agrupa otros renglones)',
  '(contradicts another line)': '(contradice otro renglón)',
  'Over 100%: are these screenshots from two different tests? Map one report at a time.': 'Pasa de 100%: ¿son capturas de dos tests distintos? Mapeá un informe por vez.',
  'Repeated lines counted once (overlapping screenshots)': 'Renglones repetidos contados una sola vez (capturas superpuestas)',
  'Some lines appear twice with different numbers: the first is used, the other is unticked. Choose which one is right.':
    'Algunos renglones aparecen dos veces con números distintos: se usa el primero y el otro queda destildado. Elegí cuál es el correcto.',
  'Region for': 'Región para',
  'Use this line': 'Usar este renglón',
  'Not recognised: pick a region below': 'No reconocida: elegí la región abajo',
  'NOT A PLACE ON THE MAP': 'NO SON UN LUGAR DEL MAPA',
  'What the machine said about your face in step 1. It lights Europe as one block: a face cannot split it.':
    'Lo que la máquina dijo de tu cara en el paso 1. Ilumina Europa como un solo bloque: una cara no puede dividirla.',
  'Run the machine in step 1 to see what the face says.': 'Corré la máquina en el paso 1 para ver qué dice la cara.',
  'Total of the lines in use': 'Total de los renglones en uso',
  'It should be close to 100%: check the lines below.': 'Debería estar cerca de 100%: revisá los renglones de abajo.',
  'EUROPE S': 'EUROPA S',
  'EUROPE NW': 'EUROPA NO',
  'EUROPE E': 'EUROPA E',
  'MENA': 'MEDIO OR. Y N. ÁFRICA',
  'SUB-SAHARAN AFRICA': 'ÁFRICA SUBSAHARIANA',
  'INDIGENOUS AMERICAS': 'AMÉRICA INDÍGENA',
  'SOUTH ASIA': 'ASIA DEL SUR',
  'EAST ASIA': 'ASIA ORIENTAL',
  'OCEANIA': 'OCEANÍA',
  'EUROPE': 'EUROPA',
  'EUROPE, NOT SPLIT': 'EUROPA, SIN DESGLOSE',
  'World map of the DNA summary by broad region': 'Mapa mundial del resumen de ADN por región amplia',
  'Europe, enlarged': 'Europa ampliada',

  // face + DNA only (surname and grandparents removed from the site)
  'STEP 2 // DNA REFERENCE (OPTIONAL)': 'PASO 2 // REFERENCIA DE ADN (OPCIONAL)',
  'STEP 3 // VERDICT': 'PASO 3 // VEREDICTO',
  ". Crucible puts that machine on trial. It measures how much a face actually says about ancestry against a commercial DNA ethnicity summary used as the reference, and whether it beats simply guessing a population average.": '. Crucible pone a esa máquina en el banquillo. Mide cuánto dice de verdad una cara sobre la ascendencia contra un resumen étnico de un test de ADN comercial usado como referencia, y si le gana a simplemente adivinar un promedio de población.',
  "Two witnesses, one reference. The face and a population average each give broad regions with intervals. The verdict checks both against the DNA summary: a face is only worth something if it beats the average.": 'Dos testigos, una referencia. La cara y un promedio de población dan regiones amplias con intervalos. El veredicto contrasta los dos con el resumen de ADN: una cara solo vale algo si le gana al promedio.',
  'WHERE YOUR FAMILY CAME FROM': 'DE DÓNDE VINO TU FAMILIA',
  "A face does not record where anyone was born. Within Europe it can't tell south from north; a vendor summary can.": 'Una cara no registra dónde nació nadie. Dentro de Europa no distingue el sur del norte; un resumen del proveedor sí.',
  'Often invisible to the eye. We only ever report broad Indigenous American ancestry, never a specific people.': 'Muchas veces invisible a la vista. Solo informamos ascendencia indígena americana en general, nunca un pueblo en particular.',
  'Consenting people: live face result and DNA summary': 'Personas que dan su consentimiento: resultado de la cara en vivo y resumen de ADN',
  'Calibrated face intervals, checked against the DNA cases': 'Intervalos de la cara calibrados, contrastados con los casos de ADN',
  'Faces, report text, screenshots and raw genotype files never leave the browser and are never stored.':
    'Las caras, el texto del informe, las capturas y los archivos de genotipo crudo nunca salen del navegador y nunca se guardan.',
  'Population average': 'Promedio de población',
  'POPULATION AVERAGE': 'PROMEDIO DE POBLACIÓN',
  'Knows nothing about you: just the average of an admixed population, with its spread. The face has to beat this.': 'No sabe nada de vos: solo el promedio de una población mezclada, con su dispersión. La cara tiene que ganarle a esto.',

  // step 4 + matrix
  'STEP 4 // VERDICT': 'PASO 4 // VEREDICTO',
  'ILLUSTRATIVE': 'ILUSTRATIVO',
  'REFERENCE // DNA SUMMARY, MAPPED TO BROAD REGIONS': 'REFERENCIA // RESUMEN DE ADN, LLEVADO A REGIONES AMPLIAS',
  'FACE': 'CARA',
  'SURNAME': 'APELLIDO',
  'GRANDPARENTS': 'ABUELOS',
  'COMBINED': 'COMBINADO',
  'Face': 'Cara',
  'Surname': 'Apellido',
  'Grandparents': 'Abuelos',
  'Combined': 'Combinado',
  'COV': 'COB',
  'SHARP': 'NIT',
  'Witness bars are interval midpoints. Boundaries are blurred by interval width, so a vague witness paints a vague bar.':
    'Las barras de cada testigo marcan el punto medio de sus intervalos. Los bordes se difuminan según el ancho del intervalo: un testigo vago pinta una barra vaga.',
  'VERDICT MATRIX // INTERVAL PER REGION vs DNA (TICK)': 'MATRIZ DEL VEREDICTO // INTERVALO POR REGIÓN vs ADN (MARCA)',
  'Verdict matrix, illustrative data': 'Matriz del veredicto, datos ilustrativos',
  'DNA': 'ADN',
  'COVERAGE': 'COBERTURA',
  'SHARPNESS': 'NITIDEZ',
  'READING': 'LECTURA',
  'Calibrated, so honest, and therefore wide.': 'Calibrada: honesta, y por eso amplia.',
  'Follows one line per surname. Misses lines that lost theirs.': 'Sigue una línea por apellido. Pierde las líneas que perdieron el suyo.',
  'Four birthplaces. A province says more than a face.': 'Cuatro lugares de nacimiento. Una provincia dice más que una cara.',
  'Fusion of the three. Placeholder for the Bayesian model.': 'La fusión de los tres. Lugar reservado para el modelo bayesiano.',
  'WITNESS INTERVAL': 'INTERVALO DEL TESTIGO',
  'DNA SUMMARY': 'RESUMEN DE ADN',
  'DNA OUTSIDE INTERVAL': 'ADN FUERA DEL INTERVALO',
  'COVERAGE = REGIONS WHERE DNA FALLS INSIDE // SHARPNESS = 1 − MEAN WIDTH': 'COBERTURA = REGIONES DONDE EL ADN CAE ADENTRO // NITIDEZ = 1 − ANCHO MEDIO',

  // what a face can't tell you
  "WHAT A FACE CAN'T TELL YOU": 'LO QUE UNA CARA NO DICE',
  'Ancestry estimates average over the whole genome. A face shows a small, selected part of it.':
    'La ascendencia se estima promediando todo el genoma. Una cara muestra una parte chica y seleccionada.',
  'Illustrative chromosome painting of an admixed genome, with a handful of trait loci marked':
    'Pintura cromosómica ilustrativa de un genoma mezclado, con algunos loci de rasgos marcados',
  'FIG. 1 // ILLUSTRATIVE CHROMOSOME PAINTING, 22 AUTOSOMES x 2': 'FIG. 1 // PINTURA CROMOSÓMICA ILUSTRATIVA, 22 AUTOSOMAS x 2',
  'Each segment is inherited from some ancestor and painted by broad region. The': 'Cada tramo se hereda de algún ancestro y está pintado por región amplia. Las',
  'accent ticks': 'marcas rojas',
  'mark a few well-known pigmentation and facial-trait loci (approximate positions). Appearance is polygenic, but it is shaped by a selected slice of the genome, not the genome-wide average that ancestry estimates measure.':
    'señalan algunos loci conocidos de pigmentación y rasgos faciales (posiciones aproximadas). La apariencia es poligénica, pero la moldea una porción seleccionada del genoma, no el promedio de todo el genoma que miden las estimaciones de ascendencia.',
  'YOUR GRANDPARENTS': 'TUS ABUELOS',
  'A face does not record where anyone was born. Four birthplaces usually say more than a selfie.':
    'Una cara no registra dónde nació nadie. Cuatro lugares de nacimiento suelen decir más que una selfie.',
  'COUNTRIES': 'PAÍSES',
  'Borders are not in the genome. "Spanish" versus "Italian" is not readable from a face, and vendors struggle with it from DNA.':
    'Las fronteras no están en el genoma. "Español" contra "italiano" no se lee en una cara, y a los tests de ADN también les cuesta.',
  'ADMIXTURE': 'MEZCLA',
  'In a mixed population, siblings with the same parents can look different and still share the same expected ancestry.':
    'En una población mezclada, dos hermanos de los mismos padres pueden verse distintos y tener la misma ascendencia esperada.',
  'INDIGENOUS ANCESTRY': 'ASCENDENCIA INDÍGENA',
  'Often invisible to the eye and to surnames. We only ever report broad Indigenous American ancestry, never a specific people.':
    'Muchas veces invisible a la vista y a los apellidos. Solo informamos ascendencia indígena americana en general, nunca un pueblo en particular.',
  'WHAT THE MODEL LEARNED': 'LO QUE APRENDIÓ EL MODELO',
  'The face model was trained on labels that annotators guessed from photos. It learned what people perceive, not ancestry.':
    'El modelo de caras se entrenó con etiquetas que personas adivinaron mirando fotos. Aprendió lo que la gente percibe, no la ascendencia.',
  'WHO YOU ARE': 'QUIÉN SOS',
  'Identity, culture, family history. None of it is a percentage, and none of it is in a face.':
    'Identidad, cultura, historia familiar. Nada de eso es un porcentaje, y nada de eso está en una cara.',

  // methods
  'METHODS & LIMITATIONS': 'MÉTODOS Y LÍMITES',
  'In progress. Not a finished model card: the table is what is running today, and the limits below are the ones already known.':
    'En curso. No es una ficha de modelo terminada: la tabla es lo que está corriendo hoy, y los límites de abajo son los que ya se conocen.',
  'STAGE 0 // STATUS': 'ETAPA 0 // ESTADO',
  'FACE MODEL': 'MODELO DE CARA',
  'FairFace ResNet34, evaluated for accuracy and calibration (ECE, reliability diagrams) per group':
    'FairFace ResNet34, evaluado en precisión y calibración (ECE, diagramas de confiabilidad) por grupo',
  'IN PROGRESS': 'EN CURSO',
  'REGION SCHEMA': 'ESQUEMA DE REGIONES',
  "Eight broad regions shared by all witnesses, generated from the lab's Python schema; vendor category mapping drafted, to verify against real reports":
    'Ocho regiones amplias compartidas por todos los testigos, generadas desde el esquema en Python del laboratorio; el mapeo de categorías de los tests está en borrador, a verificar con informes reales',
  'DRAFT': 'BORRADOR',
  'CASES': 'CASOS',
  'Consenting people: photo, surname, grandparents, DNA summary': 'Personas que dan su consentimiento: foto, apellido, abuelos, resumen de ADN',
  'PENDING': 'PENDIENTE',
  'FUSION': 'FUSIÓN',
  'Bayesian combination of face, surname and grandparents': 'Combinación bayesiana de cara, apellido y abuelos',
  'LATER': 'MÁS ADELANTE',
  '20–30 cases is a demo, not evidence.': '20 a 30 casos son una demo, no evidencia.',
  'Intervals on the verdict will be wide, and no claim here generalises.': 'Los intervalos del veredicto van a ser amplios, y nada de lo que se diga acá se puede generalizar.',
  'DNA vendors disagree with each other.': 'Los tests de ADN no coinciden entre sí.',
  'Different reference panels and categories give the same person different summaries. The reference is itself an estimate.':
    'Distintos paneles de referencia y categorías le dan a la misma persona resúmenes distintos. La referencia también es una estimación.',
  'DNA testers are a biased sample.': 'Quienes se hacen un test de ADN son una muestra sesgada.',
  'The people who buy a test are not representative of any country.': 'La gente que compra un test no representa a ningún país.',
  'Broad regions only.': 'Solo regiones amplias.',
  'Outputs are broad regions with calibrated intervals, never fine-grained percentages.': 'Los resultados son regiones amplias con intervalos calibrados, nunca porcentajes finos.',
  'Privacy by construction.': 'Privacidad por diseño.',
  'Faces never leave the browser and are never stored. With separate, explicit consent, research keeps only the predicted vector, the DNA region vector and the surname: no images, no embeddings.':
    'Las caras nunca salen del navegador y nunca se guardan. Con un consentimiento aparte y explícito, la investigación guarda solo el vector predicho, el vector de regiones del ADN y el apellido: ni imágenes ni embeddings.',

  // footer
  'ATTRIBUTION': 'ATRIBUCIÓN',
  'Face model: FairFace, Kärkkäinen, K. & Joo, J. (2021).': 'Modelo de cara: FairFace, Kärkkäinen, K. y Joo, J. (2021).',
  "WACV 2021. Licensed CC BY 4.0. FairFace's categories are perceived labels, used here to measure their limits.":
    'WACV 2021. Licencia CC BY 4.0. Las categorías de FairFace son etiquetas percibidas, usadas acá para medir sus límites.',
  'THIS PAGE': 'ESTA PÁGINA',
  'No cookies, no analytics, no third-party requests. Portfolio project. Not a genetic test, not medical advice.':
    'Sin cookies, sin analíticas, sin pedidos a terceros. Proyecto de portfolio. No es un test genético ni un consejo médico.',
  'CRISOL // A SEVERE TEST // A TRIAL BY APPEARANCES': 'CRISOL // UNA PRUEBA SEVERA // UN JUICIO POR LAS APARIENCIAS',
};
