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
    'Este navegador es demasiado viejo para correr el modelo de cara (no tiene WebAssembly SIMD). En iPhone o iPad, actualizá a iOS 16,4 o posterior: ahí todos los navegadores usan el mismo motor. En otros equipos, actualizá el navegador.',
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
  '13 countries, 0.1% precision': '13 países, precisión de 0.1%',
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
  'READING 1 // APPARENT AGE': 'LECTURA 1 // EDAD APARENTE',
  'LOOKS ABOUT': 'APARENTÁS UNOS',
  'The model learned from people guessing ages in photos, not from documents. It predicts how old you look to a stranger, not how old you are.':
    'El modelo aprendió de personas adivinando edades en fotos, no de documentos. Predice los años que aparentás para un desconocido, no los que tenés.',
  'years against what the annotators guessed, the same for every group.':
    'años respecto de lo que adivinaron los anotadores, igual para todos los grupos.',
  'It': '', 'reads you': 'te lee',
  'younger than you are': 'más joven de lo que sos',
  'older than you are': 'más grande de lo que sos',
  'reads your age exactly': 'te lee la edad exacta',
  'SOMETHING A FACE DOES SHOW': 'ALGO QUE UNA CARA SÍ MUESTRA',
  'READING 2 // ORIGIN': 'LECTURA 2 // ORIGEN',
  'WHAT THE APPS SELL': 'LO QUE VENDEN LAS APPS',
  'No way to check this one without DNA: load your raw file in step 2. In the lab, when this model was 85% sure about a Latin American face, it was right only 53% of the time.':
    'Esto no se puede verificar sin ADN: cargá tu archivo crudo en el paso 2. En el laboratorio, cuando este modelo estaba 85% seguro sobre una cara latinoamericana, acertaba solo el 53% de las veces.',
  'Ranges = how much the answer moves across 9 crops of the same frame (origin) and where the model puts 80% of its confidence (age). Nothing was stored or sent.':
    'Rangos = cuánto cambia la respuesta entre 9 recortes del mismo cuadro (origen) y dónde pone la máquina el 80% de su confianza (edad). No se guardó ni se envió nada.',
  'A live selfie, or one photo of your own face. Not someone else\'s.':
    'Una selfie en vivo, o una foto de tu propia cara. No de otra persona.',
  'UPLOAD A PHOTO': 'SUBIR UNA FOTO',
  'PHOTO': 'FOTO',
  'READING THE PHOTO IN THIS BROWSER…': 'LEYENDO LA FOTO EN ESTE NAVEGADOR…',
  'PHOTO READY. RUN THE MACHINE, THEN THIS COPY IS WIPED.': 'FOTO LISTA. CORRÉ LA MÁQUINA: DESPUÉS ESTA COPIA SE BORRA.',
  'START THE CAMERA OR CHOOSE A PHOTO FIRST.': 'PRIMERO PRENDÉ LA CÁMARA O ELEGÍ UNA FOTO.',
  'COULD NOT READ THAT PHOTO: ': 'NO SE PUDO LEER ESA FOTO: ',
  'PHOTO // WHAT THE MACHINE SAYS': 'FOTO // LO QUE DICE LA MÁQUINA',
  'LIVE // WHAT THE MACHINE SAYS ABOUT THIS FRAME': 'EN VIVO // LO QUE DICE LA MÁQUINA DE ESTE CUADRO',
  'THIS FRAME // WHAT THE MACHINE SAYS': 'ESTE CUADRO // LO QUE DICE LA MÁQUINA',
  'STEP 1 // SELFIE OR PHOTO': 'PASO 1 // SELFIE O FOTO',
  'STEP 2 // RAW GENOTYPE FILE (OPTIONAL)': 'PASO 2 // ARCHIVO DE GENOTIPO CRUDO (OPCIONAL)',
  'YOUR RAW GENOTYPE FILE': 'TU ARCHIVO DE GENOTIPO CRUDO',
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
  'Only your own raw genotype file (23andMe, AncestryDNA, MyHeritage, FamilyTreeDNA; .txt, .csv, .vcf, .zip or .gz). It is read in this browser: never uploaded, never stored. Nothing is sent.':
    'Solo tu propio archivo de genotipo crudo (23andMe, AncestryDNA, MyHeritage, FamilyTreeDNA; .txt, .csv, .vcf, .zip o .gz). Se lee en este navegador: no se sube y no se guarda. No se envía nada.',
  'OR YOUR RAW GENOTYPE FILE': 'O TU ARCHIVO DE GENOTIPO CRUDO',
  'LOAD RAW FILE': 'CARGAR ARCHIVO CRUDO',
  'DISCARD FILE': 'DESCARTAR ARCHIVO',
  'FILE DISCARDED. THE FILE IS GONE FROM THIS PAGE.': 'ARCHIVO DESCARTADO. YA NO ESTÁ EN ESTA PÁGINA.',
  'READING THE FILE IN THIS BROWSER…': 'LEYENDO EL ARCHIVO EN ESTE NAVEGADOR…',
  'TOO FEW PANEL SNPS': 'MUY POCOS SNPS DEL PANEL',
  'THAT FILE HAS NO DATA LINES TO READ.': 'ESE ARCHIVO NO TIENE RENGLONES DE DATOS PARA LEER.',
  'THIS VCF HAS NO MARKER THIS COARSE TREE CARRIES. A BIG Y VCF USUALLY DOES: CHECK IT IS THE VARIANT FILE, NOT A REGIONS OR COVERAGE FILE.':
    'ESTE VCF NO TRAE NINGÚN MARCADOR DE ESTE ÁRBOL GRUESO. UN VCF DE BIG Y SUELE TRAERLOS: FIJATE QUE SEA EL ARCHIVO DE VARIANTES Y NO UNO DE REGIONES O DE COBERTURA.',
  'THIS LOOKS LIKE A Y-STR RESULT (DYS MARKERS, REPEAT COUNTS). A HAPLOGROUP NEEDS SNP RESULTS, NOT STRS. IN FAMILYTREEDNA, EXPORT FROM HAPLOTREE & SNPS, NOT FROM THE Y-STR PAGE.':
    'ESTO PARECE UN RESULTADO Y-STR (MARCADORES DYS, CONTEOS DE REPETICIONES). UN HAPLOGRUPO NECESITA RESULTADOS DE SNP, NO DE STR. EN FAMILYTREEDNA, EXPORTÁ DESDE HAPLOTREE & SNPS, NO DESDE LA PÁGINA DE Y-STR.',
  'YOUR FILE NAMES SNPS IN THE MODERN STYLE (BY, FGC, FT...). THIS COARSE TREE ONLY CARRIES THE CLASSIC NAMES SUCH AS M269, SO NOTHING MATCHED. IT NEEDS THE OLDER NAMES, A CHROMOSOME AND POSITION COLUMN, OR RSIDS.':
    'TU ARCHIVO NOMBRA LOS SNP AL ESTILO MODERNO (BY, FGC, FT...). ESTE ÁRBOL GRUESO SOLO TRAE LOS NOMBRES CLÁSICOS COMO M269, ASÍ QUE NO COINCIDIÓ NADA. NECESITA LOS NOMBRES VIEJOS, UNA COLUMNA DE CROMOSOMA Y POSICIÓN, O RSIDS.',
  'LINES READ': 'RENGLONES LEÍDOS',
  'OF THOSE, WITH AN RSID': 'DE ESOS, CON RSID',
  'ON THE Y': 'EN EL Y',
  'ON THE MTDNA': 'EN EL MTDNA',
  'TESTED AND REJECTED, THE GENOTYPES FIT WITHOUT THEM': 'PROBADAS Y DESCARTADAS, LOS GENOTIPOS AJUSTAN SIN ELLAS',
  'THEIR PERCENTAGES ARE NOT SHOWN: THEY COME FROM THE FIT THAT WAS REJECTED.': 'NO SE MUESTRAN SUS PORCENTAJES: SALEN DEL AJUSTE QUE SE DESCARTÓ.',
  "Blue or light eyes":
    "Ojos azules o claros",
  "Brown eyes":
    "Ojos marrones",
  "Coriander / cilantro tasting soapy":
    "Que el cilantro sepa a jabón",
  "Dry, flaky, grey earwax; little or no underarm odour":
    "Cerumen seco, escamoso, gris; poco o nada de olor axilar",
  "EVIDENCE":
    "EVIDENCIA",
  "Earwax type and underarm odour":
    "Tipo de cerumen y olor axilar",
  "Eye colour":
    "Color de ojos",
  "Intermediate: a little less likely than CC":
    "Intermedio: algo menos propensa que CC",
  "Lactase non-persistent: lactase activity usually falls after childhood":
    "Sin persistencia de lactasa: la actividad suele caer después de la infancia",
  "Lactase persistence (digesting milk as an adult)":
    "Persistencia de lactasa (digerir leche de adulta)",
  "Lactase persistent: can normally digest milk as an adult":
    "Con persistencia de lactasa: normalmente podés digerir leche de adulta",
  "Least likely to smell it, though most people with this genotype still can: 43% could not":
    "La menos propensa a olerlo, aunque la mayoría con este genotipo sí puede: 43% no podía",
  "MODERATE":
    "MEDIA",
  "SOME MARKERS WERE READ ON THE OPPOSITE STRAND AND FLIPPED BACK.":
    "ALGUNOS MARCADORES VENÍAN EN LA HEBRA OPUESTA Y SE DIERON VUELTA.",
  "STRONG":
    "FUERTE",
  "Slightly less likely than average to say cilantro tastes soapy":
    "Un poco menos propensa que el promedio a sentir el cilantro jabonoso",
  "Slightly more likely than average to say cilantro tastes soapy":
    "Un poco más propensa que el promedio a sentir el cilantro jabonoso",
  "Smelling asparagus metabolites in urine":
    "Oler los espárragos en la orina",
  "TRAIT":
    "RASGO",
  "TRAITS // WHAT YOUR DNA DOES PREDICT WELL":
    "RASGOS // LO QUE TU ADN SÍ PREDICE BIEN",
  "These are among the handful of human traits where one variant really does predict well. Most traits are polygenic and environmental, and ancestry is not like this at all: no single marker tells you where someone is from.":
    "Son de los poquísimos rasgos humanos donde una sola variante predice bien. La mayoría son poligénicos y ambientales, y la ascendencia no se parece en nada a esto: ningún marcador solo dice de dónde es alguien.",
  "Usually able to smell it: 26% could not":
    "Normalmente podés olerlo: 26% no podía",
  "Usually able to smell it: 29% could not":
    "Normalmente podés olerlo: 29% no podía",
  "Usually brown, often intermediate (green or hazel); the least predictable genotype":
    "Casi siempre marrones, a veces intermedios (verdes o avellana); el genotipo menos predecible",
  "WEAK":
    "DÉBIL",
  "WHAT IT PREDICTS":
    "QUÉ PREDICE",
  "Wet earwax; produces the usual underarm odour":
    "Cerumen húmedo; olor axilar habitual",
  "Wet, sticky, yellow-brown earwax; produces the usual underarm odour":
    "Cerumen húmedo, pegajoso, amarillo-marrón; olor axilar habitual",
  "YOURS":
    "LO TUYO",
  'READ INDIRECTLY': 'LECTURA INDIRECTA',
  'European': 'Europea', 'East African': 'Africana oriental', 'Middle Eastern': 'Mesoriental',
  'South Asian': 'Sudasiática', 'African': 'Africana',
  'WHERE IT IS FREQUENT TODAY': 'DÓNDE ES FRECUENTE HOY',
  'BRANCH AGE': 'ANTIGÜEDAD DE LA RAMA',
  'about': 'unos',
  "A haplogroup traces one line of descent, father's father's father or mother's mother's mother, among thousands of ancestors. A country where it is common today is not where any particular person's ancestors came from.":
    "Un haplogrupo sigue una sola línea de descendencia, el padre del padre del padre o la madre de la madre de la madre, entre miles de ancestros. Un país donde hoy es común no es de donde vinieron los ancestros de una persona en particular.",
  "One of the two deepest surviving African paternal branches, found today mainly in central and eastern Africa.":
    "Una de las dos ramas paternas africanas más profundas que sobreviven; hoy se encuentra sobre todo en África central y oriental.",
  "Regional, not national: the high values come from small samples of particular central African forest and Nile-valley populations, and no country here has a representative national survey.":
    "Regional, no nacional: los valores altos vienen de muestras chicas de poblaciones puntuales del bosque centroafricano y del valle del Nilo, y ningún país de acá tiene un relevamiento nacional representativo.",
  "The branch that includes nearly every man alive outside two deep African lineages; essentially the paternal trunk of humanity.":
    "La rama que incluye a casi todos los varones vivos, salvo dos linajes africanos profundos; es casi el tronco paterno de la humanidad.",
  "No frequency can be given: on the order of 99% of living men are CT-derived, so a CT result means the test did not resolve further, not that a rare lineage was found.":
    "No se puede dar una frecuencia: del orden del 99% de los varones vivos derivan de CT, así que un resultado CT significa que el test no afinó más, no que apareció un linaje raro.",
  "The common ancestor of two branches that went in opposite directions: one across Africa, one into eastern Asia.":
    "El ancestro común de dos ramas que fueron en direcciones opuestas: una por África, otra hacia Asia oriental.",
  "No frequency can be given: almost all DE men are inside D or E, and men who stop at DE itself are known from a handful of individuals worldwide, so counts exist but percentages do not; older surveys report a pooled 'YAP+' category that is D plus E, not this node.":
    "No se puede dar una frecuencia: casi todos los varones DE están dentro de D o de E, y los que quedan en DE mismo se conocen en un puñado de individuos en todo el mundo, así que hay conteos pero no porcentajes; los relevamientos viejos informan una categoría agrupada 'YAP+' que es D más E, no este nodo.",
  "An eastern Asian paternal lineage, frequent in Japan and on the Tibetan Plateau and rare in between.":
    "Un linaje paterno de Asia oriental, frecuente en Japón y en la meseta tibetana, y raro en el medio.",
  "Japan is the only country with a large representative figure; elsewhere D is sharply localised, so the ordering above mostly reflects which populations were sampled (China's national figure is about 2-3%).":
    "Japón es el único país con una cifra grande y representativa; en el resto D está muy localizado, así que el orden de arriba refleja sobre todo qué poblaciones se muestrearon (la cifra nacional de China es de un 2-3%).",
  "The most common paternal lineage across Africa today, with separate branches frequent in west, east and north Africa.":
    "El linaje paterno más común en África hoy, con ramas distintas frecuentes en África occidental, oriental y del norte.",
  "These totals are sums of published subclade columns rather than figures the papers print; north African samples also reach 80-90% E, but through a different branch (E-M81) than west Africa's E-M2.":
    "Estos totales son sumas de columnas de subclados publicadas, no cifras que impriman los trabajos; las muestras norafricanas también llegan al 80-90% de E, pero por una rama distinta (E-M81) que la E-M2 de África occidental.",
  "The branch of E ancestral to both the main west African and the main north-east African paternal lineages.":
    "La rama de E que es ancestral tanto al principal linaje paterno de África occidental como al del nordeste africano.",
  "E-P2 is almost never reported as a category of its own, so every figure here is a sum of published subclade columns; it contains both E-M2 and E-M215, which have opposite geographies.":
    "Casi nunca se informa E-P2 como categoría propia, así que toda cifra de acá es una suma de columnas de subclados publicadas; contiene a E-M2 y a E-M215, que tienen geografías opuestas.",
  "The dominant paternal lineage of west and central Africa, spread further by the Bantu expansion and the Atlantic slave trade.":
    "El linaje paterno dominante de África occidental y central, difundido además por la expansión bantú y la trata atlántica de esclavos.",
  "Because it is the main African-origin paternal lineage in the Americas, it also appears at intermediate frequencies in Caribbean and Brazilian samples, so a high reading says nothing about where an individual's family lived.":
    "Como es el principal linaje paterno de origen africano en América, también aparece en frecuencias intermedias en muestras caribeñas y brasileñas, así que una lectura alta no dice nada sobre dónde vivió la familia de una persona.",
  "A paternal lineage frequent in north-east and north Africa and present at low levels around the Mediterranean.":
    "Un linaje paterno frecuente en el nordeste y el norte de África, y presente en niveles bajos alrededor del Mediterráneo.",
  "Several of these rest on samples of 20-35 men, and variation within north African countries is very large, which is why the ranges are wide.":
    "Varias de estas cifras se apoyan en muestras de 20-35 varones, y la variación dentro de los países norafricanos es enorme: por eso los rangos son amplios.",
  "The branch that accounts for almost all of E-M215, frequent in north-east and north Africa.":
    "La rama que explica casi todo E-M215, frecuente en el nordeste y el norte de África.",
  "Not independent of E-M215: in a survey of 5,222 men, 1,141 of 1,147 E-M215 chromosomes were E-M35, so the two rows are over 99% the same men and must never be added together.":
    "No es independiente de E-M215: en un relevamiento de 5.222 varones, 1.141 de 1.147 cromosomas E-M215 eran E-M35, así que las dos filas son en más del 99% los mismos varones y nunca hay que sumarlas.",
  "The common ancestor of almost every paternal lineage outside Africa, plus several that stayed in Africa.":
    "El ancestro común de casi todos los linajes paternos de fuera de África, más varios que se quedaron en África.",
  "No frequency can be given: the node covers all of C and all of F and everything below them, which is most of humanity, and men who stop at CF itself are not established at any measurable frequency.":
    "No se puede dar una frecuencia: el nodo abarca todo C y todo F y todo lo que está por debajo, o sea la mayor parte de la humanidad, y los varones que quedan en CF mismo no están establecidos en ninguna frecuencia medible.",
  "An old lineage of the early expansion out of Africa, now frequent in inner Asia, Siberia and Aboriginal Australia.":
    "Un linaje antiguo de la primera expansión fuera de África, hoy frecuente en Asia interior, Siberia y la Australia aborigen.",
  "C merges two unrelated regional stories (C2 in inner Asia and Siberia, C1b in Australia and island southeast Asia), and the Russian range shows that a single national number for a large country is not meaningful.":
    "C junta dos historias regionales sin relación (C2 en Asia interior y Siberia, C1b en Australia y el sudeste asiático insular), y el rango ruso muestra que un único número nacional para un país grande no significa nada.",
  "The branch from which almost all non-African paternal lineages descend, including every one below on this list except C and the E branches.":
    "La rama de la que descienden casi todos los linajes paternos no africanos, incluidos todos los de más abajo en esta lista salvo C y las ramas de E.",
  "No comparable frequency exists: reported F* values depend entirely on which downstream markers a given study tested, so they are not comparable between papers and shrink toward zero as resolution improves.":
    "No existe una frecuencia comparable: los valores F* informados dependen por completo de qué marcadores derivados probó cada estudio, así que no son comparables entre trabajos y tienden a cero a medida que mejora la resolución.",
  "A paternal lineage centred on the Caucasus and present at low levels across west Asia and Europe.":
    "Un linaje paterno centrado en el Cáucaso y presente en niveles bajos en Asia occidental y Europa.",
  "G has extreme local peaks (single Caucasus towns above 70%, single Alpine and Sardinian valleys above 20%) that a country average hides; the Azerbaijan figure comes from a compilation rather than a named survey.":
    "G tiene picos locales extremos (pueblos sueltos del Cáucaso por encima del 70%, valles alpinos y sardos sueltos por encima del 20%) que un promedio nacional tapa; la cifra de Azerbaiyán sale de una compilación, no de un relevamiento con nombre.",
  "A South Asian paternal lineage, frequent across the Indian subcontinent and rare outside it.":
    "Un linaje paterno sudasiático, frecuente en todo el subcontinente indio y raro afuera.",
  "India's figure averages very heterogeneous samples (from under 10% to about 87% between populations); surveys of Romani-speaking communities in several European countries report 16-60%, but those are community samples and not national frequencies.":
    "La cifra de la India promedia muestras muy heterogéneas (de menos del 10% a un 87% según la población); relevamientos de comunidades de habla romaní en varios países europeos informan 16-60%, pero son muestras comunitarias, no frecuencias nacionales.",
  "A European paternal lineage with two separate modern peaks, one in Scandinavia and one in the western Balkans.":
    "Un linaje paterno europeo con dos picos modernos separados, uno en Escandinavia y otro en los Balcanes occidentales.",
  "A single I figure means different lineages in different places: the Scandinavian peak is almost all I1, the Balkan peak almost all I2, and Sardinia a third branch; mainland Italy is only 2-7%, so no national Italian value belongs here.":
    "Una sola cifra de I significa linajes distintos en lugares distintos: el pico escandinavo es casi todo I1, el balcánico casi todo I2, y Cerdeña es una tercera rama; la Italia continental está apenas en 2-7%, así que ningún valor nacional italiano va acá.",
  "A northern European paternal lineage, most frequent in Scandinavia, whose living carriers share a surprisingly recent common ancestor.":
    "Un linaje paterno del norte de Europa, más frecuente en Escandinavia, cuyos portadores vivos comparten un ancestro común sorprendentemente reciente.",
  "The branch arose about 27,500 years ago but every living I1 man descends from one ancestor only about 4,600 years ago, a bottleneck that makes the lineage look much younger than its branch; the Danish value is inferred from an untyped total, and no primary subtyped table was obtained for Finland or Iceland.":
    "La rama surgió hace unos 27.500 años, pero todo varón I1 vivo desciende de un solo ancestro de hace apenas unos 4.600 años: un cuello de botella que hace que el linaje parezca mucho más joven que su rama; el valor danés se infiere de un total sin tipificar, y no se consiguió una tabla primaria con subtipos para Finlandia ni Islandia.",
  "A European paternal lineage, frequent in the western Balkans today and present as a separate older branch in Sardinia.":
    "Un linaje paterno europeo, hoy frecuente en los Balcanes occidentales y presente en Cerdeña como una rama más antigua y aparte.",
  "I2 lumps two different stories: a young, rapidly expanded Balkan branch and a much older, rarer Sardinian branch; Sardinia is about 42% while mainland Italy is under 2%, so an Italian national figure would be meaningless.":
    "I2 mete en una bolsa dos historias distintas: una rama balcánica joven y de expansión rápida, y una rama sarda mucho más antigua y rara; Cerdeña está en un 42% y la Italia continental por debajo del 2%, así que una cifra nacional italiana no significaría nada.",
  "A west Asian paternal lineage, most frequent in the Arabian Peninsula and the Fertile Crescent, with two branches of opposite geography.":
    "Un linaje paterno de Asia occidental, más frecuente en la península arábiga y el Creciente Fértil, con dos ramas de geografía opuesta.",
  "The total is only interpretable alongside the split, because J1 and J2 peak in different places; two Syrian surveys disagree sharply (32% versus 56%), so the span is given rather than a pick.":
    "El total solo se interpreta junto con el desglose, porque J1 y J2 tienen sus picos en lugares distintos; dos relevamientos sirios discrepan fuerte (32% contra 56%), así que se da el rango y no una de las dos cifras.",
  "A paternal lineage that reaches its highest frequencies in the Arabian Peninsula and falls off sharply to the north.":
    "Un linaje paterno que alcanza sus frecuencias más altas en la península arábiga y cae fuerte hacia el norte.",
  "Surveys vary widely and some rest on very small samples: the two Omani figures come from 121 and 13 men respectively; Levantine and Sudanese values are single local samples and should not be read as national.":
    "Los relevamientos varían mucho y algunos se apoyan en muestras muy chicas: las dos cifras omaníes vienen de 121 y 13 varones; los valores levantinos y sudaneses son muestras locales sueltas y no hay que leerlos como nacionales.",
  "A paternal lineage frequent in the northern Fertile Crescent, Anatolia, the Caucasus and the eastern Mediterranean.":
    "Un linaje paterno frecuente en el norte del Creciente Fértil, Anatolia, el Cáucaso y el Mediterráneo oriental.",
  "Keep J2 and J1 separate: they peak in different regions, and several of the highest J2 values are island or mountain samples rather than national figures; the Azerbaijani figure is derived from a survey of only 46 men.":
    "Hay que mantener J2 y J1 separados: tienen sus picos en regiones distintas, y varios de los valores más altos de J2 son muestras de islas o de montaña, no cifras nacionales; la cifra azerbaiyana sale de un relevamiento de apenas 46 varones.",
  "An internal branch from which most Eurasian, Oceanian and Indigenous American paternal lineages descend.":
    "Una rama interna de la que descienden la mayoría de los linajes paternos euroasiáticos, de Oceanía y de los pueblos indígenas de América.",
  "No comparable frequency exists: historic K* values in Australian and Melanesian samples were later resolved into named branches, and any residual K* figure reflects the marker panel a study used rather than a stable population frequency.":
    "No existe una frecuencia comparable: los valores K* históricos en muestras australianas y melanesias después se resolvieron en ramas con nombre, y cualquier cifra K* residual refleja el panel de marcadores que usó el estudio, no una frecuencia poblacional estable.",
  "A paternal lineage found at low to moderate frequency from the Near East through Pakistan and India.":
    "Un linaje paterno presente en frecuencia baja a moderada desde el Cercano Oriente hasta Pakistán y la India.",
  "L is nowhere close to a majority: the top values are single-locality samples (one Syrian city at 51%, one Turkish village reported at 57%), so Syria and Afghanistan in particular should be read as local, not national.":
    "L no es mayoría en ningún lado: los valores más altos son muestras de una sola localidad (una ciudad siria con 51%, un pueblo turco informado con 57%), así que Siria y Afganistán en particular hay que leerlos como locales, no nacionales.",
  "An uncommon paternal lineage, about 1% of men worldwide, somewhat more frequent around the Horn of Africa and the Near East.":
    "Un linaje paterno poco común, alrededor del 1% de los varones del mundo, algo más frecuente en el Cuerno de África y el Cercano Oriente.",
  "T is nowhere a plurality and every figure here is a regional sample; the eye-catching published values of 82% and 100% come from samples of 17 and 24 men and are not country frequencies, and the Ethiopian figures trace partly to an unpublished thesis.":
    "T no es la opción más frecuente en ningún lado y toda cifra de acá es una muestra regional; los llamativos valores publicados de 82% y 100% vienen de muestras de 17 y 24 varones y no son frecuencias de país, y las cifras etíopes vienen en parte de una tesis sin publicar.",
  "A northern Eurasian paternal lineage running from Siberia to the Baltic, with the steepest east-west gradient on this list.":
    "Un linaje paterno del norte de Eurasia que va de Siberia al Báltico, con el gradiente este-oeste más pronunciado de esta lista.",
  "Strongly structured within countries: Finland alone spans about 43% in the west to 71% in the east, and Russian samples run from under 1% to nearly 99%, so neither country has a usable single value.":
    "Muy estructurado dentro de cada país: Finlandia sola va de un 43% en el oeste a un 71% en el este, y las muestras rusas van de menos del 1% a casi el 99%, así que ninguno de los dos países tiene un valor único utilizable.",
  "The most common paternal lineage of east and southeast Asia, carried by a majority of men in several countries.":
    "El linaje paterno más común de Asia oriental y sudoriental, que lleva la mayoría de los varones en varios países.",
  "O is genuinely a majority lineage in several countries, but it lumps three deep branches (O1a, O1b, O2) with different distributions, so two populations with the same O percentage can share almost no lineages; the Vietnamese figure rests on 46 men.":
    "O sí es un linaje mayoritario en varios países, pero mete en una bolsa tres ramas profundas (O1a, O1b, O2) con distribuciones distintas, así que dos poblaciones con el mismo porcentaje de O pueden no compartir casi ningún linaje; la cifra vietnamita se apoya en 46 varones.",
  "The main paternal lineage of Indigenous peoples of the Americas, also present in parts of Siberia.":
    "El principal linaje paterno de los pueblos indígenas de América, presente también en partes de Siberia.",
  "These are not national frequencies: about 94% of Indigenous men sampled in Mesoamerica and South America carry Q, while Latin American national samples are dominated by European-origin paternal lineages, so a country figure mostly records how Indigenous the sample was.":
    "No son frecuencias nacionales: alrededor del 94% de los varones indígenas muestreados en Mesoamérica y Sudamérica llevan Q, mientras que en las muestras nacionales latinoamericanas dominan los linajes paternos de origen europeo, así que una cifra de país registra sobre todo cuán indígena era la muestra.",
  "The branch containing the two most common paternal lineages of Europe and of South Asia.":
    "La rama que contiene los dos linajes paternos más comunes de Europa y del sur de Asia.",
  "No published national frequencies exist for R as a category: modern surveys report its daughters R1a, R1b and R2 instead, and in Europe R is effectively R1a plus R1b, so an R row would add nothing and invite double counting.":
    "No hay frecuencias nacionales publicadas para R como categoría: los relevamientos modernos informan sus hijas R1a, R1b y R2, y en Europa R es en la práctica R1a más R1b, así que una fila de R no agregaría nada e invitaría a contar dos veces.",
  "The immediate parent of the R1a and R1b lineages that between them cover most European men.":
    "El padre inmediato de los linajes R1a y R1b, que entre los dos cubren a la mayoría de los varones europeos.",
  "No published national frequencies exist for R1 either: outside South Asia it is R1a plus R1b for practical purposes, and men resolved only to R1 are single observations (one in 523 men in one Turkish survey).":
    "Tampoco hay frecuencias nacionales publicadas para R1: fuera del sur de Asia es, en la práctica, R1a más R1b, y los varones que quedan solo en R1 son observaciones sueltas (uno entre 523 varones en un relevamiento turco).",
  "A paternal lineage frequent from central and eastern Europe through central and southern Asia.":
    "Un linaje paterno frecuente desde Europa central y oriental hasta Asia central y meridional.",
  "Most of these are sums of two published subclade columns rather than printed totals, and all are regional samples; R1a is also frequent in South Asia (roughly 16% in India and 24% in Pakistan nationally, much higher locally), which a European-looking map would hide.":
    "La mayoría son sumas de dos columnas de subclados publicadas, no totales impresos, y todas son muestras regionales; R1a también es frecuente en el sur de Asia (alrededor del 16% en la India y 24% en Pakistán a nivel nacional, y mucho más alto a nivel local), algo que un mapa de aspecto europeo taparía.",
  "The most common paternal lineage in western Europe, reaching over 80% of men in parts of the Atlantic coast.":
    "El linaje paterno más común de Europa occidental: pasa el 80% de los varones en partes de la costa atlántica.",
  "In western Europe R1b is essentially all R-M269, so this row and the R-M269 row are nearly the same men and must not be summed or treated as independent; most of the high values come from small regional samples (Wales 65 men, Cornwall 64), and Sardinia is only about 17%.":
    "En Europa occidental R1b es casi todo R-M269, así que esta fila y la de R-M269 son casi los mismos varones y no hay que sumarlas ni tratarlas como independientes; la mayoría de los valores altos vienen de muestras regionales chicas (Gales, 65 varones; Cornualles, 64), y Cerdeña está apenas en un 17%.",
  "The branch that accounts for nearly all western European R1b, following a cline from about 12% in eastern Turkey to about 85% in Ireland.":
    "La rama que explica casi todo el R1b de Europa occidental, con un gradiente que va de un 12% en el este de Turquía a un 85% en Irlanda.",
  "The age is contested: YFull's whole-sequence TMRCA of about 6,400 years is much younger than earlier short-tandem-repeat estimates of roughly 10,000 years or more, and this row is nearly the same set of men as the R1b row.":
    "La antigüedad está discutida: el TMRCA de secuencia completa de YFull, de unos 6.400 años, es mucho más joven que las estimaciones previas por repeticiones cortas en tándem, de unos 10.000 años o más, y esta fila es casi el mismo conjunto de varones que la de R1b.",
  "The deepest surviving branch of the human maternal tree, found today mainly in eastern and southern Africa.":
    "La rama más profunda que sobrevive del árbol materno humano; hoy se encuentra sobre todo en África oriental y austral.",
  "L0 lumps two groups of branches with opposite geographies, one reaching 90-100% in a few small southern African populations and one at 25-50% in eastern and central Africa, so a single L0 percentage says little without the subclade.":
    "L0 mete en una bolsa dos grupos de ramas con geografías opuestas, uno que llega al 90-100% en unas pocas poblaciones chicas del África austral y otro en 25-50% en África oriental y central, así que un porcentaje de L0 solo dice poco sin el subclado.",
  "An African maternal lineage found at very high frequency in some central African rainforest populations.":
    "Un linaje materno africano presente en frecuencia muy alta en algunas poblaciones de la selva centroafricana.",
  "These are almost entirely one branch (L1c), and the near-100% values reflect maternal isolation in small communities, not a country pattern: farming populations of the same countries run 51-63%, and some other forest populations have no L1 at all.":
    "Son casi por completo una sola rama (L1c), y los valores cercanos al 100% reflejan aislamiento materno en comunidades chicas, no un patrón de país: las poblaciones agricultoras de esos mismos países están en 51-63%, y otras poblaciones del bosque no tienen L1 en absoluto.",
  "A widespread African maternal lineage, common across west Africa and carried in large numbers to the Americas.":
    "Un linaje materno africano muy extendido, común en África occidental y llevado en gran número a América.",
  "The most evenly spread of the L lineages: a 46-69% band covers a dozen more west African samples and it is also common in the Americas, so it carries almost no country-level information. The molecular clock test is rejected for L2, so its age is approximate.":
    "El más parejo de los linajes L: una banda de 46-69% cubre una docena más de muestras de África occidental y también es común en América, así que casi no trae información a nivel de país. El test del reloj molecular se rechaza para L2, así que su antigüedad es aproximada.",
  "The African maternal lineage from which every non-African maternal lineage descends, still common across Africa today.":
    "El linaje materno africano del que descienden todos los linajes maternos no africanos, y que sigue siendo común en África hoy.",
  "These percentages mean L3 excluding M and N, which both descend from it and are counted separately; published values above about 54% were discarded because they come from datasets that kept only the African-lineage subset of a sample.":
    "Estos porcentajes son L3 sin contar M ni N, que descienden de él y se cuentan aparte; los valores publicados por encima de un 54% se descartaron porque vienen de conjuntos de datos que guardaron solo el subconjunto de linajes africanos de una muestra.",
  "An eastern African maternal lineage, uncommon except in a few populations of Tanzania and the Horn of Africa.":
    "Un linaje materno de África oriental, poco común salvo en unas pocas poblaciones de Tanzania y el Cuerno de África.",
  "The Tanzanian peak is one expanded haplotype in a population of about a thousand people (36 of 46 sampled individuals shared identical control-region sequences), so it is a drift signal, not a country frequency; older papers call this lineage L3g or L4g.":
    "El pico tanzano es un solo haplotipo expandido en una población de unas mil personas (36 de 46 individuos muestreados compartían secuencias idénticas de la región control), así que es una señal de deriva, no una frecuencia de país; los trabajos viejos llaman a este linaje L3g o L4g.",
  "A rare, deep African maternal lineage found at low frequency in eastern and central Africa.":
    "Un linaje materno africano raro y profundo, presente en frecuencia baja en África oriental y central.",
  "A low-frequency relic everywhere and most figures rest on two to eight carriers, so the intervals are very wide; a widely repeated figure of 15% for one central African population is a miscitation of a paper that does not report L5 at all.":
    "Es un relicto de baja frecuencia en todas partes y la mayoría de las cifras se apoyan en dos a ocho portadores, así que los intervalos son muy amplios; una cifra del 15% muy repetida para una población centroafricana es una cita errónea de un trabajo que ni siquiera informa L5.",
  "A rare maternal lineage confined mainly to the southern Red Sea rim, in Yemen and the Horn of Africa.":
    "Un linaje materno raro, limitado sobre todo al borde sur del mar Rojo, en Yemen y el Cuerno de África.",
  "The least well-founded entry on this list: it is rare even where it is most common, almost every figure rests on 1 to 14 carriers, and the figure of about 90,000 years sometimes quoted for L6 is the age of its split from a sibling lineage, not its own common ancestor.":
    "La entrada peor fundada de esta lista: es raro incluso donde es más común, casi toda cifra se apoya en 1 a 14 portadores, y los unos 90.000 años que a veces se citan para L6 son la antigüedad de su separación de un linaje hermano, no de su propio ancestro común.",
  "One of the two maternal lineages that carried people out of Africa, now dominant in South, East and Southeast Asia.":
    "Uno de los dos linajes maternos que sacaron gente de África; hoy domina en el sur, el este y el sudeste de Asia.",
  "M has a sharp western edge, falling to about 5% in Iran; values of 90-100% come from very small island and high-altitude samples, and the molecular clock test is rejected for M, so the age is approximate and best given as a regional range.":
    "M tiene un borde occidental abrupto: cae a un 5% en Irán; los valores de 90-100% vienen de muestras muy chicas de islas y de gran altura, y el test del reloj molecular se rechaza para M, así que la antigüedad es aproximada y conviene darla como rango regional.",
  "The other maternal lineage that carried people out of Africa; almost everyone in Europe, and many elsewhere, descends from it.":
    "El otro linaje materno que sacó gente de África; casi todas las personas de Europa, y muchas de otras partes, descienden de él.",
  "No defensible figure: published N* columns measure N excluding R rather than people who stop at N, and where subclades are resolved the residual is 0-1.2% and depends entirely on the marker panel, so any top-six list would rank test panels rather than populations.":
    "No hay cifra defendible: las columnas N* publicadas miden N sin contar R, no a las personas que quedan en N, y donde se resuelven los subclados el residuo es 0-1,2% y depende por completo del panel de marcadores, así que cualquier top seis ordenaría paneles de test, no poblaciones.",
  "A maternal lineage frequent in Siberia and inner Asia, and one of the founding lineages of the Americas.":
    "Un linaje materno frecuente en Siberia y Asia interior, y uno de los linajes fundadores de América.",
  "Every figure above about 35% is a small Indigenous-population sample rather than a country figure, and studies disagree sharply for the same populations (38.8% in one survey against 12.2% in another); some of the Argentine samples contain fewer than 25 people.":
    "Toda cifra por encima de un 35% es una muestra chica de población indígena, no una cifra de país, y los estudios discrepan fuerte para las mismas poblaciones (38,8% en un relevamiento contra 12,2% en otro); algunas de las muestras argentinas tienen menos de 25 personas.",
  "A maternal lineage common across East Asia and Siberia, and one of the founding lineages of the Americas.":
    "Un linaje materno común en Asia oriental y Siberia, y uno de los linajes fundadores de América.",
  "One of the few cases where a country-scale figure is defensible: Japan and South Korea both exceed 33% on pooled samples of about 1,300 each. The highest values still rest on 30-61 people, and in the Americas this is the separate D1 branch.":
    "Uno de los pocos casos en que una cifra a escala de país es defendible: Japón y Corea del Sur superan el 33% en muestras agrupadas de unas 1.300 personas cada una. Los valores más altos siguen apoyándose en 30-61 personas, y en América se trata de la rama D1, que es aparte.",
  "A large branch of N from which most European and many Asian and Oceanian maternal lineages descend.":
    "Una rama grande de N de la que descienden la mayoría de los linajes maternos europeos y muchos de Asia y Oceanía.",
  "No defensible figure: no survey publishes a per-country total for R, because its daughter lineages (H, V, HV, J, T, U, K, B, F, P) are what the field reports, and published R* columns mean three incompatible things across papers.":
    "No hay cifra defendible: ningún relevamiento publica un total por país para R, porque lo que el campo informa son sus linajes hijos (H, V, HV, J, T, U, K, B, F, P), y las columnas R* publicadas significan tres cosas incompatibles según el trabajo.",
  "A maternal lineage of northeast Asia and one of the founding lineages of the Americas, frequent in the Arctic and Mesoamerica.":
    "Un linaje materno del nordeste de Asia y uno de los linajes fundadores de América, frecuente en el Ártico y Mesoamérica.",
  "The highest values come from small Arctic and Indigenous-population samples, and published figures for the same population differ by nearly a factor of two (38% at 155 people against 73% at 15); eight pooled Mexican samples average about 49%.":
    "Los valores más altos vienen de muestras chicas del Ártico y de poblaciones indígenas, y las cifras publicadas para una misma población difieren por casi el doble (38% con 155 personas contra 73% con 15); ocho muestras mexicanas agrupadas promedian un 49%.",
  "An uncommon maternal lineage spread thinly across Europe and west Asia, nowhere above about 5%.":
    "Un linaje materno poco común, repartido de forma tenue por Europa y Asia occidental, en ningún lado por encima de un 5%.",
  "Because the lineage never exceeds about 5% anywhere, the ranking above moves on differences of three to five individuals and is not stable for samples under 200 people.":
    "Como el linaje nunca pasa de un 5% en ningún lado, el orden de arriba se mueve por diferencias de tres a cinco individuos y no es estable para muestras de menos de 200 personas.",
  "An uncommon maternal lineage found across eastern Europe, the Caucasus, west Asia and northern India.":
    "Un linaje materno poco común, presente en Europa oriental, el Cáucaso, Asia occidental y el norte de la India.",
  "The two highest values rest on five or six individuals; the only robust large-sample peaks are Hungary at about 4% and northwestern India at about 6%, and Georgia's W is almost all one subclade rather than diverse W.":
    "Los dos valores más altos se apoyan en cinco o seis individuos; los únicos picos robustos con muestras grandes son Hungría con un 4% y el noroeste de la India con un 6%, y el W de Georgia es casi todo un solo subclado, no W diverso.",
  "A scattered maternal lineage present at low frequency in west Asia, Europe and north Africa, with a separate branch in North America.":
    "Un linaje materno disperso, presente en frecuencia baja en Asia occidental, Europa y el norte de África, con una rama aparte en América del Norte.",
  "The world maximum comes from a sample of 45 people and its own authors attribute it to drift; American X (X2a, about 3% of Indigenous North American maternal lineages) is a different branch from Eurasian X, so reporting X without the branch is misleading across continents.":
    "El máximo mundial sale de una muestra de 45 personas y sus propios autores lo atribuyen a la deriva; el X americano (X2a, un 3% de los linajes maternos indígenas de América del Norte) es una rama distinta del X euroasiático, así que informar X sin la rama induce a error entre continentes.",
  "The branch of R that gave rise to the most common European maternal lineages, with its own older forms frequent in Arabia.":
    "La rama de R que dio origen a los linajes maternos más comunes de Europa, con formas propias más antiguas frecuentes en Arabia.",
  "These figures are for the older R0a branch rather than all of R0; the peak is an island population of about 60,000 people with strong drift, and older papers call this clade pre-HV using definitions that are not strictly interchangeable.":
    "Estas cifras son de la rama más antigua R0a, no de todo R0; el pico es una población insular de unas 60.000 personas con deriva fuerte, y los trabajos viejos llaman a este clado pre-HV con definiciones que no son estrictamente intercambiables.",
  "A large, old maternal lineage whose branches are spread from western Europe to India and north Africa.":
    "Un linaje materno grande y antiguo, con ramas repartidas desde Europa occidental hasta la India y el norte de África.",
  "U's branches have barely overlapping distributions (U5 in Europe, U6 in north Africa, U2i in India, U4 in the Volga-Ural region, U7 in Iran), so two populations with the same 30% U may share no lineage at all; famous high figures such as about 48% in northern Fennoscandian Indigenous samples are a single subclade, not diversity within U.":
    "Las ramas de U casi no se superponen en su distribución (U5 en Europa, U6 en el norte de África, U2i en la India, U4 en la región del Volga-Urales, U7 en Irán), así que dos poblaciones con el mismo 30% de U pueden no compartir ningún linaje; cifras altas famosas como un 48% en muestras indígenas del norte de Fenoscandia son un solo subclado, no diversidad dentro de U.",
  "The common ancestor of the J and T maternal lineages, both of which are widespread in Europe and west Asia.":
    "El ancestro común de los linajes maternos J y T, los dos muy extendidos en Europa y Asia occidental.",
  "Population surveys report J and T separately and almost never JT as a unit, so only one paper supplies a published figure; sums computed from published J and T columns reach 24-29% in Arabian and some European samples, but those are derived, not published.":
    "Los relevamientos poblacionales informan J y T por separado y casi nunca JT como unidad, así que solo un trabajo aporta una cifra publicada; las sumas calculadas a partir de columnas publicadas de J y T llegan a 24-29% en muestras arábigas y algunas europeas, pero son derivadas, no publicadas.",
  "A maternal lineage of East and Southeast Asia, most frequent in mainland Southeast Asia and Taiwan.":
    "Un linaje materno de Asia oriental y sudoriental, más frecuente en el sudeste asiático continental y Taiwán.",
  "Vietnam, with 609 sequenced mitochondrial genomes and about 25%, is the only roughly country-scale figure; the peaks come from samples of 23-51 people, the Siberian value is a published outlier resting on a single sample, and both published ages come from the same clock and largely the same authors.":
    "Vietnam, con 609 genomas mitocondriales secuenciados y un 25%, es la única cifra más o menos a escala de país; los picos vienen de muestras de 23-51 personas, el valor siberiano es un dato atípico publicado que se apoya en una sola muestra, y las dos antigüedades publicadas salen del mismo reloj y casi de los mismos autores.",
  "A maternal lineage of New Guinea, Australia and nearby islands, reflecting a very early settlement of the region.":
    "Un linaje materno de Nueva Guinea, Australia y las islas cercanas, que refleja un poblamiento muy temprano de la región.",
  "There is no national P frequency for any of these countries: P ranges from 0 to about 56% between neighbouring populations of the same country, most high figures rest on 18-120 people, and the Australian 44% comes from a sample of Aboriginal Australians, not a national sample.":
    "No hay frecuencia nacional de P para ninguno de estos países: P va de 0 a un 56% entre poblaciones vecinas del mismo país, la mayoría de las cifras altas se apoyan en 18-120 personas, y el 44% australiano viene de una muestra de australianos aborígenes, no de una muestra nacional.",
  "The branch that contains the two most common European maternal lineages, H and V, plus rarer forms in west Asia.":
    "La rama que contiene los dos linajes maternos más comunes de Europa, H y V, más formas más raras en Asia occidental.",
  "HV as a whole clade is published only regionally (about 50-54% in Europe, 28-33% in the Near East); the figures above are for the rarer HV* forms that are not H or V, and studies that read only the control region may be counting H as HV*.":
    "HV como clado entero se publica solo a nivel regional (un 50-54% en Europa, 28-33% en el Cercano Oriente); las cifras de arriba son de las formas HV* más raras, que no son H ni V, y los estudios que leen solo la región control pueden estar contando H como HV*.",
  "The most common maternal lineage in Europe, carried by roughly 40-45% of Europeans today.":
    "El linaje materno más común de Europa; hoy lo lleva alrededor del 40-45% de las personas europeas.",
  "This ranking is essentially noise, because almost every European sample sits between 37% and 49%; the informative contrasts are the low values, about 3-5% in northern Fennoscandian Indigenous samples and 10-12% in Arabia and South Asia.":
    "Este orden es básicamente ruido, porque casi toda muestra europea cae entre 37% y 49%; los contrastes informativos son los valores bajos: un 3-5% en muestras indígenas del norte de Fenoscandia y 10-12% en Arabia y el sur de Asia.",
  "A European maternal lineage, uncommon overall but very frequent in some northern Fennoscandian populations.":
    "Un linaje materno europeo, poco común en general pero muy frecuente en algunas poblaciones del norte de Fenoscandia.",
  "Read these as regional, not national: the national figures for Sweden, Norway, Finland and Spain are about 2-4%, while the northern Fennoscandian peaks come from samples as small as 50 people with confidence intervals 30 points wide, and one survey found no V at all in 24 of its 56 samples.":
    "Hay que leerlas como regionales, no nacionales: las cifras nacionales de Suecia, Noruega, Finlandia y España son de un 2-4%, mientras que los picos del norte de Fenoscandia vienen de muestras de hasta 50 personas con intervalos de confianza de 30 puntos de ancho, y un relevamiento no encontró nada de V en 24 de sus 56 muestras.",
  "A branch of U found across Europe, west Asia and north Africa, usually at a few percent of a population.":
    "Una rama de U presente en Europa, Asia occidental y el norte de África, por lo general en un pequeño porcentaje de la población.",
  "No published per-country table for K covering Europe and the Near East was found; against a regional background of 4-7%, K carries almost no country-level information, and the best-known high value, about 32% in one diaspora community, is a documented founder effect rather than a geographic signal.":
    "No se encontró una tabla por país para K que cubra Europa y el Cercano Oriente; contra un fondo regional de 4-7%, K casi no trae información a nivel de país, y el valor alto más conocido, un 32% en una comunidad de la diáspora, es un efecto fundador documentado y no una señal geográfica.",
  "A maternal lineage common in the Arabian Peninsula and present across Europe, with a secondary Atlantic peak.":
    "Un linaje materno común en la península arábiga y presente en toda Europa, con un pico secundario atlántico.",
  "J has two peaks of opposite geography, an Arabian one around 18-23% and an Atlantic-fringe one around 14-15%, so a high J reading on its own does not distinguish between them, and published ages for it disagree by a factor of 1.7 depending on method.":
    "J tiene dos picos de geografía opuesta, uno arábigo de alrededor del 18-23% y otro en la franja atlántica de alrededor del 14-15%, así que una lectura alta de J por sí sola no distingue entre los dos, y las antigüedades publicadas discrepan por un factor de 1,7 según el método.",
  "A maternal lineage spread evenly across Europe and the Near East, typically around a tenth of a population.":
    "Un linaje materno repartido de forma pareja por Europa y el Cercano Oriente, en general alrededor de un décimo de la población.",
  "T sits in a narrow 7-14% band across the whole of Europe and the Near East, so differences between the top entries are within sampling noise; the Balearic and Czech leads rest on 35 and 11 individuals, and the Caucasus figure is a sample pooled across three countries.":
    "T se mantiene en una banda angosta de 7-14% en toda Europa y el Cercano Oriente, así que las diferencias entre las primeras entradas están dentro del ruido de muestreo; los primeros puestos balear y checo se apoyan en 35 y 11 individuos, y la cifra del Cáucaso es una muestra agrupada de tres países.",
  "Andaman Islands samples":
    "muestras de las islas Andamán",
  "Tibetan Plateau samples":
    "muestras de la meseta tibetana",
  "Aboriginal Australian samples":
    "muestras de australianos aborígenes",
  "Siberian regional samples":
    "muestras regionales de Siberia",
  "North Caucasus regional samples":
    "muestras regionales del Cáucaso Norte",
  "Sardinia only":
    "solo Cerdeña",
  "Crete; mainland 18-20%":
    "Creta; continente 18-20%",
  "southern; northern Italy about 10%":
    "sur; norte de Italia un 10%",
  "regional samples":
    "muestras regionales",
  "northern and Siberian regional samples":
    "muestras regionales del norte y de Siberia",
  "central Siberian regional samples":
    "muestras regionales de Siberia central",
  "Indigenous-population samples":
    "muestras de población indígena",
  "strong regional structure":
    "fuerte estructura regional",
  "Wales":
    "Gales",
  "England, regional samples":
    "Inglaterra, muestras regionales",
  "southern African regional samples":
    "muestras regionales del África austral",
  "clinical cohort, not a random sample":
    "cohorte clínica, no una muestra aleatoria",
  "one carrier in one regional sample":
    "un portador en una muestra regional",
  "northwestern regional samples":
    "muestras regionales del noroeste",
  "Siberian and Far Eastern regional samples":
    "muestras regionales de Siberia y el Extremo Oriente",
  "Chukotka regional samples":
    "muestras regionales de Chukotka",
  "Scotland":
    "Escocia",
  "regional sample":
    "muestra regional",
  "one community sample of 45 people":
    "una muestra comunitaria de 45 personas",
  "Orkney":
    "Orcadas",
  "Socotra and eastern regional samples":
    "muestras regionales de Socotra y del este",
  "one isolated regional sample":
    "una muestra regional aislada",
  "Volga-Ural regional samples":
    "muestras regionales del Volga-Urales",
  "southern Siberian regional samples":
    "muestras regionales del sur de Siberia",
  "strong north-south gradient":
    "fuerte gradiente norte-sur",
  "one regional sample of 23 people":
    "una muestra regional de 23 personas",
  "western New Guinea samples only":
    "solo muestras del oeste de Nueva Guinea",
  "northern Indigenous-population samples":
    "muestras de población indígena del norte",
  "northern regional samples":
    "muestras regionales del norte",
  "Basque Country":
    "País Vasco",
  "one subclade only":
    "un solo subclado",
  "Balearic Islands; mainland 6-8%":
    "islas Baleares; continente 6-8%",
  "southern Caucasus pooled sample":
    "muestra agrupada del sur del Cáucaso",
  "sample of 83 people":
    "muestra de 83 personas",
  "A handful of human traits really do turn on one or two variants. Most do not. Chips carry different markers, so a trait may be unreadable; and the same trait can have different causes in different populations.":
    "Un puñado de rasgos humanos sí dependen de una o dos variantes. La mayoría no. Cada chip trae marcadores distintos, así que un rasgo puede quedar ilegible; y un mismo rasgo puede tener causas distintas en poblaciones distintas.",
  "Eye colour":
    "Color de ojos",
  "Lactase persistence (digesting milk as an adult)":
    "Persistencia de lactasa (digerir leche de adulta)",
  "Earwax type and underarm odour":
    "Tipo de cerumen y olor axilar",
  "Coriander / cilantro tasting soapy":
    "Que el cilantro sepa a jabón",
  "Smelling asparagus metabolites in urine":
    "Oler los espárragos en la orina",
  "Hair shape and thickness":
    "Forma y grosor del pelo",
  "Photic sneeze reflex (sneezing in bright light)":
    "Estornudo fótico (estornudar con luz fuerte)",
  "Early hair greying":
    "Canas tempranas",
  "Nose wing breadth":
    "Ancho de las alas de la nariz",
  "Nose protrusion":
    "Proyección de la nariz",
  "Eyebrow thickness":
    "Grosor de las cejas",
  "Synophrys (eyebrows meeting in the middle)":
    "Sinofridia (cejas unidas en el medio)",
  "Brown eyes":
    "Ojos marrones",
  "Usually brown, often intermediate (green or hazel); the least predictable genotype":
    "Casi siempre marrones, a veces intermedios (verdes o avellana); el genotipo menos predecible",
  "Blue or light eyes":
    "Ojos azules o claros",
  "Leans brown, but this marker is only a loose stand-in":
    "Tira a marrones, pero este marcador es apenas un reemplazo flojo",
  "Uninformative":
    "No informativo",
  "Leans blue or light, but this marker is only a loose stand-in":
    "Tira a azules o claros, pero este marcador es apenas un reemplazo flojo",
  "No European persistence allele; this variant alone cannot rule persistence out":
    "Sin el alelo europeo de persistencia; esta variante sola no descarta que la tengas",
  "Lactase persistent: can normally digest milk as an adult":
    "Con persistencia de lactasa: normalmente podés digerir leche de adulta",
  "Not carrying the East African -14010 persistence allele":
    "No llevás el alelo de persistencia africano oriental -14010",
  "Lactase persistent: carries the East African -14010 allele":
    "Con persistencia de lactasa: llevás el alelo africano oriental -14010",
  "Not carrying the -13915 persistence allele":
    "No llevás el alelo de persistencia -13915",
  "Lactase persistent: carries the -13915 allele":
    "Con persistencia de lactasa: llevás el alelo -13915",
  "Not carrying the -13907 persistence allele":
    "No llevás el alelo de persistencia -13907",
  "Lactase persistent: carries the -13907 allele":
    "Con persistencia de lactasa: llevás el alelo -13907",
  "Not carrying the -14009 persistence allele":
    "No llevás el alelo de persistencia -14009",
  "Probably lactase persistent: carries the -14009 allele, which has thinner evidence than the others":
    "Probablemente con persistencia de lactasa: llevás el alelo -14009, que tiene evidencia más fina que los otros",
  "Wet, sticky, yellow-brown earwax; produces the usual underarm odour":
    "Cerumen húmedo, pegajoso, amarillo-marrón; olor axilar habitual",
  "Wet earwax; produces the usual underarm odour":
    "Cerumen húmedo; olor axilar habitual",
  "Dry, flaky, grey earwax; little or no underarm odour":
    "Cerumen seco, escamoso, gris; poco o nada de olor axilar",
  "Probably wet earwax and the usual underarm odour":
    "Probablemente cerumen húmedo y olor axilar habitual",
  "Probably dry earwax and little or no underarm odour":
    "Probablemente cerumen seco y poco o nada de olor axilar",
  "Slightly more likely than average to say cilantro tastes soapy":
    "Un poco más propensa que el promedio a sentir el cilantro jabonoso",
  "Intermediate: a little less likely than CC":
    "Intermedio: algo menos propensa que CC",
  "Intermediate: a little less likely than AA":
    "Intermedio: algo menos propensa que AA",
  "Slightly less likely than average to say cilantro tastes soapy":
    "Un poco menos propensa que el promedio a sentir el cilantro jabonoso",
  "Least likely to smell it, though most people with this genotype still can: 43% could not":
    "La menos propensa a olerlo, aunque la mayoría con este genotipo sí puede: 43% no podía",
  "Usually able to smell it: 29% could not":
    "Normalmente podés olerlo: 29% no podía",
  "Usually able to smell it: 26% could not":
    "Normalmente podés olerlo: 26% no podía",
  "No EDAR straightening allele; this variant says nothing about your hair":
    "Sin el alelo EDAR de pelo lacio; esta variante no dice nada sobre tu pelo",
  "Shifted somewhat towards straighter, thicker hair":
    "Corrido algo hacia pelo más lacio y más grueso",
  "Shifted towards straighter, thicker hair":
    "Corrido hacia pelo más lacio y más grueso",
  "Less likely to sneeze in bright light: 27.6% of people with this genotype reported it":
    "Menos propensa a estornudar con luz fuerte: lo reportó el 27,6% de quienes tienen este genotipo",
  "About average: 32.1% reported it":
    "Cerca del promedio: lo reportó el 32,1%",
  "More likely to sneeze in bright light, but still a minority: 40.1% reported it":
    "Más propensa a estornudar con luz fuerte, pero sigue siendo minoría: lo reportó el 40,1%",
  "No greying-associated allele; this is the only genotype found in most of the world, so it carries no information for you":
    "Sin el alelo asociado a las canas; es el único genotipo presente en casi todo el mundo, así que no te aporta información",
  "Somewhat more likely to grey early":
    "Algo más propensa a encanecer temprano",
  "On average a very slightly broader nose wing":
    "En promedio, alas de la nariz apenas un poquito más anchas",
  "On average between the two homozygotes":
    "En promedio, entre los dos homocigotos",
  "On average a very slightly narrower nose wing":
    "En promedio, alas de la nariz apenas un poquito más angostas",
  "On average a very slightly more protruding nose":
    "En promedio, nariz que sobresale apenas un poquito más",
  "On average a very slightly less protruding nose":
    "En promedio, nariz que sobresale apenas un poquito menos",
  "On average very slightly thinner eyebrows":
    "En promedio, cejas apenas un poquito más finas",
  "On average very slightly thicker eyebrows":
    "En promedio, cejas apenas un poquito más gruesas",
  "On average very slightly more likely to have eyebrows that meet":
    "En promedio, apenas un poquito más probable que las cejas se junten",
  "On average very slightly less likely to have eyebrows that meet":
    "En promedio, apenas un poquito menos probable que las cejas se junten",
  "East African (Nilo-Saharan and Afro-Asiatic pastoralists of Tanzania and Kenya)":
    "Africana oriental (pastores nilo-saharianos y afroasiáticos de Tanzania y Kenia)",
  "Middle Eastern / Arabian Peninsula, and East African (Ethiopia, Beja of Sudan, Afro-Asiatic Kenyans)":
    "Mesoriental / Península Arábiga, y africana oriental (Etiopía, beja de Sudán, keniatas afroasiáticos)",
  "East African (Ethiopia, and the Beja of north-eastern Sudan; also Afro-Asiatic Kenyans)":
    "Africana oriental (Etiopía y los beja del noreste de Sudán; también keniatas afroasiáticos)",
  "East African (Ethiopia)":
    "Africana oriental (Etiopía)",
  "Eye colour is polygenic: this single variant dominates blue-versus-brown in Europeans but explains much less elsewhere, and green and hazel eyes depend on other genes it cannot see. The two proxies are fallbacks for files that lack rs12913832, and should never override it when it is present; rs1129038 is an exact stand-in in the populations where it could be measured (r-squared 1.000 in CEU and PEL), while rs1667394 at r-squared 0.685 in CEU will contradict the real genotype in a noticeable share of people.":
    "El color de ojos es poligénico: esta variante domina el azul contra marrón en europeos, pero explica mucho menos en el resto, y los ojos verdes y avellana dependen de otros genes que no ve. Los dos reemplazos son para archivos que no traen rs12913832 y nunca deben pisarlo cuando está; rs1129038 es un reemplazo exacto en las poblaciones donde se pudo medir (r cuadrado 1,000 en CEU y PEL), mientras que rs1667394, con r cuadrado 0,685 en CEU, va a contradecir al genotipo real en una porción apreciable de la gente.",
  "Lactase persistence arose independently more than once, so reading only the European variant tells everyone else 'non-persistent' and that is a wrong answer, not a cautious one: this is why four non-European causal variants sit alongside it and any one persistence allele at any one of them means persistent. The converse still does not hold - no persistence allele found is not proof of intolerance, because the file may simply not carry these sites and other causal variants are likely still unknown. Felt symptoms also depend on dose, gut flora and habit. rs182549 is a fallback for files missing rs4988235 and should never override it: its r-squared is 1.000 in CEU but 0.941 in PEL, so in admixed people the two can disagree.":
    "La persistencia de lactasa surgió de forma independiente más de una vez, así que leer solo la variante europea le dice 'sin persistencia' a todo el resto, y eso es una respuesta equivocada, no una cautelosa: por eso al lado hay cuatro variantes causales no europeas, y un solo alelo de persistencia en cualquiera de ellas alcanza. Lo inverso no vale: no encontrar ninguno no prueba intolerancia, porque el archivo puede simplemente no traer estos sitios y es probable que haya otras variantes causales todavía desconocidas. Los síntomas además dependen de la dosis, la flora intestinal y la costumbre. rs182549 es el suplente para archivos sin rs4988235 y nunca debe pisarlo: su r cuadrado es 1,000 en CEU pero 0,941 en PEL, así que en gente mezclada los dos pueden discrepar.",
  "A separate rare 27-bp deletion in ABCC11 also produces dry earwax, so a CC or CT result is not an absolute guarantee, and allele frequencies differ enormously by ancestry (the T allele is about 97% in Han Chinese and effectively absent in Yoruba). rs6500380 is a fallback only for files missing rs17822931, and it is the weakest of the proxies here: r-squared is 0.955 in CEU but 0.829 in CHB and 0.630 in PEL, so in Native American and admixed American ancestry it will disagree with the real genotype often enough that its calls are hedged rather than stated.":
    "Una deleción rara aparte, de 27 pares de bases en ABCC11, también produce cerumen seco, así que un resultado CC o CT no es garantía absoluta, y las frecuencias de los alelos difieren enormemente según la ascendencia (el alelo T ronda el 97% en han chinos y es prácticamente inexistente en yoruba). rs6500380 es suplente solo para archivos sin rs17822931, y es el más flojo de los reemplazos acá: su r cuadrado es 0,955 en CEU pero 0,829 en CHB y 0,630 en PEL, así que en ascendencia indígena americana y americana mezclada va a discrepar del genotipo real lo bastante seguido como para que sus lecturas se enuncien con reservas.",
  "This is a population-level nudge and not a personal verdict: liking cilantro is mostly cultural and experiential, the authors warned the signal could be a false positive, and the SNP sits in a cluster of eight olfactory receptor genes so the causal gene is unproven. Both proxies are fallbacks for files missing rs72921001; rs4758141 tracks it at r-squared 1.000 in CEU, YRI, CHB and PEL, while rs2741762 is 1.000 in CEU but only 0.068 in YRI and should not be used for African ancestry.":
    "Esto es un empujoncito a nivel poblacional, no un veredicto personal: que te guste el cilantro es sobre todo cultural y de experiencia, los autores advirtieron que la señal podía ser un falso positivo, y el marcador está en un grupo de ocho genes de receptores olfativos, así que el gen causal no está probado. Los dos reemplazos son para archivos sin rs72921001; rs4758141 lo sigue con r cuadrado 1,000 en CEU, YRI, CHB y PEL, mientras que rs2741762 da 1,000 en CEU pero apenas 0,068 en YRI y no debería usarse para ascendencia africana.",
  "The trait was self-reported from one survey question, so 'cannot smell' may partly mean 'never noticed', and prevalence varies wildly between studies: a later survey of 6,909 people found 58% of men and 62% of women could not smell it. rs4244176 is a fallback only for files missing rs4481887, its alleles map across (A to G, G to A), and its r-squared of 1.000 in CEU, CHB and PEL drops to 0.410 in YRI, so it should not be used for African ancestry.":
    "El rasgo se midió con una sola pregunta autoinformada, así que 'no lo huelo' puede significar en parte 'nunca lo noté', y la prevalencia varía muchísimo entre estudios: una encuesta posterior a 6.909 personas encontró que el 58% de los varones y el 62% de las mujeres no podían olerlo. rs4244176 es suplente solo para archivos sin rs4481887, sus alelos van cruzados (A con G, G con A), y su r cuadrado de 1,000 en CEU, CHB y PEL cae a 0,410 en YRI, así que no debería usarse para ascendencia africana.",
  "The paper publishes no per-SNP effect size or variance explained for hair shape, so the only honest figures are for the whole model; the direction here (derived G towards straighter hair) is read off the sign of the forest-plot coefficient together with the authors' 1-straight to 4-frizzy scale, not from a sentence in the paper. Three other loci (TCHH, PRSS53, GATA3) also reached significance and are not read here. The allele is absent in Europeans and West Africans and near-fixed in East Asians and Native Americans, so for many people this marker is simply uninformative rather than reassuring, and in the same cohort genetic ancestry alone accounted for 9.70% of hair-shape variance, almost as much as the genetics being modelled.":
    "El trabajo no publica efecto por marcador ni varianza explicada para la forma del pelo, así que las únicas cifras honestas son las del modelo completo; la dirección de acá (el alelo G derivado hacia pelo más lacio) se lee del signo del coeficiente junto con la escala de los autores, de 1 lacio a 4 crespo, y no de una frase del paper. Otros tres loci (TCHH, PRSS53, GATA3) también dieron significativos y no se leen acá. El alelo está ausente en europeos y africanos occidentales y casi fijado en asiáticos orientales e indígenas americanos, así que para mucha gente este marcador simplemente no informa, en vez de tranquilizar; y en la misma cohorte la ascendencia genética por sí sola explicó el 9,70% de la variación de la forma del pelo, casi tanto como la genética que se estaba modelando.",
  "Even the most-affected genotype leaves a clear majority of people not sneezing, so this shifts the odds and decides nothing. The trait came from a single self-report question ('Do you have a tendency to sneeze when exposed to bright sunlight?'), the paper reports no variance explained for it, and it publishes only a log score of 10.93 rather than a numeric P-value, so no P-value is quoted here. A second marker, rs11856995 near NR2F2, is left out: the authors class it as suggestive only, not significant across their 22 studies.":
    "Incluso el genotipo más afectado deja a una mayoría clara de gente sin estornudar, así que esto corre las probabilidades y no decide nada. El rasgo salió de una sola pregunta autoinformada ('¿tenés tendencia a estornudar cuando te da el sol fuerte?'), el trabajo no reporta varianza explicada, y publica solo un puntaje logarítmico de 10,93 en vez de un valor P numérico, así que acá no se cita ningún valor P. Queda afuera un segundo marcador, rs11856995, cerca de NR2F2: los autores lo clasifican apenas como sugestivo, no significativo, en sus 22 estudios.",
  "Age beats genetics here by a factor of three in the only study that has measured both, so this marker is a nudge on top of simply getting older, not a forecast. The paper publishes no per-SNP variance explained, and the direction (T towards more greying) is one of the few it states in words. The T allele is essentially confined to Europeans and absent from the African, East Asian and South Asian panels, so for most of the world the CC result means the marker cannot see anything rather than that early greying is unlikely. The cohort was 18-45, which is young for this trait.":
    "Acá la edad le gana a la genética por un factor de tres, según el único estudio que midió las dos cosas, así que este marcador es un empujoncito encima de simplemente ir cumpliendo años, no un pronóstico. El trabajo no publica varianza explicada por marcador, y la dirección (T hacia más canas) es una de las pocas que enuncia con palabras. El alelo T está esencialmente confinado a europeos y ausente de los paneles africano, asiático oriental y sudasiático, así que para casi todo el mundo el resultado CC significa que el marcador no puede ver nada, y no que encanecer temprano sea improbable. La cohorte tenía entre 18 y 45 años, que es joven para este rasgo.",
  "This does not let anyone reconstruct or identify a face: it is a population average, it accounts for well under 1% of how wide a nose is, and no combination of the variants in this study reached more than 2.28% for any single facial feature against heritabilities of 0.45 to 0.90. The direction given here is read off the sign of the published coefficient together with the paper's 0-narrow to 2-broad coding, not from a sentence in the paper, which states a direction in words only for EDAR. A second independent locus near PAX1 (rs927833) is also associated with this trait and is not read here. The authors note that their admixed cohort gave them extra power and that the same alleles would be harder to detect in un-admixed populations, and age, sex and BMI explained several times more of this trait than any variant did.":
    "Esto no le permite a nadie reconstruir ni identificar una cara: es un promedio poblacional, explica bastante menos del 1% de cuán ancha es una nariz, y ninguna combinación de las variantes de ese estudio superó el 2,28% para ningún rasgo facial, contra heredabilidades de 0,45 a 0,90. La dirección que damos acá se lee del signo del coeficiente publicado junto con la codificación del trabajo, de 0 angosta a 2 ancha, y no de una frase del paper, que solo enuncia dirección con palabras para EDAR. Un segundo locus independiente cerca de PAX1 (rs927833) también está asociado a este rasgo y no se lee acá. Los autores señalan que su cohorte mezclada les dio potencia extra y que los mismos alelos serían más difíciles de detectar en poblaciones no mezcladas; y la edad, el sexo y el índice de masa corporal explicaron varias veces más de este rasgo que cualquier variante.",
  "This does not let anyone reconstruct or identify a face: it accounts for about 1% of how far a nose projects, while age, sex and BMI together accounted for 17.72% of the same measurement, and heritability for the trait is 0.84 - almost all of it unaccounted for. The direction given here is read off the sign of the published coefficient, not from a sentence in the paper, and the paper never states the units of that coefficient, so no effect size in millimetres can honestly be quoted. The authors note their admixed cohort gave them extra power and that these alleles would be harder to detect in un-admixed populations.":
    "Esto no le permite a nadie reconstruir ni identificar una cara: explica alrededor del 1% de cuánto sobresale una nariz, mientras que la edad, el sexo y el índice de masa corporal juntos explicaron el 17,72% de esa misma medida, y la heredabilidad del rasgo es 0,84, o sea que casi todo queda sin explicar. La dirección que damos se lee del signo del coeficiente publicado, no de una frase del paper, y el trabajo nunca declara las unidades de ese coeficiente, así que no se puede citar honestamente ningún efecto en milímetros. Los autores señalan que su cohorte mezclada les dio potencia extra y que estos alelos serían más difíciles de detectar en poblaciones no mezcladas.",
  "This does not let anyone reconstruct or identify a face. No per-SNP effect size or variance explained is published for this trait, so the only honest figures are for the whole model, and the direction here is read off the sign of a forest-plot coefficient together with the paper's low-medium-high scale rather than from any sentence. The trait was scored on a three-point scale from photographs, and only in men, because most of the women interviewed had modified their eyebrows - so for women this has not actually been measured. The allele is nearly fixed in Europeans (99.5%), which means it distinguishes almost nobody of European ancestry.":
    "Esto no le permite a nadie reconstruir ni identificar una cara. No hay publicado efecto por marcador ni varianza explicada para este rasgo, así que las únicas cifras honestas son las del modelo completo, y la dirección de acá se lee del signo de un coeficiente de forest plot junto con la escala baja-media-alta del trabajo, y no de ninguna frase. El rasgo se puntuó en una escala de tres puntos a partir de fotos, y solo en varones, porque la mayoría de las mujeres entrevistadas se habían modificado las cejas: o sea que en mujeres esto directamente no se midió. El alelo está casi fijado en europeos (99,5%), lo que significa que no distingue a casi nadie de ascendencia europea.",
  "This does not let anyone reconstruct or identify a face. The gap between a heritability of 0.74 and a model that reaches 10.45% is the widest in the study, which is a plain statement that almost all of this trait is unaccounted for. No per-SNP figure is published and the direction is read off the sign of a forest-plot coefficient, not from a sentence. The trait was scored none/medium/high from photographs in men only. One caution about the marker itself: the paper's text names rs2395845 as the strongest signal in this region while its tables and figures use rs2218065 throughout, and rs2395845 appears nowhere in the tables with a P-value, so rs2218065 is used here as the only version of the association that is actually reported in full.":
    "Esto no le permite a nadie reconstruir ni identificar una cara. La brecha entre una heredabilidad de 0,74 y un modelo que llega al 10,45% es la más grande del estudio, lo que dice lisa y llanamente que casi todo este rasgo queda sin explicar. No hay cifra publicada por marcador y la dirección se lee del signo de un coeficiente de forest plot, no de una frase. El rasgo se puntuó como nada/media/alta a partir de fotos, solo en varones. Una advertencia sobre el marcador mismo: el texto del trabajo nombra rs2395845 como la señal más fuerte de esa región, mientras que sus tablas y figuras usan rs2218065 en todo, y rs2395845 no aparece en ninguna tabla con un valor P; por eso acá se usa rs2218065, que es la única versión de la asociación que está reportada completa.",
  'NO MARKER THIS TREE CARRIES': 'NINGÚN MARCADOR DE ESTE ÁRBOL',
  'rows read': 'renglones leídos',
  'LOCAL': 'LOCAL', 'KEPT': 'GUARDADA',
  'KEEP THIS READING IN THIS BROWSER': 'GUARDAR ESTA LECTURA EN ESTE NAVEGADOR',
  'DELETE WHAT IS KEPT': 'BORRAR LO GUARDADO',
  'KEPT IN THIS BROWSER. IT IS NOT UPLOADED, BUT ANYONE WHO CAN OPEN THIS BROWSER CAN READ IT. THE FILE ITSELF WAS NOT KEPT.':
    'GUARDADA EN ESTE NAVEGADOR. NO SE SUBE A NINGÚN LADO, PERO CUALQUIERA QUE PUEDA ABRIR ESTE NAVEGADOR LA PUEDE LEER. EL ARCHIVO EN SÍ NO SE GUARDÓ.',
  'THIS BROWSER WOULD NOT STORE IT (PRIVATE MODE, OR NO ROOM).': 'ESTE NAVEGADOR NO LA QUISO GUARDAR (MODO PRIVADO, O SIN ESPACIO).',
  'DELETED FROM THIS BROWSER.': 'BORRADA DE ESTE NAVEGADOR.',
  'A READING KEPT IN THIS BROWSER, PUT BACK ON SCREEN.': 'UNA LECTURA GUARDADA EN ESTE NAVEGADOR, PUESTA DE NUEVO EN PANTALLA.',
  'THE FILE WAS NOT KEPT: LOAD IT AGAIN TO RECOMPUTE.': 'EL ARCHIVO NO SE GUARDÓ: VOLVÉ A CARGARLO PARA RECALCULAR.',
  'NO Y CHROMOSOME IN THIS FILE': 'ESTE ARCHIVO NO TRAE CROMOSOMA Y',
  "The paternal line is read from a father's or a brother's file.": 'La línea paterna se lee del archivo de tu papá o de un hermano.',
  "This browser can't use the graphics acceleration the face detector needs. Turn on hardware acceleration in the browser's settings and reload, or try another browser.":
    'Este navegador no puede usar la aceleración gráfica que necesita el detector de caras. Activá la aceleración por hardware en la configuración del navegador y recargá, o probá con otro navegador.',
  'FACES IN THIS PHOTO. CHOOSE THE ONE THAT IS YOURS: THIS PAGE IS FOR YOUR OWN FACE.':
    'CARAS EN ESTA FOTO. ELEGÍ LA TUYA: ESTA PÁGINA ES PARA TU PROPIA CARA.',
  'FACE': 'CARA', 'CHOSEN. RUN THE MACHINE, THEN THIS COPY IS WIPED.': 'ELEGIDA. CORRÉ LA MÁQUINA Y DESPUÉS SE BORRA ESTA COPIA.',
  'NO FACE FOUND IN THAT PHOTO. TRY ANOTHER, IN GOOD LIGHT.': 'NO SE ENCONTRÓ NINGUNA CARA EN ESA FOTO. PROBÁ CON OTRA, CON BUENA LUZ.',
  'Choose which face to read': 'Elegí qué cara leer',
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
  'European, not split with confidence': 'Europea, sin desglose confiable',
  'Computed from your raw file in this browser. Europe is shown as one block: on this panel, putting all of it in the south or all of it in the northwest explains your genotypes about equally well, so naming one would be a guess. A region is kept only when the genotypes fit worse without it. The number is the middle of an 80% bootstrap interval, not a vendor percentage.':
    'Calculado desde tu archivo crudo en este navegador. Europa se muestra como un solo bloque: con este panel, poner todo en el sur o todo en el noroeste explica tus genotipos casi igual de bien, así que nombrar uno sería adivinar. Una región queda solo cuando los genotipos ajustan peor sin ella. El número es el medio de un intervalo bootstrap del 80%, no un porcentaje del proveedor.',
  'Computed from your raw file in this browser. Europe is three broad groups, northwest, south and east, not countries. A region is kept only when the genotypes fit worse without it. The number is the middle of an 80% bootstrap interval, not a vendor percentage.':
    'Calculado desde tu archivo crudo en este navegador. Europa son tres grupos amplios, noroeste, sur y este, no países. Una región queda solo cuando los genotipos ajustan peor sin ella. El número es el medio de un intervalo bootstrap del 80%, no un porcentaje del proveedor.',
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
  'It is a supervised admixture projection on a few hundred ancestry SNPs. Intervals are an 80% bootstrap over those SNPs. Europe is three broad groups, northwest, south and east, not countries. Paternal and maternal haplogroups are coarse, and stop at the defining marker the chip actually carries. Indigenous American is one broad region. That reference and the Oceanian one are small public samples, so their frequencies are shrunk off 0 and 1, and a region is kept only when the genotypes fit worse without it. A shared East-Eurasian signal is not reported as Oceania unless the markers that distinguish Oceania support it.':
    'Es una proyección de mezcla supervisada sobre unos cientos de SNPs de ancestría. Los intervalos son un bootstrap del 80% sobre esos SNPs. Europa son tres grupos amplios, noroeste, sur y este, no países. Los haplogrupos paterno y materno son gruesos, y se detienen en el marcador definidor que el chip realmente trae. Indígena americana es una sola región amplia. Esa referencia y la oceánica son muestras públicas chicas, así que sus frecuencias se alejan del 0 y del 1, y una región queda solo cuando los genotipos ajustan peor sin ella. Una señal compartida del este de Eurasia no se informa como Oceanía salvo que la sostengan los marcadores que distinguen a Oceanía.',
  'Supervised admixture on published ancestry SNPs, using public aggregate frequencies. Computed in the browser from your file.':
    'Mezcla supervisada sobre SNPs de ancestría publicados, con frecuencias agregadas públicas. Se calcula en el navegador a partir de tu archivo.',
  'CLEAR': 'BORRAR',
  'Paste a vendor summary, or load your own raw genotype file. Either one is read only in this browser: never uploaded, never stored.':
    'Pegá un resumen del proveedor, o cargá tu archivo de genotipo crudo. Las dos cosas se leen solo en este navegador: no se suben y no se guardan.',
  'MAP // YOUR DNA SUMMARY BY BROAD REGION': 'MAPA // TU RESUMEN DE ADN POR REGIÓN AMPLIA',
  'Map source': 'Fuente del mapa',
  'Map zoom': 'Zoom del mapa',
  'Zoom in': 'Acercar',
  'Zoom out': 'Alejar',
  'WORLD': 'MUNDO',
  'SCROLL OR PINCH TO ZOOM · DRAG TO MOVE': 'RUEDA O PELLIZCO PARA HACER ZOOM · ARRASTRÁ PARA MOVER',
  'Each region from the raw file. Untick one to take it off the map. Map data: Natural Earth (public domain).':
    'Cada región del archivo crudo. Destildá una para sacarla del mapa. Datos del mapa: Natural Earth (dominio público).',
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
  'A face, whether from the camera or from one photo, and a raw genotype file never leave the browser and are never stored.':
    'Una cara, venga de la cámara o de una foto, y un archivo de genotipo crudo nunca salen del navegador y nunca se guardan.',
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
  'Two different things. An ancestry estimate reads the': 'Dos cosas distintas. Una estimación de ascendencia lee el',
  'genotype': 'genotipo',
  ', averaged over the whole genome. A face is a': ', promediado sobre todo el genoma. Una cara es un',
  'phenotype': 'fenotipo',
  ': the outcome of a small, selected slice of that genome, plus age, sun, weight, health and chance. Selling one as the other is the trick.':
    ': el resultado de una porción chica y seleccionada de ese genoma, más la edad, el sol, el peso, la salud y el azar. Vender uno como si fuera el otro es el truco.',
  'WHAT ELSE SHAPES A FACE': 'QUÉ MÁS MOLDEA UNA CARA',
  'A phenotype is not only genetic. Age, sun, weight, illness, surgery, light and the camera all move it. The machine reads them too, and calls the result ancestry.':
    'Un fenotipo no es solo genético. La edad, el sol, el peso, una enfermedad, una cirugía, la luz y la cámara lo mueven. La máquina también lee eso, y al resultado le dice ascendencia.',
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
    'WACV 2021. Licencia CC BY 4,0. Las categorías de FairFace son etiquetas percibidas, usadas acá para medir sus límites.',
  'THIS PAGE': 'ESTA PÁGINA',
  'No cookies, no analytics, no third-party requests. Portfolio project. Not a genetic test, not medical advice.':
    'Sin cookies, sin analíticas, sin pedidos a terceros. Proyecto de portfolio. No es un test genético ni un consejo médico.',
  'CRISOL // A SEVERE TEST // A TRIAL BY APPEARANCES': 'CRISOL // UNA PRUEBA SEVERA // UN JUICIO POR LAS APARIENCIAS',
  // "distance to": the proximity exhibit (src/dna/raw/cohorts.js)
  'DISTANCE TO // REFERENCE COHORTS': 'DISTANCIA A // COHORTES DE REFERENCIA',
  'ONE COHORT, AND NOTHING ELSE CLOSE': 'UNA SOLA COHORTE, Y NINGUNA OTRA CERCA',
  'THIS IS THE ANSWER THE APPS PRINT. MEASURED ON 2,504 PEOPLE IT IS THE WRONG COHORT 15% OF THE TIME, AND 39% OF THE TIME FOR PEOPLE OF MIXED ANCESTRY, WHICH IS WHEN IT LOOKS MOST CERTAIN.':
    'ESTA ES LA RESPUESTA QUE IMPRIMEN LAS APPS. MEDIDA SOBRE 2.504 PERSONAS, LA COHORTE ESTÁ EQUIVOCADA EL 15% DE LAS VECES, Y EL 39% EN PERSONAS DE ASCENDENCIA MEZCLADA, QUE ES JUSTO CUANDO SE VE MÁS SEGURA.',
  'COHORTS TIED': 'COHORTES EMPATADAS',
  'THE GENOTYPES DO NOT SEPARATE THESE, SO A LIST THAT PUT ONE FIRST WOULD BE INVENTING THE ORDER. THEY ARE THE REFERENCE GROUPS WHOSE FREQUENCIES FIT YOUR MARKERS EQUALLY WELL, WHICH IS NOT THE SAME THING AS WHERE YOUR FAMILY IS FROM.':
    'LOS GENOTIPOS NO LAS SEPARAN, ASÍ QUE UNA LISTA QUE PUSIERA UNA PRIMERA ESTARÍA INVENTANDO EL ORDEN. SON LOS GRUPOS DE REFERENCIA CUYAS FRECUENCIAS SE AJUSTAN IGUAL DE BIEN A TUS MARCADORES, QUE NO ES LO MISMO QUE DE DÓNDE ES TU FAMILIA.',
  'FIRST IN': 'PRIMERA EN',
  'OF RESAMPLES': 'DE LOS REMUESTREOS',
  'ONE NAMED': 'UNA NOMBRADA',
  'TIED': 'EMPATADAS',
  'Alphabetical. Inside the band there is no first place.': 'Orden alfabético. Dentro de la banda no hay un primer puesto.',
  'Resampling the markers, the leader changes:': 'Al remuestrear los marcadores, la puntera cambia:',
  'FURTHER AWAY': 'MÁS LEJOS',
  'EVIDENCE AGAINST, IN NATS': 'EVIDENCIA EN CONTRA, EN NATS',
  'MARKERS USED': 'MARCADORES USADOS',
  'A COHORT IS A GROUP OF PEOPLE RECRUITED TOGETHER, LIKE "GUJARATI INDIAN IN HOUSTON": IT IS NOT A PLACE OF ORIGIN, AND DISTANCE TO IT IS NOT ANCESTRY. ON 2,504 PEOPLE THIS TABLE NAMES A SINGLE COHORT FOR ONLY A THIRD OF THEM, AND NEARLY EVERY MISTAKE IT MAKES STAYS INSIDE THE RIGHT CONTINENTAL GROUP. REFERENCE: 1000 GENOMES PHASE 3, AGGREGATE FREQUENCIES.':
    'UNA COHORTE ES UN GRUPO DE PERSONAS RECLUTADAS JUNTAS, COMO "INDIOS GUJARATI EN HOUSTON": NO ES UN LUGAR DE ORIGEN, Y LA DISTANCIA A ELLA NO ES ASCENDENCIA. SOBRE 2.504 PERSONAS, ESTA TABLA NOMBRA UNA SOLA COHORTE PARA APENAS UN TERCIO, Y CASI TODOS SUS ERRORES SE QUEDAN DENTRO DEL GRUPO CONTINENTAL CORRECTO. REFERENCIA: 1000 GENOMES FASE 3, FRECUENCIAS AGREGADAS.',

  // 1000 Genomes cohort labels: recruitment groups, not places of origin
  'African-Caribbean in Barbados': 'Afrocaribeños en Barbados',
  'African ancestry in the south-west US': 'Ascendencia africana en el suroeste de EE.UU.',
  'Bengali in Bangladesh': 'Bengalíes en Bangladesh',
  'Chinese Dai in Xishuangbanna': 'Dai chinos en Xishuangbanna',
  'Utah residents of northern and western European ancestry': 'Residentes de Utah con ascendencia del norte y oeste de Europa',
  'Han Chinese in Beijing': 'Han chinos en Pekín',
  'Southern Han Chinese': 'Han chinos del sur',
  'Colombian in Medellín': 'Colombianos en Medellín',
  'Esan in Nigeria': 'Esan en Nigeria',
  'Finnish in Finland': 'Finlandeses en Finlandia',
  'British in England and Scotland': 'Británicos en Inglaterra y Escocia',
  'Gujarati Indian in Houston': 'Indios gujarati en Houston',
  'Gambian in the Western Division': 'Gambianos en la División Occidental',
  'Iberian in Spain': 'Ibéricos en España',
  'Indian Telugu in the UK': 'Telugu indios en el Reino Unido',
  'Japanese in Tokyo': 'Japoneses en Tokio',
  'Kinh in Ho Chi Minh City': 'Kinh en Ciudad Ho Chi Minh',
  'Luhya in Webuye, Kenya': 'Luhya en Webuye, Kenia',
  'Mende in Sierra Leone': 'Mende en Sierra Leona',
  'Mexican ancestry in Los Angeles': 'Ascendencia mexicana en Los Ángeles',
  'Peruvian in Lima': 'Peruanos en Lima',
  'Punjabi in Lahore': 'Punyabíes en Lahore',
  'Puerto Rican in Puerto Rico': 'Puertorriqueños en Puerto Rico',
  'Sri Lankan Tamil in the UK': 'Tamiles de Sri Lanka en el Reino Unido',
  'Tuscan in Italy': 'Toscanos en Italia',
  'Yoruba in Ibadan': 'Yoruba en Ibadán',
};
