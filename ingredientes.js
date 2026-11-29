// Precios y nutrientes de los ingredientes que reemplazan al huevo.
// precio: $ por presentación; cant: g o ml de esa presentación. n100: nutrientes cada 100 g.
// porHuevo: cantidad que reemplaza un huevo (para la tabla comparativa).
// Nutrientes: USDA FoodData Central (SR Legacy) salvo que se indique otra fuente.
window.RELEVADO = "noviembre de 2026";

window.HUEVO = {n:"Huevo", peso:50, precio:7058.7, cant:30, tienda:"Carrefour", pres:"maple de 30 (El Mercado)", url:"https://www.carrefour.com.ar/huevo-blanco-el-mercado-carton-30-uni/p",
  n100:{kcal:143, prot:12.56, fib:0, col:372}, fuenteN:"USDA FDC 171287", urlN:"https://fdc.nal.usda.gov/food-details/171287/nutrients"};

window.ING = {
  garbanzo:{n:"Harina de garbanzo", corto:"harina de garbanzo", u:"g", precio:1935, cant:450, tienda:"Carrefour", pres:"450 g", url:"https://www.carrefour.com.ar/harina-de-garbanzos-carrefour-classic-sin-gluten-450-grs-777861/p", porHuevo:30, porHuevoTxt:"3 cdas (30 g) + 3 de agua",
    sirve:"Tortillas, omelettes, rebozados, tartas", n100:{kcal:387, prot:22.39, fib:10.8, col:0}, urlN:"https://fdc.nal.usda.gov/food-details/174288/nutrients"},
  lino:{n:"Lino molido", corto:"lino molido (más 3 partes de agua)", u:"g", precio:2199, cant:250, tienda:"Carrefour", pres:"250 g", url:"https://www.carrefour.com.ar/semillas-de-lino-enteras-sturla-250-g/p", porHuevo:7, porHuevoTxt:"1 cda (7 g) + 3 de agua",
    sirve:"Budines, galletitas, brownies, hamburguesas", n100:{kcal:534, prot:18.29, fib:27.3, col:0}, urlN:"https://fdc.nal.usda.gov/food-details/169414/nutrients"},
  chia:{n:"Chía", corto:"chía (más 3 partes de agua)", u:"g", precio:8990, cant:1000, tienda:"Carrefour", pres:"1 kg", url:"https://www.carrefour.com.ar/semillas-de-chia-x-kg/p", porHuevo:7, porHuevoTxt:"1 cda (7 g) + 3 de agua",
    sirve:"Budines, panqueques, hamburguesas", n100:{kcal:486, prot:16.54, fib:34.4, col:0}, urlN:"https://fdc.nal.usda.gov/food-details/170554/nutrients"},
  banana:{n:"Banana pisada", corto:"banana madura pisada", u:"g", precio:2299, cant:1000, tienda:"Carrefour", pres:"el kg", url:"https://www.carrefour.com.ar/banana-seleccion-x-kg-719074/p", porHuevo:60, porHuevoTxt:"½ banana madura (60 g)",
    sirve:"Budines, pancakes, muffins", n100:{kcal:89, prot:1.09, fib:2.6, col:0}, urlN:"https://fdc.nal.usda.gov/food-details/173944/nutrients"},
  manzana:{n:"Puré de manzana", corto:"puré de manzana sin azúcar", u:"g", precio:2622.6, cant:375, tienda:"Carrefour", pres:"375 g", url:"https://www.carrefour.com.ar/pure-de-manzana-carrefour-classic-375-grs-770392/p", porHuevo:60, porHuevoTxt:"¼ taza (60 g)",
    sirve:"Muffins, budines, tortas", n100:{kcal:42, prot:0.17, fib:1.1, col:0}, urlN:"https://fdc.nal.usda.gov/food-details/171695/nutrients"},
  aquafaba:{n:"Aquafaba", corto:"aquafaba (líquido de garbanzos)", u:"ml", precio:0, cant:1, tienda:"", url:"", pres:"", gratis:true, porHuevo:45, porHuevoTxt:"3 cdas (45 ml); 30 ml por clara",
    sirve:"Merengue, mousse, soufflé, pionono", n100:{kcal:null, prot:2.48, fib:0, col:0}, fuenteN:"Fuentes Choya y otros, Foods 2023", urlN:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9957096"},
  tofu:{n:"Tofu firme", corto:"tofu firme", u:"g", precio:8230.3, cant:320, tienda:"Goipat", pres:"320 g", url:"https://goipat.com.ar/productos/soyland-tofu-firme-x-320-grs-4zamk/", porHuevo:60, porHuevoTxt:"60 g",
    sirve:"Revueltos, quiche, huevo duro, cremas", n100:{kcal:144, prot:17.27, fib:2.3, col:0}, urlN:"https://fdc.nal.usda.gov/food-details/172475/nutrients"},
  maicena:{n:"Fécula de maíz", corto:"fécula de maíz", u:"g", precio:3156.75, cant:500, tienda:"Carrefour", pres:"500 g", url:"https://www.carrefour.com.ar/almidon-de-maiz-maizena-clasica-sin-tacc-500-g-719352/p", porHuevo:10, porHuevoTxt:"1 cda (10 g) disuelta en líquido",
    sirve:"Flan, cremas, budín de pan, lemon pie", n100:{kcal:381, prot:0.26, fib:0.9, col:0}, urlN:"https://fdc.nal.usda.gov/food-details/169698/nutrients"},
  mandioca:{n:"Fécula de mandioca", corto:"fécula de mandioca", u:"g", precio:2990, cant:500, tienda:"Carrefour", pres:"500 g", url:"https://www.carrefour.com.ar/fecula-de-mandioca-carrefour-classic-sin-gluten-500-grs-784827/p", porHuevo:10, porHuevoTxt:"1 cda (10 g)",
    sirve:"Chipá, masas, espesar", n100:{kcal:358, prot:0.19, fib:0.9, col:0}, urlN:"https://fdc.nal.usda.gov/food-details/169717/nutrients"},
  yogur:{n:"Yogur vegetal", corto:"yogur vegetal", u:"g", precio:3200, cant:160, tienda:"Carrefour", pres:"160 g", url:"https://www.carrefour.com.ar/yogur-vegano-natural-sin-azucar-cocoiogo-pote-160-g/p", porHuevo:60, porHuevoTxt:"¼ taza (60 g)",
    sirve:"Budines, scones, pan dulce", n100:{kcal:66, prot:2.64, fib:0.4, col:0}, urlN:"https://fdc.nal.usda.gov/food-details/175227/nutrients"},
  soja:{n:"Leche de soja", corto:"leche de soja", u:"ml", precio:4050, cant:1000, tienda:"Carrefour", pres:"1 litro", url:"https://www.carrefour.com.ar/ades-soja-1-lt-747215/p", porHuevo:50, porHuevoTxt:"50 ml (mayonesa, pincelado, bizcochuelo)",
    sirve:"Mayonesa, pincelados, tortas", n100:{kcal:33, prot:2.86, fib:0.5, col:0}, urlN:"https://fdc.nal.usda.gov/food-details/175215/nutrients"},
  lentejas:{n:"Lentejas", corto:"lentejas", u:"g", precio:4390, cant:1000, tienda:"Carrefour", pres:"1 kg", url:"https://www.carrefour.com.ar/lentejas-x-kg-718915/p", porHuevo:26, porHuevoTxt:"26 g secas (unos 60 g cocidas)",
    sirve:"La misma proteína: guisos, hamburguesas, ensaladas", n100:{kcal:352, prot:24.63, fib:10.7, col:0}, urlN:"https://fdc.nal.usda.gov/food-details/172420/nutrients"},
  texturizada:{n:"Soja texturizada", corto:"soja texturizada", u:"g", precio:1649, cant:350, tienda:"Carrefour", pres:"350 g", url:"https://www.carrefour.com.ar/soja-texturizada-dicomere-paquete-350-g/p", porHuevo:13, porHuevoTxt:"13 g secos (unos 40 g hidratados)",
    sirve:"La misma proteína: rellenos, salsas, hamburguesas", n100:{kcal:327, prot:51.46, fib:17.5, col:0}, fuenteN:"USDA FDC 174275 (harina de soja desgrasada, materia prima de la soja texturizada)", urlN:"https://fdc.nal.usda.gov/food-details/174275/nutrients"},
  quinoa:{n:"Quinoa", corto:"quinoa", u:"g", precio:6338, cant:250, tienda:"Carrefour", pres:"250 g", url:"https://www.carrefour.com.ar/quinoa-entera-sturla-250-g/p", porHuevo:45, porHuevoTxt:"45 g cruda (unos 130 g cocida)",
    sirve:"La misma proteína: bowls, ensaladas, guarniciones", n100:{kcal:368, prot:14.12, fib:7, col:0}, urlN:"https://fdc.nal.usda.gov/food-details/168874/nutrients"},
  garbanzos:{n:"Garbanzos cocidos", corto:"garbanzos cocidos", u:"g", precio:1279, cant:210, tienda:"Carrefour", pres:"350 g (unos 210 g escurridos, estimado)", url:"https://www.carrefour.com.ar/garbanzos-secos-remojados-inca-350-g/p", porHuevo:90, porHuevoTxt:"90 g escurridos",
    sirve:"La misma proteína: ensaladas, hummus", n100:{kcal:139, prot:7.05, fib:6.4, col:0}, urlN:"https://fdc.nal.usda.gov/food-details/173800/nutrients"},

  // Complementos (no se comparan por huevo)
  avena:{n:"Avena arrollada", corto:"avena", u:"g", precio:2959, cant:400, tienda:"Carrefour", pres:"400 g", url:"https://www.carrefour.com.ar/avena-arrollada-egran-bolsa-400-g-324709/p", n100:{kcal:379, prot:13.15, fib:10.1, col:0}},
  levadura:{n:"Levadura nutricional", corto:"levadura nutricional", u:"g", precio:null, cant:1, tienda:"", pres:"", url:"", n100:{kcal:295, prot:46.6, fib:23, col:0}, fuenteN:"Matvaretabellen (Noruega)"},
  polvo:{n:"Polvo de hornear", corto:"polvo de hornear", u:"g", pizca:true, precio:2860, cant:100, tienda:"Carrefour", pres:"100 g", url:"https://www.carrefour.com.ar/polvo-para-hornear-royal-100-g/p", n100:{prot:0, fib:0, col:0}},
  vinagre:{n:"Vinagre", corto:"vinagre", u:"ml", precio:2331, cant:500, tienda:"Carrefour", pres:"500 ml", url:"https://www.carrefour.com.ar/vinagre-de-manzana-carrefour-classic-500-cc/p", n100:{prot:0, fib:0, col:0}},
  aceite:{n:"Aceite de girasol", corto:"aceite", u:"ml", precio:6925, cant:1500, tienda:"Carrefour", pres:"1,5 litros", url:"https://www.carrefour.com.ar/aceite-de-girasol-cocinero-1-5-lts-6307/p", n100:{prot:0, fib:0, col:0}},
  mostaza:{n:"Mostaza", corto:"mostaza", u:"g", precio:969, cant:220, tienda:"Carrefour", pres:"220 g", url:"https://www.carrefour.com.ar/mostaza-danica-220-g-721948/p", n100:{}},
  agar:{n:"Agar-agar", corto:"agar-agar", u:"g", precio:7551, cant:100, tienda:"El Nuevo Emporio", pres:"100 g", url:"https://tienda.elnuevoemporio.com.ar/tienda/polvos-para-preparar-premezclas/agar-agar-en-polvo-100gr-gelificante-alimentos-naturales", n100:{}},
  curcuma:{n:"Cúrcuma", corto:"cúrcuma", u:"g", pizca:true, precio:1400, cant:50, tienda:"Carrefour", pres:"50 g", url:"https://www.carrefour.com.ar/curcuma-dicomere-sin-tacc-sobre-50-g/p", n100:{}},
  salnegra:{n:"Sal negra (kala namak)", corto:"sal negra", u:"g", pizca:true, precio:1500, cant:100, tienda:"Jengi Mercado Consciente", pres:"100 g", url:"https://jengibremercadonatural.com.ar/alimentacion/a-granel/especias-condimentos/sal-negra-fina", n100:{}},
};
