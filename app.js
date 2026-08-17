/* ============================================
   DATOS - PLAN ALIMENTARIO
   ============================================ */
const CARDAPIO = [
  { dia: 'Lunes', refeicoes: [
    { tipo: 'cafe', icon: '☀️', label: 'Desayuno', itens: [
      'Shot Monjaro Verde en ayunas (jengibre + limón + agua tibia)',
      'Batido verde: espinaca + pepino + limón + agua de coco',
      '1 tostada integral + mantequilla de maní natural',
      'Té verde sin azúcar'
    ]},
    { tipo: 'almoco', icon: '🥗', label: 'Almuerzo', itens: [
      'Ensalada verde con rúcula, pepino y zanahoria + aceite de oliva y limón',
      'Pollo a la plancha 150g con cúrcuma y pimienta negra',
      'Arroz integral 4 cucharadas + frijoles 3 cucharadas',
      'Brócoli al vapor con ajo'
    ]},
    { tipo: 'lanche', icon: '🍎', label: 'Merienda', itens: [
      'Shot de vinagre de manzana (1 cda + 200ml agua) — 15 min antes',
      '1 manzana con cáscara + 10 nueces de Brasil',
      'Té de hibisco frío sin azúcar'
    ]},
    { tipo: 'jantar', icon: '🌙', label: 'Cena', itens: [
      'Sopa de verduras con jengibre, cúrcuma y pimienta de cayena',
      'Té de manzanilla con canela antes de dormir'
    ]}
  ]},
  { dia: 'Martes', refeicoes: [
    { tipo: 'cafe', icon: '☀️', label: 'Desayuno', itens: [
      'Shot Monjaro Verde en ayunas',
      'Tortilla de 2 huevos con tomate y espinaca',
      '1 fruta (manzana o pera)',
      'Té verde'
    ]},
    { tipo: 'almoco', icon: '🥗', label: 'Almuerzo', itens: [
      'Ensalada verde con remolacha rallada y zanahoria',
      'Pescado al horno 150g con limón y hierbas',
      'Arroz integral + lentejas',
      'Verduras cocidas al vapor'
    ]},
    { tipo: 'lanche', icon: '🍎', label: 'Merienda', itens: [
      'Shot de vinagre de manzana',
      'Yogur natural + 1 cda de linaza',
      '1 fruta de temporada'
    ]},
    { tipo: 'jantar', icon: '🌙', label: 'Cena', itens: [
      'Tortilla de 3 huevos con champiñones y ensalada verde',
      'Té verde con menta'
    ]}
  ]},
  { dia: 'Miércoles', refeicoes: [
    { tipo: 'cafe', icon: '☀️', label: 'Desayuno', itens: [
      'Shot Monjaro Verde en ayunas',
      'Yogur natural + chía + fresas',
      '1 fruta + té verde frío'
    ]},
    { tipo: 'almoco', icon: '🥗', label: 'Almuerzo', itens: [
      'Ensalada verde con tomate, rábano y pimiento',
      'Pollo guisado con azafrán y romero',
      'Arroz integral + garbanzos',
      'Zapallo + zanahoria cocidos'
    ]},
    { tipo: 'lanche', icon: '🍎', label: 'Merienda', itens: [
      'Shot de vinagre de manzana',
      'Banana + 1 cda de mantequilla de maní',
      'Agua detox (pepino + limón + menta)'
    ]},
    { tipo: 'jantar', icon: '🌙', label: 'Cena', itens: [
      'Caldo verde proteico con pollo deshilachado y col',
      'Té de hierba luisa'
    ]}
  ]},
  { dia: 'Jueves', refeicoes: [
    { tipo: 'cafe', icon: '☀️', label: 'Desayuno', itens: [
      'Shot Monjaro Verde en ayunas',
      'Pan integral + huevo revuelto con cúrcuma',
      '1 fruta (papaya o guayaba)',
      'Té de jengibre con limón'
    ]},
    { tipo: 'almoco', icon: '🥗', label: 'Almuerzo', itens: [
      'Ensalada verde con zanahoria y pepino',
      'Carne magra a la plancha 150g con pimienta negra y ajo',
      'Quinoa + frijoles',
      'Brócoli + coliflor al vapor'
    ]},
    { tipo: 'lanche', icon: '🍎', label: 'Merienda', itens: [
      'Shot de vinagre de manzana',
      'Manzana con cáscara + 10 maníes',
      'Té verde frío'
    ]},
    { tipo: 'jantar', icon: '🌙', label: 'Cena', itens: [
      'Sopa de calabaza con jengibre y canela',
      'Té de jengibre con miel'
    ]}
  ]},
  { dia: 'Viernes', refeicoes: [
    { tipo: 'cafe', icon: '☀️', label: 'Desayuno', itens: [
      'Shot Monjaro Verde en ayunas',
      'Arepa integral con huevo y queso cottage',
      '1 fruta',
      'Té verde o café sin azúcar'
    ]},
    { tipo: 'almoco', icon: '🥗', label: 'Almuerzo', itens: [
      'Ensalada mixta con hojas, pimiento y pepino',
      'Atún en agua con limón y aceite de oliva',
      'Arroz integral + arvejas',
      'Vainitas + zanahoria salteada en aceite de oliva'
    ]},
    { tipo: 'lanche', icon: '🍎', label: 'Merienda', itens: [
      'Shot de vinagre de manzana',
      'Pera + yogur natural',
      'Agua detox'
    ]},
    { tipo: 'jantar', icon: '🌙', label: 'Cena', itens: [
      'Pollo deshilachado con verduras salteadas',
      'Té de hibisco frío'
    ]}
  ]},
  { dia: 'Sábado', refeicoes: [
    { tipo: 'cafe', icon: '☀️', label: 'Desayuno', itens: [
      'Shot Monjaro Verde en ayunas',
      'Tortilla con espinaca y tomate cherry',
      'Pan integral con palta aplastada y limón',
      'Té verde'
    ]},
    { tipo: 'almoco', icon: '🥗', label: 'Almuerzo', itens: [
      'Ensalada verde con zanahoria, remolacha y nueces',
      'Pollo al limón con hierbas frescas',
      'Arroz integral + frijoles',
      'Brócoli al ajo y aceite de oliva'
    ]},
    { tipo: 'lanche', icon: '🍎', label: 'Merienda', itens: [
      'Shot de vinagre de manzana',
      'Guayaba + nueces',
      'Té de hibisco con canela'
    ]},
    { tipo: 'jantar', icon: '🌙', label: 'Cena', itens: [
      'Sopa detox de verduras (zapallo, zanahoria, cebolla, ajo)',
      'Té verde con menta'
    ]}
  ]},
  { dia: 'Domingo', refeicoes: [
    { tipo: 'cafe', icon: '☀️', label: 'Desayuno', itens: [
      'Shot Monjaro Verde en ayunas',
      'Batido verde + avena en hojuelas',
      'Gachas de avena con canela, miel y banana'
    ]},
    { tipo: 'almoco', icon: '🥗', label: 'Almuerzo', itens: [
      'Ensalada verde con pepino y tomate',
      'Proteína a elección (comida libre saludable)',
      'Arroz integral + lentejas',
      'Mix de verduras a la plancha'
    ]},
    { tipo: 'lanche', icon: '🍎', label: 'Merienda', itens: [
      'Shot de vinagre de manzana',
      'Papaya + chía + miel',
      'Té de manzanilla'
    ]},
    { tipo: 'jantar', icon: '🌙', label: 'Cena', itens: [
      'Tortilla proteica + ensalada verde',
      'Té de manzanilla con canela'
    ]}
  ]}
];

/* ============================================
   DATOS - EJERCICIOS
   ============================================ */
const TREINOS = [
  { semana: 'Semana 1-2 — Principiante', descricao: 'Foco: activar el metabolismo y crear el hábito', dias: [
    { dia: 'LUN', nome: 'Caminata acelerada', duracao: '30 min', foco: 'Quema de grasa', series: '1 sesión continua',
      dica: 'Mantén un ritmo acelerado — debes poder hablar pero sentir el corazón acelerado.',
      exercicios: [
        { nome: 'Calentamiento', exec: 'Caminata suave por 5 min para preparar las articulaciones.', serie: '5 min' },
        { nome: 'Caminata acelerada', exec: 'Ritmo fuerte, brazos en movimiento, pasos firmes. Siente el esfuerzo.', serie: '20 min' },
        { nome: 'Enfriamiento', exec: 'Reduce el ritmo gradualmente en los últimos 5 min.', serie: '5 min' }
      ]},
    { dia: 'MAR', nome: 'Entrenamiento A — Tren inferior', duracao: '25 min', foco: 'Glúteos + muslos', series: '3x 12 reps',
      dica: 'Enfócate en sentir el glúteo contraído. Descansa 45 seg entre series.',
      exercicios: [
        { nome: 'Sentadilla libre', exec: 'Pies separados al ancho de hombros. Baja hasta 90°, rodillas detrás de los pies.', serie: '3x 12' },
        { nome: 'Zancada alternada', exec: 'Un paso al frente, rodilla trasera casi en el suelo. Alterna las piernas.', serie: '3x 10 cada' },
        { nome: 'Elevación de cadera', exec: 'Acostada con pies en el suelo, eleva la cadera hasta línea recta. Aprieta el glúteo.', serie: '3x 15' },
        { nome: 'Sentadilla sumo', exec: 'Pies bien abiertos, puntas de pie hacia afuera. Baja despacio.', serie: '3x 12' }
      ]},
    { dia: 'MIÉ', nome: 'Estiramiento + respiración', duracao: '20 min', foco: 'Recuperación activa', series: '1 sesión',
      dica: 'El día de recuperación es tan importante como el entrenamiento. ¡No lo saltes!',
      exercicios: [
        { nome: 'Respiración diafragmática', exec: 'Acostada, mano en el vientre. Inspira 4 seg, sostén 2, espira 6. Repite.', serie: '3 min' },
        { nome: 'Estiramiento isquiotibial', exec: 'Sentada, extiende una pierna y toca la punta del pie. Sostén 30 seg.', serie: '2x 30 seg' },
        { nome: 'Estiramiento de cadera', exec: 'Acostada, lleva una rodilla al pecho. Sostén 30 seg. Alterna.', serie: '2x 30 seg' },
        { nome: 'Torsión de columna', exec: 'Acostada, rodilla doblada va al lado opuesto con brazos abiertos.', serie: '2x 30 seg' },
        { nome: 'Postura del niño (yoga)', exec: 'Arrodillada, extiende los brazos al frente en el suelo. Relaja la columna.', serie: '2 min' }
      ]},
    { dia: 'JUE', nome: 'Entrenamiento B — Tren superior', duracao: '25 min', foco: 'Brazos + espalda', series: '3x 12 reps',
      dica: 'No necesitas peso — usa tu propio cuerpo. Enfócate en la ejecución correcta.',
      exercicios: [
        { nome: 'Flexiones de brazos', exec: 'Manos al ancho de hombros, codos a 45°, core contraído. Rodillas en el suelo si necesitas.', serie: '3x 10' },
        { nome: 'Flexiones con manos abiertas', exec: 'Manos más abiertas que los hombros. Trabaja más el pectoral externo.', serie: '3x 8' },
        { nome: 'Tríceps en el suelo', exec: 'Acostada, manos en los hombros, sube y baja usando solo el tríceps.', serie: '3x 12' },
        { nome: 'Jumping jacks', exec: 'Salta abriendo brazos y piernas al mismo tiempo. Mantén ritmo constante.', serie: '3x 20' }
      ]},
    { dia: 'VIE', nome: 'Caminata + escaleras', duracao: '35 min', foco: 'Cardio funcional', series: '1 sesión',
      dica: 'Si no tienes escaleras, simula subiendo y bajando un escalón. Lo importante es elevar la frecuencia cardíaca.',
      exercicios: [
        { nome: 'Caminata suave', exec: 'Calentamiento — ritmo tranquilo los primeros 10 min.', serie: '10 min' },
        { nome: 'Subida de escaleras', exec: 'Sube y baja repetidamente. Mantén postura erguida.', serie: '15 min' },
        { nome: 'Vuelta a la calma', exec: 'Retoma ritmo moderado para desacelerar el corazón gradualmente.', serie: '10 min' }
      ]},
    { dia: 'SÁB', nome: 'Entrenamiento C — Core y abdomen', duracao: '20 min', foco: 'Definición central', series: '3x 15 reps',
      dica: 'Core fuerte = menos dolor de espalda + mejor postura. Es la base de todo.',
      exercicios: [
        { nome: 'Plancha frontal', exec: 'Codos en el suelo, cuerpo recto como una tabla. No dejes caer ni subir la cadera.', serie: '3x 30 seg' },
        { nome: 'Crunch abdominal', exec: 'Acostada, rodillas dobladas, manos en la cabeza. Sube contrayendo el abdomen.', serie: '3x 15' },
        { nome: 'Mountain Climber', exec: 'Posición de plancha, lleva las rodillas al pecho alternando rápidamente.', serie: '3x 20 total' },
        { nome: 'Plancha lateral', exec: 'Apoyo en el codo lateral, cuerpo recto. Sostén el tiempo indicado. Cambia de lado.', serie: '2x 20 seg cada' },
        { nome: 'Bicicleta abdominal', exec: 'Acostada, codo toca la rodilla opuesta alternando. Movimiento lento y controlado.', serie: '3x 12 cada' }
      ]},
    { dia: 'DOM', nome: 'Descanso activo', duracao: '20 min', foco: 'Recuperación total', series: '1 sesión',
      dica: 'Hoy es día de recargar energías. Una caminata suave o estiramientos. Tu cuerpo crece en el descanso.',
      exercicios: [
        { nome: 'Caminata suave', exec: 'Ritmo muy tranquilo, disfruta el ambiente. Sin presión de velocidad.', serie: '15-20 min' },
        { nome: 'Estiramiento general', exec: 'Cualquier estiramiento que tu cuerpo pida. Escucha las señales.', serie: '5 min' }
      ]}
  ]},
  { semana: 'Semana 3-4 — Intermedio', descricao: 'Foco: intensificar la quema calórica', dias: [
    { dia: 'LUN', nome: 'HIIT — 30s on / 30s off', duracao: '20 min', foco: 'Alta quema calórica', series: '8 rondas',
      dica: 'El HIIT continúa quemando grasa por hasta 24h después del entrenamiento. Da el 100% en los 30s de esfuerzo.',
      exercicios: [
        { nome: 'Calentamiento', exec: 'Jumping jacks suaves + rotación de hombros por 3 min.', serie: '3 min' },
        { nome: 'Burpee', exec: '30s al máximo de intensidad. Agáchate, apoya las manos, extiende las piernas, vuelve y salta.', serie: '30s esfuerzo / 30s pausa' },
        { nome: 'Sentadilla con salto', exec: '30s — agáchate y sube con salto explosivo. Aterriza suave con rodillas levemente dobladas.', serie: '30s esfuerzo / 30s pausa' },
        { nome: 'Mountain Climber', exec: '30s al máximo de velocidad. Rodillas al pecho alternando.', serie: '30s esfuerzo / 30s pausa' },
        { nome: 'Jumping jacks explosivos', exec: '30s — versión más rápida y con salto mayor que el normal.', serie: '30s esfuerzo / 30s pausa' },
        { nome: 'Repite el circuito', exec: 'Haz 2 vueltas completas (4 ejercicios x 2 = 8 rondas total).', serie: '2 vueltas' }
      ]},
    { dia: 'MAR', nome: 'Entrenamiento A intensificado', duracao: '30 min', foco: 'Fuerza + resistencia', series: '4x 12 reps',
      dica: 'Aumenta la dificultad de la sentadilla sosteniendo un objeto pesado (botella de agua llena).',
      exercicios: [
        { nome: 'Sentadilla con pausa', exec: 'Baja hasta 90° y sostén 2 seg antes de subir. Aumenta la tensión en el glúteo.', serie: '4x 12' },
        { nome: 'Zancada con paso largo', exec: 'Paso más largo que lo normal para aumentar el alcance del glúteo.', serie: '4x 12 cada' },
        { nome: 'Elevación de cadera unilateral', exec: 'Misma ejecución pero con una pierna extendida en el aire.', serie: '3x 10 cada' },
        { nome: 'Sentadilla sumo + elevación de talones', exec: 'Sube en punta de pies en la cima de la sentadilla.', serie: '4x 12' }
      ]},
    { dia: 'MIÉ', nome: 'Yoga + movilidad', duracao: '25 min', foco: 'Flexibilidad', series: '1 sesión',
      dica: 'La flexibilidad mejora la ejecución de todos los ejercicios y previene lesiones.',
      exercicios: [
        { nome: 'Saludo al sol (simplificado)', exec: 'De pie, brazos arriba, dobla hacia adelante, manos en el suelo, extiende una pierna atrás. Repite 5x.', serie: '5 repeticiones' },
        { nome: 'Postura del guerrero', exec: 'Paso largo al frente, brazos extendidos a los lados. Sostén 30 seg cada lado.', serie: '2x 30 seg' },
        { nome: 'Perro mirando hacia abajo', exec: 'Manos y pies en el suelo formando una "V". Estira la columna y los isquiotibiales.', serie: '1 min' },
        { nome: 'Torsión sentada', exec: 'Sentada con piernas extendidas, tuerce el tronco hacia un lado con la mano opuesta en la rodilla doblada.', serie: '30 seg cada lado' },
        { nome: 'Postura de la mariposa', exec: 'Sentada, plantas de los pies juntas, rodillas hacia abajo. Inclina el tronco levemente.', serie: '2 min' }
      ]},
    { dia: 'JUE', nome: 'Entrenamiento B intensificado', duracao: '30 min', foco: 'Hipertrofia leve', series: '4x 12 reps',
      dica: 'Para dificultar las flexiones, eleva los pies en una silla. Para facilitar, apoya las rodillas.',
      exercicios: [
        { nome: 'Flexiones con pies elevados', exec: 'Pies en una silla, manos en el suelo. Aumenta el trabajo en hombros y pectoral superior.', serie: '4x 8' },
        { nome: 'Flexiones diamante', exec: 'Manos juntas formando un rombo. Trabaja el tríceps y pectoral interno.', serie: '3x 8' },
        { nome: 'Dips entre sillas', exec: 'Manos en dos superficies estables, baja doblando los codos. Excelente para tríceps.', serie: '4x 10' },
        { nome: 'Jumping jacks con palmada', exec: 'En el salto, da una palmada sobre la cabeza. Mayor intensidad.', serie: '3x 25' }
      ]},
    { dia: 'VIE', nome: 'Circuito funcional', duracao: '35 min', foco: 'Cuerpo completo', series: '3 rondas',
      dica: 'Circuito sin pausa entre ejercicios, 1 min de descanso entre rondas. ¡Este es el entrenamiento más difícil de la semana!',
      exercicios: [
        { nome: 'Burpee', exec: 'Movimiento completo. Agáchate, suelo, extensión, vuelve y salta.', serie: '10 reps' },
        { nome: 'Sentadilla con salto', exec: 'Aterriza suave, rodillas levemente dobladas.', serie: '12 reps' },
        { nome: 'Flexiones de brazos', exec: 'Cadencia controlada — 2 seg bajando, 1 seg subiendo.', serie: '10 reps' },
        { nome: 'Mountain Climber', exec: 'Máxima velocidad por 30 seg.', serie: '30 seg' },
        { nome: 'Elevación de cadera', exec: 'Contracción máxima en la cima. Sostén 1 seg.', serie: '15 reps' },
        { nome: 'Plancha', exec: 'Firme. Respira. No dejes caer la cadera.', serie: '30 seg' }
      ]},
    { dia: 'SÁB', nome: 'HIIT + Core', duracao: '25 min', foco: 'Definición total', series: '4 rondas',
      dica: 'Combina cardio y core en el mismo entrenamiento para máxima eficiencia y quema de grasa abdominal.',
      exercicios: [
        { nome: 'Jumping jacks explosivos', exec: '30s al máximo de intensidad.', serie: '30s' },
        { nome: 'Plancha + toque en el hombro', exec: 'En plancha alta, toca el hombro opuesto alternando. Mantén la cadera estable.', serie: '20 reps' },
        { nome: 'Sentadilla + toque en el suelo', exec: 'Agáchate y toca el suelo con ambas manos en el punto más bajo.', serie: '12 reps' },
        { nome: 'Bicicleta abdominal', exec: 'Codo toca rodilla opuesta. Lento y controlado.', serie: '20 reps' },
        { nome: 'Burpee sin salto', exec: 'Versión más suave: sin saltar al final, solo levántate.', serie: '10 reps' }
      ]},
    { dia: 'DOM', nome: 'Caminata al aire libre', duracao: '40 min', foco: 'Mental + físico', series: '1 sesión',
      dica: 'Salir al aire libre tiene comprobado beneficio en el cortisol (hormona del estrés que acumula grasa abdominal).',
      exercicios: [
        { nome: 'Caminata al aire libre', exec: 'Ritmo moderado, sin auriculares si es posible. Respira profundo y disfruta el ambiente.', serie: '40 min' },
        { nome: 'Estiramiento final', exec: 'Al terminar, dedica 5 min a estirar pantorrillas, isquiotibiales y cadera.', serie: '5 min' }
      ]}
  ]}
];

/* ============================================
   DATOS - RECETAS
   ============================================ */
const RECEITAS = [
  {
    titulo: '⚡ Shot Monjaro Verde', quando: 'Tomar en ayunas, todos los días',
    cor: '#0f5132',
    ingredientes: ['200ml agua tibia', '1 rodaja de jengibre fresco', 'Jugo de ½ limón', '1 pizca de pimienta de cayena', '1 cdta de miel (opcional)'],
    preparo: 'Mezcla todo y toma inmediatamente 15-30 min antes del desayuno. No endulces demasiado. El sabor fuerte es la señal de que está funcionando.',
    beneficio: '⚡ Acelera el metabolismo hasta un 10%, suprime el apetito por 2-3h y tiene poderosa acción antiinflamatoria.'
  },
  {
    titulo: '🍎 Shot Vinagre de Manzana', quando: '15 min antes del almuerzo y la cena',
    cor: '#a0522d',
    ingredientes: ['200ml agua fría', '1 cda vinagre de manzana orgánico', '1 cdta miel', 'Canela al gusto', 'Jengibre en polvo (opcional)'],
    preparo: 'Mezcla bien y toma 15 min antes de las comidas principales. NUNCA lo tomes puro — siempre diluido en agua para proteger el esófago.',
    beneficio: '📉 Reduce los picos de insulina, disminuye la absorción de carbohidratos y prolonga la saciedad por más tiempo.'
  },
  {
    titulo: '🌊 Agua Detox Diaria', quando: 'A lo largo de todo el día',
    cor: '#0077b6',
    ingredientes: ['1.5L de agua filtrada', '1 pepino en rodajas', '1 limón en rodajas', 'Hojas de menta fresca', 'Jengibre en rodajas finas'],
    preparo: 'Pon todo en una jarra y deja en el refrigerador de un día para otro. Sustituye refrescos y jugos. Bebe a lo largo del día entero.',
    beneficio: '💧 Diurético natural, reduce la hinchazón, mejora la digestión y da sensación de saciedad entre comidas.'
  },
  {
    titulo: '🍵 Té Quema Grasa Nocturno', quando: '30 min antes de dormir',
    cor: '#4a235a',
    ingredientes: ['1 bolsita de té verde o hibisco', '1 cdta canela en polvo', '1 cdta jengibre rallado', '200ml agua caliente', 'Miel al gusto'],
    preparo: 'Deja en infusión por 5 minutos. Toma tibio 30 min antes de dormir. El metabolismo continúa activo durante el sueño.',
    beneficio: '🌙 Quema grasa durante el sueño, reduce el cortisol, mejora la calidad del sueño y la recuperación.'
  },
  {
    titulo: '💚 Batido Verde Supresor', quando: 'Desayuno o merienda',
    cor: '#1a6b3c',
    ingredientes: ['1 hoja de col rizada', '½ pepino', '1 limón (jugo)', '1 rodaja de piña', '200ml agua de coco', '1 cdta jengibre'],
    preparo: 'Licúa todo. NO cueles — las fibras son el secreto de la saciedad. Toma inmediatamente después de licuar.',
    beneficio: '🌿 Rica en fibras solubles que forman un gel en el estómago, prolongando la saciedad por hasta 4h. Detox del hígado.'
  },
  {
    titulo: '🌶️ Combo Termogénico', quando: 'Agregar en todas las comidas',
    cor: '#c0392b',
    ingredientes: ['Cúrcuma (azafrán de la tierra)', 'Pimienta negra molida (activa la cúrcuma 2000x)', 'Canela en polvo', 'Jengibre fresco o en polvo', 'Aceite de oliva extra virgen'],
    preparo: 'Usa estos 5 condimentos en TODAS las comidas. La combinación cúrcuma + pimienta negra juntas es fundamental. No tienen sabor fuerte.',
    beneficio: '🔥 Aumenta la temperatura corporal, acelera el metabolismo, tiene acción antiinflamatoria y mejora la sensibilidad a la insulina.'
  }
];

const TERMOGENICOS = [
  { nome: '🫚 Jengibre', como: 'Raíz fresca o en polvo en las comidas', porque: 'Aumenta la temperatura corporal, acelera el metabolismo hasta un 8%' },
  { nome: '🟤 Canela', como: 'En polvo en el café, batidos y platos', porque: 'Regula el azúcar en sangre, reduce la compulsión por dulces' },
  { nome: '🌶️ Pimienta de cayena', como: 'Pizca en jugos y platos', porque: 'Capsaicina = quema hasta 200 calorías extras por día' },
  { nome: '🟡 Cúrcuma', como: 'En polvo con pimienta negra (obligatorio)', porque: 'Antiinflamatorio, bloquea acumulación de grasa' },
  { nome: '🍵 Té verde', como: '2-3 tazas por día sin azúcar', porque: 'EGCG acelera la oxidación de grasa mientras descansas' },
  { nome: '🌺 Hibisco', como: 'Té frío o caliente (sin azúcar)', porque: 'Inhibe enzima que acumula grasa, diurético natural' },
  { nome: '🍎 Manzana con cáscara', como: 'Merienda intermedia', porque: 'Pectina forma un gel que retarda absorción de grasa' },
  { nome: '🥚 Huevos', como: 'En el desayuno', porque: 'Proteína de alto valor biológico = saciedad por 4-5h' },
  { nome: '🌾 Avena', como: 'Gachas o batidos', porque: 'Beta-glucano retarda absorción de azúcar, evita picos de insulina' },
  { nome: '🍶 Vinagre de manzana', como: 'Diluido 15 min antes de las comidas', porque: 'Reduce el pico glucémico, mejora saciedad y flora intestinal' }
];

/* ============================================
   STATE
   ============================================ */
let state = {
  perfil: {},
  diaCardapio: 0,
  semanaAtiva: 0,
  treinos: {},
  progresso: [],
  grafico: null
};

function salvarState() {
  localStorage.setItem('monjaroNaturalES', JSON.stringify({
    perfil: state.perfil,
    treinos: state.treinos,
    progresso: state.progresso
  }));
}

function carregarState() {
  try {
    const salvo = localStorage.getItem('monjaroNaturalES');
    if (salvo) {
      const dados = JSON.parse(salvo);
      state.perfil    = dados.perfil    || {};
      const t = dados.treinos || {};
      Object.keys(t).forEach(k => {
        if (typeof t[k] === 'boolean') t[k] = t[k] ? ['migrado'] : [];
      });
      state.treinos   = t;
      state.progresso = dados.progresso || [];
    }
  } catch(e) {}
}

/* ============================================
   TOAST
   ============================================ */
function showToast(msg) {
  let t = document.getElementById('toast-el');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    t.id = 'toast-el';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

/* ============================================
   TABS
   ============================================ */
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + tab).classList.add('active');
      if (tab === 'progresso') renderGrafico();
    });
  });
}

/* ============================================
   PERFIL
   ============================================ */
function calcularPerfil() {
  const nome     = document.getElementById('nome').value.trim();
  const idade    = parseFloat(document.getElementById('idade').value);
  const sexo     = document.getElementById('sexo').value;
  const altura   = parseFloat(document.getElementById('altura').value);
  const peso     = parseFloat(document.getElementById('peso').value);
  const pesoMeta = parseFloat(document.getElementById('pesoMeta').value);
  const atividade= parseFloat(document.getElementById('atividade').value);
  const prazo    = parseFloat(document.getElementById('prazo').value);

  if (!sexo || isNaN(idade) || isNaN(altura) || isNaN(peso)) {
    showToast('⚠️ ¡Completa todos los campos obligatorios!');
    return;
  }

  const imc = peso / ((altura / 100) ** 2);
  const tmb = sexo === 'M'
    ? 88.36 + (13.4 * peso) + (4.8 * altura) - (5.7 * idade)
    : 447.6  + (9.2  * peso) + (3.1 * altura) - (4.3 * idade);
  const tdee    = tmb * atividade;
  const calMeta = tdee - 500;
  const perder  = isNaN(pesoMeta) ? null : peso - pesoMeta;

  let imcClass, imcColor;
  if      (imc < 18.5) { imcClass = 'Bajo peso';        imcColor = '#0d6efd'; }
  else if (imc < 25)   { imcClass = 'Peso normal ✅';   imcColor = '#198754'; }
  else if (imc < 30)   { imcClass = 'Sobrepeso';         imcColor = '#fd7e14'; }
  else if (imc < 35)   { imcClass = 'Obesidad I';        imcColor = '#dc3545'; }
  else                 { imcClass = 'Obesidad II+';      imcColor = '#721c24'; }

  document.getElementById('resultados').style.display = 'grid';
  document.getElementById('res-imc').textContent       = imc.toFixed(1);
  document.getElementById('res-imc-class').textContent = imcClass;
  document.getElementById('res-imc-class').style.background = imcColor + '22';
  document.getElementById('res-imc-class').style.color      = imcColor;
  document.getElementById('res-cal').textContent   = Math.round(calMeta);
  document.getElementById('res-tmb').textContent   = Math.round(tmb);
  document.getElementById('res-perder').textContent = perder !== null ? perder.toFixed(1) : '—';

  let dica = '';
  if (nome) dica += `¡Hola, <strong>${nome}</strong>! `;
  if (imc < 25) {
    dica += `¡Tu IMC está excelente! Enfócate en mantener el peso y ganar definición muscular.`;
  } else if (perder !== null && prazo > 0) {
    const semanaIdeal = (perder / 0.5).toFixed(0);
    dica += `Para perder <strong>${perder.toFixed(1)} kg</strong> de forma saludable, lo ideal son <strong>${semanaIdeal} semanas</strong> (0.5 kg/semana). `;
    dica += `Consume <strong>${Math.round(calMeta)} kcal/día</strong> y sigue el protocolo completo.`;
  } else {
    dica += `Tu metabolismo basal es <strong>${Math.round(tmb)} kcal/día</strong>. Consume <strong>${Math.round(calMeta)} kcal/día</strong> para adelgazar con seguridad.`;
  }

  const dicaBox = document.getElementById('dica-perfil');
  document.getElementById('dica-texto').innerHTML = dica;
  dicaBox.style.display = 'flex';

  state.perfil = { nome, idade, sexo, altura, peso, pesoMeta, atividade, prazo, imc, tmb, calMeta };
  salvarState();
  showToast('✅ ¡Metas calculadas con éxito!');
}

function preencherPerfil() {
  if (!state.perfil.nome) return;
  const p = state.perfil;
  const setVal = (id, val) => { const el = document.getElementById(id); if (el && val !== undefined) el.value = val; };
  setVal('nome', p.nome); setVal('idade', p.idade); setVal('sexo', p.sexo);
  setVal('altura', p.altura); setVal('peso', p.peso); setVal('pesoMeta', p.pesoMeta);
  setVal('atividade', p.atividade); setVal('prazo', p.prazo);
  if (p.imc) calcularPerfil();
}

/* ============================================
   PLAN ALIMENTARIO
   ============================================ */
function renderCardapio(dayIndex) {
  state.diaCardapio = dayIndex;
  const dia = CARDAPIO[dayIndex];
  const container = document.getElementById('cardapio-content');
  container.innerHTML = `<h3 style="color:var(--verde-escuro);font-size:1rem;margin-bottom:14px;font-weight:700;">📅 ${dia.dia}</h3>`;
  dia.refeicoes.forEach(ref => {
    const card = document.createElement('div');
    card.className = 'refeicao-card';
    card.innerHTML = `
      <div class="refeicao-header ${ref.tipo}"><span>${ref.icon}</span><span>${ref.label}</span></div>
      <div class="refeicao-items">${ref.itens.map(item => `<div class="refeicao-item">${item}</div>`).join('')}</div>`;
    container.appendChild(card);
  });
}

function initCardapio() {
  document.querySelectorAll('.day-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.day-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCardapio(parseInt(btn.dataset.day));
    });
  });
  renderCardapio(0);
}

/* ============================================
   EJERCICIOS
   ============================================ */
function renderTreinos(semanaIdx) {
  state.semanaAtiva = semanaIdx;
  const semana = TREINOS[semanaIdx];
  const container = document.getElementById('treinos-content');
  const totalFeitos = Object.values(state.treinos).reduce((acc, d) => acc + (Array.isArray(d) ? d.length : 0), 0);
  const streak = calcularStreak();

  container.innerHTML = `
    <div class="streak-painel">
      <div class="streak-item"><span class="streak-numero">${totalFeitos}</span><span class="streak-label">entrenamientos totales</span></div>
      <div class="streak-divider"></div>
      <div class="streak-item"><span class="streak-numero">${streak} 🔥</span><span class="streak-label">días seguidos</span></div>
      <div class="streak-divider"></div>
      <div class="streak-item"><span class="streak-numero">${renderMinicalendario()}</span><span class="streak-label">últimos 7 días</span></div>
    </div>
    <div class="card" style="margin-bottom:16px;">
      <p style="font-size:0.85rem;color:var(--cinza-medio);">📌 ${semana.descricao} &nbsp;·&nbsp; <em>Toca un día para ver los ejercicios</em></p>
    </div>`;

  semana.dias.forEach((dia, idx) => {
    const key = `${semanaIdx}-${idx}`;
    const datas = Array.isArray(state.treinos[key]) ? state.treinos[key] : [];
    const vezes = datas.length;
    const acordeonId = `acordeon-${semanaIdx}-${idx}`;
    const exHtml = dia.exercicios ? dia.exercicios.map(ex => `
      <div class="acordeon-exercicio">
        <div class="acordeon-ex-nome">${ex.nome}</div>
        <div class="acordeon-ex-exec">${ex.exec}</div>
        <span class="exercicio-serie">${ex.serie}</span>
      </div>`).join('') : '';
    const historicoHtml = vezes > 0 ? `
      <div class="historico-datas">
        <span class="historico-label">📅 Hecho ${vezes}x:</span>
        ${datas.slice(-5).reverse().map(d => `<span class="historico-data">${formatarData(d)}</span>`).join('')}
        ${vezes > 5 ? `<span class="historico-mais">+${vezes - 5} más</span>` : ''}
      </div>` : '';

    const card = document.createElement('div');
    card.className = 'treino-card';
    card.innerHTML = `
      <div class="treino-header" onclick="toggleAcordeon('${acordeonId}', this)">
        <span class="treino-dia">${dia.dia}</span>
        <div class="treino-info">
          <div class="treino-nome">${dia.nome}</div>
          <div class="treino-detalhe">⏱ ${dia.duracao} &nbsp;|&nbsp; 🎯 ${dia.foco} &nbsp;|&nbsp; 🔁 ${dia.series}</div>
        </div>
        <div class="treino-contador-badge ${vezes > 0 ? 'ativo' : ''}" id="badge-${key}">${vezes > 0 ? `${vezes}x` : ''}</div>
        <div class="acordeon-seta">▼</div>
      </div>
      <div class="acordeon-body" id="${acordeonId}">
        <div class="acordeon-dica"><span>💡</span> ${dia.dica || ''}</div>
        <div class="acordeon-lista">${exHtml}</div>
        ${historicoHtml}
        <div class="acordeon-footer">
          <button class="btn-concluir ${vezes > 0 ? 'concluido' : ''}" id="btn-${key}" onclick="toggleTreinoBtn('${key}', this, event)">
            ${vezes > 0 ? `✅ Completado ${vezes}x — Registrar de nuevo` : '⬜ Marcar como completado hoy'}
          </button>
        </div>
      </div>`;
    container.appendChild(card);
  });
}

function toggleAcordeon(id, headerEl) {
  const body = document.getElementById(id);
  const seta = headerEl.querySelector('.acordeon-seta');
  const aberto = body.classList.contains('aberto');
  document.querySelectorAll('.acordeon-body').forEach(b => b.classList.remove('aberto'));
  document.querySelectorAll('.acordeon-seta').forEach(s => s.classList.remove('aberto'));
  if (!aberto) {
    body.classList.add('aberto');
    seta.classList.add('aberto');
    setTimeout(() => body.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  }
}

function toggleTreinoBtn(key, btnEl, event) {
  event.stopPropagation();
  if (!Array.isArray(state.treinos[key])) state.treinos[key] = [];
  const hoje = new Date().toISOString().slice(0, 10);
  const jaFezHoje = state.treinos[key].includes(hoje);
  if (jaFezHoje) {
    state.treinos[key] = state.treinos[key].filter(d => d !== hoje);
    showToast('Registro de hoy eliminado');
  } else {
    state.treinos[key].push(hoje);
    showToast('✅ ¡Entrenamiento registrado! 💪');
  }
  salvarState();
  renderTreinos(state.semanaAtiva);
  const acordeonId = `acordeon-${key}`;
  const body = document.getElementById(acordeonId);
  if (body) {
    body.classList.add('aberto');
    const seta = body.closest('.treino-card')?.querySelector('.acordeon-seta');
    if (seta) seta.classList.add('aberto');
  }
}

function formatarData(isoStr) {
  if (!isoStr || isoStr === 'migrado') return '—';
  const [y, m, d] = isoStr.split('-');
  return `${d}/${m}`;
}

function calcularStreak() {
  const todasDatas = new Set();
  Object.values(state.treinos).forEach(datas => {
    if (Array.isArray(datas)) datas.forEach(d => { if (d && d !== 'migrado') todasDatas.add(d); });
  });
  if (!todasDatas.size) return 0;
  const sorted = Array.from(todasDatas).sort().reverse();
  const hoje = new Date().toISOString().slice(0, 10);
  const ontem = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  if (sorted[0] !== hoje && sorted[0] !== ontem) return 0;
  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const diff = (new Date(sorted[i - 1]) - new Date(sorted[i])) / 864e5;
    if (diff === 1) streak++;
    else break;
  }
  return streak;
}

function renderMinicalendario() {
  const todasDatas = new Set();
  Object.values(state.treinos).forEach(datas => {
    if (Array.isArray(datas)) datas.forEach(d => { if (d && d !== 'migrado') todasDatas.add(d); });
  });
  const emojis = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10);
    emojis.push(todasDatas.has(d) ? '🔥' : '⬜');
  }
  return emojis.join('');
}

function initTreinos() {
  document.querySelectorAll('.week-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.week-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTreinos(parseInt(btn.dataset.week));
    });
  });
  renderTreinos(0);
}

/* ============================================
   PROGRESO
   ============================================ */
function registrarPeso() {
  const semana  = parseInt(document.getElementById('reg-semana').value);
  const peso    = parseFloat(document.getElementById('reg-peso').value);
  const cintura = parseFloat(document.getElementById('reg-cintura').value) || null;
  if (isNaN(semana) || isNaN(peso)) { showToast('⚠️ ¡Ingresa la semana y el peso!'); return; }
  const idx = state.progresso.findIndex(p => p.semana === semana);
  if (idx >= 0) { state.progresso[idx] = { semana, peso, cintura }; }
  else { state.progresso.push({ semana, peso, cintura }); state.progresso.sort((a, b) => a.semana - b.semana); }
  salvarState();
  document.getElementById('reg-semana').value = '';
  document.getElementById('reg-peso').value   = '';
  document.getElementById('reg-cintura').value = '';
  renderTabelaProgresso();
  renderGrafico();
  verificarConquistas();
  showToast('💾 ¡Peso registrado!');
}

function renderTabelaProgresso() {
  const container = document.getElementById('tabela-progresso');
  if (!state.progresso.length) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">📊</div><p>Ningún registro aún.<br>¡Empieza registrando tu peso inicial!</p></div>`;
    return;
  }
  const pesoInicial = state.progresso[0].peso;
  let html = `<div style="overflow-x:auto"><table class="progresso-table"><thead><tr>
    <th>Semana</th><th>Peso (kg)</th><th>Variación</th><th>Cintura</th><th></th>
  </tr></thead><tbody>`;
  state.progresso.forEach((reg, i) => {
    const anterior = i > 0 ? state.progresso[i - 1].peso : reg.peso;
    const diff = reg.peso - anterior;
    const total = reg.peso - pesoInicial;
    const badgeClass = diff <= 0 ? 'badge-positivo' : 'badge-neutro';
    const sinal = diff > 0 ? '+' : '';
    html += `<tr>
      <td><strong>Sem. ${reg.semana}</strong></td>
      <td><strong>${reg.peso} kg</strong></td>
      <td>
        <span class="badge-perda ${badgeClass}">${sinal}${diff.toFixed(1)} kg</span>
        ${i > 0 ? `<br><small style="color:var(--cinza-medio)">${total <= 0 ? '▼' : '▲'} ${Math.abs(total).toFixed(1)} kg total</small>` : '<small style="color:var(--cinza-medio)">inicial</small>'}
      </td>
      <td>${reg.cintura ? reg.cintura + ' cm' : '—'}</td>
      <td><button class="btn-small btn-danger" onclick="deletarRegistro(${reg.semana})">✕</button></td>
    </tr>`;
  });
  html += '</tbody></table></div>';
  container.innerHTML = html;
}

function deletarRegistro(semana) {
  state.progresso = state.progresso.filter(p => p.semana !== semana);
  salvarState(); renderTabelaProgresso(); renderGrafico(); verificarConquistas();
  showToast('🗑️ Registro eliminado');
}

function renderGrafico() {
  const canvas = document.getElementById('grafico-peso');
  if (!canvas) return;
  if (state.grafico) { state.grafico.destroy(); state.grafico = null; }
  if (!state.progresso.length) { canvas.style.display = 'none'; return; }
  canvas.style.display = 'block';
  const labels = state.progresso.map(p => `Sem. ${p.semana}`);
  const pesos  = state.progresso.map(p => p.peso);
  const meta   = state.perfil.pesoMeta;
  const datasets = [{
    label: 'Mi Peso (kg)', data: pesos,
    borderColor: '#198754', backgroundColor: 'rgba(25,135,84,0.1)',
    borderWidth: 3, pointRadius: 5, pointBackgroundColor: '#198754', tension: 0.3, fill: true
  }];
  if (meta) datasets.push({ label: `Meta: ${meta} kg`, data: labels.map(() => meta), borderColor: '#fd7e14', borderWidth: 2, borderDash: [6,4], pointRadius: 0, tension: 0, fill: false });
  state.grafico = new Chart(canvas, {
    type: 'line', data: { labels, datasets },
    options: { responsive: true, plugins: { legend: { position: 'top' }, tooltip: { callbacks: { label: ctx => ` ${ctx.parsed.y} kg` } } }, scales: { y: { title: { display: true, text: 'Peso (kg)' }, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } } }
  });
}

function verificarConquistas() {
  if (!state.progresso.length) return;
  const box = document.getElementById('conquistas-box');
  const list = document.getElementById('conquistas-list');
  const inicial = state.progresso[0].peso;
  const atual   = state.progresso[state.progresso.length - 1].peso;
  const perdeu  = inicial - atual;
  const conquistas = [];
  if (state.progresso.length >= 1) conquistas.push({ icon: '🌱', txt: '¡Primer registro hecho! El viaje comenzó.' });
  if (perdeu >= 1)  conquistas.push({ icon: '🥉', txt: `¡1 kg perdido! (${perdeu.toFixed(1)} kg en total)` });
  if (perdeu >= 3)  conquistas.push({ icon: '🥈', txt: `¡3 kg perdidos! ¡Vas por el camino correcto!` });
  if (perdeu >= 5)  conquistas.push({ icon: '🥇', txt: `¡5 kg perdidos! ¡El Protocolo Monjaro funcionando!` });
  if (perdeu >= 10) conquistas.push({ icon: '🏆', txt: `¡10 kg perdidos! ¡Transformación increíble!` });
  if (state.progresso.length >= 4) conquistas.push({ icon: '📆', txt: '¡1 mes de consistencia! ¡Felicitaciones!' });
  if (conquistas.length) {
    box.style.display = 'block';
    list.innerHTML = conquistas.map(c => `<div class="conquista-item"><span style="font-size:1.3rem">${c.icon}</span> ${c.txt}</div>`).join('');
  }
}

/* ============================================
   RECETAS
   ============================================ */
function renderReceitas() {
  const container = document.getElementById('receitas-content');
  container.innerHTML = RECEITAS.map(rec => `
    <div class="receita-card">
      <div class="receita-header" style="background:${rec.cor}">${rec.titulo} <span style="font-size:0.78rem;font-weight:400;opacity:0.85;margin-left:8px">⏰ ${rec.quando}</span></div>
      <div class="receita-body">
        <div class="receita-ingredientes">
          <h4>Ingredientes</h4>
          <ul>${rec.ingredientes.map(i => `<li>${i}</li>`).join('')}</ul>
        </div>
        <div class="receita-preparo">
          <h4>Cómo preparar</h4>
          <p style="font-size:0.88rem;color:var(--cinza-escuro);line-height:1.6">${rec.preparo}</p>
        </div>
      </div>
      <div class="receita-beneficio"><span>💡</span> ${rec.beneficio}</div>
    </div>`).join('');

  const tContainer = document.getElementById('termogenicos-content');
  tContainer.innerHTML = `<div class="termogenico-grid">${TERMOGENICOS.map(t => `
    <div class="termogenico-item">
      <div><div class="termogenico-nome">${t.nome}</div><div style="font-size:0.78rem;color:var(--cinza-medio);margin-top:2px">📌 ${t.como}</div></div>
      <div class="termogenico-desc">${t.porque}</div>
    </div>`).join('')}</div>`;
}

/* ============================================
   INIT
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  carregarState();
  initTabs();
  initCardapio();
  initTreinos();
  renderReceitas();
  renderTabelaProgresso();
  preencherPerfil();
  ['nome','idade','sexo','altura','peso','pesoMeta','atividade','prazo'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('keypress', e => { if (e.key === 'Enter') calcularPerfil(); });
  });
});
