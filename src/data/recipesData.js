export const CATEGORIES = [
  { id: 'todos', label: 'Todas las Recetas', icon: 'Sparkles', count: 0 },
  { id: 'clasicos', label: 'Clásicos de Cafetería', icon: 'Coffee', count: 0 },
  { id: 'filtrados', label: 'Filtrados y Cafeteras Manuales', icon: 'Flame', count: 0 },
  { id: 'frios', label: 'Cafés Fríos & Iced', icon: 'Sun', count: 0 },
  { id: 'especiales', label: 'Especiales & De Autor', icon: 'Wand2', count: 0 },
  { id: 'salud', label: 'Salud & Alternativos', icon: 'HeartPulse', count: 0 },
  { id: 'favoritos', label: 'Mis Guardados', icon: 'Bookmark', count: 0 },
];

export const RECIPES_DATA = [
  {
    id: 'espresso-perfecto',
    name: 'Espresso Perfecto (Doble / Doppio)',
    category: 'clasicos',
    categoryName: 'Clásicos de Cafetería',
    origin: 'Italia (Milán)',
    difficulty: 'Intermedio',
    time: '25-30 seg',
    timeMinutes: 1,
    grindSize: 'Fina (Fine Espresso)',
    ratio: '1:2',
    coffeeGrams: 18,
    waterMl: 36,
    temp: '92°C - 94°C',
    flavorNotes: ['Cuerpo denso', 'Crema avellana', 'Notas de cacao', 'Acidez brillante'],
    tags: ['espresso', 'intenso', 'crema', 'doppio', 'clasico', 'base', 'rapido'],
    image: 'https://images.unsplash.com/photo-1615174111727-b165bfe654a3?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'La piedra angular del café moderno: una extracción corta y concentrada a 9 bares de presión con una crema dorada impecable.',
    longDesc: 'El espresso es el corazón de la cultura del café. Creado a principios del siglo XX en Italia, utiliza alta presión (9 bares) y agua caliente a punto exacto para extraer los aceites aromáticos solubles del grano en menos de 30 segundos.',
    ingredients: [
      { item: 'Café de especialidad en grano (tueste medio-oscuro)', amount: '18g', baseQty: 18, unit: 'g' },
      { item: 'Agua filtrada a 93°C', amount: '36g (extracción líquida)', baseQty: 36, unit: 'ml' }
    ],
    steps: [
      'Pesa 18g de granos de café y muélelos con precisión fina en tu molino de muelas.',
      'Distribuye de manera uniforme la molienda dentro del portafiltro doble usando un WDT (distribuidor de agujas).',
      'Aplica un apisonado (tamping) nivelado con una presión uniforme de unos 12-15 kg.',
      'Purga el grupo de tu máquina durante 2 segundos para estabilizar la temperatura del agua.',
      'Coloca la taza sobre una báscula con cronómetro, encaja el portafiltro y arranca la extracción de inmediato.',
      'Detén la extracción cuando alcances 36g de líquido en la taza, lo cual debe ocurrir idealmente entre el segundo 25 y 30.'
    ],
    baristaTip: 'Si tu espresso tarda menos de 20 segundos, la molienda está muy gruesa (subextracción, sabe agrio). Si tarda más de 35 segundos, está demasiado fina (sobreextracción, sabe amargo astringente).',
    source: 'Estándares SCA (Specialty Coffee Association)'
  },
  {
    id: 'flat-white',
    name: 'Flat White Australiano',
    category: 'clasicos',
    categoryName: 'Clásicos de Cafetería',
    origin: 'Australia / Nueva Zelanda',
    difficulty: 'Intermedio',
    time: '3 min',
    timeMinutes: 3,
    grindSize: 'Fina',
    ratio: '1:2 (espresso) + 120ml microespuma',
    coffeeGrams: 18,
    waterMl: 36,
    milkMl: 120,
    temp: '60°C - 65°C (leche)',
    flavorNotes: ['Sedoso', 'Equilibrado', 'Dulzura láctea natural', 'Intensidad media-alta'],
    tags: ['leche', 'microespuma', 'flat white', 'espresso', 'australia', 'latte art'],
    image: 'https://images.unsplash.com/photo-1612509590595-785e974ed690?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Doble shot de espresso corto bañado con una microespuma aterciopelada de textura similar a la pintura húmeda.',
    longDesc: 'Nacido en las cafeterías de Melbourne y Wellington durante los años 80, el Flat White destaca por tener una proporción de café más pronunciada que un Latte y una capa de espuma mucho más fina y brillante que la del Cappuccino tradicional.',
    ingredients: [
      { item: 'Doble shot de espresso (o ristretto doble)', amount: '36ml', baseQty: 36, unit: 'ml' },
      { item: 'Leche entera fresca (o avena para baristas)', amount: '120ml', baseQty: 120, unit: 'ml' }
    ],
    steps: [
      'Extrae un espresso doble (36g) en una taza de cerámica precalentada de 160ml (5.5 oz).',
      'Vierte 120ml de leche fría en la jarra metálica hasta justo debajo del inicio del pico.',
      'Coloca la lanceta de vapor a 1cm bajo la superficie de la leche con un ligero ángulo para crear un remolino en espiral.',
      'Añade un toque sutil de aire durante los primeros 3 segundos ("sshh-sshh") y luego sumerge la lanceta para homogeneizar la microespuma hasta 62°C.',
      'Golpea suavemente la base de la jarra sobre la mesa y gírala para obtener una superficie reflectante tipo pintura líquida.',
      'Vierte con un hilo constante en el centro del espresso y finaliza decorando con un arte latte delicado.'
    ],
    baristaTip: 'No sobrecalientes la leche por encima de 68°C, o las proteínas se desnaturalizarán perdiendo el dulzor natural y el brillo sedoso.',
    source: 'Melbourne Coffee Heritage Archive'
  },
  {
    id: 'cappuccino-italiano',
    name: 'Cappuccino Italiano Tradicional',
    category: 'clasicos',
    categoryName: 'Clásicos de Cafetería',
    origin: 'Italia',
    difficulty: 'Intermedio',
    time: '3 min',
    timeMinutes: 3,
    grindSize: 'Fina',
    ratio: '1/3 Espresso + 1/3 Leche tibia + 1/3 Espuma densa',
    coffeeGrams: 16,
    waterMl: 30,
    milkMl: 100,
    temp: '65°C',
    flavorNotes: ['Espuma aireada', 'Toques tostados', 'Chocolate con leche'],
    tags: ['cappuccino', 'clasico', 'espuma densa', 'desayuno', 'leche', 'italia'],
    image: 'https://images.unsplash.com/photo-1570784332176-fdd73da66f03?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'La armonía perfecta en tres tercios iguales: espresso caliente, leche caliente y una corona esponjosa de espuma cremosa.',
    longDesc: 'Bautizado en honor al color de los hábitos de los frailes capuchinos en Italia, esta receta histórica combina la fuerza del café tostado con la delicadeza de una espuma espesa que retiene el calor y los aromas.',
    ingredients: [
      { item: 'Espresso simple o doble', amount: '30ml', baseQty: 30, unit: 'ml' },
      { item: 'Leche entera', amount: '100ml', baseQty: 100, unit: 'ml' },
      { item: 'Cacao en polvo puro (opcional)', amount: '1 pizca', baseQty: 1, unit: 'pizca' }
    ],
    steps: [
      'Extrae un espresso de 30ml directamente en una taza baja y ancha de 180ml.',
      'Texturiza la leche inyectando más aire de lo habitual para conseguir volumen y una espuma acolchada pero homogénea.',
      'Deja reposar la jarra unos segundos para que la espuma más densa ascienda naturalmente a la parte superior.',
      'Vierte con cuidado inclinando la taza para que la leche se mezcle primero y luego deslice la densa corona blanca sobre el centro.',
      'Opcionalmente, espolvorea con un velo de cacao fino sin azúcar.'
    ],
    baristaTip: 'En Italia nunca se pide un cappuccino después de las 11:00 AM porque consideran que la leche caliente dificulta la digestión del almuerzo.',
    source: 'Istituto Nazionale Espresso Italiano'
  },
  {
    id: 'chemex-golden-cup',
    name: 'Chemex Golden Cup (Método Gotero)',
    category: 'filtrados',
    categoryName: 'Filtrados y Cafeteras Manuales',
    origin: 'Alemania / Estados Unidos (Dr. Peter Schlumbohm)',
    difficulty: 'Fácil',
    time: '4 - 5 min',
    timeMinutes: 5,
    grindSize: 'Media-Gruesa (Sal Kosher)',
    ratio: '1:16 (30g café -> 500g agua)',
    coffeeGrams: 30,
    waterMl: 500,
    temp: '94°C',
    flavorNotes: ['Claridad cristalina', 'Notas florales', 'Cero amargor', 'Cuerpo liviano tipo té'],
    tags: ['chemex', 'filtrado', 'puro', 'claridad', 'elegante', 'pour over'],
    image: 'https://images.unsplash.com/photo-1771736385651-c071580a9d78?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'La taza más limpia y transparente del mundo gracias a sus filtros de papel un 30% más gruesos y su jarra cónica de borosilicato.',
    longDesc: 'Diseñada por un químico en 1941 y exhibida en el MoMA de Nueva York, la Chemex remueve aceites pesados y micropartículas produciendo un café limpio, aromático y sumamente balanceado.',
    ingredients: [
      { item: 'Café de especialidad de origen único (tueste ligero o medio)', amount: '30g', baseQty: 30, unit: 'g' },
      { item: 'Agua purificada a 94°C', amount: '500g', baseQty: 500, unit: 'ml' }
    ],
    steps: [
      'Despliega el filtro grueso Chemex con la triple capa orientada hacia el pico vertedor.',
      'Enjuaga el filtro con 200ml de agua caliente para eliminar sabor a papel y calentar el cristal; luego descarta ese agua.',
      'Vierte los 30g de café con molienda media-gruesa y nivela la cama agitando suavemente la cafetera.',
      'Pre-infusión (Bloom): Vierte 60g de agua en círculos suaves y espera 45 segundos para que libere dióxido de carbono.',
      'Primer vertido: Vierte en círculos concéntricos desde el centro hacia afuera hasta llegar a 250g.',
      'Segundo vertido: A los 2 minutos, continúa vertiendo hasta completar los 500g de agua.',
      'Deja que termine el goteo total entre el minuto 4:00 y 4:30. Retira el filtro y oxigena la jarra girándola suavemente.'
    ],
    baristaTip: 'Nunca viertas el agua directamente sobre las paredes del papel, siempre sobre la cama de café para evitar que el agua canalice sin extraer.',
    source: 'Chemex Official Brewing Handbook'
  },
  {
    id: 'v60-kasuya-46',
    name: 'Hario V60 (Método 4:6 de Tetsu Kasuya)',
    category: 'filtrados',
    categoryName: 'Filtrados y Cafeteras Manuales',
    origin: 'Japón (Hario & Campeón Mundial 2016)',
    difficulty: 'Avanzado',
    time: '3:30 min',
    timeMinutes: 4,
    grindSize: 'Media-Gruesa',
    ratio: '1:15 (20g café -> 300g agua)',
    coffeeGrams: 20,
    waterMl: 300,
    temp: '91°C - 93°C',
    flavorNotes: ['Acidez jugosa', 'Dulzura brillante', 'Notas frutales nítidas', 'Complejidad floral'],
    tags: ['v60', 'hario', 'japon', 'campeon', 'kasuya', 'filtrado', 'artesanal'],
    image: 'https://images.unsplash.com/photo-1522992319-0365e5f11656?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'La técnica que ganó el World Brewers Cup: los primeros dos vertidos ajustan el balance dulce/ácido, y los últimos tres controlan la fuerza.',
    longDesc: 'El método 4:6 divide el total de agua en dos fases: el 40% inicial (120g en dos tandas) determina el perfil de acidez y dulzor, mientras que el 60% restante (180g en tres tandas iguales) define la intensidad del cuerpo.',
    ingredients: [
      { item: 'Café de especialidad tueste claro (Etíope o Colombiano)', amount: '20g', baseQty: 20, unit: 'g' },
      { item: 'Agua mineral a 92°C', amount: '300g', baseQty: 300, unit: 'ml' }
    ],
    steps: [
      'Dobla el filtro V60, colócalo en el cono y enjuágalo bien con agua tibia. Desecha el agua.',
      'Añade 20g de café molido grueso y abre un pequeño cráter en el centro.',
      'Vertido 1 (0:00): Vierte 50g de agua en espiral. Espera 45 segundos.',
      'Vertido 2 (0:45): Vierte 70g adicionales (acumulado 120g). Espera hasta el minuto 1:30 a que drene.',
      'Vertido 3 (1:30): Vierte 60g (acumulado 180g).',
      'Vertido 4 (2:15): Vierte 60g (acumulado 240g).',
      'Vertido 5 (3:00): Vierte los últimos 60g (acumulado 300g). Drenaje final sobre los 3:30.'
    ],
    baristaTip: 'Para más dulzura, haz el primer vertido de 50g y el segundo de 70g. Si prefieres acidez viva, inviértelo: 70g primero y 50g después.',
    source: 'World Brewers Cup Champion Notes'
  },
  {
    id: 'prensa-francesa-hoffmann',
    name: 'Prensa Francesa (Método Supremo James Hoffmann)',
    category: 'filtrados',
    categoryName: 'Filtrados y Cafeteras Manuales',
    origin: 'Francia / Reino Unido',
    difficulty: 'Fácil',
    time: '10 min',
    timeMinutes: 10,
    grindSize: 'Media (no tan gruesa)',
    ratio: '1:16.6 (30g café -> 500g agua hirviendo)',
    coffeeGrams: 30,
    waterMl: 500,
    temp: '98°C - 100°C',
    flavorNotes: ['Cuerpo completo y oleoso', 'Sabor profundo', 'Sin lodo ni posos'],
    tags: ['prensa francesa', 'french press', 'hoffmann', 'infusion', 'inmersion', 'facil'],
    image: 'https://images.unsplash.com/photo-1587955245893-389f2215c6eb?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Adiós a los posos terrosos: una técnica de infusión por inmersión sin bajar el émbolo hasta el fondo para máxima limpieza.',
    longDesc: 'El gurú mundial del café James Hoffmann revolucionó este método clásico demostrando que dejar decantar el café y remover la costra produce una taza con todo el cuerpo oleoso de la inmersión pero con una limpieza impensable.',
    ingredients: [
      { item: 'Café en grano tueste medio', amount: '30g', baseQty: 30, unit: 'g' },
      { item: 'Agua recién hervida', amount: '500g', baseQty: 500, unit: 'ml' }
    ],
    steps: [
      'Muele 30g de café a un tamaño medio (similar a arena de playa) y colócalo en la jarra de la prensa francesa.',
      'Vierte los 500g de agua hirviendo vigorosamente para asegurar que todas las partículas se saturen.',
      'Deja reposar sin tapar durante 4 minutos exactos.',
      'Al minuto 4, usa una cuchara para romper la costra superficial que flota en la parte superior; notarás que la mayoría del café cae al fondo.',
      'Con dos cucharas, retira suavemente la espuma blanca y restos flotantes de la superficie.',
      'Deja reposar otros 5 minutos sin tocar. La gravedad hará decantar los posos al fondo.',
      'Coloca la tapa con el filtro metálico apenas sumergido en la superficie para servir (¡no empujes el émbolo al fondo!). Vierte despacio.'
    ],
    baristaTip: 'No empujar el émbolo al fondo evita agitar las partículas finas sedimentadas, evitando ese amargor astringente característico.',
    source: 'The Ultimate French Press Technique (James Hoffmann)'
  },
  {
    id: 'aeropress-invertido',
    name: 'AeroPress Invertida de Campeonato',
    category: 'filtrados',
    categoryName: 'Filtrados y Cafeteras Manuales',
    origin: 'Estados Unidos (Alan Adler)',
    difficulty: 'Fácil',
    time: '2 min',
    timeMinutes: 2,
    grindSize: 'Media-Fina',
    ratio: '1:14 (15g café -> 210g agua)',
    coffeeGrams: 15,
    waterMl: 210,
    temp: '85°C',
    flavorNotes: ['Intensidad limpia', 'Notas a caramelo dulce', 'Acidez jugosa'],
    tags: ['aeropress', 'campeonato', 'viaje', 'invertido', 'rapido', 'creativo'],
    image: 'https://images.unsplash.com/photo-1759259639356-7c6e74eed1ec?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'El método portátil favorito de baristas y viajeros: versatilidad extrema usando presión de aire manual y método al revés.',
    longDesc: 'Inventado por el creador del frisbee Aerobie, la AeroPress combina inmersión total con filtrado a presión de émbolo. La técnica invertida evita que el agua gotee antes de tiempo, logrando una extracción uniforme y redonda.',
    ingredients: [
      { item: 'Café molido medio-fino', amount: '15g', baseQty: 15, unit: 'g' },
      { item: 'Agua a 85°C', amount: '210g', baseQty: 210, unit: 'ml' },
      { item: 'Filtro de papel AeroPress pre-enjuagado', amount: '1 unidad', baseQty: 1, unit: 'unidad' }
    ],
    steps: [
      'Coloca el émbolo de la AeroPress de modo invertido (con la apertura hacia arriba) en la posición de número 4.',
      'Añade los 15g de café molido dentro del cilindro.',
      'Inicia el cronómetro y vierte 100g de agua a 85°C en 15 segundos.',
      'Revuelve con la paleta 10 veces de forma suave.',
      'Vierte los 110g de agua restantes hasta alcanzar 210g totales.',
      'Enrosca la tapa con el filtro enjuagado, purga suavemente el aire residual hacia arriba.',
      'Al minuto 1:30, voltea la AeroPress con firmeza sobre tu taza y presiona el émbolo lentamente durante 30 segundos hasta escuchar un silbido sutil.'
    ],
    baristaTip: 'Detén la presión en cuanto escuches el silbido de aire ("hiss"), ya que los últimos mililitros contienen los aceites más amargos y astringentes.',
    source: 'World AeroPress Championship Archives'
  },
  {
    id: 'moka-italiana',
    name: 'Cafetera Moka Italiana (El Secreto Cremoso Bialetti)',
    category: 'filtrados',
    categoryName: 'Filtrados y Cafeteras Manuales',
    origin: 'Italia (Alfonso Bialetti, 1933)',
    difficulty: 'Fácil',
    time: '5 min',
    timeMinutes: 5,
    grindSize: 'Media-Fina (ligeramente más gruesa que espresso)',
    ratio: '1:10 (18g café -> 180g agua)',
    coffeeGrams: 18,
    waterMl: 180,
    temp: 'Agua caliente inicial a 70°C',
    flavorNotes: ['Robusto', 'Cacao amargo', 'Notas especiadas', 'Denso y reconfortante'],
    tags: ['moka', 'bialetti', 'cafetera italiana', 'casa', 'fuerte', 'tradicion'],
    image: 'https://images.unsplash.com/photo-1522012188892-24beb302783d?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'El sabor tradicional de los hogares italianos llevado a la perfección profesional sin quemar el café ni generar amargor metálico.',
    longDesc: 'La cafetera Moka genera aproximadamente 1.5 bares de presión por vapor. El error más común en casa es poner agua fría a fuego alto, lo cual sobrecalienta el metal y "quema" el café antes de que salga el agua.',
    ingredients: [
      { item: 'Café molido medio-fino tueste medio', amount: '18g', baseQty: 18, unit: 'g' },
      { item: 'Agua precalentada caliente', amount: 'Hasta justo debajo de la válvula de seguridad (aprox. 180ml)', baseQty: 180, unit: 'ml' }
    ],
    steps: [
      'Hierve agua previamente y viértela en la base de la cafetera Moka hasta quedar justo debajo de la válvula de escape.',
      'Llena el embudo dosificador con café hasta el borde sin aplastarlo ni prensarlo (solo nivela con el dedo).',
      'Usa un paño de cocina para no quemarte con la base caliente y enrosca la parte superior con fuerza.',
      'Pon la cafetera sobre fuego medio-bajo con la tapa abierta.',
      'El café comenzará a subir suavemente como miel líquida de color caoba.',
      'Cuando el flujo cambie de un chorro dorado denso a una espuma amarillenta burbujeante, retira del fuego de inmediato y enfría la base bajo el grifo de agua fría para frenar la extracción.'
    ],
    baristaTip: 'Poner agua caliente en la base reduce el tiempo que el café pasa expuesto al calor del metal de 5 minutos a solo 45 segundos, eliminando el sabor a "quemado".',
    source: 'Tradición Barista Italiana & Bialetti'
  },
  {
    id: 'cold-brew-clasico',
    name: 'Cold Brew Artesanal (Maceración Lenta 18 Horas)',
    category: 'frios',
    categoryName: 'Cafés Fríos & Iced',
    origin: 'Japón (Kioto) / Global',
    difficulty: 'Fácil',
    time: '18 hrs maceración',
    timeMinutes: 1080,
    grindSize: 'Extra Gruesa (Sal de mar en grano)',
    ratio: '1:8 para concentrado (100g café -> 800g agua fría)',
    coffeeGrams: 100,
    waterMl: 800,
    temp: 'Agua fría / Ambiente (4°C - 18°C)',
    flavorNotes: ['Acidez casi nula', 'Extrema dulzura', 'Notas a chocolate con leche y frutos secos'],
    tags: ['cold brew', 'frio', 'verano', 'hielo', 'dulce', 'maceracion', 'bajo en acidez'],
    image: 'https://images.unsplash.com/photo-1549652127-2e5e59e86a7a?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'La reina de las bebidas frías: café infusionado en frío durante casi un día, con hasta 60% menos acidez y una suavidad incomparable.',
    longDesc: 'Al no utilizar agua caliente, los compuestos más ácidos y amargos del grano no se disuelven, mientras que los azúcares naturales y aceites aromáticos se extraen de forma pausada y sedosa.',
    ingredients: [
      { item: 'Café de grano entero tueste medio o medio-oscuro molido muy grueso', amount: '100g', baseQty: 100, unit: 'g' },
      { item: 'Agua filtrada a temperatura ambiente o refrigerada', amount: '800ml', baseQty: 800, unit: 'ml' },
      { item: 'Hielo en cubos macizos, para servir', amount: '4 cubos', baseQty: 4, unit: 'cubos' }
    ],
    steps: [
      'Muele el café al grosor más alto disponible en tu molino (textura de gravilla o sal gorda).',
      'Coloca el café molido en una jarra de vidrio hermética o prensa francesa.',
      'Vierte lentamente los 800ml de agua fría asegurándote de humedecer todo el café de forma uniforme.',
      'Remueve suavemente con una cuchara de madera durante 30 segundos.',
      'Tapa el recipiente y déjalo reposar en el refrigerador o a temperatura ambiente fresca durante 16 a 18 horas.',
      'Filtra el líquido usando un colador fino forrado con un filtro de papel de café para remover todo sedimento.',
      'Sirve sobre un vaso lleno de cubos de hielo macizos en proporción 1:1 con agua, leche o agua tónica.'
    ],
    baristaTip: 'El concentrado resultante se conserva intacto en una botella de vidrio cerrada en la nevera hasta por 2 semanas sin perder sabor.',
    source: 'Toddy Cold Brew System & Specialty Coffee Guides'
  },
  {
    id: 'espresso-tonic',
    name: 'Espresso Tonic con Romero y Piel de Cítrico',
    category: 'frios',
    categoryName: 'Cafés Fríos & Iced',
    origin: 'Suecia (Helsingborg, 2007)',
    difficulty: 'Fácil',
    time: '3 min',
    timeMinutes: 3,
    grindSize: 'Fina',
    ratio: '1 doble shot espresso + 150ml tónica + hielo',
    coffeeGrams: 18,
    waterMl: 36,
    temp: 'Frío / Hielo',
    flavorNotes: ['Efervescente', 'Amargor cítrico fresco', 'Herbal aromático', 'Ultra refrescante'],
    tags: ['tonic', 'espresso tonic', 'frio', 'coctel', 'refrescante', 'romero', 'verano'],
    image: 'https://images.unsplash.com/photo-1625126590447-cb769384e1f0?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'La bebida que conquistó las cafeterías de especialidad del norte de Europa: burbujas refrescantes, quinina y crema de café suspendida.',
    longDesc: 'Inventado por Anne Lunell y Charles Nystrand en el café Koppi de Helsingborg, el espresso tonic ofrece una experiencia sensorial única con dos capas visuales y una efervescencia que amplifica las notas florales del café.',
    ingredients: [
      { item: 'Doble espresso recién extraído y enfriado 1 minuto', amount: '36ml', baseQty: 36, unit: 'ml' },
      { item: 'Agua tónica de calidad prémium (Indian tonic)', amount: '150ml', baseQty: 150, unit: 'ml' },
      { item: 'Hielo en cubos grandes', amount: '1 vaso lleno', baseQty: 5, unit: 'cubos' },
      { item: 'Ramita de romero fresco y piel de naranja o pomelo', amount: '1 unidad', baseQty: 1, unit: 'twist' }
    ],
    steps: [
      'Llena un vaso alto tipo Collins con cubos de hielo macizo hasta el borde.',
      'Vierte con lentitud 150ml de agua tónica fría resbalándola por la pared interior del vaso para conservar las burbujas.',
      'Frota la ramita de romero entre tus palmas para activar los aceites y colócala dentro del vaso.',
      'Extrae el doble espresso en una jarrita.',
      'Vierte el espresso lentamente sobre el cubo de hielo superior para crear un degradado visual de dos capas (tonica abajo, café dorado arriba).',
      'Exprime los aceites de una cáscara de naranja sobre el borde del vaso y disfruta.'
    ],
    baristaTip: 'Si viertes el espresso caliente muy rápido sobre la tónica, provocará una explosión de espuma volcánica que desbordará el vaso. Hazlo lento sobre un hielo.',
    source: 'Koppi Coffee Roasters (Suecia)'
  },
  {
    id: 'affogato-al-caffe',
    name: 'Affogato al Caffè Tradicional',
    category: 'frios',
    categoryName: 'Cafés Fríos & Iced',
    origin: 'Italia',
    difficulty: 'Fácil',
    time: '2 min',
    timeMinutes: 2,
    grindSize: 'Fina',
    ratio: '1 bola de gelato fior di latte + 1 shot de espresso caliente',
    coffeeGrams: 18,
    waterMl: 36,
    temp: 'Contraste frío (-15°C) y caliente (90°C)',
    flavorNotes: ['Vainilla cremosa', 'Contraste térmico', 'Dulce y amargo', 'Postre sublime'],
    tags: ['affogato', 'helado', 'gelato', 'postre', 'italia', 'espresso', 'dulce'],
    image: 'https://images.unsplash.com/photo-1759259639356-6eee63241869?auto=format&fit=crop&w=800&q=80',
    shortDesc: '¿Es un postre o un café? Una bola de cremoso helado italiano "ahogada" bajo un torrente de espresso caliente recién preparado.',
    longDesc: '"Affogato" significa literalmente "ahogado" en italiano. Es el cierre de mesa más celebrado del Mediterráneo, donde la crema helada se funde lentamente emulsionando con los aceites calientes del café.',
    ingredients: [
      { item: 'Gelato artesanal de Fior di Latte o Vainilla de Madagascar', amount: '1 bola generosa (aprox. 60g)', baseQty: 60, unit: 'g' },
      { item: 'Espresso doble caliente recién hecho', amount: '36ml', baseQty: 36, unit: 'ml' },
      { item: 'Avellanas tostadas o chocolate rallado (opcional, para decorar)', amount: '5g', baseQty: 5, unit: 'g' }
    ],
    steps: [
      'Pre-enfría un vaso o copa de cristal corta en el congelador durante 10 minutos.',
      'Coloca una bola firme de helado en el fondo de la copa fría.',
      'Muele y extrae un espresso doble caliente con buena crema directamente en una jarrita vertedora.',
      'Lleva la copa y la jarrita a la mesa.',
      'Vierte el espresso caliente justo enfrente de los comensales sobre la cumbre de la bola de helado.',
      'Espolvorea unas virutas de chocolate negro y consume con cuchara antes de que se derrita por completo.'
    ],
    baristaTip: 'El secreto es usar helado de bajísima cantidad de aire (gelato artesanal denso) para que no se convierta instantáneamente en sopa líquida.',
    source: 'Academia Barista Italiana'
  },
  {
    id: 'iced-vanilla-latte',
    name: 'Iced Vanilla Oat Latte (Latte Frío de Avena)',
    category: 'frios',
    categoryName: 'Cafés Fríos & Iced',
    origin: 'Estados Unidos / Global',
    difficulty: 'Fácil',
    time: '2 min',
    timeMinutes: 2,
    grindSize: 'Fina',
    ratio: '1 doble shot + 15ml jarabe de vainilla + 150ml leche',
    coffeeGrams: 18,
    waterMl: 36,
    milkMl: 150,
    temp: 'Frío con hielo',
    flavorNotes: ['Vainilla aromática', 'Dulce balanceado', 'Sedosidad de la avena', 'Refrescante'],
    tags: ['iced', 'latte', 'frio', 'vainilla', 'avena', 'dulce', 'popular'],
    image: 'https://images.unsplash.com/photo-1622322816396-4363b777eee7?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'La bebida más vendida en cafeterías de todo el mundo: espresso dulce con extracto de vainilla y leche de avena sobre abundante hielo.',
    longDesc: 'Una bebida fresca y sedosa donde la dulzura de la vainilla natural suaviza la intensidad del café, complementada por la cremosidad vegetal de la leche de avena especial para baristas.',
    ingredients: [
      { item: 'Doble shot de espresso', amount: '36ml', baseQty: 36, unit: 'ml' },
      { item: 'Leche de avena para baristas (o leche entera)', amount: '150ml', baseQty: 150, unit: 'ml' },
      { item: 'Sirope o jarabe de vainilla natural', amount: '15ml (1 cucharada)', baseQty: 15, unit: 'ml' },
      { item: 'Hielo en cubos', amount: '1 taza llena', baseQty: 6, unit: 'cubos' }
    ],
    steps: [
      'Agrega el sirope de vainilla al fondo de un vaso alto de cristal.',
      'Extrae el doble shot de espresso caliente y mézclalo con el sirope para disolverlo a la perfección.',
      'Llena el vaso hasta tres cuartos de su capacidad con cubos de hielo limpios.',
      'Vierte los 150ml de leche de avena fría suavemente.',
      'Revuelve con una cuchara de bar o pajita reutilizable y disfruta.'
    ],
    baristaTip: 'Mezclar el sirope con el espresso caliente antes de echar el hielo asegura que el azúcar no quede pegada en el fondo del vaso.',
    source: 'Specialty Coffee Barista Handbook'
  },
  {
    id: 'cafe-irlandes-irish',
    name: 'Café Irlandés Tradicional (Irish Coffee)',
    category: 'especiales',
    categoryName: 'Especiales & De Autor',
    origin: 'Irlanda (Aeropuerto de Foynes, Joe Sheridan, 1943)',
    difficulty: 'Intermedio',
    time: '5 min',
    timeMinutes: 5,
    grindSize: 'Media (café de filtro o americano)',
    ratio: '120ml café caliente + 40ml Whiskey irlandés + 15g azúcar moreno + crema batida',
    coffeeGrams: 15,
    waterMl: 120,
    temp: 'Caliente con capa de crema fría',
    flavorNotes: ['Whiskey añejo', 'Caramelo tostado', 'Crema suntuosa', 'Contraste frío-caliente'],
    tags: ['irish coffee', 'whiskey', 'crema', 'coctel caliente', 'irlanda', 'clasico', 'invierno'],
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'La leyenda de Foynes: café negro caliente endulzado con azúcar mascabado, whiskey de malta y una nube flotante de crema ligeramente batida.',
    longDesc: 'Creado por el chef Joe Sheridan en una gélida noche de invierno de 1943 para calentar a los pasajeros de un hidroavión que tuvo que regresar por tormenta, el Irish Coffee es uno de los cócteles más icónicos y respetados de la historia.',
    ingredients: [
      { item: 'Café negro caliente filtrado de buen cuerpo', amount: '120ml', baseQty: 120, unit: 'ml' },
      { item: 'Whiskey irlandés (ej. Jameson, Bushmills)', amount: '40ml', baseQty: 40, unit: 'ml' },
      { item: 'Azúcar moreno o panela', amount: '15g (1 cucharada sopera)', baseQty: 15, unit: 'g' },
      { item: 'Crema para batir con 35% materia grasa', amount: '45ml ligeramente batida (no chantilly)', baseQty: 45, unit: 'ml' }
    ],
    steps: [
      'Precalienta una copa de Irish Coffee llenándola con agua caliente durante 1 minuto; luego vacíala.',
      'Añade el azúcar moreno y los 40ml de whiskey irlandés al fondo de la copa tibia.',
      'Vierte los 120ml de café negro muy caliente y revuelve con una cuchara hasta que el azúcar quede totalmente disuelta.',
      'En un bol o coctelera, bate la crema fría a mano durante 30 segundos solo hasta que espese un poco (debe seguir siendo fluida, no montada).',
      'Coloca una cuchara boca abajo rozando la superficie del café y desliza la crema despacio sobre el dorso para que flote sin mezclarse.',
      '¡Nunca revuelvas la copa! El café irlandés se bebe a través de la capa de crema fría.'
    ],
    baristaTip: 'El azúcar disuelto en el café aumenta la densidad del líquido caliente, lo que permite que la crema fría flote sin hundirse.',
    source: 'The Original Foynes Flying Boat Recipe'
  },
  {
    id: 'pumpkin-spice-latte',
    name: 'Pumpkin Spice Latte Casero Artesanal',
    category: 'especiales',
    categoryName: 'Especiales & De Autor',
    origin: 'Estados Unidos / Otoño',
    difficulty: 'Fácil',
    time: '8 min',
    timeMinutes: 8,
    grindSize: 'Fina',
    ratio: '1 doble shot + 200ml leche especiada con puré de calabaza',
    coffeeGrams: 18,
    waterMl: 36,
    milkMl: 200,
    temp: '65°C',
    flavorNotes: ['Canela', 'Jengibre', 'Nuez moscada', 'Calabaza dulce', 'Vainilla'],
    tags: ['pumpkin spice', 'otono', 'especias', 'canela', 'latte', 'dulce', 'calabaza'],
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'La receta otoñal más famosa de internet hecha con auténtico puré de calabaza, especias aromáticas recién molidas y espresso.',
    longDesc: 'A diferencia de las versiones comerciales que solo usan saborizantes artificiales, esta receta barista utiliza puré real de calabaza caramelizado con especias cálidas de repostería para un sabor profundo y reconfortante.',
    ingredients: [
      { item: 'Puré de calabaza natural (asada o en conserva)', amount: '2 cucharadas soperas (30g)', baseQty: 30, unit: 'g' },
      { item: 'Mezcla de especias (canela, jengibre en polvo, clavo, nuez moscada)', amount: '1 cucharadita', baseQty: 1, unit: 'cdita' },
      { item: 'Sirope de arce o azúcar mascabado', amount: '15ml', baseQty: 15, unit: 'ml' },
      { item: 'Leche entera o vegetal (avena queda espectacular)', amount: '200ml', baseQty: 200, unit: 'ml' },
      { item: 'Doble shot de espresso recién extraído', amount: '36ml', baseQty: 36, unit: 'ml' },
      { item: 'Nata montada y pizca de canela molida, para decorar', amount: '1 porción', baseQty: 1, unit: 'porción' }
    ],
    steps: [
      'En una ollita a fuego bajo, cocina el puré de calabaza junto con las especias durante 2 minutos hasta que desprenda aroma tostado.',
      'Agrega el sirope de arce y la leche, batiendo constantemente hasta que esté caliente y bien integrado (sin hervir).',
      'Pasa la mezcla por un colador fino directamente a tu taza favorita para garantizar una textura sedosa.',
      'Extrae el doble shot de espresso sobre la taza con la leche especiada.',
      'Corona con nata montada y un toque final de canela o nuez moscada rallada al momento.'
    ],
    baristaTip: 'Cocinar el puré de calabaza con las especias antes de agregar la leche libera los aceites aromáticos esenciales eliminando el regusto a vegetal crudo.',
    source: 'Artisanal Cafe Recipe Collective'
  },
  {
    id: 'cafe-de-olla-mexicano',
    name: 'Café de Olla Tradicional Mexicano',
    category: 'especiales',
    categoryName: 'Especiales & De Autor',
    origin: 'México (Tradición Revolucionaria)',
    difficulty: 'Fácil',
    time: '10 min',
    timeMinutes: 10,
    grindSize: 'Media-Gruesa',
    ratio: '40g café de altura + 600ml agua + 40g piloncillo + 1 raja de canela',
    coffeeGrams: 40,
    waterMl: 600,
    temp: 'Hervido a 95°C',
    flavorNotes: ['Piloncillo caramelizado', 'Canela en rama', 'Piel de naranja', 'Notas a barro'],
    tags: ['mexico', 'cafe de olla', 'piloncillo', 'canela', 'tradicional', 'especias', 'artesanal'],
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'El sabor del hogar y la historia mexicana: infusionado en olla de barro con canela en raja, piloncillo oscuro y cáscara de naranja.',
    longDesc: 'Nacido en las fogatas de la Revolución Mexicana donde las "Adelitas" lo preparaban para dar energía y calidez a los soldados, este café tradicional adquiere notas terrosas inimitables gracias a la porosidad de las ollas de barro cocido.',
    ingredients: [
      { item: 'Café en grano mexicano (Veracruz, Chiapas u Oaxaca) tueste oscuro', amount: '40g molido medio-grueso', baseQty: 40, unit: 'g' },
      { item: 'Agua pura', amount: '600ml', baseQty: 600, unit: 'ml' },
      { item: 'Piloncillo o panela rallada (ajustar al gusto)', amount: '40g', baseQty: 40, unit: 'g' },
      { item: 'Canela en rama de Ceilán', amount: '1 vara entera', baseQty: 1, unit: 'vara' },
      { item: 'Cáscara de naranja fresca sin parte blanca', amount: '1 trozo', baseQty: 1, unit: 'pieza' },
      { item: 'Clavo de olor (opcional)', amount: '1 pieza', baseQty: 1, unit: 'pieza' }
    ],
    steps: [
      'En una olla de barro (o cacerola esmaltada), agrega el agua, el piloncillo, la rama de canela, el clavo y la cáscara de naranja.',
      'Pon a fuego medio hasta que hierva y el piloncillo se haya disuelto por completo.',
      'En cuanto rompa el hervor, apaga el fuego por completo.',
      'Agrega los 40g de café molido, remueve suavemente con cuchara de madera y tapa la olla.',
      'Deja infusionar tapado durante 6 a 8 minutos.',
      'Cuela el café con un colador de tela o malla fina y sirve en jarros de barro tradicionales bien calientes.'
    ],
    baristaTip: '¡Nunca dejes hervir el café una vez agregado al agua! Si el café hierve activamente, los aceites delicados se queman y el café sabrá amargo.',
    source: 'Recetario Tradicional de las Adelitas de México'
  },
  {
    id: 'dalgona-coffee',
    name: 'Dalgona Coffee (Café Batido Coreano)',
    category: 'especiales',
    categoryName: 'Especiales & De Autor',
    origin: 'Corea del Sur (Tendencia Global 2020)',
    difficulty: 'Fácil',
    time: '5 min',
    timeMinutes: 5,
    grindSize: 'Café soluble liofilizado',
    ratio: '2 cdas café soluble + 2 cdas azúcar + 2 cdas agua caliente + 200ml leche',
    coffeeGrams: 15,
    waterMl: 30,
    milkMl: 200,
    temp: 'Leche fría con hielo y espuma a temperatura ambiente',
    flavorNotes: ['Espuma densa tipo merengue', 'Caramelo toffee', 'Contraste lácteo'],
    tags: ['dalgona', 'corea', 'viral', 'batido', 'espumoso', 'facil', 'dulce'],
    image: 'https://images.unsplash.com/photo-1787099819007-d1eb3c3925eb?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'El fenómeno viral de internet: una crema dorada y esponjosa tipo merengue que flota grácilmente sobre un vaso de leche fría con hielo.',
    longDesc: 'Popularizado en Corea del Sur durante el confinamiento de 2020 por el actor Jung Il-woo, su nombre rinde homenaje al dulce tradicional callejero coreano "dalgona" por su textura aireada y sabor a caramelo esponjoso.',
    ingredients: [
      { item: 'Café soluble (liofilizado de buena calidad)', amount: '2 cucharadas soperas (10g)', baseQty: 10, unit: 'g' },
      { item: 'Azúcar blanca o morena', amount: '2 cucharadas soperas (25g)', baseQty: 25, unit: 'g' },
      { item: 'Agua bien caliente', amount: '2 cucharadas soperas (30ml)', baseQty: 30, unit: 'ml' },
      { item: 'Leche fresca fría (entera o vegetal)', amount: '200ml', baseQty: 200, unit: 'ml' },
      { item: 'Cubos de hielo', amount: '3-4 cubos', baseQty: 4, unit: 'cubos' }
    ],
    steps: [
      'En un tazón hondo, coloca la proporción mágica 1:1:1: café soluble, azúcar y agua muy caliente.',
      'Bate enérgicamente con batidor de alambre o batidora eléctrica de varillas durante 3 a 4 minutos.',
      'Observarás cómo la mezcla líquida oscura pasa de marrón oscuro a dorada y forma picos firmes y brillantes como un merengue.',
      'Llena un vaso con cubos de hielo y vierte los 200ml de leche fresca fría hasta dos tercios.',
      'Con una cuchara o espátula, deposita la espuma densa de Dalgona en la cumbre del vaso.',
      'Fotografía y luego revuelve con una pajita para disfrutar la combinación.'
    ],
    baristaTip: 'El azúcar es indispensable para mantener estable la emulsión proteica del café; sin azúcar, la espuma se desploma en menos de 30 segundos.',
    source: 'Korean Cafe Trends & Culinary Labs'
  },
  {
    id: 'cafe-turco-ibrik',
    name: 'Café Turco Tradicional (Cezve / Ibrik)',
    category: 'especiales',
    categoryName: 'Especiales & De Autor',
    origin: 'Turquía (Patrimonio Cultural Inmaterial UNESCO)',
    difficulty: 'Intermedio',
    time: '6 min',
    timeMinutes: 6,
    grindSize: 'Polvo Ultra-Fino (Harina o talco)',
    ratio: '1:10 (7g café en polvo -> 70ml agua fría)',
    coffeeGrams: 7,
    waterMl: 70,
    temp: 'Subida progresiva al fuego',
    flavorNotes: ['Cardamomo aromático', 'Cuerpo espeso e intenso', 'Sin filtrar', 'Persistente'],
    tags: ['turco', 'ibrik', 'cezve', 'unesco', 'cardamomo', 'historico', 'intenso'],
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Reconocido por la UNESCO: molido en polvo de talco, cocido lentamente en cezve de cobre y perfumado con vainas de cardamomo.',
    longDesc: 'Uno de los métodos de preparación más antiguos del planeta (siglo XVI). El café se cocina sin filtrar en un pequeño cazo de cobre y latón con mango largo llamado cezve, creando una espuma dorada cremosa llamada "köpük".',
    ingredients: [
      { item: 'Café en grano molido ultra fino como talco de repostería', amount: '7g (1 cucharada colmada)', baseQty: 7, unit: 'g' },
      { item: 'Agua fría', amount: '70ml (medida en la misma tacita fincan)', baseQty: 70, unit: 'ml' },
      { item: 'Cardamomo verde recién machacado', amount: '1 pizca', baseQty: 1, unit: 'pizca' },
      { item: 'Azúcar (opcional: Sade = sin azúcar, Orta = medio)', amount: '1 cucharadita', baseQty: 5, unit: 'g' }
    ],
    steps: [
      'Agrega el agua fría en el cezve de cobre junto al café molido, el azúcar y la pizca de cardamomo.',
      'Remueve bien con una cuchara pequeña hasta que el café se sumerja y ya no flote en seco.',
      'Pon el cezve sobre fuego mínimo (o sobre arena caliente si tienes la cafetera de arena). ¡Ya no lo revuelvas!',
      'Conforme el líquido se calienta, se formará una densa espuma oscura que ascenderá hacia el cuello estrecho.',
      'Justo antes de que empiece a hervir a borbotones, retira del fuego y reparte un poco de espuma con una cucharita en la tacita.',
      'Devuelve el cezve al fuego unos segundos para una segunda subida de espuma y vierte todo el contenido en la tacita sin filtrar.',
      'Espera 2 minutos a que los posos se asienten por completo en el fondo de la taza antes de beber.'
    ],
    baristaTip: 'Nunca bebas el último sorbo del fondo de la taza, ya que contiene los posos espesos (que en la tradición turca se leen para adivinar el futuro, fal).',
    source: 'UNESCO Intangible Cultural Heritage Registry'
  },
  {
    id: 'cafe-bombon',
    name: 'Café Bombón Español',
    category: 'clasicos',
    categoryName: 'Clásicos de Cafetería',
    origin: 'España (Valencia / Alicante)',
    difficulty: 'Fácil',
    time: '2 min',
    timeMinutes: 2,
    grindSize: 'Fina',
    ratio: '50% Leche condensada + 50% Espresso intenso',
    coffeeGrams: 16,
    waterMl: 40,
    temp: 'Caliente',
    flavorNotes: ['Leche caramelizada', 'Contraste visual', 'Dulzura potente', 'Postre energizante'],
    tags: ['bombon', 'espana', 'valencia', 'leche condensada', 'dulce', 'espresso', 'clasico'],
    image: 'https://images.unsplash.com/photo-1705952285570-113e76f63fb0?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'El clásico dulce valenciano: dos capas perfectamente divididas en vaso de chupito con densa leche condensada abajo y café solo arriba.',
    longDesc: 'Nacido en la costa este de España, el Café Bombón deleita por su sencillez y la dramática separación de densidades que se produce naturalmente al verter un café caliente sobre la espesura azucarada de la leche condensada.',
    ingredients: [
      { item: 'Leche condensada entera', amount: '35g (aprox. 3 cucharadas)', baseQty: 35, unit: 'g' },
      { item: 'Shot de espresso intenso recién extraído', amount: '35ml - 40ml', baseQty: 40, unit: 'ml' }
    ],
    steps: [
      'Utiliza un vasito de cristal transparente para apreciar el degradado de capas.',
      'Vierte primero la leche condensada en el fondo del vasito.',
      'Extrae un espresso en una jarrita de servir.',
      'Apoya una cucharilla boca abajo sobre la pared interior del vaso y vierte el espresso con un chorrito muy fino sobre ella.',
      'El espresso reposará sobre la leche condensada sin mezclarse, formando dos niveles impecables.',
      'Sirve con una cucharilla para que el cliente lo mezcle a su gusto antes del primer trago.'
    ],
    baristaTip: 'Para una versión festiva (llamada "Café Asiático" en Cartagena), se añade un chorrito de coñac o Licor 43 flambeado con canela y limón.',
    source: 'Tradición Hostelera del Levante Español'
  },
  {
    id: 'bulletproof-keto-coffee',
    name: 'Bulletproof Coffee (Keto Coffee con Ghee y MCT)',
    category: 'salud',
    categoryName: 'Salud & Alternativos',
    origin: 'Tíbet / Estados Unidos (Dave Asprey)',
    difficulty: 'Fácil',
    time: '4 min',
    timeMinutes: 4,
    grindSize: 'Media',
    ratio: '1:14 en el café (18g y 250ml), más 1 cda de mantequilla y 1 de aceite MCT',
    coffeeGrams: 18,
    waterMl: 250,
    temp: '85°C',
    flavorNotes: ['Cremoso como un latte', 'Sin lácteos azucarados', 'Energía cetogénica', 'Nutritivo'],
    tags: ['keto', 'bulletproof', 'energia', 'ayuno', 'salud', 'mct', 'ghee', 'desayuno'],
    image: 'https://images.unsplash.com/photo-1610889556528-9a770e32642f?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'La bebida estrella del biohacking y la dieta keto: café de alta calidad emulsionado con grasas saludables para saciedad y claridad mental sostenida.',
    longDesc: 'Inspirado en el tradicional té con mantequilla de yak que beben los sherpas en las montañas del Himalaya, esta receta emulsifica ácidos grasos de cadena media (MCT) que el hígado convierte rápidamente en cuerpos cetónicos.',
    ingredients: [
      { item: 'Café caliente recién preparado (prensa francesa o filtrado)', amount: '250ml', baseQty: 250, unit: 'ml' },
      { item: 'Mantequilla sin sal de vacas de pastoreo (Grass-fed) o Ghee purificado', amount: '1 cucharada sopera (15g)', baseQty: 15, unit: 'g' },
      { item: 'Aceite de coco virgen o Aceite MCT puro', amount: '1 cucharada sopera (10ml)', baseQty: 10, unit: 'ml' },
      { item: 'Canela de ceilán o vainilla pura (opcional)', amount: '1 pizca', baseQty: 1, unit: 'pizca' }
    ],
    steps: [
      'Prepara 250ml de tu café negro favorito recién tostado.',
      'Vierte el café caliente en el vaso de una licuadora o procesador de alta potencia.',
      'Agrega la cucharada de mantequilla grass-fed o ghee y la cucharada de aceite MCT.',
      'Añade la pizca de canela.',
      'Licúa a velocidad máxima durante 30 a 45 segundos.',
      'Las grasas se emulsionarán transformando el café oscuro en una bebida dorada y espumosa idéntica a un latte con leche.',
      'Sirve de inmediato en una taza térmica.'
    ],
    baristaTip: '¡No intentes revolver las grasas con una cuchara a mano! El aceite flotará encima. Licuar a alta velocidad es la única forma de romper las micelas de grasa en microgotas cremosas.',
    source: 'The Bulletproof Diet & Biohacking Compendium'
  },
  {
    id: 'matcha-espresso-fusion',
    name: 'Iced Matcha Espresso Fusion',
    category: 'salud',
    categoryName: 'Salud & Alternativos',
    origin: 'Kioto, Japón & Cafeterías de Tokio',
    difficulty: 'Intermedio',
    time: '4 min',
    timeMinutes: 4,
    grindSize: 'Fina',
    ratio: '2g té matcha + 40ml agua tibia + 120ml leche de avena + 1 shot de espresso',
    coffeeGrams: 16,
    waterMl: 30,
    milkMl: 120,
    temp: 'Frío de 3 capas',
    flavorNotes: ['Umami vegetal', 'Notas terrosas nobles', 'Cremoso', 'Toque tostado de espresso'],
    tags: ['matcha', 'fusion', 'te verde', 'espresso', 'antioxidante', 'tres capas', 'frio', 'salud'],
    image: 'https://images.unsplash.com/photo-1531835207745-506a1bc035d8?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'La fascinante trifecta tricolor: una capa verde esmeralda de matcha ceremonial, leche de avena cremosa y un shot flotante de espresso.',
    longDesc: 'Una de las bebidas más fotogénicas y energizantes del mundo moderno, combinando la L-teanina calmante y antioxidante del té verde matcha japonés con el impulso lúcido de la cafeína del espresso de especialidad.',
    ingredients: [
      { item: 'Té verde Matcha de grado ceremonial japonés', amount: '2g (1 cucharadita chashaku)', baseQty: 2, unit: 'g' },
      { item: 'Agua tibia a 75°C (no hirviendo)', amount: '40ml', baseQty: 40, unit: 'ml' },
      { item: 'Sirope de agave o jarabe simple', amount: '10ml', baseQty: 10, unit: 'ml' },
      { item: 'Leche de avena o almendra bien fría', amount: '120ml', baseQty: 120, unit: 'ml' },
      { item: 'Shot de espresso corto', amount: '30ml', baseQty: 30, unit: 'ml' },
      { item: 'Cubos de hielo macizo', amount: '1 vaso lleno', baseQty: 5, unit: 'cubos' }
    ],
    steps: [
      'En un cuenco (chawan), tamiza los 2g de polvo de matcha para deshacer cualquier grumo.',
      'Vierte los 40ml de agua a 75°C y el sirope de agave. Bate enérgicamente con el batidor de bambú (chasen) en forma de "W" durante 30 segundos hasta obtener una espuma verde esmeralda uniforme.',
      'Vierte la mezcla de matcha al fondo de un vaso alto de cristal transparente.',
      'Rellena todo el vaso con cubos de hielo con delicadeza.',
      'Vierte lentamente los 120ml de leche de avena fría sobre los hielos para formar la segunda capa blanca.',
      'Por último, extrae el shot de espresso y viértelo gota a gota con una cuchara sobre la parte superior.',
      'Obtendrás un espectáculo visual de tres franjas perfectamente delimitadas: verde, blanco y marrón dorado.'
    ],
    baristaTip: 'El sirope en la capa de matcha aumenta su densidad, asegurando que se quede firmemente en el fondo mientras la leche y el café reposan encima.',
    source: 'Kyoto Modern Tea & Coffee Masters'
  },
  {
    id: 'shakerato-italiano',
    name: 'Caffè Shakerato al Ghiaccio',
    category: 'frios',
    categoryName: 'Cafés Fríos & Iced',
    origin: 'Italia (Roma / Nápoles)',
    difficulty: 'Fácil',
    time: '2 min',
    timeMinutes: 2,
    grindSize: 'Fina',
    ratio: '1 doble shot espresso caliente + 10g azúcar líquida + coctelera con mucho hielo',
    coffeeGrams: 18,
    waterMl: 36,
    temp: 'Frío helado con densa espuma batida',
    flavorNotes: ['Espuma aterciopelada', 'Espresso frío puro', 'Dulzura sutil', 'Sin leche'],
    tags: ['shakerato', 'italia', 'coctelera', 'hielo', 'espuma', 'verano', 'puro', 'sin leche'],
    image: 'https://images.unsplash.com/photo-1561641377-f7456d23aa9b?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'La elegancia romana del verano: café espresso caliente agitado con furia en coctelera con hielo, servido en copa Martini.',
    longDesc: 'Cuando el calor azota las calles de Roma y Florencia, los baristas no añaden leche: introducen el espresso recién extraído con sirope en una coctelera Boston con abundante hielo macizo y lo baten vigorosamente, creando una crema helada densa como la cerveza Guinness.',
    ingredients: [
      { item: 'Doble shot de espresso recién extraído', amount: '36ml', baseQty: 36, unit: 'ml' },
      { item: 'Sirope de azúcar de caña líquido (Simple Syrup)', amount: '10ml', baseQty: 10, unit: 'ml' },
      { item: 'Cubos de hielo duros y secos', amount: '6 cubos grandes', baseQty: 6, unit: 'cubos' },
      { item: 'Granos de café tostados enteros, para decorar', amount: '3 granos', baseQty: 3, unit: 'granos' }
    ],
    steps: [
      'Pre-enfría una copa de cóctel tipo Martini o Coupe con hielo picado.',
      'Llena la coctelera con hielo grande y firme hasta el tope.',
      'Extrae el doble espresso directamente y viértelo de inmediato sobre el hielo junto con el sirope de azúcar.',
      'Cierra la coctelera herméticamente y agita con máxima fuerza durante 15 a 20 segundos hasta que las paredes de metal se congelen.',
      'Desecha el hielo de la copa Martini.',
      'Cuela el shakerato a través de un colador Hawthorne y colador de malla fina para retener las esquirlas de hielo.',
      'Verás una bebida sedosa con 2 cm de densa espuma de café color caramelo flotando.',
      'Decora con 3 granos de café flotando sobre la espuma que representan salud, riqueza y felicidad.'
    ],
    baristaTip: 'Agitar con fuerza durante menos de 20 segundos es clave: enfría y emulsiona los aceites sin llegar a aguar excesivamente el café.',
    source: 'Bar Gastronomico & Federazione Italiana Baristi'
  },
  {
    id: 'dirty-chai-latte',
    name: 'Dirty Chai Latte Especiado',
    category: 'especiales',
    categoryName: 'Especiales & De Autor',
    origin: 'India / Reino Unido / Estados Unidos',
    difficulty: 'Fácil',
    time: '4 min',
    timeMinutes: 4,
    grindSize: 'Fina',
    ratio: '1 shot espresso ("dirty") + 150ml té Chai concentrado + 100ml leche vaporizada',
    coffeeGrams: 16,
    waterMl: 30,
    milkMl: 100,
    temp: '65°C',
    flavorNotes: ['Cardamomo', 'Jengibre picante', 'Pimienta negra', 'Canela', 'Doble dosis de energía'],
    tags: ['chai', 'dirty chai', 'especias', 'te negro', 'otono', 'latte', 'intenso'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'La colisión perfecta entre Oriente y Occidente: un reconfortante Masala Chai indio cargado con un shot "sucio" de café espresso.',
    longDesc: 'Nacido en las cafeterías alternativas de Londres cuando un barista vertió por accidente un shot de espresso dentro de un vaso de té chai con leche. El cliente quedó fascinado con la combinación de las especias picantes de la India y la profundidad del café.',
    ingredients: [
      { item: 'Concentrado artesanal de Masala Chai (canela, cardamomo, clavo, jengibre, té negro)', amount: '120ml', baseQty: 120, unit: 'ml' },
      { item: 'Shot de espresso intenso recién hecho', amount: '30ml', baseQty: 30, unit: 'ml' },
      { item: 'Leche entera o vegetal (avena o coco)', amount: '100ml', baseQty: 100, unit: 'ml' },
      { item: 'Canela en polvo y anís estrellado, para decorar', amount: '1 pieza', baseQty: 1, unit: 'pieza' }
    ],
    steps: [
      'Calienta el concentrado de té chai en una taza grande.',
      'Extrae el shot de café espresso y viértelo sobre el té chai.',
      'Vaporiza la leche en una jarra hasta conseguir una microespuma aterciopelada a 65°C.',
      'Vierte la leche cremosa sobre la taza creando una capa suave.',
      'Decora con una pizca de canela en polvo y coloca un anís estrellado flotando en la superficie.'
    ],
    baristaTip: 'Si te gusta más intenso, pide un "Filthy Chai" (agregando dos shots de espresso en lugar de uno).',
    source: 'Specialty Tea & Coffee Guild'
  },
  {
    "id": "cafe-touba-senegal",
    "name": "Café Touba Tradicional de Senegal",
    "category": "especiales",
    "categoryName": "Especiales & De Autor",
    "origin": "Senegal (Hermandad Murid, Cheikh Amadou Bamba)",
    "difficulty": "Fácil",
    "time": "5 min",
    "timeMinutes": 5,
    "grindSize": "Media-Gruesa",
    "ratio": "1:12 (25g café con djar -> 300g agua)",
    "coffeeGrams": 25,
    "waterMl": 300,
    "temp": "95°C",
    "flavorNotes": [
      "Pimienta de Selim ahumada",
      "Clavo dulce",
      "Picante sutil",
      "Estimulante"
    ],
    "tags": [
      "senegal",
      "touba",
      "especias",
      "pimienta djar",
      "africa",
      "tradicional",
      "intenso"
    ],
    "image": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80",
    "shortDesc": "La bebida sagrada de Touba: granos de café tostados con pimienta de Guinea (Djar) y clavo de olor con un remate especiado y medicinal.",
    "longDesc": "Creado a finales del siglo XIX por el líder sufí Cheikh Amadou Bamba, el Café Touba combina café Robusta tostado muy oscuro con \"djar\" (semillas secas de Xylopia aethiopica) molidas. Se prepara mediante filtrado por goteo tradicional en bolsa de tela pasando el líquido de jarra en jarra para oxigenar.",
    "ingredients": [
      {
        "item": "Café tostado oscuro molido",
        "amount": "20g",
        "baseQty": 20,
        "unit": "g"
      },
      {
        "item": "Pimienta de Guinea (Djar) y clavo molidos",
        "amount": "5g (1 cdita)",
        "baseQty": 5,
        "unit": "g"
      },
      {
        "item": "Agua muy caliente (95°C)",
        "amount": "300ml",
        "baseQty": 300,
        "unit": "ml"
      },
      {
        "item": "Azúcar moreno (opcional)",
        "amount": "10g, al gusto",
        "baseQty": 10,
        "unit": "g"
      }
    ],
    "steps": [
      "Mezcla el café molido medio-grueso con las especias djar y clavo trituradas.",
      "Coloca la mezcla en un filtro cónico o manga de tela tradicional.",
      "Vierte los 300ml de agua caliente lentamente en círculos para empapar las especias.",
      "Recoge la extracción y viértela de nuevo a través del filtro una segunda vez para intensificar el sabor.",
      "Si lo tomas dulce, disuelve ahora el azúcar moreno en el café caliente.",
      "Pasa el café de un vaso a otro a cierta altura creando una capa ligera de espuma antes de servir bien caliente."
    ],
    "baristaTip": "El Djar contiene aceites esenciales con propiedades digestivas y broncodilatadoras, otorgando un efecto vigorizante mucho más prolongado que el café común.",
    "source": "Patrimonio Cultural y Culinario de África Occidental"
  },

  {
    "id": "ca-phe-trung-hanoi",
    "name": "Cà Phê Trứng (Café con Huevo de Hanói)",
    "category": "especiales",
    "categoryName": "Especiales & De Autor",
    "origin": "Hanói, Vietnam (Café Giảng, 1946)",
    "difficulty": "Intermedio",
    "time": "6 min",
    "timeMinutes": 6,
    "grindSize": "Media (Filtro Phin)",
    "ratio": "1:5 en el café (20g y 100ml), con crema batida de yema y leche condensada",
    "coffeeGrams": 20,
    "waterMl": 100,
    "temp": "Caliente",
    "flavorNotes": [
      "Natilla de tiramisú",
      "Dulzura aterciopelada",
      "Café robusta oscuro",
      "Cremoso"
    ],
    "tags": [
      "vietnam",
      "hanoi",
      "phin",
      "huevo",
      "dulce",
      "postre",
      "cremoso",
      "asia"
    ],
    "image": "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80",
    "shortDesc": "La joya dulce de Vietnam: una crema batida espumosa de yema de huevo y leche condensada flotando sobre café negro intenso extraído en filtro Phin.",
    "longDesc": "Inventado por Nguyen Van Giang en el famoso Café Giảng durante la Guerra de Indochina cuando la leche fresca escaseaba. Sustituyó la leche por yema de huevo batida a punto de nieve con azúcar, creando una bebida similar a un tiramisú bebible que hoy fascina al mundo entero.",
    "ingredients": [
      {
        "item": "Café molido vietnamita de tueste oscuro (Robusta)",
        "amount": "20g",
        "baseQty": 20,
        "unit": "g"
      },
      {
        "item": "Agua a 95°C",
        "amount": "100ml",
        "baseQty": 100,
        "unit": "ml"
      },
      {
        "item": "Yema de huevo fresco",
        "amount": "1 unidad",
        "baseQty": 1,
        "unit": "unidad"
      },
      {
        "item": "Leche condensada",
        "amount": "20ml",
        "baseQty": 20,
        "unit": "ml"
      },
      {
        "item": "Extracto de vainilla natural",
        "amount": "1/2 cucharadita",
        "baseQty": 2,
        "unit": "ml"
      }
    ],
    "steps": [
      "Extrae el café negro bien concentrado utilizando un filtro de goteo tradicional Phin vietnamita (o cafetera italiana/moka).",
      "En un cuenco hondo, coloca la yema de huevo, la leche condensada y la vainilla.",
      "Bate con varillas eléctricas a velocidad alta durante 3 a 4 minutos hasta obtener una crema espesa, aireada y de color amarillo pálido.",
      "Vierte el café caliente en una taza transparente precalentada.",
      "Coloca suavemente la crema de yema batida sobre la superficie; flotará como una nube esponjosa.",
      "Sírvelo colocando la taza dentro de un tazón pequeño con agua caliente para mantener la temperatura."
    ],
    "baristaTip": "Bate la yema con suficiente vigor: si no incorpora suficiente aire, la crema se hundirá en el café en vez de flotar.",
    "source": "Café Giảng, Hanói, donde se creó en 1946"
  }
,
  {
    "id": "barraquito-canario",
    "name": "Barraquito Canario Auténtico",
    "category": "especiales",
    "categoryName": "Especiales & De Autor",
    "origin": "Islas Canarias, España (Tenerife)",
    "difficulty": "Fácil",
    "time": "4 min",
    "timeMinutes": 4,
    "grindSize": "Fina",
    "ratio": "1:2 en el espresso (16g y 35ml), montado en cuatro capas",
    "coffeeGrams": 16,
    "waterMl": 35,
    "milkMl": 80,
    "temp": "Caliente",
    "flavorNotes": [
      "Vainilla y cítrico",
      "Leche caramelizada",
      "Contraste visual de 4 franjas",
      "Canela"
    ],
    "tags": [
      "canarias",
      "tenerife",
      "espana",
      "licor 43",
      "leche condensada",
      "visual",
      "dulce"
    ],
    "image": "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80",
    "shortDesc": "El café de cuatro capas más icónico de Tenerife: leche condensada en la base, Licor 43, espresso dorado y corona de microespuma con canela y limón.",
    "longDesc": "Se dice que un cliente habitual apodado \"Barraco\" pedía siempre este preparado especial en el Bar Imperial de Santa Cruz de Tenerife en los años 50. La diferencia de densidades crea un degradado perfecto en vaso estrecho de cristal.",
    "ingredients": [
      {
        "item": "Leche condensada",
        "amount": "25ml",
        "baseQty": 25,
        "unit": "ml"
      },
      {
        "item": "Licor 43 (o Tía María)",
        "amount": "15ml",
        "baseQty": 15,
        "unit": "ml"
      },
      {
        "item": "Espresso corto intenso",
        "amount": "35ml",
        "baseQty": 35,
        "unit": "ml"
      },
      {
        "item": "Leche entera emulsionada caliente",
        "amount": "80ml",
        "baseQty": 80,
        "unit": "ml"
      },
      {
        "item": "Canela en polvo y corteza de limón fresco, para decorar",
        "amount": "1 pizca y 1 corteza",
        "baseQty": 1,
        "unit": "twist"
      }
    ],
    "steps": [
      "En un vaso alto y fino de cristal transparente, añade la leche condensada en el fondo (capa 1).",
      "Vierte el Licor 43 muy despacio sobre el dorso de una cuchara apoyada en el cristal para que repose sobre la leche condensada (capa 2).",
      "Extrae el shot de espresso y viértelo con el mismo cuidado con la cuchara para crear la tercera franja oscura.",
      "Vaporiza la leche y añade la espuma blanca densa en la parte superior (capa 4).",
      "Decora con un espolvoreado de canela molida y un trozo de corteza de limón colocada en el borde."
    ],
    "baristaTip": "El truco para que las capas no se mezclen radica en la temperatura y el azúcar: los líquidos más dulces y densos van abajo, los calientes y ligeros arriba.",
    "source": "Tradición Gastronómica de las Islas Canarias"
  }
,
  {
    "id": "yuenyeung-hong-kong",
    "name": "Yuenyeung (Café con Té con Leche de Hong Kong)",
    "category": "especiales",
    "categoryName": "Especiales & De Autor",
    "origin": "Hong Kong (Cha Chaan Teng)",
    "difficulty": "Fácil",
    "time": "5 min",
    "timeMinutes": 5,
    "grindSize": "Media",
    "ratio": "3 partes café negro + 7 partes té negro de Ceilán con leche evaporada",
    "coffeeGrams": 15,
    "waterMl": 100,
    "temp": "Caliente o con hielo",
    "flavorNotes": [
      "Té negro astringente suave",
      "Cremoso lácteo",
      "Tostado de café",
      "Bebida reconfortante"
    ],
    "tags": [
      "hong kong",
      "yuenyeung",
      "te con leche",
      "cha chaan teng",
      "fusion",
      "frio o caliente"
    ],
    "image": "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
    "shortDesc": "La legendaria bebida de los comensales de Hong Kong: una unión armónica de café recién hecho con el tradicional té con leche condensada y evaporada.",
    "longDesc": "\"Yuenyeung\" hace referencia al pato mandarín en la cultura cantonesa, símbolo de parejas unidas a pesar de sus diferencias. Es la bebida insigne de los tradicionales comensales Cha Chaan Teng que combina la cafeína vigorizante del café con los taninos florales del té negro.",
    "ingredients": [
      {
        "item": "Café negro filtrado intenso recién hecho",
        "amount": "80ml",
        "baseQty": 80,
        "unit": "ml"
      },
      {
        "item": "Té negro concentrado (Ceilán o Assam macerado fuerte)",
        "amount": "120ml",
        "baseQty": 120,
        "unit": "ml"
      },
      {
        "item": "Leche evaporada entera",
        "amount": "50ml",
        "baseQty": 50,
        "unit": "ml"
      },
      {
        "item": "Azúcar o leche condensada al gusto",
        "amount": "15ml",
        "baseQty": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Prepara un té negro muy concentrado hirviendo hojas de té Ceilán en agua durante 4 minutos.",
      "Cuela el té usando una manga de tela fina varias veces al estilo \"té de pantimedias\" de Hong Kong.",
      "Mezcla el té caliente con la leche evaporada y el azúcar o leche condensada.",
      "Prepara el café negro bien aromático.",
      "Combina el café con el té con leche en una proporción aproximada de 30% café y 70% té con leche.",
      "Sirve humeante en taza gruesa o viértelo sobre cubos de hielo para la versión veraniega Iced Yuenyeung."
    ],
    "baristaTip": "El secreto está en usar leche evaporada (no leche común fresca), ya que le aporta esa densidad característica y textura de seda.",
    "source": "Inventario del Patrimonio Cultural Inmaterial de Hong Kong"
  }
,
  {
    "id": "kaffeost-escandinavo",
    "name": "Kaffeost Escandinavo (Café con Queso Ártico)",
    "category": "salud",
    "categoryName": "Salud & Alternativos",
    "origin": "Laponia (Suecia y Finlandia, pueblo Sami)",
    "difficulty": "Fácil",
    "time": "3 min",
    "timeMinutes": 3,
    "grindSize": "Gruesa (Kokkaffe en tetera sobre fuego)",
    "ratio": "1:11 en el café (20g y 220ml), más 40g de queso en dados",
    "coffeeGrams": 20,
    "waterMl": 220,
    "temp": "Muy caliente (95°C)",
    "flavorNotes": [
      "Salado sutil",
      "Queso fundente esponjoso",
      "Tostado acaramelado",
      "Calidez polar"
    ],
    "tags": [
      "suecia",
      "finlandia",
      "sami",
      "queso",
      "kaffeost",
      "curioso",
      "artico"
    ],
    "image": "https://images.unsplash.com/photo-1738197112505-f79710be93b5?auto=format&fit=crop&w=800&q=80",
    "shortDesc": "La ancestral tradición sami de Laponia: dados de queso de cuajada horneado (Juustoleipä) sumergidos en café caliente que absorben los aromas como una esponja.",
    "longDesc": "Una de las costumbres cafeteras más fascinantes de Europa del Norte. En las heladas tundras árticas, el queso de reno o vaca se hornea previamente para crear una corteza tostada y se corta en dados dentro de la taza de abedul tallada (Kuksa) antes de verter café hirviendo.",
    "ingredients": [
      {
        "item": "Café caliente de filtro o prensa francesa tueste medio",
        "amount": "220ml",
        "baseQty": 220,
        "unit": "ml"
      },
      {
        "item": "Queso de cuajada horneado (Leipäjuusto / Juustoleipä o Halloumi suave)",
        "amount": "40g en cubitos",
        "baseQty": 40,
        "unit": "g"
      }
    ],
    "steps": [
      "Corta el queso horneado en cubitos de aproximadamente 1 cm de lado.",
      "Coloca los dados en el fondo de una taza de madera kuksa o taza de cerámica.",
      "Vierte café negro recién filtrado muy caliente directamente sobre los dados de queso.",
      "Deja reposar 2 minutos para que el queso se caliente, ablande y absorba el café como una esponja elástica.",
      "Bebe el café aromatizado con notas lácteas y salinas suaves, y luego come los dados de queso con una cucharilla."
    ],
    "baristaTip": "El queso Leipäjuusto no se disuelve ni enturbia el café; al calentarse adquiere una textura chirriante (\"squeaky\") similar al marshmallow salado.",
    "source": "Tradición sami de Laponia (Suecia y Finlandia)"
  }
,
  {
    "id": "bicerin-turin",
    "name": "Bicerin Histórico de Turín",
    "category": "clasicos",
    "categoryName": "Clásicos de Cafetería",
    "origin": "Turín, Italia (Caffè Al Bicerin, 1763)",
    "difficulty": "Intermedio",
    "time": "5 min",
    "timeMinutes": 5,
    "grindSize": "Fina",
    "ratio": "1/3 Chocolate caliente amargo + 1/3 Espresso + 1/3 Nata semibatida fría",
    "coffeeGrams": 16,
    "waterMl": 35,
    "temp": "Caliente con corona fría",
    "flavorNotes": [
      "Chocolate gianduja fundido",
      "Cacao oscuro",
      "Espresso denso",
      "Nata fresca sedosa"
    ],
    "tags": [
      "turin",
      "italia",
      "bicerin",
      "chocolate",
      "historico",
      "postre",
      "clasico"
    ],
    "image": "https://images.unsplash.com/photo-1612183515105-8c737ba7585d?auto=format&fit=crop&w=800&q=80",
    "shortDesc": "La histórica bebida de Turín adorada por Cavour y Alejandro Dumas: capas perfectas de chocolate espeso piamontés, café espresso y crema fresca.",
    "longDesc": "Servido ininterrumpidamente desde 1763 en la Piazza della Consolata de Turín, el Bicerin es una institución de la confitería piamontesa. A diferencia de un mocaccino común, el chocolate caliente artesanal se prepara denso como un pudding antes de recibir el espresso.",
    "ingredients": [
      {
        "item": "Chocolate negro puro (70%) fundido con un toque de leche (espeso)",
        "amount": "60ml",
        "baseQty": 60,
        "unit": "ml"
      },
      {
        "item": "Espresso doble recién extraído",
        "amount": "35ml",
        "baseQty": 35,
        "unit": "ml"
      },
      {
        "item": "Nata fresca para batir fría (35% M.G.)",
        "amount": "40ml ligeramente montada",
        "baseQty": 40,
        "unit": "ml"
      }
    ],
    "steps": [
      "Prepara un chocolate a la taza caliente, denso y oscuro en un cazo.",
      "Sírvelo en el primer tercio de un vaso de cristal bajo con pie tradicional.",
      "Extrae el espresso caliente y viértelo cuidadosamente sobre el dorso de una cuchara para que repose encima del chocolate.",
      "Bate la nata fría ligeramente a mano hasta que espese pero conserve fluidez.",
      "Cubre con la nata fría creando un contraste perfecto de color y temperatura.",
      "¡No lo revuelvas! El Bicerin se bebe caliente a través de la capa fría de nata."
    ],
    "baristaTip": "El ritual del Bicerin exige no remover nunca la copa con la cuchara para que cada trago pase de la suavidad láctea al vigor del café y finalmente al dulzor del cacao.",
    "source": "Caffè Al Bicerin dal 1763 (Torino)"
  }
,
  {
    "id": "kalita-wave-185",
    "name": "Kalita Wave 185 de Fondo Plano",
    "category": "filtrados",
    "categoryName": "Filtrados y Cafeteras Manuales",
    "origin": "Japón (Kalita Co., Tokio)",
    "difficulty": "Intermedio",
    "time": "4 min",
    "timeMinutes": 4,
    "grindSize": "Media (como sal marina fina)",
    "ratio": "1:16 (22g de café y 350ml de agua)",
    "coffeeGrams": 22,
    "waterMl": 350,
    "temp": "93°C",
    "flavorNotes": [
      "Cuerpo redondo",
      "Dulzor estable",
      "Menos acidez punzante que el V60",
      "Taza indulgente"
    ],
    "tags": [
      "japon",
      "kalita",
      "fondo plano",
      "pour over",
      "filtrado",
      "uniforme"
    ],
    "image": "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80",
    "shortDesc": "El filtrado de fondo plano y tres agujeros: la cama de café queda nivelada y el agua la atraviesa de forma pareja, así que perdona los errores de vertido mucho mejor que un cono.",
    "longDesc": "A diferencia del V60, cuyo cono hace que el café se acumule en la punta, el Kalita Wave tiene base plana y tres orificios pequeños que regulan el caudal. El filtro ondulado toca las paredes solo por las crestas, de modo que el agua no se escapa por los lados. El resultado es una extracción más uniforme y una taza más difícil de estropear.",
    "ingredients": [
      {
        "item": "Café de especialidad de tueste medio",
        "amount": "22g",
        "baseQty": 22,
        "unit": "g"
      },
      {
        "item": "Agua filtrada a 93°C",
        "amount": "350ml",
        "baseQty": 350,
        "unit": "ml"
      },
      {
        "item": "Filtro ondulado Kalita Wave 185",
        "amount": "1 unidad",
        "baseQty": 1,
        "unit": "unidad"
      }
    ],
    "steps": [
      "Coloca el filtro ondulado y enjuágalo con agua caliente para quitarle el sabor a papel y precalentar la jarra. Tira esa agua.",
      "Añade los 22g de café molido medio y sacude el soporte para nivelar la cama.",
      "Primer vertido: 50ml en espiral desde el centro. Espera 45 segundos de preinfusión; el café hinchará como una esponja.",
      "Segundo vertido: hasta los 200ml, en círculos lentos sin tocar las paredes del filtro.",
      "Tercer vertido: hasta los 350ml, manteniendo el nivel de agua constante.",
      "El goteo debe terminar entre los 3:00 y los 3:45 minutos. Gira la jarra para homogeneizar antes de servir."
    ],
    "baristaTip": "El fondo plano premia la paciencia: si viertes de golpe, el agua se escapa por los tres agujeros sin extraer. Mantén un hilo fino y constante y deja que la cama trabaje.",
    "source": "Kalita Co. (Japón), fabricante del método de fondo plano"
  }
,
  {
    "id": "cortado-espanol",
    "name": "Cortado Español de Barra",
    "category": "clasicos",
    "categoryName": "Clásicos de Cafetería",
    "origin": "España (barras de toda la península)",
    "difficulty": "Fácil",
    "time": "3 min",
    "timeMinutes": 3,
    "grindSize": "Fina (Espresso)",
    "ratio": "1:1 (35ml de espresso y 35ml de leche texturizada)",
    "coffeeGrams": 18,
    "waterMl": 35,
    "milkMl": 35,
    "temp": "93°C el café; la leche nunca por encima de 65°C",
    "flavorNotes": [
      "Cacao suave",
      "Leche templada",
      "Acidez domada",
      "Final corto y limpio"
    ],
    "tags": [
      "espana",
      "cortado",
      "espresso",
      "leche",
      "clasico",
      "rapido",
      "barra"
    ],
    "image": "https://images.unsplash.com/photo-1508088405209-fbd63b6a4f50?auto=format&fit=crop&w=800&q=80",
    "shortDesc": "El café de media mañana de cualquier barra española: un espresso al que se le quita el filo con un golpe justo de leche, sin llegar a convertirlo en un café con leche.",
    "longDesc": "Cortar el café es exactamente eso: añadir la leche suficiente para redondear la amargura del espresso y ni una gota más. La proporción ronda el uno a uno, así que el café manda y la leche acompaña. Se sirve en vaso de cristal pequeño, que enfría menos que la loza fría y deja ver las dos capas antes de mezclarse.",
    "ingredients": [
      {
        "item": "Café en grano de tueste medio, recién molido",
        "amount": "18g",
        "baseQty": 18,
        "unit": "g"
      },
      {
        "item": "Espresso doble recién extraído",
        "amount": "35ml",
        "baseQty": 35,
        "unit": "ml"
      },
      {
        "item": "Leche entera fría",
        "amount": "35ml",
        "baseQty": 35,
        "unit": "ml"
      }
    ],
    "steps": [
      "Calienta el vaso de cristal con un chorro de agua caliente y vacíalo.",
      "Extrae un espresso doble corto, de unos 35ml, directamente en el vaso.",
      "Texturiza 35ml de leche entera con la lanceta buscando microespuma brillante, no espuma de burbuja gorda.",
      "Golpea la jarra contra la encimera y gírala para romper cualquier burbuja grande.",
      "Vierte la leche por el centro, despacio, hasta llenar el vaso. Debe quedar un sello claro en la superficie, no un dibujo."
    ],
    "baristaTip": "Si la leche pasa de 65°C pierde el dulzor natural y empieza a saber a cocida; en un volumen tan pequeño eso ocurre en segundos, así que corta el vapor antes de lo que te pide el instinto.",
    "source": "Tradición cafetera española de barra"
  }

];

// Helper to extract unique tags across all recipes for autocomplete
export const ALL_TAGS = Array.from(
  new Set(
    RECIPES_DATA.flatMap(r => [
      r.name.toLowerCase(),
      ...r.tags,
      r.difficulty.toLowerCase(),
      r.categoryName.toLowerCase(),
      r.origin.toLowerCase(),
      ...r.flavorNotes.map(n => n.toLowerCase())
    ])
  )
);

