// Recipe data from the Britânia Multipane manual (docs/manual), corrected by hand.
// Edit this file directly. See README.md for the format.
const PROGRAM_NAMES = {"1": "Normal", "2": "Francês", "3": "Integral", "4": "Rápido", "5": "Doce", "6": "Ultra Rápido I", "7": "Ultra Rápido II", "8": "Massa", "9": "Geléia", "10": "Bolo", "11": "Sanduíche", "12": "Assar"};
const RECIPES = [
 {
  "id": "pao-rapido",
  "name": "Pão Rápido",
  "category": "Pães rápidos",
  "programs": [
   10
  ],
  "programNote": "O manual chama este ciclo de \"Rápido\", mas manda selecionar o programa 10 (Bolo). Se o resultado não ficar bom, teste o programa 4 (Rápido).",
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "2 copos de água morna",
       "3 colheres (sopa) de óleo/margarina",
       "2 colheres (sopa) de leite em pó",
       "3 colheres (sopa) de açúcar",
       "2 colheres (chá) de sal",
       "4 ½ copos de farinha de trigo",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-branco-tradicional",
  "name": "Pão Branco Tradicional",
  "category": "Pães tradicionais",
  "programs": [
   1,
   11
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": true,
  "variants": [
   {
    "size": "450 g",
    "groups": [
     {
      "title": null,
      "items": [
       "2/3 copo de água",
       "1 colher (sopa) de margarina",
       "1 colher (chá) de sal",
       "1 colher (sopa) de leite em pó",
       "1 colher de sopa de açúcar",
       "2 copos de farinha de trigo especial",
       "1 colher (chá) de fermento biológico seco instantâneo."
      ]
     }
    ]
   },
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "1 colher (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "1 colher (sopa) de leite em pó",
       "2 colheres (sopa) de açúcar",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   },
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de água",
       "1 ½ colher (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "4 colheres (sopa) de leite em pó",
       "2 colheres (sopa) de açúcar",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-basico-sem-acucar",
  "name": "Pão Básico sem Açúcar",
  "category": "Pães rápidos",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite com 1 ovo (adicionar primeiramente o ovo e completar com leite morno)",
       "1 colher de chá de sal",
       "2 colheres de sopa de óleo vegetal",
       "2 colheres de sopa de adoçante dietético para culinária forno e fogão",
       "3 copos de farinha de trigo especial",
       "2 colheres de chá de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-leite",
  "name": "Pão de Leite",
  "category": "Pães tradicionais",
  "programs": [
   1,
   11
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "450 g",
    "groups": [
     {
      "title": null,
      "items": [
       "3/4 copo de leite com 1 ovo (coloque o ovo no recipiente e complete com leite)",
       "1 colher (sopa) de creme de leite sem soro",
       "1 colher (chá) de sal",
       "1 colher (sopa) de açúcar",
       "2 copos de farinha de trigo especial",
       "1 colher (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   },
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite com 1 ovo (coloque o ovo no recipiente e complete com leite)",
       "1 ½ colher (sopa) de creme de leite sem soro",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   },
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de leite com 1 ovo (coloque o ovo no recipiente e complete com leite)",
       "2 colheres (sopa) de creme de leite sem soro",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-branco-de-manteiga",
  "name": "Pão Branco de Manteiga",
  "category": "Pães tradicionais",
  "programs": [
   1,
   11
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "450 g",
    "groups": [
     {
      "title": null,
      "items": [
       "3/4 copo de leite com 1 ovo (coloque o ovo no recipiente e complete com leite)",
       "1 colher (sopa) de manteiga",
       "1 ½ colher (chá) de sal",
       "1 colher (sopa) de açúcar",
       "2 copos de farinha de trigo especial",
       "1 colher (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   },
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite com 1 ovo (coloque o ovo no recipiente e complete com leite)",
       "1 ½ colher (sopa) de manteiga",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo."
      ]
     }
    ]
   },
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de leite com 1 ovo (coloque o ovo no recipiente e complete com leite)",
       "2 colheres (sopa) de manteiga",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-frances",
  "name": "Pão Francês",
  "category": "Pães tradicionais",
  "programs": [
   2
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "450 g",
    "groups": [
     {
      "title": null,
      "items": [
       "3/4 copo de água",
       "1 colher (sopa) de azeite de oliva",
       "1 colher (chá) de sal",
       "1 colher (sopa) de açúcar",
       "2 copos de farinha de trigo especial",
       "1 colher (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   },
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "1 colher (sopa) de azeite de oliva",
       "1 ½ colher (chá) de sal",
       "1 ½ colher (sopa) de açúcar",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   },
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de água",
       "1 ½ colher (sopa) de azeite de oliva",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo."
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-ultra-rapido-i",
  "name": "Pão Ultra Rápido I",
  "category": "Pães rápidos",
  "programs": [
   6
  ],
  "programNote": "Para obter o melhor resultado, selecione a cor da casca “Escura”.",
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água morna",
       "2 colheres (sopa) de açúcar",
       "2 colheres (sopa) de leite em pó (opcional)",
       "2 colheres (sopa) de margarina ou óleo",
       "1 colher (chá) de sal",
       "3 copos de farinha de trigo",
       "1 colher de sopa de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Nos primeiros 6 minutos, abra a tampa e verifique o ponto da massa: ela deve ser uma bola homogênea, sem grudar na forma.",
   "Se estiver muito dura, adicione 1 colher (sopa) de água. Se estiver mole (não forma a bolinha), adicione um pouco mais de trigo.",
   "Feche a tampa e não volte a abri-la até o final do preparo do pão."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-ultra-rapido-ii",
  "name": "Pão Ultra Rápido II",
  "category": "Pães rápidos",
  "programs": [
   7
  ],
  "programNote": "Para obter o melhor resultado, selecione a cor da casca “Escura”.",
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "2 copos de água morna",
       "3 colheres (sopa) de açúcar",
       "3 colheres (sopa) de leite em pó (opcional)",
       "3 colheres (sopa) de margarina ou óleo",
       "2 colheres (chá) de sal",
       "5 copos de farinha de trigo",
       "2 colheres (sopa) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Nos primeiros 6 minutos, abra a tampa e verifique o ponto da massa: ela deve ser uma bola homogênea, sem grudar na forma.",
   "Se estiver muito dura, adicione 1 colher (sopa) de água. Se estiver mole (não forma a bolinha), adicione um pouco mais de trigo.",
   "Feche a tampa e não volte a abri-la até o final do preparo do pão."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-colonial",
  "name": "Pão Colonial",
  "category": "Pães tradicionais",
  "programs": [
   1,
   11
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite com 1 ovo (colocar o ovo dentro do copo e completar o copo com leite)",
       "1 colher (sopa) de margarina ou manteiga",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   },
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de leite com 1 ovo (colocar o ovo dentro do copo e completar o copo com leite)",
       "1 ½ colher (sopa) de margarina ou manteiga",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "tranca-recheada-com-peito-de-peru-e-provolone",
  "name": "Trança Recheada com Peito de Peru e Provolone",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": "Massa",
      "items": [
       "1 ovo",
       "1 copo de leite ou 1 copo de água com 3 colheres (sopa) de leite em pó",
       "2 colheres (sopa) de manteiga, margarina ou óleo",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "3 copos de farinha de trigo",
       "1 ½ colher (sopa) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Recheio (entra depois que a massa for sovada)",
      "items": [
       "150 g de peito de peru fatiado",
       "150 g de queijo provolone fatiado ou ralado de modo grosso"
      ],
      "later": true
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), deixe a panificadora sovar a massa.",
   "Quando terminar de sovar, retire a forma da panificadora, tire a massa de dentro da forma, remova o batedor e divida a massa em 2 porções.",
   "Em superfície untada ou enfarinhada, abra as porções e forme 2 retângulos.",
   "Distribua o recheio em cada retângulo e reserve um pouco de queijo.",
   "Enrole como rocambole.",
   "Enrole os dois rocamboles de massa para fazer uma trança.",
   "Coloque na panificadora, polvilhe com o queijo reservado e deixe completar o ciclo."
  ],
  "notes": [],
  "loadStep": "Coloque na forma, na ordem da lista, só os ingredientes da massa.",
  "before": [],
  "sizeOption": null
 },
 {
  "id": "tranca-de-frutas",
  "name": "Trança de Frutas",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": "Massa",
      "items": [
       "1 1/3 copo de água",
       "1 ovo",
       "4 colheres (sopa) de manteiga/margarina",
       "1 ½ colher (chá) de sal",
       "8 colheres (sopa) de açúcar",
       "1 colher (chá) de essência de baunilha",
       "2 colheres (sopa) de leite em pó",
       "4 copos de farinha de trigo",
       "2 colheres (chá) de fermento biológico seco instantâneo",
       "1 colher (sopa) de essência de panetone (opcional)"
      ]
     },
     {
      "title": "Recheio (entra depois que a massa for sovada)",
      "items": [
       "1 ½ copo de frutas cristalizadas"
      ],
      "later": true
     }
    ]
   }
  ],
  "steps": [
   "Após o sinal sonoro (bip) deixar sovar a massa.",
   "Quando terminar de sovar, retirar a forma da Panificadora, tirar a massa, remover o batedor e dividir a massa em 2 porções.",
   "Em superfície untada ou enfarinhada, abrir as porções de massa e formar 2 retângulos.",
   "Distribuir as frutas em cada retângulo.",
   "Enrolar como rocambole.",
   "Enrolar os dois rocamboles de massa para fazer uma trança.",
   "Colocar a trança na forma e recolocar a forma na Panificadora.",
   "Fechar a tampa e deixar completar o ciclo."
  ],
  "notes": [
   "No manual a essência de panetone aparece na lista do recheio, mas o manual só manda deixar de fora as frutas; por isso ela fica na forma."
  ],
  "loadStep": "Coloque na forma, na ordem da lista, todos os ingredientes da massa (incluindo a essência de panetone). Deixe de fora só as frutas.",
  "before": [],
  "sizeOption": null
 },
 {
  "id": "pao-de-cenoura",
  "name": "Pão de Cenoura",
  "category": "Pães especiais",
  "programs": [
   1,
   11
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "450 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1/3 copo de água",
       "1 colher (sopa) de manteiga",
       "1 colher (chá) de sal",
       "3 colheres (sopa) de cenoura ralada",
       "1 ½ colher (sopa) de açúcar",
       "2 copos de farinha de trigo especial",
       "1 colher (chá) de fermento biológico seco"
      ]
     }
    ]
   },
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "1 colher (sopa) de manteiga",
       "1 ½ colher (chá) de sal",
       "4 colheres (sopa) de cenoura ralada",
       "2 colheres (sopa) de açúcar",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   },
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de água",
       "1 ½ colher (sopa) de manteiga",
       "1 ½ colher (chá) de sal",
       "5 colheres (sopa) de cenoura ralada",
       "3 colheres (sopa) de açúcar",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-laranja",
  "name": "Pão de Laranja",
  "category": "Pães especiais",
  "programs": [
   1,
   11
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "450 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1/3 copo de polpa de laranja",
       "1 colher (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "1 colher (sopa) de açúcar",
       "2 colheres (sopa) de leite em pó",
       "2 copos de farinha de trigo especial",
       "1 colher (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   },
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de polpa de laranja",
       "1 colher (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "2 colheres (sopa) de leite em pó",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   },
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de polpa de laranja",
       "1 ½ colher (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "4 colheres (sopa) de leite em pó",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-goiaba",
  "name": "Pão de Goiaba",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de água com 3 ovos (colocar primeiramente os ovos no recipiente e completar com água)",
       "2 colheres (chá) de sal",
       "2 colheres (sopa) leite em pó (opcional)",
       "2 colheres (sopa) de açúcar",
       "4 colheres (sopa) manteiga",
       "4 copos de farinha de trigo",
       "2 ½ colheres (chá) de fermento seco"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "1 copo de Goiabada"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Corte a goiabada em cubinhos e passe na farinha de trigo.",
   "Depois do sinal sonoro (bip), espere a massa bater por cerca de 5 minutos, abra a tampa e adicione a goiabada.",
   "Feche a tampa; a panificadora continua o preparo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-iogurte",
  "name": "Pão de Iogurte",
  "category": "Pães especiais",
  "programs": [
   1,
   11
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "½ copo de água",
       "½ copo de iogurte natural",
       "1 colher (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "1 colher (sopa) de açúcar",
       "1 colher (sopa) de leite em pó",
       "2 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-maca-e-canela",
  "name": "Pão de Maçã e Canela",
  "category": "Pães especiais",
  "programs": [
   1,
   11
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de suco de maçã",
       "1 colher (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar mascavo",
       "1 colher (chá) de canela em pó",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   },
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de suco de maçã",
       "1 ½ colher (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar mascavo",
       "1 ½ colher (chá) de canela em pó",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-cafe",
  "name": "Pão de Café",
  "category": "Pães especiais",
  "programs": [
   5
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copos de água com 1 ovo (colocar o ovo dentro do copo e completar com água)",
       "2 ½ colheres (sopa) de margarina",
       "2 ½ colheres (sopa) de café solúvel",
       "1 colher (chá) de sal",
       "2 colheres (sopa) de mel",
       "4 copos de farinha",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-doce-de-canela-e-aveia",
  "name": "Pão doce de Canela e Aveia",
  "category": "Pães especiais",
  "programs": [
   5
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite com 1 ovo batido (colocar o ovo no copo e completar com leite)",
       "3 colheres (sopa) de manteiga ou margarina.",
       "½ copo de açúcar.",
       "½ colher (chá) de sal.",
       "1 copo de aveia.",
       "1 colher (chá) de canela em pó",
       "3 ½ copos de farinha de trigo",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-arroz",
  "name": "Pão de Arroz",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": "Para bater no liquidificador",
      "items": [
       "2 ovos",
       "2 copo de leite morno",
       "½ copo de óleo",
       "½ copo de queijo parmesão ralado",
       "1 ½ colher (chá) de sal",
       "1 colher (sopa) de açúcar",
       "½ copo de arroz cozido"
      ]
     },
     {
      "title": "Na forma, depois da mistura",
      "items": [
       "oregáno (opcional)",
       "4 copo de farinha de trigo",
       "3 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois que o pão estiver pronto, pincele manteiga ou margarina e polvilhe queijo ralado (opcional)."
  ],
  "notes": [
   "O manual lista o orégano (opcional), mas não diz onde colocá-lo. Aqui ele está junto com a farinha."
  ],
  "before": [
   "No liquidificador, coloque o leite, os ovos, o queijo ralado, o sal, o açúcar, o óleo e o arroz.",
   "Bata por 3 minutos."
  ],
  "loadStep": "Coloque na forma a mistura do liquidificador e, por cima, a farinha de trigo e o fermento.",
  "sizeOption": null
 },
 {
  "id": "pao-de-iogurte-natural-com-palmito-e-queijo",
  "name": "Pão de Iogurte natural com Palmito e Queijo",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copos de iogurte natural com 2 ovos (colocar primeiramente os ovos e completar com o iogurte natural)",
       "2 colheres (sopa) de margarina ou manteiga",
       "1 ½ colheres (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "2 colheres (sopa) de leite em pó",
       "4 copos de farinha de trigo especial",
       "2 ½ colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "1 copo de palmito picado",
       "1 copo de queijo provolone picado"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), espere a massa bater por cerca de 5 minutos, abra a tampa e adicione o palmito e o queijo.",
   "Feche a tampa e deixe completar o ciclo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-beterraba",
  "name": "Pão de Beterraba",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copos de leite com 2 ovos (colocar no recipiente primeiramente os ovos e completar com leite)",
       "1 ½ colheres (sopa) de margarina",
       "1 ½ colheres (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "1 copo de beterraba cozida e amassada",
       "3 ½ copos de farinha de trigo especial",
       "2 ½ colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-pesto",
  "name": "Pão Pesto",
  "category": "Pães especiais",
  "programs": [
   1,
   11
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite com 1 ovo (colocar o ovo dentro do copo e completar o copo com leite)",
       "1 ½ colher (sopa) de azeite de oliva",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "5 colheres (sopa) de manjericão picado",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   },
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de leite com 1 ovo (colocar o ovo dentro do copo e completar o copo com leite)",
       "2 colheres (sopa) de azeite de oliva",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "5 colheres (sopa) de manjericão picado",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-batata-baroa-mandioquinha",
  "name": "Pão de batata-baroa (Mandioquinha)",
  "category": "Pães especiais",
  "programs": [
   11
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 lata de leite condensado",
       "2 ovos",
       "4 colheres (sopa) de margarina",
       "3 copos de batata-baroa (mandioquinha) cozida e espremida ainda quente",
       "½ colher (chá) de sal",
       "4 copos de farinha de trigo",
       "1 colher (chá) melhorador para massa de pão",
       "2 colheres (chá) fermento biológico seco instantâneo Clara, Média ou Escura."
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-batata-doce",
  "name": "Pão de Batata Doce",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copos de leite morno com dois ovos (colocar primeiramente os ovos no copo e completar com leite)",
       "1 ½ colheres (sopa) de margarina ou manteiga",
       "1 ½ colheres (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "1 copo de batata doce cozida e amassada",
       "3 copos de farinha de trigo especial",
       "2 ½ colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Sugestão do manual: quando faltar 1 hora para o pão ficar pronto, pincele a massa com gema de ovo para obter uma cor mais dourada."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-batata",
  "name": "Pão de Batata",
  "category": "Pães especiais",
  "programs": [
   11
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite com 2 ovos (coloque primeiramente os ovos dentro do copo e complete com leite)",
       "2 colheres (sopa) de margarina",
       "1 copo de batata cozida e espremida",
       "2 colheres (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "3 1/4 copos de farinha de trigo",
       "2 3/4 colheres (chá) de fermento biológico seco instantâneo",
       "1/4 colher (chá) de melhorador (opcional)"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-pure-de-batata",
  "name": "Pão Purê de Batata",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite com 1 ovo (coloque primeiramente os ovos dentro do copo e complete com leite)",
       "1 ½ colheres (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "2 colheres (sopa) de margarina",
       "1 copo de purê de batata",
       "3 copos de farinha de trigo",
       "2 ½ colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-requeijao-com-cebolinha",
  "name": "Pão de Requeijão com Cebolinha",
  "category": "Pães especiais",
  "programs": [
   1,
   11
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "½ copo de água",
       "1 copo de requeijão",
       "1 ovo",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de margarina",
       "2 colheres (sopa) de açúcar",
       "3 colheres (sopa) de cebolinha verde picada",
       "3 3/4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-alho",
  "name": "Pão de Alho",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": "O manual manda escolher a opção II (900 g ou 1200 g) em QUANTIDADE DE MASSA, embora esta seja uma receita de 600 g. Aqui seguimos o manual.",
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "3/4 copo de água",
       "1 colher (sopa) de açúcar",
       "½ colher (chá) de sal",
       "½ colher (sopa) de manteiga",
       "2 colheres (sopa) de queijo Parmesão",
       "½ colher (chá) de manjericão",
       "½ colher (chá)de pasta de alho",
       "1/4 colher (sopa) de alho picado",
       "2 copos + 1 colher (sopa) de farinha",
       "1 ½ colher (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "sizeOption": "II",
  "before": [],
  "loadStep": null
 },
 {
  "id": "pao-italiano-temperado",
  "name": "Pão Italiano Temperado",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": "O manual indica \"Ciclo Francês\", mas manda selecionar o programa 1 (Normal). Confira no display.",
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "1 ½ colher (sopa) de azeite de oliva",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "4 colheres (sopa) de queijo parmesão ralado",
       "1 colher (sopa) de salsa picada",
       "2 colheres (chá) de cebola em flocos",
       "½ colher (chá) de alho em flocos",
       "1 colher (chá) de manjericão",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-com-uvas-passa",
  "name": "Pão com Uvas Passa",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "450 g",
    "groups": [
     {
      "title": null,
      "items": [
       "3/4 copo de água",
       "1 colher (sopa) de manteiga ou margarina",
       "1 colher (chá) de sal",
       "1 colher (sopa) de açúcar",
       "2 copos de farinha de trigo",
       "1 colher (chá) de canela em pó",
       "1 colher (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "35 g de uvas passa e/ou frutas secas"
      ]
     }
    ]
   },
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "1 colher (sopa) de manteiga ou margarina",
       "1 ½ colher (chá) de sal",
       "3 colheres (sopa) de açúcar",
       "3 copos de farinha de trigo especial",
       "1 colher (chá) de canela em pó",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "50 g de uvas passa e/ou frutas secas"
      ]
     }
    ]
   },
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de água",
       "1 ½ colher (sopa) de manteiga ou margarina",
       "11/2 colher (chá) de sal",
       "4 colheres (sopa) de açúcar",
       "4 copos de farinha de trigo especial",
       "1 ½ colher (chá) de canela em pó",
       "3 colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "70 g de uvas passa e/ou frutas secas"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), abra a tampa e adicione as uvas passa (ou frutas secas).",
   "Feche a tampa e deixe completar o ciclo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-nozes",
  "name": "Pão de Nozes",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água com 1 ovo (colocar o ovo dentro do copo e completar com água)",
       "3 colheres (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "4 colheres (sopa) de açúcar",
       "5 colheres (sopa) de açúcar mascavo",
       "1 colher (chá) de canela em pó",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "3/4 de copo de nozes picadas"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), abra a tampa e adicione as nozes.",
   "Feche a tampa e deixe completar o ciclo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-cerveja",
  "name": "Pão de Cerveja",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "1200 g",
    "groups": [
     {
      "title": null,
      "items": [
       "2 copos de cerveja preta ou amarela.",
       "3 colheres (sopa) de margarina",
       "2 colheres (sopa) de açúcar",
       "1 colher (chá) de sal",
       "5 copos de farinha de trigo.",
       "2 colheres (chá) de fermento biológico"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-sabor-pizza",
  "name": "Pão sabor Pizza",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de água",
       "2 colheres (sopa) de azeite",
       "2 colheres (chá) de sal",
       "2 colheres (chá) de açúcar",
       "2 colheres (sopa) de orégano",
       "½ copo de queijo parmesão ralado",
       "3 ½ copos de farinha",
       "2 colheres (chá) de fermento seco instantâneo",
       "1 copo de calabresa (opcional)"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-calabresa-e-queijo",
  "name": "Pão de Calabresa e Queijo",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de água",
       "1 colher (chá) de azeite de oliva",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "4 colheres (chá) de leite em pó",
       "3 colheres (chá) de queijo parmesão ralado",
       "1/2colher (chá) de alho em flocos",
       "½ colher (chá) de cebola em flocos",
       "½ colher (chá) de orégano",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "½ copo de calabresa picada",
       "½ copo de queijo provolone picado"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), abra a tampa e adicione a calabresa e o queijo provolone.",
   "Feche a tampa e deixe completar o ciclo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-queijo",
  "name": "Pão de Queijo",
  "category": "Pães especiais",
  "programs": [
   1,
   11
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copos de água ou leite",
       "1 ½ colheres (sopa) de margarina",
       "1 ½ colheres (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "1 pacote de queijo ralado",
       "4 copos de farinha de trigo",
       "1 colher (sopa) de orégano",
       "2 colheres (chá) de fermento biológico seco"
      ]
     }
    ]
   },
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água ou leite",
       "1 ½ colheres (sopa) de margarina",
       "1 ½ colheres (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "1 pacote de queijo ralado",
       "3 copos de farinha de trigo",
       "1 colher (sopa) de orégano",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-gergelim",
  "name": "Pão de Gergelim",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "½ copo de leite",
       "½ copo de água",
       "3 colheres (sopa) de margarina",
       "2 colheres (chá) de sal",
       "1 colher (sopa) de açúcar",
       "1 colher (chá) de leite em pó",
       "3 copos de farinha de trigo",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "½ copo de gergelim torrado"
      ]
     }
    ]
   },
   {
    "size": "1200 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite",
       "1 copo de água",
       "6 colheres (sopa) de margarina",
       "3 colheres (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "2 colheres (chá) de leite em pó",
       "6 copos de farinha de trigo",
       "4 colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "½ copo de gergelim torrado"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), espere a massa bater por cerca de 5 minutos, abra a tampa e adicione o gergelim torrado.",
   "Feche a tampa e deixe completar o ciclo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-milho",
  "name": "Pão de Milho",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "200 ml de leite de coco, batido com 2 ovos",
       "3 colheres (sopa) de manteiga",
       "2 colheres (sopa) de óleo de soja",
       "½ copo de fubá",
       "2 colheres (chá) de sal",
       "2 colheres (sopa) de leite em pó",
       "4 colheres (sopa) de açúcar",
       "2 colheres (sopa) de erva-doce (opcional)",
       "2 ½ copos de farinha de trigo",
       "2 ½ colher (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-requeijao-com-azeitonas",
  "name": "Pão de Requeijão com Azeitonas",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água com 1 ovo (adicionar primeiramente o ovo e completar com água)",
       "1 copo de requeijão",
       "2 colheres (sopa) de margarina ou manteiga",
       "1 ½ colheres (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "½ copo de azeitonas verdes picadas",
       "½ copo de azeitonas pretas picadas"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), espere a massa bater por cerca de 5 minutos, abra a tampa e adicione as azeitonas verde e preta picadas.",
   "Feche a tampa e deixe completar o ciclo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-iogurte-com-tomates-secos-e-oregano",
  "name": "Pão de Iogurte com Tomates Secos e Orégano",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copos de iogurte natural com 2 ovos (adicionar primeiramente os ovos e completar com iogurte natural)",
       "2 colheres (sopa) de margarina ou manteiga",
       "1 ½ colheres (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "2 colheres (sopa) de leite em pó",
       "4 copos de farinha de trigo especial",
       "2 ½ colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "1 copo de tomates secos picados",
       "orégano a gosto"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), espere a massa bater por cerca de 5 minutos, abra a tampa e adicione o tomate seco picado e o orégano.",
   "Feche a tampa e deixe completar o ciclo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-rapido-de-banana",
  "name": "Pão Rápido de Banana",
  "category": "Pães especiais",
  "programs": [
   10
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de banana amassada",
       "1 copo de açúcar mascavo",
       "2 ovos",
       "4 colheres (sopa) de óleo",
       "1/4 copo de leite",
       "1 colher (chá) de bicarbonato",
       "1 colher (chá) de canela em pó",
       "2 copos de farinha de trigo",
       "1 colher (chá) de fermento em pó"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [
   "Dica do manual: se preferir, adicione ½ copo de nozes picadas. (O manual não diz em que momento.)"
  ],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-banana-aveia-e-castanha",
  "name": "Pão de Banana, Aveia e Castanha",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de banana nanica amassada",
       "2 ovos",
       "3 colheres (sopa) de margarina",
       "1 copo de açúcar mascavo",
       "½ copo de castanha-do-Pará triturada",
       "1 copo de aveia",
       "1 ½ copo de farinha de trigo",
       "½ colher (chá) de sal",
       "1 colher (chá) de canela em pó",
       "1 colher (chá) de bicarbonato",
       "1 colher (sopa) de fermento químico"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-espinafre",
  "name": "Pão de Espinafre",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": "Para bater no liquidificador",
      "items": [
       "1 copo de água com 2 ovos (coloque os ovos dentro do copo e complete com água)",
       "1/4 copo de espinafre picado"
      ]
     },
     {
      "title": "Na forma, depois da mistura",
      "items": [
       "1 ½ colheres (sopa) de margarina",
       "2 colheres (sopa) de açúcar",
       "1 ½ colheres (chá) de sal",
       "4 copos de farinha de trigo",
       "2 ½ colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [
   "Bata no liquidificador a água, os ovos e o espinafre até virar uma mistura homogênea."
  ],
  "loadStep": "Coloque na forma a mistura do liquidificador e, depois, os demais ingredientes na ordem da lista (o fermento por último).",
  "sizeOption": null
 },
 {
  "id": "pao-de-abobora-e-centeio",
  "name": "Pão de Abóbora e Centeio",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de abóbora japonesa cozida e amassada",
       "1 ovo",
       "1 colher (sopa) de manteiga",
       "2 colheres (sopa) de açúcar",
       "2 colheres (chá) de sal",
       "1 copo de farinha de centeio",
       "2 copos de farinha de trigo",
       "1 colher (chá) de melhorador",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [
   "Pode ser feito também com farinha de trigo integral ou aveia no lugar da farinha de centeio, ou apenas com farinha branca."
  ],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-ovos",
  "name": "Pão de ovos",
  "category": "Pães especiais",
  "programs": [
   1,
   11
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de leite com 3 ovos (colocar os ovos dentro do copo e completar o copo com Leite)",
       "3 1/2 colheres (sopa) de margarina",
       "2 colheres (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-amendoim",
  "name": "Pão de amendoim",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 ½ copo de água",
       "3 colheres (sopa) de margarina",
       "3 colheres (chá) de sal",
       "4 colheres (chá) de açúcar",
       "3/4 de copo de amendoim torrado e moído",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-com-farinha-de-arroz-e-fuba",
  "name": "Pão com farinha de arroz e fubá",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 ½ copo de leite ou água com 3 colheres (sopa) de leite em pó",
       "2 colheres (sopa) de açúcar",
       "1 1/2 colher (chá) de sal",
       "3 colheres (sopa) de óleo ou margarina",
       "2 ovos",
       "2 copos de farinha de arroz",
       "2 copos de fubá de milho",
       "2 colheres (chá) de fermento biológico seco instantâneo",
       "1 colher (sopa) de erva-doce (opcional)"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-nozes-e-cereja",
  "name": "Pão de nozes e cereja",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de leite com 2 ovos (coloque os ovos dentro do copo e complete com leite)",
       "5 colheres (sopa) de margarina",
       "2 colheres (chá) de sal",
       "5 colheres (sopa) de açúcar",
       "1 colher (sopa) de raspas de casca de limão",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "3 colheres (sopa) de cerejas em calda picadas",
       "3 colheres (sopa) de nozes picadas"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), abra a tampa e adicione os ingredientes reservados (as cerejas e as nozes).",
   "Feche a tampa e deixe completar o ciclo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "broa-de-fuba",
  "name": "Broa de Fubá",
  "category": "Pães especiais",
  "programs": [
   11
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": true,
  "variants": [
   {
    "size": "450 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite integral",
       "1/4 de copo de azeite de oliva",
       "2 ovos",
       "2 colheres (sopa) de açúcar",
       "1 colher (chá) de sal",
       "1 copo de farinha de fubá",
       "3 copos de farinha de trigo",
       "1 colher (sopa) de erva-doce",
       "1 colher (chá) de melhorador para pão",
       "2 ½ colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "torta-salgada",
  "name": "Torta Salgada",
  "category": "Pães especiais",
  "programs": [
   10
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "2 copos de leite",
       "3/4 copo de óleo",
       "3 ovos",
       "3 colheres (sopa) parmesão ralado",
       "1 colher (chá) sal",
       "2 copos de farinha de trigo",
       "1 colher (sopa) fermento"
      ]
     },
     {
      "title": "Recheio",
      "items": [
       "Recheio à gosto"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Adicionar todos os ingredientes na ordem acima reservando o recheio."
  ],
  "notes": [
   "O manual manda reservar o recheio, mas não diz quando nem como colocá-lo. Confira antes de fazer."
  ],
  "loadStep": "Coloque na forma, na ordem da lista, os ingredientes da massa, reservando o recheio.",
  "before": [],
  "sizeOption": null
 },
 {
  "id": "pao-com-cereais-sem-acucar",
  "name": "Pão com Cereais sem Açúcar",
  "category": "Pães especiais",
  "programs": [
   10
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite com 1 ovo (colocar o ovo dentro do copo e completar com leite morno)",
       "1 colher (chá) de sal",
       "2 colheres (sopa) de óleo vegetal",
       "2 colheres (sopa) de adoçante dietético para culinária forno e fogão",
       "3 copos de farinha de trigo especial",
       "3 colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "1 copo de cereais integrais sem adição de açúcar"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), espere a massa bater por cerca de 5 minutos, abra a tampa e adicione o cereal.",
   "Feche a tampa e deixe completar o ciclo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-com-po-de-casca-de-maracuja-e-farinha-de-centeio-sem-acucar",
  "name": "Pão com Pó de Casca de Maracujá e Farinha de Centeio sem Açúcar",
  "category": "Pães especiais",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "1 ovo",
       "1 colher (chá) de sal",
       "2 colheres (sopa) de óleo vegetal",
       "2 colheres (sopa) de adoçante dietético para culinária forno e fogão",
       "2 copos de farinha de trigo especial",
       "3 colheres (sopa) de pó de casca de maracujá",
       "1 copo de farinha de centeio",
       "1/4 copo de sementes de linhaça",
       "2 ½ colheres (chá) de fermento biológico seco"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-queijo-sem-gluten",
  "name": "Pão de Queijo sem Glúten",
  "category": "Pães sem glúten",
  "programs": [
   10
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copos de leite com 2 ovos (colocar os ovos dentro do copo e complete com leite)",
       "1 ½ colheres (sopa) de margarina",
       "1 ½ colheres (chá) de sal",
       "1 copo de cubos pequenos de queijo mussarela",
       "½ copo de queijo parmesão ralado",
       "3 copos de polvilho doce",
       "3 colheres (chá) de fermento químico"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-com-linhaca-e-liga-neutra-sem-gluten",
  "name": "Pão com Linhaça e Liga Neutra sem Glúten",
  "category": "Pães sem glúten",
  "programs": [
   10
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite ou água (morno)",
       "1 ovo",
       "2 colheres (sopa) margarina",
       "½ colher (chá) de sal",
       "2 colheres (sopa) de mel",
       "1 colher (chá) de vinagre",
       "1 1/4 copo de creme de arroz",
       "1 copo de polvilho doce",
       "½ copo de fécula de batata",
       "½ copo de farinha de soja",
       "3 colheres (chá) de liga neutra (liga para sorvete)",
       "2 colheres (chá) de fermento biológico seco instantâneo",
       "½ copo de semente de linhaça"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-com-semente-de-girassol-e-liga-neutra-sem-gluten",
  "name": "Pão com Semente de Girassol e Liga Neutra sem Glúten",
  "category": "Pães sem glúten",
  "programs": [
   10
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite ou água (morno)",
       "1 ovo",
       "2 colher (sopa) de óleo ou margarina",
       "½ colher (chá) de sal",
       "2 colheres (sopa) de mel",
       "1 colher (chá) de vinagre",
       "1 3/4 copo de creme de arroz",
       "1 copo de polvilho doce",
       "½ copo de fécula de batata",
       "½ copo de farinha de soja",
       "3 colheres (chá) de liga neutra (liga para sorvete)",
       "2 colheres (chá) de fermento biológico seco instantâneo",
       "½ copo de sementes de girassol"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-light-de-aveia-e-mel",
  "name": "Pão Light de Aveia e Mel",
  "category": "Pães integrais e light",
  "programs": [
   3
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de água",
       "1 ½ colher (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) de mel",
       "2/3 copo de aveia",
       "2 ½ copos de farinha de trigo especial",
       "1 copo de farinha de trigo integral",
       "2 ½ colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-trigo-integral-de-mistura-pronta",
  "name": "Pão de Trigo Integral de Mistura Pronta",
  "category": "Pães integrais e light",
  "programs": [
   3
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de leite com 1 ovo (colocar o ovo dentro do copo e completar com leite)",
       "1 ½ colhere (sopa) de margarina ou manteiga",
       "1 ½ colheres (chá) de sal",
       "2 colheres (sopa) de açúcar mascavo",
       "2 colheres (sopa) de linhaça ou gergelim",
       "4 copos de mistura preparada para pão integral",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-trigo-light",
  "name": "Pão de Trigo Light",
  "category": "Pães integrais e light",
  "programs": [
   3
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "1 colher (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) açúcar mascavo",
       "2 copos de farinha de trigo especial",
       "1 copo de farinha de trigo integral",
       "2 ½ colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-trigo-integral",
  "name": "Pão de Trigo Integral",
  "category": "Pães integrais e light",
  "programs": [
   3
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "1 colher (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) açúcar mascavo",
       "3 copos de farinha de trigo integral",
       "2 colheres (sopa) de farinha de glúten",
       "2 ½ colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   },
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de água",
       "1 ½ colher (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) açúcar mascavo",
       "4 copos de farinha de trigo integral",
       "3 colheres (sopa) de farinha de glúten",
       "2 ½ colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-integral",
  "name": "Pão Integral",
  "category": "Pães integrais e light",
  "programs": [
   3
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite integral morno",
       "2 ovos em temperatura ambiente",
       "1/4 copo de azeite extra virgem",
       "3 colheres (sopa) de mel",
       "2 colheres (chá) de sal",
       "2 ½ copo de farinha de trigo integral",
       "2 ½ copo de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-integral-perfeito",
  "name": "Pão Integral Perfeito",
  "category": "Pães integrais e light",
  "programs": [
   11
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/4 de copo de água",
       "1/4 de copo de óleo",
       "1 3/4 de colher (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "1 copo de farinha de centeio, de milho ou integral",
       "3 copos de farinha de trigo",
       "1 colher (sopa) de linhaça",
       "1 colher (chá) de melhorador para pão",
       "2 ½ colheres de chá de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-integral-light",
  "name": "Pão Integral Light",
  "category": "Pães integrais e light",
  "programs": [
   3
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite com 1 ovo dentro (colocar o ovo dentro do copo e complete com leite)",
       "1 ½ colher (chá) de sal",
       "1 colher (sopa) de açúcar",
       "1 colher (sopa) de açúcar mascavo",
       "1 ½ colher (sopa) de creme de leite sem soro",
       "2 copos de farinha de trigo especial",
       "1 copo de farinha integral",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-centeio",
  "name": "Pão de Centeio",
  "category": "Pães integrais e light",
  "programs": [
   3
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "1 colher (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "2 colheres (sopa) açúcar",
       "1 colher (sopa) de leite em pó",
       "2 copos de farinha de trigo especial",
       "1 copo de farinha de centeio",
       "2 ½ colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-pascoa",
  "name": "Pão de Páscoa",
  "category": "Pães doces",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de água",
       "1 ovo",
       "3 colheres (sopa) de manteiga/margarina",
       "1 ½ colher (chá) de sal",
       "7 colheres (sopa) de açúcar",
       "4 copos de farinha de trigo",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "1 copo de chocolate meio amargo em barra, cortado em pedaços e passando em farinha de trigo"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), espere a massa bater por cerca de 5 minutos, abra a tampa e adicione o chocolate picado.",
   "Feche a tampa; a panificadora continua o preparo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "panetone",
  "name": "Panetone",
  "category": "Pães doces",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "3 gemas",
       "5 colheres (sopa) de mistura para panetone",
       "2 colheres (chá) de essência de baunilha",
       "2 colheres (chá) de essência de panetone",
       "1 colher (chá) de sal",
       "4 copos de trigo",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "1 copo de uvas passas",
       "1 copo de frutas cristalizadas"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), abra a tampa e adicione as frutas cristalizadas e as uvas passa.",
   "Feche a tampa e deixe completar o ciclo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-doce",
  "name": "Pão Doce",
  "category": "Pães doces",
  "programs": [
   5
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": null,
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "1 ½ colher (sopa) de margarina",
       "1 ½ colher (chá) de sal",
       "6 colheres (sopa) de açúcar",
       "4 colheres (sopa) de leite em pó",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "sizeOption": "I",
  "before": [],
  "loadStep": null
 },
 {
  "id": "cuca",
  "name": "Cuca",
  "category": "Pães doces",
  "programs": [
   5
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de água com 2 ovos (colocar primeiramente os ovos e completar com água)",
       "2 colheres (sopa) de nata ou margarina",
       "1 ½ colher (chá) de sal",
       "½ colher (chá) de noz-moscada",
       "½ copo de açúcar",
       "4 colheres (chá) de leite em pó",
       "4 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Cobertura (só depois que a massa crescer)",
      "later": true,
      "items": [
       "1 colher (sopa) de margarina",
       "1 ½ colher (sopa) de açúcar",
       "3 colheres (sopa) de farinha"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Quando o display da panificadora marcar 1:00, pincele o ovo sobre a massa crescida e coloque cuidadosamente a farofa sobre a massa.",
   "Feche a tampa e deixe completar o ciclo."
  ],
  "notes": [
   "O manual manda pincelar “o ovo”, mas não lista um ovo extra para isso."
  ],
  "before": [
   "Cobertura: misture com a mão a manteiga, o açúcar e a farinha até ficar com consistência de farofa."
  ],
  "loadStep": "Coloque na forma, na ordem da lista, só os ingredientes da massa.",
  "sizeOption": null
 },
 {
  "id": "cuca-com-doce-de-leite",
  "name": "Cuca com Doce de Leite",
  "category": "Pães doces",
  "programs": [
   5
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copos de água ou leite",
       "2 colheres (sopa) de margarina",
       "1 ½ colheres (chá) de sal",
       "½ copo de açúcar",
       "2 colheres (chá) de canela em pó",
       "1 colher (sopa) de açúcar baunilha",
       "4 copos de farinha de trigo",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "Doce de leite (o manual não informa a quantidade)",
       "Opcional: pedaços de bombom ou nozes"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Quando faltar 1h50min para o pão ficar pronto, abra a tampa e faça “furos” na massa com uma colher. Coloque o doce de leite em várias partes do pão (isso deixa bolinhas de doce de leite por dentro) e ajeite a massa com a colher para tapar os buracos e deixá-la lisa.",
   "Pedaços de bombom ou nozes podem ser colocados na mesma hora do doce de leite."
  ],
  "notes": [
   "Dica do manual: se quiser que todo o pão tenha gosto de doce de leite, coloque 2 colheres (sopa) no início, junto com os ingredientes, e logo que iniciar o processo verifique o ponto da massa. Se ela ficar mole demais, acrescente um pouco de farinha."
  ],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-de-banana-com-chocolate",
  "name": "Pão de Banana com Chocolate",
  "category": "Pães doces",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 banana pequena amassada (coloque a banana dentro do copo e complete com leite)",
       "1 ½ colher (sopa) de margarina",
       "1 colher (chá) de sal",
       "1 colher (chá) de canela em pó",
       "6 colheres (sopa) de açúcar",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "3/4 copo de chocolate em pedaços grandes"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), espere a massa bater por cerca de 5 minutos, abra a tampa e adicione o chocolate em pedaços.",
   "Feche a tampa e deixe completar o ciclo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pao-doce-de-coco",
  "name": "Pão Doce de Coco",
  "category": "Pães doces",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "½ copo de água, complete o copo com leite de coco",
       "2 colheres (sopa) de margarina",
       "1 colher (chá) de sal",
       "4 colheres (sopa) de coco ralado",
       "8 colheres (sopa) de açúcar",
       "3 copos de farinha de trigo",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "tranca-recheada-com-cocada",
  "name": "Trança Recheada com Cocada",
  "category": "Pães doces",
  "programs": [
   1
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": "Para a massa",
      "items": [
       "1 copo de água",
       "1 ovo",
       "3 colheres (sopa) de manteiga ou margarina",
       "1 colher (chá) de sal",
       "6 colheres (sopa) de açúcar",
       "1 colher (chá) de essência de baunilha",
       "2 colheres (sopa) de leite em pó",
       "3 copos de farinha de trigo",
       "1 ½ colher (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Recheio (prepare antes; entra depois que a massa for sovada)",
      "items": [
       "1 pacote de 100 g de coco ralado",
       "1 copo de água com 3 colheres (sopa) de leite em pó",
       "6 colheres (sopa) de açúcar",
       "1 colher (sopa) de amido de milho",
       "Cravo-da-índia a gosto"
      ],
      "later": true
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), deixe a panificadora sovar.",
   "Quando terminar de sovar, retire a forma, tire a massa de dentro da forma, remova o batedor e divida a massa em 2 porções.",
   "Em superfície untada ou enfarinhada, abra as porções e forme 2 retângulos. Distribua a cocada em cada um e enrole como rocambole.",
   "Enrole os dois rocamboles para fazer uma trança, coloque na forma, recoloque na panificadora, feche a tampa e deixe completar o ciclo."
  ],
  "notes": [
   "Se desejar, reserve 2 colheres (sopa) de coco ralado, misture com 2 colheres (sopa) de açúcar e polvilhe sobre o pão antes de assar."
  ],
  "before": [
   "Recheio: em uma panela, coloque o coco, a água, o leite em pó e o açúcar. Misture e cozinhe por cerca de 15 minutos.",
   "Acrescente o amido de milho dissolvido em 2 colheres (sopa) de água e deixe ferver mais alguns minutos. Reserve e deixe esfriar."
  ],
  "loadStep": "Coloque na forma, na ordem da lista, só os ingredientes da massa.",
  "sizeOption": null
 },
 {
  "id": "bolo-formigueiro",
  "name": "Bolo Formigueiro",
  "category": "Bolos",
  "programs": [
   1,
   10
  ],
  "programNote": "O manual indica o programa 1 (Normal) ou o 10 (Bolo/Rápido). No ciclo Rápido, coloque todos os ingredientes no início do preparo e não dá para escolher o tamanho.",
  "usesColor": false,
  "usesSize": true,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "3 colheres (sopa) de leite em pó",
       "3 colheres (sopa) de manteiga ou margarina",
       "3 ovos",
       "1 ½ copo de açúcar",
       "1 copo de amido de milho",
       "3 copos de farinha de trigo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "2 colheres (sopa) de fermento em pó químico",
       "1/3 de copo de chocolate granulado"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), abra a tampa e adicione o chocolate granulado e o fermento.",
   "Feche a tampa e deixe a panificadora completar o ciclo.",
   "Espere esfriar para desenformar o bolo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "bolo-de-coco",
  "name": "Bolo de Coco",
  "category": "Bolos",
  "programs": [
   10
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": false,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": "Para hidratar o coco",
      "items": [
       "1 copo de leite morno"
      ]
     },
     {
      "title": "Na forma, nesta ordem",
      "items": [
       "1 1/3 copo de água",
       "3 ovos",
       "3 colheres (sopa) de manteiga ou margarina",
       "Açúcar (o manual não informa a quantidade para a massa)",
       "4 colheres (sopa) de leite em pó",
       "1 copo de amido de milho",
       "3 copos de farinha de trigo",
       "100 g de coco ralado (hidratado, menos 4 colheres para a cobertura)"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "2 colheres (sopa) de fermento em pó químico"
      ]
     },
     {
      "title": "Cobertura",
      "later": true,
      "items": [
       "Leite condensado: 1/2 lata (ou caixa), misturado com 4 colheres (sopa) do coco hidratado",
       "3 colheres (sopa) de açúcar"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois de cerca de 12 minutos, a massa bate pela segunda vez: adicione o fermento.",
   "Feche a tampa da panificadora e deixe completar o ciclo.",
   "Distribua a cobertura de leite condensado e coco."
  ],
  "notes": [
   "Atenção: o manual lista “3 colheres (sopa) de açúcar (reservar)” junto da cobertura, mas também manda colocar açúcar na forma sem dizer a quantidade, e não explica onde usar esse açúcar da cobertura. Confira antes de fazer."
  ],
  "before": [
   "Hidrate o coco com 1 copo de leite morno.",
   "Reserve 4 colheres (sopa) desse coco para a cobertura, misturando com 1/2 lata (ou caixa) de leite condensado."
  ],
  "loadStep": "Coloque na forma, fora da máquina, nesta ordem: água, ovos, manteiga ou margarina, açúcar, leite em pó, amido de milho, farinha de trigo e o coco hidratado.",
  "sizeOption": null
 },
 {
  "id": "bolo-salgado",
  "name": "Bolo Salgado",
  "category": "Bolos",
  "programs": [
   10
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": false,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "3 ovos",
       "1 copo de leite",
       "½ copo de óleo",
       "1 colher (chá) de sal",
       "1 copo de amido de milho",
       "2 ½ copos de farinha de trigo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "1 colher (sopa) de fermento em pó químico",
       "1 gomo de lingüiça calabresa cortada em fatias",
       "1 colher (sopa) de orégano ou 2 colheres (sopa) de queijo ralado (opcional)"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois de cerca de 12 minutos, a massa bate pela segunda vez: adicione o fermento.",
   "Quando o display mostrar 1:00, abra a tampa e coloque suavemente as fatias de calabresa. Cubra com orégano ou queijo parmesão ralado."
  ],
  "notes": [],
  "loadStep": "Coloque na forma os 6 primeiros ingredientes da lista: ovos, leite, óleo, sal, amido de milho e farinha de trigo.",
  "before": [],
  "sizeOption": null
 },
 {
  "id": "bolo-de-chocolate",
  "name": "Bolo de Chocolate",
  "category": "Bolos",
  "programs": [
   4
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "6 colheres (sopa) de margarina",
       "2 ovos",
       "1 copo de açúcar",
       "3/4 copo de leite",
       "2 copos de farinha de trigo",
       "2 colheres (chá) de fermento químico",
       "3/4 copo de chocolate ou achocolatado",
       "1 pitada de sal"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "bolo-de-aipim-com-coco",
  "name": "Bolo de Aipim com Coco",
  "category": "Bolos",
  "programs": [
   10
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": false,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de margarina ou manteiga.",
       "1 lata de leite condensado, a mesma medida de leite.",
       "3 ovos.",
       "1 pacote de 100 g de coco ralado desidratado.",
       "500g de mandioca crua ralada.",
       "2 copos de farinha de trigo.",
       "1 colher (chá) de sal."
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "2 colheres (chá) de fermento em pó químico"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Quando a panificadora bater a massa pela segunda vez, adicione o fermento, feche a tampa e deixe completar o ciclo."
  ],
  "notes": [],
  "before": [
   "Hidrate o coco com 1 copo de leite ou água morna (esse copo não está na lista de ingredientes do manual)."
  ],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "bolo-de-limao",
  "name": "Bolo de Limão",
  "category": "Bolos",
  "programs": [
   4
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": false,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite",
       "4 colheres (sopa) de suco de limão (2 para a massa e 2 para a cobertura)",
       "2 colheres (sopa) de raspas da casca do limão (1 para a massa e 1 para a cobertura)",
       "03 colheres (sopa) de manteiga ou margarina",
       "02 ovos",
       "1 copo de açúcar",
       "1 copo de amido de milho",
       "2 copos de farinha de trigo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "1 colher (sopa) de fermento em pó químico"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Quando a Multi Pane bater a massa pela segunda vez, adicione o fermento, feche a tampa e deixe completar o ciclo.",
   "Espere esfriar, desenforme e coloque a cobertura."
  ],
  "notes": [],
  "before": [
   "Para a cobertura: misture 2 colheres (sopa) do suco de limão, 1 colher (sopa) das raspas e 5 colheres (sopa) de açúcar de confeiteiro. Reserve."
  ],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "bolo-de-refrigerante-cola",
  "name": "Bolo de Refrigerante Cola",
  "category": "Bolos",
  "programs": [
   10,
   4
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "3 ovos inteiros",
       "1 copo de refrigerante sabor “cola”",
       "1 copo de açúcar",
       "2 copos de farinha de trigo especial",
       "1 colher (sopa) de fermento químico em pó"
      ]
     },
     {
      "title": "Cobertura de leite condensado (opcional)",
      "items": [
       "½ copo leite condensado",
       "1/2 copo de leite de coco",
       "1/2 copo de leite",
       "Coco ralado"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Bata no liquidificador todos os ingredientes da cobertura até ficar homogêneo.",
   "Passe sobre o bolo ainda quente e distribua o coco ralado para enfeitar."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "bolo-de-laranja",
  "name": "Bolo de Laranja",
  "category": "Bolos",
  "programs": [
   10
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": false,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "01 copo de suco de laranja",
       "04 colheres (sopa) de manteiga ou margarina",
       "03 ovos",
       "1 ½ copo de açúcar",
       "2 colheres (sopa) de leite em pó",
       "1 copo de amido de milho",
       "3 copos de farinha de trigo"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "2 colher (sopa) de fermento em pó químico"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Quando a Multi Pane bater a massa pela segunda vez, adicione o fermento, feche a tampa e deixe completar o ciclo.",
   "Espere esfriar, desenforme e coloque a cobertura."
  ],
  "notes": [
   "Dica do manual para a cobertura: misture 2 colheres (sopa) de suco de laranja com 4 colheres (sopa) de açúcar de confeiteiro e coloque sobre o bolo ainda quente. Deixe esfriar e desenforme."
  ],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "bolo-de-pao-de-queijo",
  "name": "Bolo de Pão de Queijo",
  "category": "Bolos",
  "programs": [
   10
  ],
  "programNote": null,
  "usesColor": true,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "2 ovos",
       "1 copo de leite",
       "½ copo de óleo",
       "3 copos de polvilho azedo",
       "1 colher (chá) sal",
       "2 colheres (chá) de fermento em pó químico"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "2 copos de queijo mussarela picado",
       "1 copo de queijo parmesão ralado",
       "1 pitada de orégano"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), coloque a mussarela, o parmesão e o orégano e deixe até completar o ciclo."
  ],
  "notes": [],
  "loadStep": "Coloque na forma os ovos, o leite, o óleo, o polvilho, o sal e o fermento.",
  "before": [],
  "sizeOption": null
 },
 {
  "id": "bolo-de-fuba",
  "name": "Bolo de Fubá",
  "category": "Bolos",
  "programs": [
   10,
   4
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "3 ovos inteiros",
       "2 copos de leite",
       "1 1/2 copo de açúcar",
       "2 colheres (sopa) de margarina",
       "1 copo de farinha de trigo especial",
       "2 copos de fubá",
       "5 colheres (sopa) de coco ralado",
       "1 colher (sopa) de erva doce",
       "1 colher (sopa) de fermento químico em pó"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "queijadinha",
  "name": "Queijadinha",
  "category": "Bolos",
  "programs": [
   10
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "3 ovos inteiros",
       "2 copos de leite",
       "1 copo de açúcar",
       "1 colheres (sopa) de margarina",
       "2 copo de farinha de trigo especial",
       "1 copos de fubá de milho",
       "1 colher (sopa) de fermento químico em pó"
      ]
     },
     {
      "title": "Só depois de ligar a máquina",
      "later": true,
      "items": [
       "½ copo de coco ralado",
       "½ copo de queijo ralado"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Depois do sinal sonoro (bip), espere a massa bater por cerca de 5 minutos, abra a tampa e adicione o coco e o queijo ralado.",
   "Feche a tampa e deixe completar o ciclo."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "massa-para-pizza",
  "name": "Massa para Pizza",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "½ colher (chá) de sal",
       "2 colheres (sopa) de azeite de oliva ou vegetal",
       "3 copos de farinha de trigo especial",
       "1 ½ colher (chá) de fermento biológico seco"
      ]
     }
    ]
   },
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copo de água",
       "3/4 de colher (chá) de sal",
       "3 colheres (sopa) de azeite de oliva ou vegetal",
       "4 copos de farinha de trigo especial",
       "2 ½ colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Quando a massa estiver pronta, retire-a da forma de assar e coloque em uma forma de pizza untada. Modele com as mãos ou com um garfo.",
   "Deixe crescer por 10 minutos. Aqueça o forno do fogão.",
   "Coloque o molho sobre a massa e depois acrescente os outros ingredientes.",
   "Deixe no forno por aproximadamente 20 minutos ou até a massa ficar dourada."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "massa-caseira",
  "name": "Massa Caseira",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": null,
    "groups": [
     {
      "title": null,
      "items": [
       "2 copos de farinha de trigo especial",
       "1 copo de farinha de semolina (trigo especial)",
       "1 colher (chá) de sal",
       "1 colher (sopa) de azeite de oliva ou vegetal",
       "1/4 copo de água"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Quando a massa estiver pronta, retire-a da forma de assar e coloque em uma superfície coberta com uma fina camada de farinha.",
   "Enrole a massa e corte em tiras finas. Cozinhe em água fervente de 10 a 15 minutos."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "massa-com-ovos",
  "name": "Massa com Ovos",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": null,
    "groups": [
     {
      "title": null,
      "items": [
       "2 copos de farinha de trigo especial",
       "2 copos de farinha de semolina (trigo especial)",
       "1 colher (chá) de sal",
       "1 colher (sopa) de azeite de oliva ou vegetal",
       "4 ovos grandes, batidos",
       "1/3 copo de água"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Quando a massa estiver pronta, retire-a da forma de assar e coloque em uma superfície coberta com uma fina camada de farinha.",
   "Enrole a massa e corte em tiras finas. Cozinhe em água fervente de 10 a 15 minutos."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "massa-de-esfiha",
  "name": "Massa de Esfiha",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": null,
    "groups": [
     {
      "title": null,
      "items": [
       "½ copo de água",
       "½ copo de leite",
       "1 colher (chá) de açúcar",
       "1 ½ (chá) de sal",
       "1 colher (sopa) de manteiga",
       "3 ½ copos de farinha de trigo",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Quando a massa estiver pronta, a panificadora apita e o display mostra 0:00.",
   "Cubra uma superfície lisa com farinha. Com uma espátula de borracha, retire a massa da forma de assar e coloque sobre a superfície. Amasse com a mão para tirar todo o ar.",
   "Modele a massa como preferir: bolinhos, rosquinhas e outros.",
   "Coloque a massa modelada em uma forma de assar convencional untada. Cubra e deixe crescer por cerca de 1 hora.",
   "Asse conforme indicado na receita. Retire do forno e deixe descansar ou sirva quente."
  ],
  "notes": [
   "Instruções gerais do manual para massas (“O básico das massas”); esta receita não traz instruções próprias."
  ],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "paezinhos-de-iogurte-natural-com-azeite-de-oliva-e-linhaca",
  "name": "Pãezinhos de Iogurte Natural com Azeite de Oliva e Linhaça",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": null,
    "groups": [
     {
      "title": null,
      "items": [
       "1 colher (sopa) de açúcar refinado",
       "1 colher (chá) de sal",
       "1 colher (sopa) rasa de fermento biológico seco instantâneo",
       "1 copo de iogurte natural desnatado",
       "4 colheres (sopa) de azeite de oliva extra virgem",
       "3 colheres (sopa) de semente de linhaça triturada",
       "1/4 copo de água",
       "3 copos de farinha trigo",
       "Para polvilhar: 2 colheres de sopa de semente de linhaça inteira"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Quando a massa estiver pronta, retire-a da forma e monte os pãezinhos.",
   "Divida a massa em 12 unidades e modele em bolinhas.",
   "Acondicione os pãezinhos em uma forma retangular média, de maneira que fiquem próximos.",
   "Deixe descansar até dobrar de volume (aproximadamente 1 hora, em temperatura ambiente de 22 °C).",
   "Pincele água e polvilhe a semente de linhaça inteira após o crescimento.",
   "Asse em forno médio (180 °C) por 20 minutos."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "massa-basica-para-salgados",
  "name": "Massa Básica Para Salgados",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": null,
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite com 1 ovo (colocar o ovo dentro do copo e completar com leite)",
       "1/3 de copo de água",
       "1/4 de copo de óleo",
       "2 colheres (chá) de sal",
       "2 colheres (sopa) de açúcar",
       "4 copos de farinha de trigo",
       "2 ½ colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Quando a massa estiver pronta, a panificadora apita e o display mostra 0:00.",
   "Cubra uma superfície lisa com farinha. Com uma espátula de borracha, retire a massa da forma de assar e coloque sobre a superfície. Amasse com a mão para tirar todo o ar.",
   "Modele a massa como preferir: bolinhos, rosquinhas e outros.",
   "Coloque a massa modelada em uma forma de assar convencional untada. Cubra e deixe crescer por cerca de 1 hora.",
   "Asse conforme indicado na receita. Retire do forno e deixe descansar ou sirva quente."
  ],
  "notes": [
   "Instruções gerais do manual para massas (“O básico das massas”); esta receita não traz instruções próprias."
  ],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "rolinhos-com-mel-e-trigo",
  "name": "Rolinhos com Mel e Trigo",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": null,
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "1 colher (chá) de sal",
       "1/4 copo de mel",
       "1 ovo",
       "2 copos de farinha de trigo especial",
       "1 1/4 copo de farinha de trigo integral",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Quando a massa estiver pronta, retirar a massa da forma e moldar conforme desejar.",
   "Levar ao forno convencional (180ºC), de 25 e 30 minutos."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "focaccia",
  "name": "Focaccia",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": null,
    "groups": [
     {
      "title": "Massa",
      "items": [
       "1 copo de água",
       "1 colher (chá) de sal",
       "3 colheres (sopa) de azeite de oliva",
       "1 dente de alho amassado",
       "1 ½ colher (chá) de alecrim",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     },
     {
      "title": "Cobertura (depois que a massa estiver pronta)",
      "later": true,
      "items": [
       "1 ½ colher (sopa) de azeite de oliva",
       "½ copo de tomates secos",
       "½ copo de queijo parmesão ralado"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Quando a massa estiver pronta, retire da forma e coloque em uma assadeira untada, cubra com um pano e deixe descansar por 30 minutos.",
   "Com os dedos, faça cavidades a cada 2 cm em toda a massa.",
   "Pincele o azeite de oliva sobre a massa e coloque os tomates e o queijo parmesão nas cavidades.",
   "Aqueça o forno convencional (200 °C) e asse de 15 a 20 minutos, ou até a borda da massa dourar.",
   "Deixe esfriar e corte antes de servir."
  ],
  "notes": [],
  "loadStep": "Coloque na forma, na ordem da lista, só os ingredientes da massa.",
  "before": [],
  "sizeOption": null
 },
 {
  "id": "pizza-enrolada",
  "name": "Pizza Enrolada",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 copos de água",
       "2 colheres (sopa) de óleo",
       "2 colheres (chá) de sal",
       "1 ½ colheres (sopa) de açúcar",
       "1 copo de cenoura ralada crua",
       "4 ½ copos de farinha de trigo especial",
       "2 colheres (sopa) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Quando a massa estiver pronta, retire-a da forma e coloque sobre uma superfície polvilhada com farinha de trigo. Divida em 2 partes.",
   "Abra a massa com um rolo em um retângulo de aproximadamente 35 x 20 cm.",
   "Passe molho de tomate a gosto, coloque queijo, presunto e orégano, enrole como um rocambole e coloque em uma assadeira.",
   "Pincele com ovo e polvilhe com queijo ralado. Aguarde 15 minutos para crescer e leve ao forno em temperatura média até dourar."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "torcidinhos-orelha-de-gato-ou-cueca-virada",
  "name": "Torcidinhos (Orelha de Gato ou Cueca Virada)",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 ovo",
       "2 colheres (sopa) de açúcar",
       "1 colher (chá) de óleo vegetal",
       "1/3 copo de leite",
       "½ colher (chá) de sal",
       "3 copos de farinha de trigo",
       "1 colher (chá) de fermento químico"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Após o final do processo retire a massa da forma.",
   "Abra a massa com um rolo ou cilindro até a espessura desejada.",
   "Corte em retângulos médios, faça um pequeno corte no centro e passe um dos lados pelo buraco do corte.",
   "Frite em óleo quente."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "sonho",
  "name": "Sonho",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 ovo",
       "2 colheres (sopa) de açúcar",
       "1 colher (chá) de óleo vegetal",
       "1/3 copo de leite",
       "½ colher (chá) de sal",
       "3 copos de farinha de trigo",
       "1 colher (chá) de fermento químico"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Após o final do processo retire a massa da forma.",
   "Abra a massa com um rolo ou cilindro até a espessura desejada.",
   "Corte em retângulos médios, faça um pequeno corte no centro e passe um dos lados pelo buraco do corte.",
   "Frite em óleo quente."
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "brioches",
  "name": "Brioches",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite e 1 ovo (coloque o ovo dentro do copo e complete o copo com leite)",
       "1 colher (chá) de sal",
       "3 colheres (sopa) de açúcar",
       "3 colheres (sopa) de margarina",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Após o final do processo retire a massa da forma.",
   "Abra a massa com um rolo ou cilindro até a espessura desejada.",
   "Moldar a massa no formato de preferência.",
   "Levar ao forno convencional (180ºC) durante 25 a 30 minutos"
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "massa-de-pizza-integral",
  "name": "Massa de Pizza Integral",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de água",
       "2 colheres (sopa) de azeite de oliva",
       "½ colher (chá) de sal",
       "3 copos de farinha de trigo integral",
       "1 colher (sopa) de germe de trigo (opcional)",
       "1 1/2 colher (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   },
   {
    "size": "900 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 1/3 de copo de água",
       "3 colheres (sopa) de azeite de oliva",
       "3/4 de colher (chá) de sal",
       "4 copos de farinha de trigo integral",
       "1 1/2 colher (sopa) de germe de trigo (opcional)",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Após o final do processo retire a massa da forma.",
   "Colocar a massa em uma superfície lisa coberta com farinha de trigo.",
   "Abra a massa com um rolo ou cilindro até a espessura desejada.",
   "Levar ao forno convencional (180ºC) durante 15 minutos ou até ficar dourada"
  ],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "croissant-doce",
  "name": "Croissant Doce",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite com 1 ovo (coloque o ovo dentro do copo e complete com leite)",
       "2 colheres (chá) de sal",
       "3 ½ colheres (sopa) de açúcar",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco instantâneo"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Após o final do processo, retire a massa da forma.",
   "Coloque a massa em uma superfície lisa coberta com farinha de trigo.",
   "Abra a massa com um rolo ou cilindro até a espessura desejada.",
   "Molde a massa no formato de preferência. Pincele com uma gema de ovo.",
   "Leve ao forno convencional (180 °C) durante 25 a 30 minutos."
  ],
  "notes": [
   "Dica do manual: a receita pode ser variada adicionando recheio de preferência (doce de leite, brigadeiro, geléias, entre outros)."
  ],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "croissant-de-queijo",
  "name": "Croissant de Queijo",
  "category": "Massas",
  "programs": [
   8
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": "600 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 copo de leite com 1 ovo (coloque o ovo dentro do copo e complete com leite)",
       "2 colheres (chá) de sal",
       "1 colher (chá) de açúcar",
       "3 colheres (sopa) de queijo picado em pequenas tiras",
       "1 colher (chá) de orégano",
       "3 copos de farinha de trigo especial",
       "2 colheres (chá) de fermento biológico seco"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Após o final do processo, retire a massa da forma.",
   "Coloque a massa em uma superfície lisa coberta com farinha de trigo.",
   "Abra a massa com um rolo ou cilindro até a espessura desejada.",
   "Molde a massa no formato de preferência. Pincele com uma gema de ovo.",
   "Leve ao forno convencional (180 °C) durante 25 a 30 minutos."
  ],
  "notes": [
   "Dica do manual: a receita pode ser variada substituindo o queijo por calabresa, presunto, temperos de preferência, entre outros."
  ],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "pudim-de-leite",
  "name": "Pudim de Leite",
  "category": "Pudins e geléias",
  "programs": [
   12
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": null,
    "groups": [
     {
      "title": null,
      "items": [
       "3 ovos",
       "1 copo de leite condensado",
       "2 copos de leite"
      ]
     },
     {
      "title": "Para o caramelo",
      "items": [
       "Açúcar (o manual não informa a quantidade)"
      ]
     }
    ]
   }
  ],
  "steps": [
   "Em uma panela separada, derreta o açúcar até virar caramelo, caramelize a forma e adicione os ingredientes."
  ],
  "notes": [
   "Esta é a ordem do manual: a instrução do caramelo vem depois de INICIAR/PARAR."
  ],
  "before": [
   "Bata no liquidificador os ingredientes da lista."
  ],
  "loadStep": "Coloque a mistura do liquidificador na forma.",
  "sizeOption": null
 },
 {
  "id": "pudim-de-pao",
  "name": "Pudim de Pão",
  "category": "Pudins e geléias",
  "programs": [
   12
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": null,
    "groups": [
     {
      "title": null,
      "items": [
       "3 ovos",
       "2 pães amanhecidos",
       "1 copo de açúcar",
       "2 copos de leite",
       "5 colheres (sopa) de farinha de trigo",
       "1 colher (chá) de canela em pó"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [
   "O manual não informa a quantidade de açúcar do caramelo."
  ],
  "before": [
   "Bata no liquidificador os ingredientes da lista.",
   "Retire a forma de assar da panificadora. Em uma panela separada, derreta o açúcar até virar caramelo e caramelize a forma."
  ],
  "loadStep": "Coloque a mistura do liquidificador na forma caramelizada.",
  "sizeOption": null
 },
 {
  "id": "geleia-de-morango",
  "name": "Geléia de Morango",
  "category": "Pudins e geléias",
  "programs": [
   9
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": "750 g",
    "groups": [
     {
      "title": null,
      "items": [
       "1 ½ copo de morangos frescos cortados",
       "1 copo de açúcar",
       "2 colheres (chá) de suco de limão"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 },
 {
  "id": "geleia-de-abacaxi",
  "name": "Geléia de Abacaxí",
  "category": "Pudins e geléias",
  "programs": [
   9
  ],
  "programNote": null,
  "usesColor": false,
  "usesSize": false,
  "variants": [
   {
    "size": "750 g",
    "groups": [
     {
      "title": null,
      "items": [
       "5 copos de abacaxi triturados no liquidificador",
       "2 copos de açúcar",
       "2 colheres (chá) de suco de limão"
      ]
     }
    ]
   }
  ],
  "steps": [],
  "notes": [],
  "before": [],
  "loadStep": null,
  "sizeOption": null
 }
];
