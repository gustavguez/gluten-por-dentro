(function () {
"use strict";

/* ---------------------------------------------------------------- sources */
const REFS = [
  ["Lebwohl B, Sanders DS, Green PHR. Coeliac disease. The Lancet 2018;391:70–81.", "https://pubmed.ncbi.nlm.nih.gov/28760445/"],
  ["Jabri B, Sollid LM. Tissue-mediated control of immunopathology in coeliac disease. Nature Reviews Immunology 2009;9:858–870.", "https://www.nature.com/articles/nri2670"],
  ["Shan L, et al. Structural basis for gluten intolerance in celiac sprue (péptido 33-mer). Science 2002;297:2275–2279.", "https://pubmed.ncbi.nlm.nih.gov/12351792/"],
  ["Lammers KM, et al. Gliadin induces an increase in intestinal permeability and zonulin release by binding to the chemokine receptor CXCR3. Gastroenterology 2008;135:194–204.", "https://pubmed.ncbi.nlm.nih.gov/18485912/"],
  ["Goel G, et al. Cytokine release and gastrointestinal symptoms after gluten challenge in celiac disease. Science Advances 2019;5:eaaw7756.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6685723/"],
  ["Anderson RP, et al. In vivo antigen challenge in celiac disease identifies a single transglutaminase-modified peptide as the dominant A-gliadin T-cell epitope. Nature Medicine 2000;6:337–342.", "https://pubmed.ncbi.nlm.nih.gov/10700238/"],
  ["Leffler D, et al. Kinetics of the histological, serological and symptomatic responses to gluten challenge in adults with coeliac disease. Gut 2013;62:996–1004.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3525791/"],
  ["Catassi C, et al. A prospective, double-blind, placebo-controlled trial to establish a safe gluten threshold for patients with celiac disease. Am J Clin Nutr 2007;85:160–166.", "https://pubmed.ncbi.nlm.nih.gov/17209192/"],
  ["Rubio-Tapia A, et al. Mucosal recovery and mortality in adults with celiac disease after treatment with a gluten-free diet. Am J Gastroenterol 2010;105:1412–1420.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2881171/"],
  ["Antiga E, et al. Dermatitis herpetiformis: novel perspectives. Frontiers in Immunology 2019;10:1290.", "https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2019.01290/full"],
  ["Ministerio de Salud Pública (Uruguay), Programa Nacional de Nutrición. Pautas para la elaboración de alimentos libres de gluten en servicios de alimentación colectiva. Montevideo, 2012.", "https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/documentos/publicaciones/Pautas%20Elaboracion%20Alimentos%20LG.pdf"],
  ["Caio G, et al. Celiac disease: a comprehensive current review. BMC Medicine 2019;17:142.", "https://pubmed.ncbi.nlm.nih.gov/31331324/"],
  ["Hadjivassiliou M, et al. Gluten sensitivity: from gut to brain. The Lancet Neurology 2010;9:318–330.", "https://pubmed.ncbi.nlm.nih.gov/20170845/"],
  ["Corazza GR, et al. Celiac disease and alopecia areata: report of a new association. Gastroenterology 1995;109:1333–1337.", "https://pubmed.ncbi.nlm.nih.gov/7557104/"],
  ["Bondavalli P, et al. Failure of gluten-free diet in celiac disease-associated alopecia areata. Acta Dermato-Venereologica 1998;78:319.", "https://pubmed.ncbi.nlm.nih.gov/9689318/"]
];

/* ---------------------------------------------------------------- foods
   Gluten amounts are rough estimates (wheat flour ≈ 10–12 % protein, ~80 % of it gluten). */
const FOODS = [
  { id: "miga",   name: "Unas migas",        mg: 50,   dose: 0.55, color: "#d9a64a", label: "≈ 50 mg" },
  { id: "galle",  name: "Una galletita",     mg: 700,  dose: 0.75, color: "#c98b3a", label: "≈ 0,7 g" },
  { id: "pan",    name: "Una rebanada de pan", mg: 2500, dose: 0.9, color: "#e2b56a", label: "≈ 2,5 g" },
  { id: "pizza",  name: "Una porción de pizza", mg: 5000, dose: 1.0, color: "#e8763c", label: "≈ 5 g" },
  { id: "pasta",  name: "Un plato de fideos", mg: 8000, dose: 1.0, color: "#f0cf73", label: "≈ 8 g" }
];
const FOOD_ICON = {
  miga:  '<svg viewBox="0 0 24 24"><circle cx="8" cy="13" r="2.2" fill="#d9a64a"/><circle cx="14" cy="9" r="1.6" fill="#e2b56a"/><circle cx="15" cy="16" r="2.6" fill="#c98b3a"/></svg>',
  galle: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#c98b3a"/><circle cx="9" cy="9" r="1.2" fill="#7a4d1d"/><circle cx="15" cy="11" r="1.2" fill="#7a4d1d"/><circle cx="11" cy="15" r="1.2" fill="#7a4d1d"/></svg>',
  pan:   '<svg viewBox="0 0 24 24"><path d="M4 10c0-4 4-6 8-6s8 2 8 6c0 1.2-.8 2-2 2v8H6v-8c-1.2 0-2-.8-2-2z" fill="#a8682b"/><path d="M7 11.5V18h10v-6.5" fill="#f3d9a4"/></svg>',
  pizza: '<svg viewBox="0 0 24 24"><path d="M12 22 3 5c6-3 12-3 18 0z" fill="#f2c062"/><path d="M3 5c6-3 12-3 18 0l-1.2 2.3C14.4 5 9.6 5 4.2 7.3z" fill="#b46a2a"/><circle cx="10" cy="10" r="1.6" fill="#d8432e"/><circle cx="14" cy="13" r="1.6" fill="#d8432e"/></svg>',
  pasta: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="16" rx="9" ry="4" fill="#e7eff3" opacity=".9"/><path d="M5 15c2-4 3 1 5-3s3 2 5-2 2 2 4 1" stroke="#f0cf73" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>'
};

/* ---------------------------------------------------------------- model
   State keys (0..1): villi (height, 1 = sano), inflam, iel (linfocitos intraepiteliales), crypt,
   gluten (péptidos en intestino), food (posición del bocado 0..1, <0 oculto), il2, tcell, ab (anti-tTG),
   gi (síntomas digestivos), skin, brain, bones, mouth, liver, energy. */
const Z = { stool: 0, hair: 0, villi: 1, inflam: 0, iel: 0, crypt: 0, gluten: 0, food: -1, il2: 0, tcell: 0, ab: 0, gi: 0, skin: 0, brain: 0, bones: 0, mouth: 0, liver: 0, energy: 0 };
const S = (o) => Object.assign({}, Z, o);

const SCENARIOS = {
  A: {
    name: "Un descuido",
    who: "Persona celíaca ya diagnosticada, que hace dieta sin gluten, come gluten una sola vez por error.",
    stops: [
      { t: "1 h antes", ph: "antes", s: S({}),
        title: "Intestino sano y en calma",
        story: ["Esta persona es celíaca y hace dieta sin gluten desde hace tiempo, así que su intestino delgado está recuperado.",
                "Su pared está cubierta de vellosidades: millones de pliegues con forma de dedo que absorben los nutrientes. Mirá el microscopio de abajo a la izquierda: están altas y enteras [1]."] },
      { t: "Come", ph: "gluten", s: S({ food: 0.04 }),
        title: "Entra el gluten",
        story: ["El gluten es un grupo de proteínas del trigo, la cebada y el centeno. Una de ellas, la gliadina, es muy difícil de digerir [2].",
                "Para un celíaco no hace falta mucho: en un ensayo, 50 mg de gluten por día, lo que hay en unas pocas migas, alcanzaron para dañar el intestino en 3 meses [8]."] },
      { t: "+30 min", ph: "gluten", s: S({ food: 0.36, gluten: 0.1, gi: 0.05 }),
        title: "El estómago no logra romperlo",
        story: ["El ácido y las enzimas del estómago cortan casi todas las proteínas en pedacitos. La gliadina no: quedan trozos largos, como un fragmento de 33 aminoácidos que ninguna enzima humana puede partir [3].",
                "Esos trozos siguen enteros hacia el intestino delgado."] },
      { t: "+1 h", ph: "gluten", s: S({ food: 0.78, gluten: 0.9, inflam: 0.15, iel: 0.1, gi: 0.15, il2: 0.1 }),
        title: "Los trozos de gluten atraviesan la pared",
        story: ["En el intestino, la gliadina se pega a un receptor de las células de la pared (CXCR3) y hace que liberen zonulina, una señal que afloja las uniones entre células. La pared se vuelve más permeable [4].",
                "Del otro lado, una enzima del propio cuerpo, la transglutaminasa tisular (tTG), modifica los trozos de gluten y los vuelve mucho más fáciles de reconocer para el sistema inmune [2]."] },
      { t: "+2 h", ph: "gluten", s: S({ food: 1.0, gluten: 0.85, inflam: 0.35, iel: 0.2, il2: 0.6, tcell: 0.1, gi: 0.55, brain: 0.1 }),
        title: "Suena la alarma: sube la IL‑2",
        story: ["Casi todos los celíacos tienen los genes HLA‑DQ2 o HLA‑DQ8. Esas moléculas muestran el gluten modificado a linfocitos T que lo recuerdan de antes [1][2].",
                "Los linfocitos se activan y liberan interleucina‑2 (IL‑2), una señal de alarma. En un estudio con 6 g de gluten, la IL‑2 en sangre ya estaba alta a las 2 horas, y las náuseas empezaban más o menos al mismo tiempo [5]."] },
      { t: "+4 h", ph: "gluten", s: S({ gluten: 0.6, inflam: 0.55, iel: 0.3, il2: 1, tcell: 0.2, gi: 0.9, brain: 0.3, energy: 0.3 }),
        title: "Pico de síntomas",
        story: ["La IL‑2 llega a su punto más alto cerca de las 4 horas, junto con otras señales de inflamación como IL‑8 e IL‑10 [5].",
                "Es el momento de más náuseas, vómitos y dolor de panza. Cuanto más sube la IL‑2, más fuertes suelen ser los síntomas [5]."] },
      { t: "+1 día", ph: "despues", s: S({ gluten: 0.15, inflam: 0.65, iel: 0.55, crypt: 0.15, villi: 0.85, il2: 0.15, tcell: 0.45, gi: 0.55, brain: 0.45, energy: 0.5 }),
        title: "Al día siguiente: intestino inflamado",
        story: ["La IL‑2 ya bajó, pero la pared del intestino sigue inflamada. Aumentan los linfocitos intraepiteliales, células de defensa que se meten entre las células de la pared y atacan a las que recubren las vellosidades [2].",
                "Las vellosidades empiezan a acortarse. Puede haber diarrea, gases, hinchazón, cansancio y dificultad para concentrarse."] },
      { t: "+6 días", ph: "despues", s: S({ inflam: 0.45, iel: 0.6, crypt: 0.2, villi: 0.8, tcell: 1, ab: 0.12, gi: 0.25, brain: 0.25, energy: 0.35, skin: 0.35 }),
        title: "Los linfocitos anti‑gluten salen a la sangre",
        story: ["Los linfocitos T que reconocen al gluten se multiplicaron en el intestino y ahora circulan por la sangre. En estudios de exposición al gluten, su número máximo en sangre aparece alrededor del día 6 [6].",
                "En personas con dermatitis herpetiforme (la forma de celiaquía en la piel) puede aparecer un brote de ronchas con picazón [10]."] },
      { t: "+2 sem.", ph: "despues", s: S({ inflam: 0.2, iel: 0.4, crypt: 0.1, villi: 0.9, tcell: 0.3, ab: 0.15, gi: 0.08, energy: 0.15, skin: 0.25 }),
        title: "El cuerpo empieza a calmarse",
        story: ["Si no vuelve a comer gluten, la inflamación baja y las vellosidades se regeneran: las células de la pared intestinal se renuevan cada pocos días.",
                "Los síntomas de una sola exposición suelen durar de horas a pocos días, aunque varía mucho entre personas [11]."] },
      { t: "+1–3 meses", ph: "despues", s: S({ iel: 0.12, villi: 1, ab: 0.05, skin: 0.05 }),
        title: "Vuelve a la normalidad",
        story: ["Después de un descuido aislado, el intestino vuelve a su estado sano. El problema son los descuidos repetidos: cada uno reinicia la inflamación y no deja que la mucosa termine de sanar [8][11].",
                "Por eso importa tanto la contaminación cruzada: tostadora, aceite de freír, harina en el aire. En Uruguay, el Ministerio de Salud Pública recomienda elegir productos rotulados “sin TACC” o con la espiga tachada [11]. A nivel internacional, un alimento “gluten free” tiene menos de 20 partes por millón (mg por kg) [8]."] }
    ]
  },
  B: {
    name: "Todos los días",
    who: "Persona celíaca que todavía no lo sabe y come gluten todos los días; después se diagnostica y empieza la dieta sin gluten.",
    stops: [
      { t: "Antes", ph: "antes", s: S({}),
        title: "Intestino sano, con genes de riesgo",
        story: ["Cerca de 1 de cada 100 personas es celíaca, y la mayoría no lo sabe [1].",
                "Casi todas tienen los genes HLA‑DQ2 o HLA‑DQ8. Pero tenerlos no alcanza: un 30–40 % de la población los tiene y la gran mayoría nunca desarrolla la enfermedad [1][12]."] },
      { t: "Día 1", ph: "gluten", s: S({ food: 1.0, gluten: 0.9, inflam: 0.35, iel: 0.2, il2: 0.8, tcell: 0.1, gi: 0.6, brain: 0.15 }),
        title: "Cada comida con gluten activa la alarma",
        story: ["Una vez que la enfermedad se activó, cada comida con gluten repite la misma cadena: la gliadina resiste la digestión [3], cruza la pared [4], la tTG la modifica y los linfocitos T responden con IL‑2 [5].",
                "Algunas personas sienten síntomas fuertes; otras casi nada, y el daño avanza en silencio [1]."] },
      { t: "1 sem.", ph: "gluten", s: S({ gluten: 1, inflam: 0.7, iel: 0.65, crypt: 0.35, villi: 0.7, il2: 0.35, tcell: 0.8, ab: 0.1, gi: 0.6, brain: 0.35, energy: 0.4 }),
        title: "La inflamación no llega a apagarse",
        story: ["Como el gluten llega todos los días, la inflamación no tiene tiempo de bajar. Los linfocitos intraepiteliales se acumulan en la pared [2].",
                "Las criptas (los pozos donde nacen las células nuevas) se agrandan para intentar reponer lo que se pierde."] },
      { t: "2 sem.", ph: "gluten", s: S({ gluten: 1, inflam: 0.8, iel: 0.85, crypt: 0.6, villi: 0.45, il2: 0.3, tcell: 0.6, ab: 0.25, gi: 0.65, brain: 0.4, energy: 0.5 }),
        title: "Las vellosidades se achatan",
        story: ["En un estudio, adultos celíacos comieron 3 g de gluten por día (algo más de una rebanada de pan) durante 14 días. La mayoría ya tenía daño medible en el intestino: vellosidades más cortas y criptas más profundas [7].",
                "Menos vellosidades significa menos superficie para absorber nutrientes."] },
      { t: "4 sem.", ph: "gluten", s: S({ gluten: 1, inflam: 0.85, iel: 0.9, crypt: 0.75, villi: 0.32, il2: 0.3, tcell: 0.5, ab: 0.55, gi: 0.65, brain: 0.45, energy: 0.55, mouth: 0.25 }),
        title: "Aparecen los anticuerpos",
        story: ["El cuerpo empieza a fabricar anticuerpos contra su propia enzima, la transglutaminasa tisular (anti‑tTG). Son los que se buscan en el análisis de sangre para diagnosticar la celiaquía [11].",
                "En el estudio de provocación con gluten, los anticuerpos subieron más tarde que el daño del intestino: se notaban mejor hacia el día 28 [7]."] },
      { t: "3 meses", ph: "gluten", s: S({ gluten: 1, inflam: 0.9, iel: 0.95, crypt: 0.85, villi: 0.18, il2: 0.3, tcell: 0.5, ab: 0.85, gi: 0.7, brain: 0.5, energy: 0.7, mouth: 0.45, skin: 0.35, bones: 0.25, liver: 0.25 }),
        title: "Faltan nutrientes en todo el cuerpo",
        story: ["Con las vellosidades casi planas, el intestino absorbe mal el hierro, el ácido fólico, la vitamina B12, el calcio y la vitamina D. Aparecen la anemia y el cansancio [1][12].",
                "Pueden aparecer aftas en la boca y, en algunas personas, ronchas en la piel [10]. Como la grasa no se absorbe, las heces pueden volverse pálidas, grasosas, flotar y oler fuerte (esteatorrea) [12]."] },
      { t: "1 año +", ph: "gluten", s: S({ gluten: 1, inflam: 0.95, iel: 1, crypt: 1, villi: 0.06, il2: 0.3, tcell: 0.5, ab: 1, gi: 0.7, brain: 0.65, energy: 0.85, mouth: 0.55, skin: 0.75, bones: 0.7, liver: 0.5 }),
        title: "Daño sostenido: atrofia total",
        story: ["Después de mucho tiempo, las vellosidades pueden desaparecer casi por completo (atrofia vellositaria total, Marsh 3c) [12].",
                "El daño se nota lejos del intestino: huesos más frágiles (osteopenia u osteoporosis), dermatitis herpetiforme, enzimas del hígado altas, y en algunos casos problemas en los nervios o el equilibrio [10][12][13]. El pelo puede volverse más fino por falta de hierro, y la alopecia areata (zonas sin pelo) aparece más seguido en personas celíacas [14]."] },
      { t: "Dieta +2 sem.", ph: "dieta", s: S({ inflam: 0.6, iel: 0.85, crypt: 0.85, villi: 0.12, tcell: 0.15, ab: 0.9, gi: 0.3, brain: 0.4, energy: 0.65, mouth: 0.3, skin: 0.65, bones: 0.7, liver: 0.4 }),
        title: "Diagnóstico y dieta sin gluten",
        story: ["Con el análisis de anticuerpos y la biopsia llega el diagnóstico. El único tratamiento es una dieta estricta sin gluten de por vida [11].",
                "Sin gluten nuevo, la alarma se apaga. Muchas personas notan que los síntomas digestivos mejoran en pocas semanas, aunque el intestino tarda mucho más en sanar [1]."] },
      { t: "Dieta +1 año", ph: "dieta", s: S({ inflam: 0.3, iel: 0.5, crypt: 0.45, villi: 0.42, ab: 0.15, gi: 0.08, brain: 0.12, energy: 0.2, mouth: 0.05, skin: 0.35, bones: 0.5, liver: 0.1 }),
        title: "Los anticuerpos bajan, las vellosidades vuelven a crecer",
        story: ["Los anticuerpos anti‑tTG suelen normalizarse dentro del primer año de dieta; por eso se controlan cada tanto [11].",
                "Las vellosidades crecen de nuevo, pero despacio. La piel también mejora lento: la dermatitis herpetiforme puede tardar meses o años en desaparecer solo con la dieta [10]."] },
      { t: "Dieta +2 años", ph: "dieta", s: S({ inflam: 0.18, iel: 0.35, crypt: 0.25, villi: 0.62, ab: 0.05, energy: 0.08, skin: 0.12, bones: 0.38 }),
        title: "Recuperación parcial",
        story: ["En un estudio de la Clínica Mayo con 241 adultos, solo el 34 % tenía la mucosa recuperada a los 2 años de dieta sin gluten [9].",
                "Es normal sentirse bien y que el intestino todavía esté sanando."] },
      { t: "Dieta +5 años", ph: "dieta", s: S({ inflam: 0.06, iel: 0.15, crypt: 0.05, villi: 0.93, ab: 0, skin: 0.02, bones: 0.25 }),
        title: "Intestino recuperado",
        story: ["A los 5 años, el 66 % de esos adultos tenía la mucosa recuperada [9]. En los chicos la recuperación suele ser más rápida [1].",
                "Mientras siga sin gluten, el intestino se mantiene sano. Si vuelve a comerlo, la cadena empieza de nuevo."] }
    ]
  }
};

/* heces (0 = normales, 1 = diarrea líquida) y pelo (0 = normal, 1 = alopecia), por paso */
const EXTRA = {
  A: [[0, 0], [0, 0], [0, 0], [0.05, 0], [0.15, 0], [0.35, 0], [0.7, 0], [0.3, 0], [0.05, 0], [0, 0]],
  B: [[0, 0], [0.3, 0], [0.5, 0], [0.55, 0], [0.6, 0.05], [0.7, 0.25], [0.75, 0.6], [0.35, 0.6], [0.05, 0.3], [0, 0.12], [0, 0.03]]
};
for (const k in EXTRA) EXTRA[k].forEach((e, i) => { const st = SCENARIOS[k].stops[i]; if (st) { st.s.stool = e[0]; st.s.hair = e[1]; } });
const fatOf = s => Math.max(0, Math.min(1, (1 - s.villi - 0.35) / 0.55));
const BRISTOL = { 4: "normales, blandas y con forma", 5: "trozos blandos", 6: "pastosas y sueltas", 7: "líquidas (diarrea)" };
function stoolText(s) {
  const b = 4 + Math.round(s.stool * 3), f = fatOf(s);
  let t = `Escala de Bristol tipo ${b}: ${BRISTOL[b]}.`;
  if (f > 0.25) t += f > 0.6 ? " Pálidas, grasosas, flotan y huelen fuerte (esteatorrea): la grasa no se absorbe." : " Algo más claras y grasosas.";
  return t;
}

const PHASE_NAME = { antes: "Antes", gluten: "Con gluten", despues: "Después", dieta: "Sin gluten" };
const PHASE_COLOR = { antes: "#5c7a8c", gluten: "#eab54d", despues: "#c77a54", dieta: "#52d3a6" };

/* organ descriptions by level 0..3 */
const ORGANS = [
  { id: "intestino", name: "Intestino delgado", sev: s => Math.max(s.inflam, 1 - s.villi, s.gluten * 0.4),
    lv: ["Vellosidades altas. Absorbe bien los nutrientes.",
         "Llegan trozos de gluten; empieza una inflamación leve.",
         "Inflamado, con muchos linfocitos. Las vellosidades se acortan.",
         "Vellosidades achatadas: absorbe muchos menos nutrientes."] },
  { id: "digestivo", name: "Estómago y panza", sev: s => s.gi,
    lv: ["Sin molestias.", "Algo de hinchazón o gases.", "Náuseas, dolor de panza o diarrea.", "Náuseas, vómitos, dolor fuerte o diarrea."] },
  { id: "inmune", name: "Sangre y defensas", sev: s => Math.max(s.il2, s.tcell * 0.9, s.ab),
    txt: s => {
      const o = ORGANS.find(x => x.id === "inmune"), L = lvlOf(o.sev(s));
      if (L < 3 || s.ab >= 0.7) return o.lv[L];
      return s.tcell * 0.9 >= 0.7 ? "Pico de linfocitos anti‑gluten en sangre." : "IL‑2 muy alta en sangre: el sistema inmune está en plena alarma.";
    },
    lv: ["Sin señales de alarma.", "Empiezan a circular señales inmunes.", "IL‑2 y linfocitos anti‑gluten en sangre.", "Anticuerpos anti‑tTG altos: la autoinmunidad está activa."] },
  { id: "energia", name: "Energía y anemia", sev: s => s.energy,
    lv: ["Energía normal.", "Algo de cansancio.", "Cansancio marcado; puede faltar hierro.", "Anemia por falta de hierro, folato o B12."] },
  { id: "cerebro", name: "Cerebro y nervios", sev: s => s.brain,
    lv: ["Sin cambios.", "Dolor de cabeza leve.", "Niebla mental: cuesta concentrarse.", "Posibles hormigueos o problemas de equilibrio (ataxia)."] },
  { id: "piel", name: "Piel", sev: s => s.skin,
    lv: ["Sin lesiones.", "Picazón en codos, rodillas o espalda.", "Ronchas con ampollitas que pican mucho.", "Dermatitis herpetiforme activa (depósitos de IgA en la piel)."] },
  { id: "boca", name: "Boca", sev: s => s.mouth,
    lv: ["Sin cambios.", "Alguna afta.", "Aftas que vuelven seguido.", "Aftas frecuentes; en chicos, defectos del esmalte."] },
  { id: "huesos", name: "Huesos", sev: s => s.bones,
    lv: ["Densidad normal.", "Menos calcio y vitamina D absorbidos.", "Osteopenia: huesos menos densos.", "Osteoporosis: más riesgo de fracturas."] },
  { id: "heces", name: "Heces", sev: s => Math.max(s.stool, fatOf(s)), txt: stoolText,
    lv: ["", "", "", ""] },
  { id: "pelo", name: "Pelo", sev: s => s.hair,
    lv: ["Pelo normal.", "Se cae un poco más de lo normal.", "Más fino y frágil: puede faltar hierro o zinc.", "Zonas sin pelo (alopecia areata), asociada a la celiaquía. A veces vuelve con la dieta, no siempre [14][15]."] },
  { id: "higado", name: "Hígado", sev: s => s.liver,
    lv: ["Sin cambios.", "Enzimas apenas elevadas.", "Transaminasas altas en el análisis.", "Transaminasas altas de forma sostenida."] }
];
const lvlOf = v => v < 0.12 ? 0 : v < 0.4 ? 1 : v < 0.7 ? 2 : 3;
const sevColor = v => v < 0.12 ? "#52d3a6" : v < 0.4 ? "#b7cf6a" : v < 0.7 ? "#eab54d" : "#ff5d40";

/* ---------------------------------------------------------------- app state */
let scenario = "A";
let food = FOODS[2];
let v = 0;               // timeline position in "stops" units
let playing = false;
let selected = "intestino";
let lastStop = -1;
let current = S({});

const $ = id => document.getElementById(id);
const slider = $("slider");

function stops() { return SCENARIOS[scenario].stops; }
function lerp(a, b, t) { return a + (b - a) * t; }
function smooth(t) { return t * t * (3 - 2 * t); }

function stateAt(pos) {
  const st = stops();
  const i = Math.min(Math.floor(pos), st.length - 1);
  const j = Math.min(i + 1, st.length - 1);
  const f = smooth(pos - i);
  const a = st[i].s, b = st[j].s, o = {};
  for (const k in Z) o[k] = lerp(a[k], b[k], f);
  // bolus visibility: only between stops that both have a food value
  if (a.food < 0 && b.food < 0) o.food = -1;
  else if (a.food < 0) o.food = f > 0.5 ? b.food : -1;
  else if (b.food < 0) o.food = f < 0.5 ? lerp(a.food, 1.05, f * 2) : -1;
  // dose scaling for the single-exposure scenario
  if (scenario === "A") {
    const d = food.dose;
    for (const k of ["inflam", "iel", "crypt", "il2", "tcell", "gi", "brain", "energy", "skin", "ab", "gluten", "stool"]) o[k] *= d;
    o.villi = 1 - (1 - o.villi) * d;
  }
  return o;
}

/* ---------------------------------------------------------------- UI build */
function linkRefs(t) { return t.replace(/\[(\d+)\]/g, (m, n) => `<a class="ref" href="#ref-${n}">${n}</a>`); }

$("refs").innerHTML = REFS.map((r, i) => `<li id="ref-${i + 1}">${r[0]} <a href="${r[1]}" target="_blank" rel="noopener">Ver fuente</a></li>`).join("");

$("foods").innerHTML = FOODS.map(f => `<button class="food" data-id="${f.id}" aria-pressed="${f === food}">${FOOD_ICON[f.id]}<span>${f.name}</span><small>${f.label}</small></button>`).join("");
$("foods").addEventListener("click", e => {
  const b = e.target.closest(".food"); if (!b) return;
  food = FOODS.find(f => f.id === b.dataset.id);
  buildVChart();
  document.querySelectorAll(".food").forEach(x => x.setAttribute("aria-pressed", x === b));
  clearFeed(); play(false); lastStop = -1; setPos(0); stepTo(1);
});

function buildTimeline() {
  const st = stops();
  slider.max = (st.length - 1) * 100;
  $("phases").innerHTML = st.slice(0, -1).map((s, i) => `<i style="flex:1;background:${PHASE_COLOR[st[i + 1].ph === "antes" ? "antes" : st[i + 1].ph]}"></i>`).join("");
  $("ticks").innerHTML = st.map((s, i) => `<button data-i="${i}" style="left:${(i / (st.length - 1)) * 100}%">${s.t}</button>`).join("");
}
$("ticks").addEventListener("click", e => { const b = e.target.closest("button"); if (b) stepTo(+b.dataset.i); });

function setScenario(k) {
  scenario = k;
  $("scA").setAttribute("aria-pressed", k === "A");
  $("scB").setAttribute("aria-pressed", k === "B");
  buildTimeline(); buildVChart(); play(false); stepAnim = null; lastStop = -1; clearFeed(); setPos(0);
}
$("scA").onclick = () => setScenario("A");
$("scB").onclick = () => setScenario("B");

const ICON_PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>';
const ICON_PAUSE = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>';
function play(on) {
  playing = on;
  if (on && v >= stops().length - 1.001) setPos(0);
  $("play").innerHTML = on ? ICON_PAUSE : ICON_PLAY;
  $("play").setAttribute("aria-label", on ? "Pausar" : "Reproducir");
}
$("play").onclick = () => play(!playing);
slider.addEventListener("input", () => { play(false); setPos(slider.value / 100, true); });

/* reading drawer + collapsible overlays */
const mqWide = window.matchMedia("(min-width: 901px)");
function placePanel() {
  const pn = $("panel"), app = document.querySelector(".app");
  if (mqWide.matches) { if (pn.parentElement !== $("stage")) $("stage").appendChild(pn); }
  else { if (pn.parentElement !== app) app.appendChild(pn); app.classList.remove("reading"); }
}
function setReading(on) {
  document.querySelector(".app").classList.toggle("reading", on);
  $("readOpen").setAttribute("aria-expanded", on);
  if (on) $("readClose").focus(); else if (document.activeElement === $("readClose")) $("readOpen").focus();
}
$("readOpen").onclick = () => setReading(true);
$("readClose").onclick = () => setReading(false);
document.addEventListener("keydown", e => { if (e.key === "Escape" && document.querySelector(".app.reading") && !document.querySelector("dialog[open]")) setReading(false); });
(mqWide.addEventListener ? mqWide.addEventListener("change", placePanel) : mqWide.addListener(placePanel));
placePanel();
// el microscopio arranca abierto; en el celular el análisis de sangre arranca cerrado
if (!mqWide.matches) document.querySelector(".blood").classList.add("min");
{ const rc = document.createElement("div"); rc.className = "rcol"; $("stage").appendChild(rc); rc.append(document.querySelector(".blood"), $("feed")); }
for (const sel of [".scope", ".blood"]) {
  const box = document.querySelector(sel), h = box.querySelector("h3");
  h.setAttribute("role", "button"); h.tabIndex = 0; h.setAttribute("aria-expanded", String(!box.classList.contains("min")));
  const tg = () => { const m = box.classList.toggle("min"); h.setAttribute("aria-expanded", !m); };
  h.addEventListener("click", tg); h.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tg(); } });
}
/* ritmo: cuánto tarda cada paso y cuánto avanza el play por segundo */
const STEP_MS = 2600, PLAY_SPEED = 0.16;
let stepAnim = null;
function stepTo(i) {
  const n = stops().length - 1; i = Math.max(0, Math.min(n, i));
  play(false); stepAnim = { from: v, to: i, t0: performance.now(), ms: Math.min(STEP_MS * 2, STEP_MS + 400 * Math.max(0, Math.abs(i - v) - 1)) }; updStepBtns(i);
}
function updStepBtns(i) {
  const n = stops().length - 1, k = i === undefined ? Math.round(v) : i;
  $("prevStep").disabled = k <= 0; $("nextStep").disabled = k >= n;
  $("nextStep").querySelector(".nx span").textContent = k <= 0 ? "Empezar" : k >= n ? "Fin" : "Siguiente";
  $("nextWhen").textContent = k < n ? stops()[k + 1].t : "";
}
const stepBase = () => stepAnim ? stepAnim.to : v;
$("prevStep").onclick = () => stepTo(Math.ceil(stepBase() - 0.01) - 1);
$("nextStep").onclick = () => { document.body.classList.add("started"); stepTo(Math.floor(stepBase() + 0.01) + 1); };
document.addEventListener("keydown", e => {
  if (document.querySelector("dialog[open]") || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.key === "ArrowRight") { e.preventDefault(); $("nextStep").click(); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); $("prevStep").click(); }
});
function setPos(p, fromSlider) {
  v = Math.max(0, Math.min(p, stops().length - 1));
  if (!fromSlider) slider.value = Math.round(v * 100);
  if (fromSlider || playing) stepAnim = null;
  if (typeof updStepBtns === "function" && $("prevStep")) updStepBtns(stepAnim ? stepAnim.to : undefined);
  current = stateAt(v);
  updatePanel();
}

function renderStopText(i) {
  const s = stops()[i];
  $("tTime").textContent = s.t;
  const ph = $("tPhase");
  ph.textContent = PHASE_NAME[s.ph];
  ph.className = "chip " + (s.ph === "despues" ? "gluten" : s.ph);
  $("tTitle").textContent = s.title;
  $("nTime").textContent = s.t; $("nTitle").textContent = s.title;
  $("tlTime").textContent = s.t; $("tlTitle").textContent = s.title;
  $("nPhase").textContent = PHASE_NAME[s.ph]; $("nPhase").className = ph.className;
  $("tStory").innerHTML = s.story.map(p => `<p>${linkRefs(p)}</p>`).join("");
  document.querySelectorAll("#ticks button").forEach((b, k) => b.classList.toggle("on", k === i));
  const sc = SCENARIOS[scenario];
  const perDay = scenario === "B" ? " todos los días" : "";
  $("dose").innerHTML = `<div><b>${sc.name}.</b> ${sc.who}</div>
    <div>Comida elegida: <b>${food.name.toLowerCase()}</b>${perDay}, con ${food.label} de gluten (estimado).
    Para comparar: 50 mg por día ya dañaron el intestino en 3 meses, y el límite internacional para rotular un alimento como “sin gluten” es 20 mg por kilo [8]. En Uruguay, el Ministerio de Salud Pública recomienda elegir productos rotulados “sin TACC” o con el símbolo de la espiga tachada [11].</div>${scenario === "A" ? `<div>Un solo descuido acorta las vellosidades poco y por poco tiempo. El achatamiento grande aparece cuando el gluten se repite: probá el escenario “Todos los días” [7].</div>` : ""}`.replace(/\[(\d+)\]/g, (m, n) => `<a class="ref" href="#ref-${n}">${n}</a>`);
}

const organEls = {};
$("organs").innerHTML = ORGANS.map(o => `<button class="org" data-id="${o.id}"><div><div class="nm">${o.name}</div><div class="sev"><i></i></div></div><div class="tx"></div></button>`).join("");
document.querySelectorAll(".org").forEach(el => { organEls[el.dataset.id] = el; el.onclick = () => select(el.dataset.id); });

function updatePanel() {
  const i = Math.round(v);
  if (i !== lastStop) { lastStop = i; renderStopText(i); }
  for (const o of ORGANS) {
    const val = Math.max(0, Math.min(1, o.sev(current)));
    const el = organEls[o.id];
    const bar = el.querySelector(".sev i");
    bar.style.width = Math.max(4, val * 100) + "%";
    bar.style.background = sevColor(val);
    const t = o.txt ? o.txt(current) : o.lv[lvlOf(val)].replace(/\s*\[\d+\](\[\d+\])*/g, "");
    const tx = el.querySelector(".tx");
    if (tx.textContent !== t) tx.textContent = t;
    o._val = val;
    const L = lvlOf(val);
    if (v < 0.02 || feedLvl[o.id] === undefined) feedLvl[o.id] = L;
    else if (L !== feedLvl[o.id]) { pushEvent(o, feedLvl[o.id], L); feedLvl[o.id] = L; }
  }
  // blood gauges
  const g = (id, bid, x, words) => { const b = $(bid); b.style.width = Math.max(2, x * 100).toFixed(0) + "%"; b.style.setProperty("--full", (100 / Math.max(0.02, x)).toFixed(0) + "%"); b.style.setProperty("--gl", Math.max(0, x - 0.4).toFixed(2)); $(id).textContent = words[lvlOf(x)]; $(id).style.color = sevColor(x); };
  g("gIl2", "bIl2", current.il2, ["normal", "leve", "alta", "muy alta"]);
  g("gTc", "bTc", current.tcell, ["normal", "pocos", "muchos", "pico"]);
  g("gAb", "bAb", current.ab, ["negativos", "bajos", "positivos", "muy altos"]);
  // microscope readout
  if (scopeTab === "skin") { skinReadout(); return; }
  $("m1l").textContent = "Altura de las vellosidades"; $("m2l").textContent = "Linfocitos en la pared";
  const vh = Math.round(current.villi * 100);
  $("vh").textContent = vh + "%";
  $("vbar").style.width = vh + "%";
  $("vbar").style.background = sevColor(1 - current.villi);
  $("iel").textContent = ["normal", "algo más", "muchos", "invadida"][lvlOf(current.iel)];
  $("marsh").textContent = marsh(current);
  moveVChart();
}
const feedLvl = {};
function pushEvent(o, from, to) {
  const feed = $("feed"); if (!feed) return;
  const old = feed.querySelector(`[data-id="${o.id}"]`); if (old) old.remove();
  const el = document.createElement("button");
  el.className = "ev"; el.dataset.id = o.id;
  const worse = to > from, col = sevColor([0, 0.3, 0.6, 0.9][to]);
  el.style.setProperty("--ec", col);
  const txt = o.txt ? o.txt(current) : o.lv[to].replace(/\s*\[\d+\](\[\d+\])*/g, "");
  el.innerHTML = `<b>${o.name}<span>${worse ? "▲" : "▼"} ${["Sano", "Leve", "Moderado", "Grave"][to]}</span></b>${txt}<small>${stops()[Math.round(v)].t} · tocá para verlo en el cuerpo</small>`;
  el.onclick = () => { if (typeof openCallout === "function") { select(o.id, true); openCallout(o.id); } else select(o.id); };
  feed.prepend(el);
  [...feed.children].forEach((c, i) => c.classList.toggle("old", i >= 2));
  feed.scrollTop = 0; feedEdge();
}
// hay a lo sumo un aviso por órgano; si no entran, la lista se desplaza y se desvanece abajo mientras quedan más
function feedEdge() { const f = $("feed"); f.classList.toggle("more", f.scrollHeight - f.clientHeight - f.scrollTop > 4); }
$("feed").addEventListener("scroll", feedEdge, { passive: true });
new ResizeObserver(feedEdge).observe($("feed"));
function clearFeed() { const f = $("feed"); if (f) f.innerHTML = ""; for (const k in feedLvl) delete feedLvl[k]; }
function skinReadout() {
  const sk = current.skin;
  $("m1l").textContent = "Depósitos de IgA en la piel"; $("m2l").textContent = "Ampollas";
  $("vh").textContent = ["no", "algunos", "granulares", "abundantes"][lvlOf(Math.max(sk, current.ab * 0.6))];
  $("iel").textContent = sk < 0.35 ? "no" : sk < 0.6 ? "pequeñas" : "sí, con picazón";
  $("vbar").style.width = Math.round(sk * 100) + "%";
  $("vbar").style.background = sevColor(sk);
  $("marsh").textContent = sk > 0.35 ? "Dermatitis herpetiforme" : "Piel sana";
}
let scopeTab = "3d";
function setScopeTab(t) {
  scopeTab = t;
  $("tab3d").setAttribute("aria-pressed", t === "3d"); $("tabInt").setAttribute("aria-pressed", t === "int"); $("tabSkin").setAttribute("aria-pressed", t === "skin");
  $("villi3d").hidden = t !== "3d"; $("histo").hidden = t === "3d";
  $("vlegend").hidden = t !== "3d";
  $("vchartWrap").hidden = t === "skin";
  $("scopeTitle").textContent = t === "skin" ? "Microscopio · piel" : "Microscopio · intestino delgado";
  if (typeof resizeHisto === "function") resizeHisto();
  updatePanel();
}
$("tab3d").onclick = () => setScopeTab("3d");
$("tabInt").onclick = () => setScopeTab("int");
$("tabSkin").onclick = () => setScopeTab("skin");

function marsh(s) {
  if (s.villi < 0.15) return "Marsh 3c";
  if (s.villi < 0.45) return "Marsh 3b";
  if (s.villi < 0.8) return "Marsh 3a";
  if (s.crypt > 0.3) return "Marsh 2";
  if (s.iel > 0.25) return "Marsh 1";
  return "Marsh 0";
}

/* villi height over the whole timeline (same model the 3D uses) */
function buildVChart() {
  const st = stops(), n = st.length - 1, pts = [];
  for (let x = 0; x <= n + 1e-6; x += 0.05) pts.push([x / n * 300, 6 + (1 - stateAt(Math.min(x, n)).villi) * 46]);
  const line = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const bands = st.slice(1).map((s2, i) => s2.ph === "gluten" || s2.ph === "despues" ? `<rect x="${(i / n * 300).toFixed(1)}" y="0" width="${(300 / n + 0.5).toFixed(1)}" height="58" fill="rgba(234,181,77,.10)"/>` : s2.ph === "dieta" ? `<rect x="${(i / n * 300).toFixed(1)}" y="0" width="${(300 / n + 0.5).toFixed(1)}" height="58" fill="rgba(82,211,166,.07)"/>` : "").join("");
  $("vchart").setAttribute("viewBox", "0 0 300 58");
  $("vchart").innerHTML =
    `<defs><linearGradient id="vgL" x1="0" y1="6" x2="0" y2="52" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#52d3a6"/><stop offset=".5" stop-color="#eab54d"/><stop offset="1" stop-color="#ff5d40"/></linearGradient>
     <linearGradient id="vgF" x1="0" y1="6" x2="0" y2="52" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#52d3a6" stop-opacity=".35"/><stop offset="1" stop-color="#ff5d40" stop-opacity=".05"/></linearGradient></defs>` + bands +
    `<line x1="0" y1="6" x2="300" y2="6" stroke="#52d3a6" stroke-dasharray="4 3" stroke-width="1" vector-effect="non-scaling-stroke" opacity=".7"/>` +
    `<line x1="0" y1="52" x2="300" y2="52" stroke="#24384a" stroke-width="1" vector-effect="non-scaling-stroke"/>` +
    `<path d="${line} L300 52 L0 52 Z" fill="url(#vgF)"/>` +
    `<path d="${line}" fill="none" stroke="url(#vgL)" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>` +
    `<line id="vcur" x1="0" y1="0" x2="0" y2="58" stroke="#eab54d" stroke-width="1.5" vector-effect="non-scaling-stroke" opacity=".8"/>` +
    `<circle id="vdot" cx="0" cy="6" r="3.2" fill="#fff" stroke="#eab54d" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
  $("vchart").parentElement.querySelectorAll(".vlab").forEach(e => e.remove());
  $("vchart").insertAdjacentHTML("afterend", `<div class="vlab" id="vlab" style="position:absolute;transform:translate(-50%,-130%);font:600 10.5px var(--f-data);color:#fff;text-shadow:0 1px 3px #000;pointer-events:none;white-space:nowrap"></div>`);
  $("vchart").parentElement.style.position = "relative";
  $("vc0").textContent = st[0].t; $("vc1").textContent = st[n].t;
}
function moveVChart() {
  const c = $("vcur"); if (!c) return; const x = (v / (stops().length - 1) * 300).toFixed(1); c.setAttribute("x1", x); c.setAttribute("x2", x);
  const y = 6 + (1 - current.villi) * 46, d = $("vdot"); d.setAttribute("cx", x); d.setAttribute("cy", y.toFixed(1));
  d.setAttribute("stroke", sevColor(1 - current.villi));
  const svg = $("vchart"), lab = $("vlab");
  if (lab) { const w = svg.clientWidth, h = svg.clientHeight; lab.style.left = Math.max(16, Math.min(w - 16, x / 300 * w)) + "px"; lab.style.top = (y / 58 * h) + "px"; lab.textContent = Math.round(current.villi * 100) + "%"; }
}
$("vbig").onclick = () => { const sc = document.querySelector(".scope"); const on = !sc.classList.contains("big"); sc.classList.toggle("big", on); $("vbig").textContent = on ? "Achicar" : "Ampliar"; $("vbig").setAttribute("aria-pressed", on); };

function select(id, noFocus) {
  selected = id;
  document.querySelectorAll(".org").forEach(el => el.classList.toggle("sel", el.dataset.id === id));
  if (!noFocus && window.THREE && typeof focusOrgan === "function") focusOrgan(id);
  if (!noFocus) { if (id === "piel" || id === "pelo") setScopeTab("skin"); else if (id === "intestino" && scopeTab === "skin") setScopeTab("int"); }
}

/* ---------------------------------------------------------------- 3D: body */
if (!window.THREE) {
  $("stage").insertAdjacentHTML("beforeend", '<p style="position:absolute;inset:auto 16px 50% 16px;text-align:center;color:var(--muted)">No se pudo cargar el motor 3D. Revisá tu conexión y recargá la página.</p>');
  buildTimeline(); buildVChart(); setPos(0); play(false); select("intestino", true);
  return;
}
const canvas = $("body3d");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.localClippingEnabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
const scene = new THREE.Scene();
{ // painted backdrop so bloom can run on an opaque buffer
  const c = document.createElement("canvas"); c.width = 16; c.height = 512; const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, "#0c1824"); g.addColorStop(0.45, "#15283a"); g.addColorStop(1, "#070c11");
  x.fillStyle = g; x.fillRect(0, 0, 16, 512); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; scene.background = t;
}
const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 50);
camera.position.set(0.6, 1.22, 1.85);
const controls = new THREE.OrbitControls(camera, canvas);
controls.target.set(0, 1.08, 0);
controls.enableDamping = true;
controls.minDistance = 0.25; controls.maxDistance = 5;
controls.enablePan = false;

scene.add(new THREE.HemisphereLight(0xcfe8ff, 0x1a2430, 0.9));
const key = new THREE.DirectionalLight(0xffffff, 0.9); key.position.set(1.5, 3, 2.5); scene.add(key);
const rim = new THREE.DirectionalLight(0x88ccff, 0.5); rim.position.set(-2, 2, -2); scene.add(rim);

// floor disc
const floor = new THREE.Mesh(new THREE.RingGeometry(0.0, 0.7, 64), new THREE.MeshBasicMaterial({ color: 0x1d3446, transparent: true, opacity: 0.55 }));
floor.rotation.x = -Math.PI / 2; scene.add(floor);
const floorRing = new THREE.Mesh(new THREE.RingGeometry(0.69, 0.7, 96), new THREE.MeshBasicMaterial({ color: 0x3f6a85 }));
floorRing.rotation.x = -Math.PI / 2; floorRing.position.y = 0.002; scene.add(floorRing);

// glassy skin shader (fresnel)
const skinMat = new THREE.ShaderMaterial({
  uniforms: { uColor: { value: new THREE.Color(0x9fd8e8) }, uRash: { value: 0 }, uTime: { value: 0 } },
  vertexShader: `#include <clipping_planes_pars_vertex>
    varying vec3 vN; varying vec3 vV; varying vec3 vW;
    void main(){ vec4 mvPosition = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mvPosition.xyz);
    vW = (modelMatrix*vec4(position,1.0)).xyz; gl_Position = projectionMatrix*mvPosition;
    #include <clipping_planes_vertex>
    }`,
  fragmentShader: `#include <clipping_planes_pars_fragment>
    uniform vec3 uColor; uniform float uRash; uniform float uTime; varying vec3 vN; varying vec3 vV; varying vec3 vW;
    void main(){
    #include <clipping_planes_fragment>
    float f = pow(clamp(1.0 - abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), 2.2);
    vec3 c = mix(uColor, vec3(1.0,0.45,0.4), uRash*0.35);
    float a = 0.035 + f*0.42; gl_FragColor = linearToOutputTexel(vec4(pow(c, vec3(2.2)) * 0.85, a)); }`,
  transparent: true, depthWrite: false, side: THREE.DoubleSide, clipping: true
});

const body = new THREE.Group(); scene.add(body);
const tmpV = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
function limb(a, b, r, mat, group) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const len = A.distanceTo(B);
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 8, 20), mat);
  m.position.copy(A).add(B).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(up, tmpV.copy(B).sub(A).normalize());
  (group || body).add(m); return m;
}
// torso via lathe
const prof = [[0.0, 0.80], [0.13, 0.81], [0.165, 0.86], [0.17, 0.93], [0.152, 1.03], [0.142, 1.1], [0.152, 1.2], [0.168, 1.3], [0.19, 1.38], [0.185, 1.43], [0.12, 1.47], [0.055, 1.49], [0.05, 1.53]]
  .map(p => new THREE.Vector2(p[0], p[1]));
const torso = new THREE.Mesh(new THREE.LatheGeometry(prof, 48), skinMat);
torso.scale.set(1, 1, 0.62); body.add(torso);
const head = new THREE.Mesh(new THREE.SphereGeometry(0.105, 40, 30), skinMat);
head.scale.set(0.9, 1.12, 1); head.position.set(0, 1.64, 0.005); body.add(head);
const P = {
  shL: [0.2, 1.41, 0], elL: [0.27, 1.13, -0.01], wrL: [0.3, 0.87, 0.02],
  hipL: [0.085, 0.86, 0], knL: [0.1, 0.47, 0.01], anL: [0.1, 0.08, -0.01]
};
const mir = p => [-p[0], p[1], p[2]];
for (const s of [1, -1]) {
  const f = s === 1 ? (p => p) : mir;
  limb(f(P.shL), f(P.elL), 0.042, skinMat);
  limb(f(P.elL), f(P.wrL), 0.034, skinMat);
  limb(f(P.hipL), f(P.knL), 0.065, skinMat);
  limb(f(P.knL), f(P.anL), 0.046, skinMat);
  const hand = new THREE.Mesh(new THREE.SphereGeometry(0.035, 20, 16), skinMat); hand.scale.set(0.7, 1.3, 0.5); hand.position.set(...f([0.31, 0.8, 0.02])); body.add(hand);
  const foot = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.11, 6, 14), skinMat); foot.rotation.x = Math.PI / 2; foot.position.set(...f([0.1, 0.035, 0.05])); body.add(foot);
}

/* organs */
const organs = {}; // id -> {mesh(es), pos, mat, base}
function stdMat(c, o) { return new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0.0, emissive: 0x000000 }, o || {})); }

// brain
const brainMat = stdMat(0xe7a9b8, { roughness: 0.7 });
const brain = new THREE.Mesh(new THREE.SphereGeometry(0.075, 32, 24), brainMat);
brain.scale.set(0.95, 0.8, 1.1); brain.position.set(0, 1.68, -0.005); body.add(brain);
organs.cerebro = { mat: brainMat, pos: new THREE.Vector3(0, 1.7, 0), dist: 1.0 };

// mouth
const mouthMat = stdMat(0xd46a6a);
const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.006, 8, 24), mouthMat);
mouth.scale.set(1, 0.5, 1); mouth.position.set(0, 1.585, 0.094); body.add(mouth);
organs.boca = { mat: mouthMat, pos: new THREE.Vector3(0, 1.59, 0.1), dist: 0.7 };

// esophagus path + stomach
let esoCurve = new THREE.CatmullRomCurve3([[0, 1.585, 0.08], [0, 1.53, 0.02], [0, 1.45, 0.0], [0.01, 1.3, 0.0], [0.03, 1.2, 0.02], [0.055, 1.155, 0.035]].map(p => new THREE.Vector3(...p)));
const esoMat = stdMat(0xd9938f, { transparent: true, opacity: 0.6 });
body.add(new THREE.Mesh(new THREE.TubeGeometry(esoCurve, 40, 0.008, 8), esoMat));
const stomachMat = stdMat(0xe0a28e);
const stomach = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), stomachMat);
stomach.scale.set(0.075, 0.05, 0.045); stomach.rotation.z = -0.5; stomach.position.set(0.075, 1.13, 0.035); body.add(stomach);
organs.digestivo = { mat: stomachMat, pos: new THREE.Vector3(0.07, 1.13, 0.04), dist: 0.9 };

// liver
const liverMat = stdMat(0x8e3b34, { roughness: 0.6 });
const liver = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), liverMat);
liver.scale.set(0.11, 0.055, 0.07); liver.rotation.z = 0.25; liver.position.set(-0.055, 1.18, 0.02); body.add(liver);
organs.higado = { mat: liverMat, pos: new THREE.Vector3(-0.06, 1.18, 0.03), dist: 0.9 };

// small intestine: serpentine curve
const siPts = [new THREE.Vector3(0.06, 1.1, 0.04), new THREE.Vector3(0.025, 1.075, 0.05)];
const rows = 6;
for (let r = 0; r < rows; r++) {
  const y = 1.055 - r * 0.026;
  const dir = r % 2 === 0 ? -1 : 1;
  for (let k = 0; k <= 6; k++) {
    const x = dir * (-0.07 + k * (0.14 / 6));
    const z = 0.045 + 0.012 * Math.sin(k * 1.3 + r);
    siPts.push(new THREE.Vector3(x, y + 0.008 * Math.sin(k * 2.1 + r * 0.7), z));
  }
}
siPts.push(new THREE.Vector3(-0.08, 0.9, 0.04));
let siCurve = new THREE.CatmullRomCurve3(siPts);
const siMat = stdMat(0xe8a49b, { roughness: 0.45 });
const smallInt = new THREE.Mesh(new THREE.TubeGeometry(siCurve, 400, 0.0115, 10), siMat);
body.add(smallInt);
organs.intestino = { mat: siMat, pos: new THREE.Vector3(0, 0.99, 0.05), dist: 0.8 };

// large intestine
const liCurve = new THREE.CatmullRomCurve3([[-0.08, 0.9, 0.04], [-0.11, 0.93, 0.03], [-0.115, 1.0, 0.03], [-0.11, 1.075, 0.03], [-0.04, 1.09, 0.05], [0.04, 1.088, 0.05], [0.11, 1.075, 0.03], [0.115, 1.0, 0.03], [0.1, 0.92, 0.02], [0.04, 0.885, 0.0], [0.0, 0.86, -0.02]].map(p => new THREE.Vector3(...p)));
const liMat = stdMat(0xc98e7c, { transparent: true, opacity: 0.55 });
body.add(new THREE.Mesh(new THREE.TubeGeometry(liCurve, 160, 0.019, 12), liMat));

// skeleton: spine + femurs + ribs hint
const boneMat = stdMat(0xeee3c8, { roughness: 0.8, transparent: true, opacity: 0.8 });
for (let i = 0; i < 22; i++) {
  const y = 0.88 + i * 0.027;
  const vtb = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.018, 12), boneMat);
  vtb.position.set(0, y, -0.06 + 0.02 * Math.sin((y - 0.88) * 4)); body.add(vtb);
}
const pelvis = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 8, 24, Math.PI), boneMat);
pelvis.rotation.x = Math.PI / 2 + 0.3; pelvis.rotation.z = Math.PI; pelvis.position.set(0, 0.88, -0.01); body.add(pelvis);
for (const s of [1, -1]) {
  limb([s * 0.085, 0.84, 0], [s * 0.1, 0.5, 0.01], 0.014, boneMat);
  limb([s * 0.1, 0.45, 0.01], [s * 0.1, 0.1, -0.01], 0.012, boneMat);
  limb([s * 0.2, 1.39, 0], [s * 0.265, 1.14, -0.01], 0.011, boneMat);
}
for (let i = 0; i < 6; i++) {
  const rib = new THREE.Mesh(new THREE.TorusGeometry(0.13 - i * 0.004, 0.005, 6, 40, Math.PI * 1.5), boneMat);
  rib.scale.set(1, 1, 0.62); rib.rotation.x = Math.PI / 2; rib.rotation.z = Math.PI * 0.25 + Math.PI / 2 + Math.PI; rib.position.set(0, 1.36 - i * 0.035, -0.005); body.add(rib);
}
organs.huesos = { mat: boneMat, pos: new THREE.Vector3(0.1, 0.65, 0), dist: 1.6 };

// skin rash clusters (dermatitis herpetiformis sites: codos, rodillas, glúteos, espalda, cuero cabelludo)
const rashSites = [
  [0.27, 1.13, -0.05], [-0.27, 1.13, -0.05],
  [0.1, 0.47, 0.06], [-0.1, 0.47, 0.06],
  [0.08, 0.86, -0.1], [-0.08, 0.86, -0.1],
  [0.07, 1.33, -0.11], [-0.07, 1.33, -0.11],
  [0, 1.73, -0.07]
];
const RASH_N = rashSites.length * 10;
const rashMat = new THREE.MeshStandardMaterial({ color: 0xff5d40, emissive: 0x801a10, roughness: 0.3 });
const rash = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), rashMat, RASH_N);
const rashData = [];
for (const site of rashSites) for (let k = 0; k < 10; k++) {
  const a = Math.random() * Math.PI * 2, r = Math.random() * 0.028;
  rashData.push({ p: new THREE.Vector3(site[0] + Math.cos(a) * r, site[1] + Math.sin(a) * r, site[2] + (Math.random() - 0.5) * 0.01), s: 0.003 + Math.random() * 0.0045, th: Math.random() });
}
body.add(rash);
organs.piel = { mat: rashMat, pos: new THREE.Vector3(0.27, 1.13, -0.05), dist: 1.0, view: new THREE.Vector3(0.9, 1.3, -2.0) };

// energy / anemia: heart + blood stream particles
const heartMat = stdMat(0xc23a3a);
const heart = new THREE.Mesh(new THREE.SphereGeometry(0.038, 24, 18), heartMat);
heart.scale.set(1, 1.15, 0.9); heart.position.set(0.025, 1.3, 0.03); body.add(heart);
organs.energia = { mat: heartMat, pos: new THREE.Vector3(0.025, 1.3, 0.03), dist: 1.0 };
organs.inmune = { mat: heartMat, pos: new THREE.Vector3(0, 1.15, 0), dist: 1.7 };

const loops = [
  [[0.025, 1.3, 0.03], [0.2, 1.4, 0], [0.3, 0.9, 0.02], [0.24, 1.2, -0.02], [0.03, 1.28, 0]],
  [[0.025, 1.3, 0.03], [-0.2, 1.4, 0], [-0.3, 0.9, 0.02], [-0.24, 1.2, -0.02], [0.0, 1.28, 0]],
  [[0.025, 1.3, 0.03], [0.04, 1.0, 0.0], [0.1, 0.5, 0.02], [0.1, 0.1, 0.0], [0.08, 0.5, -0.02], [0.0, 1.0, -0.03]],
  [[0.025, 1.3, 0.03], [-0.02, 1.0, 0.0], [-0.1, 0.5, 0.02], [-0.1, 0.1, 0.0], [-0.08, 0.5, -0.02], [-0.03, 1.0, -0.03]],
  [[0.025, 1.3, 0.03], [0.02, 1.5, 0.0], [0.0, 1.68, 0.03], [-0.02, 1.5, -0.01]],
  [[0.025, 1.3, 0.03], [0.06, 1.05, 0.06], [-0.06, 0.98, 0.06], [0.0, 1.2, -0.02]]
].map(l => new THREE.CatmullRomCurve3(l.map(p => new THREE.Vector3(...p)), true));
const BN = 600;
const bGeo = new THREE.BufferGeometry();
const bPos = new Float32Array(BN * 3), bCol = new Float32Array(BN * 3);
const bData = [];
for (let i = 0; i < BN; i++) bData.push({ l: i % loops.length, u: Math.random(), sp: 0.03 + Math.random() * 0.04, j: new THREE.Vector3((Math.random() - .5) * .02, (Math.random() - .5) * .02, (Math.random() - .5) * .02), imm: Math.random() });
bGeo.setAttribute("position", new THREE.BufferAttribute(bPos, 3));
bGeo.setAttribute("color", new THREE.BufferAttribute(bCol, 3));
const bMat = new THREE.PointsMaterial({ size: 0.011, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending });
const blood = new THREE.Points(bGeo, bMat); body.add(blood);

// food bolus + gluten particles
const bolusMat = stdMat(0xe2b56a, { emissive: 0x4a3008 });
const bolus = new THREE.Mesh(new THREE.SphereGeometry(0.02, 20, 16), bolusMat); body.add(bolus);
const GN = 90;
const glutenMat = new THREE.MeshStandardMaterial({ color: 0xeab54d, emissive: 0x7a5410 });
const glutenIM = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0), glutenMat, GN);
const gData = []; for (let i = 0; i < GN; i++) gData.push({ u: Math.random(), sp: 0.01 + Math.random() * 0.02, o: new THREE.Vector3((Math.random() - .5) * .016, (Math.random() - .5) * .016, (Math.random() - .5) * .016) });
body.add(glutenIM);

/* inflammation glow around intestine */
const glowMat = new THREE.MeshBasicMaterial({ color: 0xff5d40, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
const glow = new THREE.Mesh(new THREE.TubeGeometry(siCurve, 300, 0.024, 10), glowMat); body.add(glow);


/* ---------------------------------------------------------------- real anatomy
   BodyParts3D (© DBCLS, CC BY 4.0), simplified and grouped into one GLB file published next to this page.
   If it fails to load, the hand-built body above stays. */
let gutPts = null;
const anat = {};
const keep = new Set([rash, blood, bolus, glutenIM, glow]);
// aftas (úlceras de la boca): centro blanco-amarillento con borde rojo
const AN = 8;
const aftaCore = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshStandardMaterial({ color: 0xf3e6b4, roughness: 0.8 }), AN);
const aftaHalo = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshStandardMaterial({ color: 0xd8342a, emissive: 0x5a0d08, roughness: 0.6 }), AN);
const aftaData = [];
aftaCore.visible = aftaHalo.visible = false;
body.add(aftaCore); body.add(aftaHalo); keep.add(aftaCore); keep.add(aftaHalo);
function V(a) { return new THREE.Vector3(a[0], a[1], a[2]); }
function loadAnatomy() {
  if (!THREE.GLTFLoader) return;
  const ld = $("loading"); ld.hidden = false;
  const fail = () => { ld.hidden = true; };
  fetch("body-model.json").then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => {
    const bin = atob(j.glb), buf = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    new THREE.GLTFLoader().parse(buf.buffer, "", onModel, fail);
  }).catch(fail);
  function onModel(g) {
    const parts = anat;
    g.scene.traverse(o => { if (o.isMesh) { const n = (o.name || "").replace(/_\d+$/, ""); parts[n] = o; if (o.parent && o.parent.name) parts[o.parent.name] = parts[o.parent.name] || o; } });
    if (!parts.skin || !parts.smallint) { ld.hidden = true; return; }
    for (const c of body.children) if (!keep.has(c)) c.visible = false;
    const lungMat = stdMat(0xe6a4b0, { transparent: true, opacity: 0.16, depthWrite: false });
    shellMats.push(lungMat);
    const mats = {
      skin: skinMat, bone: boneMat, smallint: siMat, largeint: liMat, stomach: stomachMat, esophagus: esoMat,
      liver: liverMat, brain: brainMat, heart: heartMat, lung: lungMat,
      lips: mouthMat, teeth: stdMat(0xf2ead8, { roughness: 0.35 }),
      aorta: stdMat(0xb3302c), kidney: stdMat(0x9a4a46), spleen: stdMat(0x7a3048), pancreas: stdMat(0xe2b27a)
    };
    boneMat.depthWrite = false; boneMat.opacity = 0.5;
    liMat.opacity = 0.75;
    for (const k of ["teeth", "aorta", "kidney", "spleen", "pancreas"]) if (mats[k] && !organMats.includes(mats[k])) organMats.push(mats[k]);
    for (const k in mats) if (parts[k]) {
      const m = parts[k]; m.material = mats[k];
      m.renderOrder = k === "skin" ? 10 : (k === "bone" ? 5 : (k === "lung" ? 6 : 0));
      m.geometry.computeBoundingBox();
      body.add(m);
      m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); m.scale.set(1, 1, 1); m.updateMatrix();
    }
    const ctr = k => { const b = parts[k].geometry.boundingBox; return b.getCenter(new THREE.Vector3()); };

    // skin vertices for snapping marks onto the surface
    const sp = parts.skin.geometry.attributes.position, sn = parts.skin.geometry.attributes.normal;
    function snap(t) {
      let best = 0, bd = 1e9;
      for (let i = 0; i < sp.count; i++) { const dx = sp.getX(i) - t[0], dy = sp.getY(i) - t[1], dz = sp.getZ(i) - t[2]; const d = dx * dx + dy * dy + dz * dz; if (d < bd) { bd = d; best = i; } }
      return { p: new THREE.Vector3(sp.getX(best), sp.getY(best), sp.getZ(best)), n: sn ? new THREE.Vector3(sn.getX(best), sn.getY(best), sn.getZ(best)).normalize() : new THREE.Vector3(0, 0, 1) };
    }
    // mouth
    // músculo orbicular de la boca, con aspecto de músculo (no de labio)
    mouthMat.color.set(0x6a1c19); mouthMat.roughness = 0.85;
    const mc = parts.lips ? ctr("lips") : V([0, 1.483, 0.08]);
    mouth.position.copy(mc);
    if (parts.gums) parts.gums.visible = false;
    if (parts.lips) {
      // aftas sobre la cara interna de las encías y labios (vértices que miran hacia adelante)
      const gp = parts.lips.geometry.attributes.position, gc = ctr("lips"), cand = [];
      for (let i = 0; i < gp.count; i++) { const z = gp.getZ(i), y = gp.getY(i); if (z > gc.z + 0.006 && Math.abs(gp.getX(i) - gc.x) < 0.024 && Math.abs(y - gc.y) > 0.007) cand.push(i); }
      for (let k = 0; k < AN && cand.length; k++) {
        const i = cand[Math.floor((k + 0.5) / AN * cand.length * 0.999 + Math.random() * 3) % cand.length];
        const pnt = V([gp.getX(i), gp.getY(i), gp.getZ(i)]);
        const nrm = pnt.clone().sub(gc).setY(0).normalize();
        aftaData.push({ p: pnt.addScaledVector(nrm, 0.0012), n: nrm, th: k / AN, s: 0.0015 + Math.random() * 0.001 });
      }
      aftaCore.visible = aftaHalo.visible = true;
    }
    // dermatitis herpetiformis sites: codos (atrás), rodillas (adelante), glúteos, espalda alta, cuero cabelludo
    const sites = [[-0.21, 1.06, -0.09], [0.21, 1.06, -0.09], [-0.085, 0.43, 0.09], [0.085, 0.43, 0.09],
                   [-0.07, 0.84, -0.15], [0.07, 0.84, -0.15], [-0.07, 1.3, -0.15], [0.07, 1.3, -0.15], [0, 1.66, -0.08]];
    let idx = 0;
    for (const st of sites) {
      const sv = snap(st);
      const t1 = new THREE.Vector3().crossVectors(sv.n, up); if (t1.lengthSq() < 1e-4) t1.set(1, 0, 0); t1.normalize();
      const t2 = new THREE.Vector3().crossVectors(sv.n, t1).normalize();
      for (let k = 0; k < 10; k++, idx++) {
        const a = Math.random() * 6.283, r = Math.random() * 0.024;
        rashData[idx].p.copy(sv.p).addScaledVector(t1, Math.cos(a) * r).addScaledVector(t2, Math.sin(a) * r).addScaledVector(sv.n, 0.003);
      }
    }
    // food path: boca -> esófago -> estómago, then into the small intestine
    const stc = ctr("stomach"), sic = ctr("smallint");
    esoCurve = new THREE.CatmullRomCurve3([mouth.position.clone().add(new THREE.Vector3(0, 0, -0.02)), V([0, 1.47, 0.03]), V([0.001, 1.42, 0.002]), V([0.004, 1.3, 0.0]), V([0.008, 1.19, 0.01]), stc.clone()]);
    siCurve = new THREE.CatmullRomCurve3([stc.clone(), V([0.02, 1.08, 0.05]), V([-0.03, 1.04, 0.07]), sic.clone().add(V([0.04, 0, 0.03])), V([-0.04, 0.95, 0.07]), V([0.02, 0.9, 0.06]), V([-0.05, 0.86, 0.05])]);
    gutPts = parts.smallint.geometry.attributes.position.array;
    // inflammation glow = slightly larger copy of the real small intestine
    glow.geometry = parts.smallint.geometry; glow.scale.setScalar(1.05); glow.position.copy(sic).multiplyScalar(-0.05);
    // blood loops through real landmarks
    const H = [0.022, 1.25, 0.026];
    const nl = [
      [H, [-0.165, 1.36, -0.01], [-0.21, 1.06, -0.02], [-0.263, 0.84, 0.01], [-0.2, 1.06, 0.0], [-0.15, 1.33, 0.0]],
      [H, [0.167, 1.36, -0.01], [0.21, 1.06, -0.02], [0.264, 0.84, 0.01], [0.2, 1.06, 0.0], [0.15, 1.33, 0.0]],
      [H, [0.0, 1.0, -0.01], [-0.08, 0.85, 0.0], [-0.083, 0.43, 0.0], [-0.073, 0.07, -0.02], [-0.08, 0.45, -0.03], [-0.05, 0.9, -0.03]],
      [H, [0.01, 1.0, -0.01], [0.08, 0.85, 0.0], [0.083, 0.43, 0.0], [0.073, 0.07, -0.02], [0.08, 0.45, -0.03], [0.05, 0.9, -0.03]],
      [H, [0.02, 1.4, 0.0], [0.0, 1.6, 0.0], [-0.02, 1.4, -0.01]],
      [H, [0.04, 1.05, 0.05], [-0.05, 0.97, 0.06], [0.0, 1.15, -0.01]]
    ].map(l => new THREE.CatmullRomCurve3(l.map(V), true));
    loops.splice(0, loops.length, ...nl);
    // organ focus points
    organs.intestino.pos.copy(sic); organs.digestivo.pos.copy(stc).add(V([0.04, -0.01, 0])); organs.higado.pos.copy(ctr("liver")).add(V([-0.07, 0.03, 0]));
    organs.cerebro.pos.copy(ctr("brain")).add(V([0, 0.07, 0])); organs.energia.pos.copy(ctr("heart")); organs.boca.pos.copy(mouth.position); organs.boca.dist = 0.3; organs.boca.view = mouth.position.clone().add(V([0.12, 0.04, 0.5])); organs.boca.tagOff = V([0.05, 0.04, 0]);
    organs.piel.pos.copy(rashData[10].p); organs.piel.view = V([0.8, 1.25, -2.0]);
    organs.huesos.pos.set(0.08, 0.7, 0);
    pickables.length = 0;
    pickables.push([parts.smallint, "intestino"], [parts.largeint, "heces"], [parts.stomach, "digestivo"], [parts.liver, "higado"], [parts.brain, "cerebro"], [parts.heart, "energia"], [rash, "piel"]);
    for (const [k, id] of [["esophagus", "digestivo"], ["spleen", "inmune"], ["aorta", "inmune"], ["pancreas", "digestivo"], ["bone", "huesos"]]) if (parts[k]) pickables.push([parts[k], id]);
    for (const k of ["lips", "teeth"]) if (parts[k]) pickables.push([parts[k], "boca"]);
    buildHair(parts.skin.geometry);
    if (hair) pickables.push([hair, "pelo"]);
    if (parts.largeint) buildStool(parts.largeint.geometry);
    if (stool) pickables.push([stool, "heces"]);
    shellMats.push(hairMat, aftaCore.material, aftaHalo.material);
    organMats.push(stoolMat, bMat);
    applyCut();
    ld.hidden = true;
  }
}

/* hair: a thin cap over the scalp; thinning and alopecia areata patches follow s.hair */
const hairMat = new THREE.ShaderMaterial({
  uniforms: { uThin: { value: 0 }, uPatch: { value: 0 }, uP0: { value: new THREE.Vector3(0.045, 1.66, -0.06) }, uP1: { value: new THREE.Vector3(-0.05, 1.63, -0.07) }, uP2: { value: new THREE.Vector3(0.0, 1.685, -0.01) } },
  vertexShader: `#include <clipping_planes_pars_vertex>
    varying vec3 vW; varying vec3 vN; varying vec3 vV;
    void main(){ vec4 mvPosition = modelViewMatrix * vec4(position,1.0); vW = (modelMatrix*vec4(position,1.0)).xyz;
    vN = normalize(normalMatrix*normal); vV = normalize(-mvPosition.xyz); gl_Position = projectionMatrix*mvPosition;
    #include <clipping_planes_vertex>
    }`,
  fragmentShader: `#include <clipping_planes_pars_fragment>
    uniform float uThin; uniform float uPatch; uniform vec3 uP0; uniform vec3 uP1; uniform vec3 uP2;
    varying vec3 vW; varying vec3 vN; varying vec3 vV;
    float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
    void main(){
      #include <clipping_planes_fragment>
      vec3 cell = floor(vW*1400.0);
      float n = h(cell);
      if (n < 0.18 + uThin) discard;                       // gaps between hairs, wider when thinning
      if (uPatch > 0.0 && (distance(vW,uP0) < uPatch || distance(vW,uP1) < uPatch*0.8 || distance(vW,uP2) < uPatch*0.6)) discard;
      float l = 0.35 + 0.65*max(dot(normalize(vN), normalize(vec3(0.3,0.8,0.5))), 0.0);
      vec3 c = mix(vec3(0.13,0.08,0.05), vec3(0.32,0.21,0.13), h(cell+1.0)) * l;
      gl_FragColor = linearToOutputTexel(vec4(pow(max(c, 0.0), vec3(2.2)), 1.0));
    }`,
  side: THREE.DoubleSide, clipping: true
});
let hair = null;
function buildHair(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  const p = g.attributes.position, n = g.attributes.normal;
  const pos = [], nor = [];
  const inScalp = (x, y, z) => y > 1.585 && !(z > 0.035 && y < 1.7) && !(Math.abs(x) > 0.06 && y < 1.615 && z > -0.02);
  for (let i = 0; i < p.count; i += 3) {
    let ok = true;
    for (let k = 0; k < 3; k++) if (!inScalp(p.getX(i + k), p.getY(i + k), p.getZ(i + k))) { ok = false; break; }
    if (!ok) continue;
    for (let k = 0; k < 3; k++) {
      const nx = n.getX(i + k), ny = n.getY(i + k), nz = n.getZ(i + k);
      pos.push(p.getX(i + k) + nx * 0.004, p.getY(i + k) + ny * 0.004, p.getZ(i + k) + nz * 0.004); nor.push(nx, ny, nz);
    }
  }
  if (!pos.length) return;
  const hg = new THREE.BufferGeometry();
  hg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  hg.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  hair = new THREE.Mesh(hg, hairMat); hair.renderOrder = 11;
  body.add(hair); keep.add(hair);
}

/* stool: material moving along the colon (Bristol type + steatorrhea) */
const stoolMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.6, transparent: true, opacity: 0.95 });
let stool = null, colonPath = null; const stoolData = [];
function buildStool(geo) {
  const p = geo.attributes.position;
  geo.computeBoundingBox(); const c = geo.boundingBox.getCenter(new THREE.Vector3());
  const B = 36, acc = Array.from({ length: B }, () => [0, 0, 0, 0]);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const th = Math.atan2(y - c.y, x - c.x);
    const u = (((Math.PI - th) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) / (2 * Math.PI);
    const b = Math.min(B - 1, Math.floor(u * B)); const a = acc[b]; a[0] += x; a[1] += y; a[2] += z; a[3]++;
  }
  const pts = acc.filter(a => a[3] > 20).map(a => new THREE.Vector3(a[0] / a[3], a[1] / a[3], a[2] / a[3]));
  if (pts.length < 4) return;
  colonPath = new THREE.CatmullRomCurve3(pts);
  const N = 90;
  stool = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), stoolMat, N);
  for (let i = 0; i < N; i++) stoolData.push({ u: Math.random(), o: new THREE.Vector3((Math.random() - .5) * .014, (Math.random() - .5) * .014, (Math.random() - .5) * .014), r: 0.006 + Math.random() * 0.005, th: Math.random() });
  body.add(stool); keep.add(stool);
  organs.heces.pos.copy(colonPath.getPointAt(0.55)); organs.heces.tagOff = V([0.1, -0.04, 0]);
}

/* picking */
const pickables = [[smallInt, "intestino"], [glow, "intestino"], [stomach, "digestivo"], [liver, "higado"], [brain, "cerebro"], [heart, "energia"], [mouth, "boca"], [rash, "piel"]];
const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
let downAt = null;
canvas.addEventListener("pointerdown", e => { downAt = [e.clientX, e.clientY]; });
function pickAt(cx, cy) {
  const r = canvas.getBoundingClientRect();
  mouse.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(mouse, camera);
  const objs = pickables.map(p => p[0]).filter(o => o && o.visible);
  const hits = ray.intersectObjects(objs, false).filter(h => {
    if (cutMode === "none") return true;
    const m = h.object.material; return !(m && m.clippingPlanes && clipPlane.distanceToPoint(h.point) < 0);
  });
  if (!hits.length) return null;
  const ids = hits.map(h => pickables.find(p => p[0] === h.object)[1]);
  return ids.find(id => id !== "huesos") && hits[ids.findIndex(id => id !== "huesos")].distance - hits[0].distance < 0.12 ? ids.find(id => id !== "huesos") : ids[0];
}
canvas.addEventListener("pointerup", e => {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5) return;
  const id = pickAt(e.clientX, e.clientY);
  if (id) { select(id, true); openCallout(id); } else closeCallout();
});
let hoverXY = null, hoverId = null, hoverT = 0;
canvas.addEventListener("pointermove", e => { if (e.pointerType === "mouse" && e.buttons === 0) hoverXY = [e.clientX, e.clientY]; else hoverXY = null; });
canvas.addEventListener("pointerleave", () => { hoverXY = null; });

/* camera focus tween */
let camTween = null;
function focusOrgan(id) {
  const o = organs[id]; if (!o) return;
  const dir = o.view ? o.view.clone().sub(o.pos).normalize() : camera.position.clone().sub(controls.target).normalize();
  if (!o.view && dir.z < 0.2) { dir.z = 0.8; dir.normalize(); }
  camTween = { t: 0, fromT: controls.target.clone(), toT: o.pos.clone(), fromP: camera.position.clone(), toP: o.pos.clone().add(dir.multiplyScalar(o.dist)) };
}

/* ---------------------------------------------------------------- direct interaction */
const ORG = Object.fromEntries(ORGANS.map(o => [o.id, o]));
const LVL = ["Sano", "Leve", "Moderado", "Grave"];
const organText = id => { const o = ORG[id]; return o.txt ? o.txt(current) : o.lv[lvlOf(o._val || 0)].replace(/\s*\[\d+\](\[\d+\])*/g, ""); };
function membersOf(id) {
  const a = anat;
  return ({
    intestino: [a.smallint, glutenIM, glow, bolus], heces: [a.largeint, stool], digestivo: [a.stomach, a.esophagus, a.pancreas, bolus],
    higado: [a.liver], cerebro: [a.brain], energia: [a.heart, a.aorta, blood], inmune: [blood, a.spleen, a.aorta, a.heart],
    huesos: [a.bone], boca: [a.lips, a.teeth, aftaCore, aftaHalo], piel: [rash], pelo: [hair]
  })[id] || [];
}
const INSIDE = { intestino: "int", piel: "skin", pelo: "skin", heces: "heces" };
let coId = null, isoId = null, isoSaved = null;
function openCallout(id) {
  coId = id;
  $("callout").hidden = false;
  $("coTitle").textContent = ORG[id].name;
  $("coIn").hidden = !INSIDE[id];
  $("coIso").setAttribute("aria-pressed", isoId === id); $("coIso").textContent = isoId === id ? "Mostrar todo" : "Aislar";
  fillCallout();
}
function fillCallout() {
  if (!coId) return;
  const val = ORG[coId]._val || 0, col = sevColor(val);
  $("callout").style.setProperty("--cc", col);
  $("coLvl").textContent = LVL[lvlOf(val)] + " · " + $("tTime").textContent;
  $("coBar").style.width = Math.max(4, val * 100) + "%";
  const t = organText(coId); if ($("coText").textContent !== t) $("coText").textContent = t;
}
function closeCallout() { coId = null; $("callout").hidden = true; $("coLine").setAttribute("visibility", "hidden"); $("coDot").setAttribute("visibility", "hidden"); }
$("coClose").onclick = closeCallout;
$("coZoom").onclick = () => coId && focusOrgan(coId);
$("coIn").onclick = () => {
  const k = INSIDE[coId]; if (!k) return;
  if (k === "heces") { focusOrgan("heces"); return; }
  setScopeTab(k);
  const sc = document.querySelector(".scope"); sc.classList.add("flash"); setTimeout(() => sc.classList.remove("flash"), 900);
};
function setIsolate(id) {
  const all = [...Object.values(anat), rash, stool, hair, blood, glutenIM, glow, bolus, aftaCore, aftaHalo].filter(Boolean);
  if (isoSaved) { for (const [o, vis] of isoSaved) o.visible = vis; isoSaved = null; }
  isoId = id;
  if (id) {
    isoSaved = all.map(o => [o, o.visible]);
    const keepSet = new Set(membersOf(id).filter(Boolean));
    for (const o of all) if (o !== anat.skin && !keepSet.has(o)) o.visible = false;
  }
  $("showAllBtn").hidden = !id;
  if (coId) openCallout(coId);
}
$("coIso").onclick = () => { if (!coId) return; setIsolate(isoId === coId ? null : coId); if (isoId) focusOrgan(coId); };
$("showAllBtn").onclick = () => setIsolate(null);

let heat = false; const heatSaved = new Map();
$("heatBtn").onclick = () => {
  heat = !heat; $("heatBtn").setAttribute("aria-pressed", heat);
  if (!heat) { for (const [m, c] of heatSaved) { m.color.copy(c[0]); if (m.emissive) m.emissive.copy(c[1]); } heatSaved.clear(); skinMat.uniforms.uColor.value.set(0x9fd8e8); }
};
const HEAT_IDS = ["intestino", "heces", "digestivo", "higado", "cerebro", "energia", "huesos", "boca", "piel"];
const cHeat = new THREE.Color();
function applyHeat(pulse) {
  for (const id of HEAT_IDS) {
    const val = ORG[id]._val || 0; cHeat.set(sevColor(val));
    for (const o of membersOf(id)) {
      if (!o || !o.material || o === blood || o === glow || o === bolus || o === glutenIM) continue;
      const m = o.material; if (!m.color || m === skinMat || m.isShaderMaterial) continue;
      if (!heatSaved.has(m)) heatSaved.set(m, [m.color.clone(), m.emissive ? m.emissive.clone() : null]);
      m.color.copy(cHeat); if (m.emissive) m.emissive.copy(cHeat).multiplyScalar(0.18 + 0.12 * pulse * val);
    }
  }
}
const hoverGlow = new THREE.Color(0x4a4a4a), selGlow = new THREE.Color(0x262626), boosted = new Map();
function hoverTick(now) {
  if (!hoverXY) { if (hoverId) { hoverId = null; $("hovercard").hidden = true; canvas.style.cursor = ""; } return; }
  if (now - hoverT < 70) return; hoverT = now;
  const id = pickAt(hoverXY[0], hoverXY[1]);
  hoverId = id;
  const hc = $("hovercard");
  if (!id || id === coId) { hc.hidden = true; canvas.style.cursor = id ? "pointer" : ""; return; }
  canvas.style.cursor = "pointer";
  const val = ORG[id]._val || 0, r = $("stage").getBoundingClientRect();
  hc.style.setProperty("--hc", sevColor(val));
  hc.innerHTML = `<small>${LVL[lvlOf(val)]}</small><b>${ORG[id].name}</b>${organText(id)}`;
  hc.hidden = false;
  const x = hoverXY[0] - r.left + 16, y = hoverXY[1] - r.top + 16;
  hc.style.left = Math.min(x, r.width - 260) + "px"; hc.style.top = Math.min(y, r.height - 90) + "px";
}
function calloutTick() {
  if (!coId || !organs[coId]) return;
  fillCallout();
  const st = $("stage"), w = st.clientWidth, h = st.clientHeight;
  Pv.copy(organs[coId].pos); if (organs[coId].tagOff) Pv.add(organs[coId].tagOff); body.localToWorld(Pv); Pv.project(camera);
  const px = (Pv.x + 1) / 2 * w, py = (1 - Pv.y) / 2 * h;
  const co = $("callout");
  if (window.innerWidth > 900) {
    const cw = co.offsetWidth, ch = co.offsetHeight;
    let cx = px < w / 2 ? px + 70 : px - 70 - cw;
    cx = Math.max(10, Math.min(w - cw - 10, cx));
    let cy = Math.max(60, Math.min(h - ch - 10, py - ch / 2));
    co.style.left = cx + "px"; co.style.top = cy + "px";
    const ax = cx + (px < cx ? 0 : cw), ay = cy + Math.min(ch - 12, Math.max(12, py - cy));
    const L = $("coLine"), D = $("coDot");
    L.setAttribute("x1", px); L.setAttribute("y1", py); L.setAttribute("x2", ax); L.setAttribute("y2", ay);
    D.setAttribute("cx", px); D.setAttribute("cy", py);
    const vis = Pv.z < 1 ? "visible" : "hidden"; L.setAttribute("visibility", vis); D.setAttribute("visibility", vis);
  }
}

/* HTML tags over organs */
const tagsEl = $("tags");
organs.heces = { pos: new THREE.Vector3(0.1, 0.98, 0.02), dist: 0.8 };
organs.pelo = { pos: new THREE.Vector3(0, 1.66, -0.03), dist: 0.6, view: new THREE.Vector3(0.5, 1.95, -1.0) };

/* ---------------------------------------------------------------- cut planes */
const clipPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 10);
const clipList = [clipPlane];
const shellMats = [skinMat, boneMat, rashMat];     // always cut
const organMats = [siMat, liMat, stomachMat, esoMat, liverMat, brainMat, heartMat, mouthMat, glowMat, bolusMat, glutenMat];
let cutMode = "none";
const cutHelper = new THREE.Group();
const cutFill = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xeab54d, transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false }));
const cutEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1, 1)), new THREE.LineBasicMaterial({ color: 0xeab54d, transparent: true, opacity: 0.7 }));
cutHelper.add(cutFill, cutEdge); cutHelper.visible = false; scene.add(cutHelper);
const CUT = {
  z: { n: [0, 0, -1], min: -0.16, max: 0.16, size: [0.8, 1.8], rot: [0, 0, 0] },
  x: { n: [-1, 0, 0], min: -0.34, max: 0.34, size: [0.4, 1.8], rot: [0, Math.PI / 2, 0] },
  y: { n: [0, -1, 0], min: 0.05, max: 1.72, size: [0.8, 0.4], rot: [-Math.PI / 2, 0, 0] }
};
function applyCut() {
  const on = cutMode !== "none";
  const withOrg = $("cutOrg").checked;
  for (const m of shellMats) { m.clippingPlanes = on ? clipList : null; m.needsUpdate = true; }
  for (const m of organMats) { m.clippingPlanes = on && withOrg ? clipList : null; m.needsUpdate = true; }
  cutHelper.visible = on; capsDirty = true;
  $("cutKey").hidden = !(on && withOrg);
  $("cutPos").disabled = !on; $("grpCut").classList.toggle("on", on);
  ["none", "z", "x", "y"].forEach(k => $("cut" + (k === "none" ? "None" : k.toUpperCase())).setAttribute("aria-pressed", cutMode === k));
  if (!on) return;
  const c = CUT[cutMode], t = $("cutPos").value / 1000;
  const d = c.min + (c.max - c.min) * t;
  clipPlane.normal.set(...c.n); clipPlane.constant = d;
  cutHelper.rotation.set(...c.rot);
  cutHelper.scale.set(c.size[0], c.size[1], 1);
  cutHelper.position.set(cutMode === "x" ? d : 0, cutMode === "y" ? d : 0.86, cutMode === "z" ? d : 0);
}
function setCut(m) {
  cutMode = m;
  if (m !== "none") $("cutPos").value = m === "y" ? 640 : 520;   // start where something interesting shows
  if (m !== "none") $("cutPos").value = { z: 650, x: 470, y: 560 }[m];
  applyCut();
  if (m !== "none") {
    const tgt = organs.intestino.pos.clone();
    const dir = { z: V([0.12, 0.1, 1]), x: V([1, 0.1, 0.12]), y: V([0.1, 1, 0.45]) }[m].normalize();
    camTween = { t: 0, fromT: controls.target.clone(), toT: tgt, fromP: camera.position.clone(), toP: tgt.clone().addScaledVector(dir, 0.62) };
  }
}
$("cutNone").onclick = () => setCut("none");
$("cutZ").onclick = () => setCut("z");
$("cutX").onclick = () => setCut("x");
$("cutY").onclick = () => setCut("y");
$("cutPos").addEventListener("input", applyCut);
$("cutOrg").addEventListener("change", applyCut);

/* ---------------------------------------------------------------- cut faces
   The organs are hollow surfaces, so a plain clip shows nothing. Here the real meshes are sliced
   against the cut plane and each cross-section is filled: the small intestine shows its wall layers,
   crypts and villi (height = current state), the colon shows the stool inside. Layer thickness is enlarged. */
const capGroup = new THREE.Group(); scene.add(capGroup);
const capMat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
const CAPS = {
  smallint: { kind: "gut" }, largeint: { kind: "colon", c: 0xb98270 }, stomach: { kind: "hollow", c: 0xd99a86, l: 0x3a1c1c },
  esophagus: { kind: "hollow", c: 0xd9938f, l: 0x3a1c1c }, aorta: { kind: "hollow", c: 0xa82a26, l: 0x6e0c10 },
  liver: { c: 0x7e3029 }, spleen: { c: 0x6a2840 }, kidney: { c: 0x8a3e3a }, pancreas: { c: 0xd8a46c }, heart: { c: 0x9b2a2a }, brain: { c: 0xe0a4b0 }
};
let capSlices = null, capsDirty = true, capSig = "", gutBest = null;
function sliceGeo(geo, plane) {
  const pos = geo.attributes.position, idx = geo.index, n = plane.normal, c = plane.constant, N = pos.count;
  const d = new Float32Array(N);
  for (let i = 0; i < N; i++) d[i] = n.x * pos.getX(i) + n.y * pos.getY(i) + n.z * pos.getZ(i) + c;
  const pts = [], adj = [], key = new Map();
  const ep = (a, b) => {
    const k = a < b ? a * N + b : b * N + a; let id = key.get(k);
    if (id === undefined) { const t = d[a] / (d[a] - d[b]); id = adj.length; key.set(k, id); adj.push([]);
      pts.push(new THREE.Vector3(pos.getX(a) + (pos.getX(b) - pos.getX(a)) * t, pos.getY(a) + (pos.getY(b) - pos.getY(a)) * t, pos.getZ(a) + (pos.getZ(b) - pos.getZ(a)) * t)); }
    return id;
  };
  const T = idx ? idx.count / 3 : N / 3, I = i => idx ? idx.getX(i) : i;
  for (let t = 0; t < T; t++) {
    const v = [I(t * 3), I(t * 3 + 1), I(t * 3 + 2)], q = [];
    for (let e = 0; e < 3; e++) { const a = v[e], b = v[(e + 1) % 3]; if ((d[a] >= 0) !== (d[b] >= 0)) q.push(ep(a, b)); }
    if (q.length === 2) { adj[q[0]].push(q[1]); adj[q[1]].push(q[0]); }
  }
  const seen = new Uint8Array(adj.length), loops = [];
  for (let s0 = 0; s0 < adj.length; s0++) {
    if (seen[s0] || !adj[s0].length) continue;
    const L = []; let prev = -1, cur = s0;
    while (cur !== undefined && !seen[cur]) { seen[cur] = 1; L.push(pts[cur]); const nx = adj[cur].find(x => x !== prev && !seen[x]); prev = cur; cur = nx; }
    if (L.length >= 6) loops.push(L);
  }
  return loops;
}
function sliceAll() {
  capSlices = [];
  if (cutMode === "none" || !$("cutOrg").checked) return;
  const n = clipPlane.normal, u = Math.abs(n.y) > 0.9 ? V([1, 0, 0]) : V([0, 1, 0]).cross(n).normalize(), w = n.clone().cross(u);
  for (const k in CAPS) {
    const m = anat[k]; if (!m) continue;
    for (const L of sliceGeo(m.geometry, clipPlane)) {
      const P = L.map(p => new THREE.Vector2(p.dot(u), p.dot(w)));
      let area = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; area += a.x * b.y - b.x * a.y; }
      area = Math.abs(area) / 2; if (area < 4e-6) continue;   // < 2 mm × 2 mm
      const C = new THREE.Vector3(); L.forEach(p => C.add(p)); C.divideScalar(L.length);
      capSlices.push({ k, L, P, C, area });
    }
  }
  capSlices.off = n.clone().multiplyScalar(-1);
}
const cA = new THREE.Color(), cB = new THREE.Color();
function buildCaps(s) {
  for (const ch of capGroup.children) ch.geometry.dispose();
  capGroup.clear(); gutBest = null;
  if (!capSlices || !capSlices.length) return;
  const pos = [], col = [], off = capSlices.off;
  const put = (p, c, lift) => { pos.push(p.x + off.x * lift, p.y + off.y * lift, p.z + off.z * lift); col.push(c.r, c.g, c.b); };
  const at = (sl, i, f) => sl.L[(i + sl.L.length) % sl.L.length].clone().sub(sl.C).multiplyScalar(f).add(sl.C);
  function ring(sl, f0, f1, c, lift) {
    const n = sl.L.length;
    for (let i = 0; i < n; i++) { const a0 = at(sl, i, f0), a1 = at(sl, i + 1, f0), b0 = at(sl, i, f1), b1 = at(sl, i + 1, f1);
      put(a0, c, lift); put(a1, c, lift); put(b1, c, lift); put(a0, c, lift); put(b1, c, lift); put(b0, c, lift); }
  }
  function fill(sl, f, c, lift) {
    let tris; try { tris = THREE.ShapeUtils.triangulateShape(sl.P, []); } catch (e) { tris = []; }
    for (const t of tris) for (const i of t) put(at(sl, i, f), c, lift);
  }
  const vill = Math.max(0.03, s.villi), infl = s.inflam, crypt = s.crypt || 0;
  const muscle = cA.set(0xc4685c).clone(), sub = new THREE.Color(0xf1c9b8).lerp(cB.set(0xf2a08e), infl * 0.6);
  const crC = new THREE.Color(0xb8505a).lerp(cB.set(0xd2353a), infl * 0.6), viC = new THREE.Color(0xf6b3aa).lerp(cB.set(0xe8645a), infl * 0.7);
  const lumen = new THREE.Color(0x2b161a), gl = new THREE.Color(0xeab54d);
  for (const sl of capSlices) {
    const m = anat[sl.k]; if (!m || !m.visible) continue;
    const cfg = CAPS[sl.k];
    if (cfg.kind === "gut") {
      if (!gutBest || sl.area > gutBest.area) gutBest = sl;
      const mb = 0.70 - crypt * 0.1;                      // crypts get deeper as villi flatten (Marsh 3)
      fill(sl, mb, lumen, 0.0002);
      ring(sl, 1.0, 0.85, muscle, 0.0003);
      ring(sl, 0.85, 0.76, sub, 0.0003);
      ring(sl, 0.76, mb, crC, 0.0003);
      // villi: fingers pointing into the lumen, length follows the real state
      const n = sl.L.length, per = []; let tot = 0;
      for (let i = 0; i < n; i++) { per.push(tot); tot += sl.L[i].distanceTo(sl.L[(i + 1) % n]); }
      const NV = Math.max(18, Math.min(110, Math.round(tot / 0.0011)));
      const len = 0.36 * vill, j0 = { v: 0 };
      const atLen = (x, f) => { x = ((x % tot) + tot) % tot; while (j0.v < n - 1 && per[j0.v + 1] < x) j0.v++; while (j0.v > 0 && per[j0.v] > x) j0.v--;
        const i = j0.v, seg = sl.L[i].distanceTo(sl.L[(i + 1) % n]) || 1e-9, t = (x - per[i]) / seg;
        return at(sl, i, f).lerp(at(sl, i + 1, f), t); };
      const wdt = tot / NV * 0.34;
      for (let v = 0; v < NV; v++) {
        const x = (v + 0.5) / NV * tot, h = len * (0.85 + 0.3 * Math.sin(v * 2.7));
        const bl = atLen(x - wdt, mb + 0.01), br = atLen(x + wdt, mb + 0.01), tl = atLen(x - wdt * 0.7, mb - h), tr = atLen(x + wdt * 0.7, mb - h), tp = atLen(x, mb - h - 0.035 * vill);
        put(bl, viC, 0.0004); put(br, viC, 0.0004); put(tr, viC, 0.0004); put(bl, viC, 0.0004); put(tr, viC, 0.0004); put(tl, viC, 0.0004);
        put(tl, viC, 0.0004); put(tr, viC, 0.0004); put(tp, viC, 0.0004);
      }
      // gluten fragments floating in the lumen
      const ng = Math.round(s.gluten * 10);
      for (let g = 0; g < ng; g++) {
        const a = g * 2.399 + sl.area * 1e5, r = 0.06 + 0.28 * ((g * 0.618) % 1), p = atLen(tot * ((g * 0.37 + 0.1) % 1), r), q = 0.0007;
        const e1 = V([1, 0, 0]).cross(off).normalize().multiplyScalar(q), e2 = off.clone().cross(e1).normalize().multiplyScalar(q);
        put(p.clone().add(e1), gl, 0.0006); put(p.clone().add(e2), gl, 0.0006); put(p.clone().sub(e1), gl, 0.0006);
        put(p.clone().add(e2), gl, 0.0006); put(p.clone().sub(e1), gl, 0.0006); put(p.clone().sub(e2), gl, 0.0006);
        void a;
      }
    } else if (cfg.kind === "colon") {
      fill(sl, 0.8, stoolMat.color, 0.0002);
      ring(sl, 1.0, 0.86, cA.set(cfg.c), 0.0003);
      ring(sl, 0.86, 0.79, cB.set(0xe39a8c), 0.0003);
    } else if (cfg.kind === "hollow") {
      fill(sl, 0.78, cB.set(cfg.l), 0.0002);
      ring(sl, 1.0, 0.76, cA.set(cfg.c), 0.0003);
    } else {
      fill(sl, 1, cA.set(cfg.c), 0.0002);
      ring(sl, 1.0, 0.94, cB.set(cfg.c).multiplyScalar(0.75), 0.0003);
    }
  }
  if (!pos.length) return;
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  capGroup.add(new THREE.Mesh(g, capMat));
}
function updateCaps(s) {
  const on = cutMode !== "none" && $("cutOrg").checked && anat.smallint;
  capGroup.visible = !!on;
  if (!on) { gutBest = null; return; }
  if (capsDirty) { sliceAll(); capsDirty = false; capSig = ""; }
  const vis = Object.keys(CAPS).map(k => anat[k] && anat[k].visible ? 1 : 0).join("");
  const sig = [s.villi, s.inflam, s.crypt || 0, s.gluten, s.stool, fatOf(s)].map(x => Math.round(x * 50)).join(",") + vis;
  if (sig !== capSig) { capSig = sig; buildCaps(s); }
}
$("cutTag").onclick = () => {
  if (!gutBest) return;
  const dir = capSlices.off.clone().add(V([0.05, 0.08, 0.05])).normalize();
  const r = Math.sqrt(gutBest.area);
  camTween = { t: 0, fromT: controls.target.clone(), toT: gutBest.C.clone(), fromP: camera.position.clone(), toP: gutBest.C.clone().addScaledVector(dir, Math.max(0.07, r * 4.5)) };
};

const tagEls = {};
for (const o of ORGANS) {
  if (!organs[o.id] || o.id === "inmune") continue;
  const el = document.createElement("div"); el.className = "tag"; el.textContent = o.name; el.onclick = () => select(o.id);
  tagsEl.appendChild(el); tagEls[o.id] = el;
}

/* ---------------------------------------------------------------- 3D: microscope (villi) */
const vCanvas = $("villi3d");
const vr = new THREE.WebGLRenderer({ canvas: vCanvas, antialias: true, alpha: true });
vr.setPixelRatio(Math.min(window.devicePixelRatio, 2));
vr.outputEncoding = THREE.sRGBEncoding;
const vs = new THREE.Scene();
const vcam = new THREE.PerspectiveCamera(38, 1.6, 0.1, 100);
vs.add(new THREE.HemisphereLight(0xffe8e0, 0x30202a, 1.0));
const vl = new THREE.DirectionalLight(0xffffff, 0.8); vl.position.set(3, 6, 4); vs.add(vl);
const wallMat = stdMat(0xd98c86, { roughness: 0.6 });
const wall = new THREE.Mesh(new THREE.BoxGeometry(9, 0.6, 5.5), wallMat); wall.position.y = -0.3; vs.add(wall);
// crypts (pits) as dark discs whose size grows with hyperplasia
const VX = 13, VZ = 8, VN = VX * VZ;
const villiMat = stdMat(0xf0a7a0, { roughness: 0.45 });
const villi = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.17, 1, 6, 12), villiMat, VN);
const vData = [];
for (let x = 0; x < VX; x++) for (let z = 0; z < VZ; z++) vData.push({ x: -4 + x * (8 / (VX - 1)) + (Math.random() - .5) * 0.2, z: -2.5 + z * (5 / (VZ - 1)) + (Math.random() - .5) * 0.2, h: 0.9 + Math.random() * 0.2, k: 0.65 + Math.random() * 0.7, ph: Math.random() * 6.28 });
vs.add(villi);
const VMAX = 2.7;
const guide = new THREE.Mesh(new THREE.PlaneGeometry(9, 5.5), new THREE.MeshBasicMaterial({ color: 0x52d3a6, transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false }));
guide.rotation.x = -Math.PI / 2; guide.position.y = VMAX; vs.add(guide);
const guideEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(9, 5.5)), new THREE.LineDashedMaterial({ color: 0x52d3a6, dashSize: 0.25, gapSize: 0.15 }));
guideEdge.rotation.x = -Math.PI / 2; guideEdge.position.y = VMAX; guideEdge.computeLineDistances(); vs.add(guideEdge);
const cryptMat = new THREE.MeshBasicMaterial({ color: 0x4a1a22 });
const crypts = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 16), cryptMat, VN);
vs.add(crypts);
const LN = 160;
const lympho = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshStandardMaterial({ color: 0x8f7bff, emissive: 0x2a1a80 }), LN);
const lData = []; for (let i = 0; i < LN; i++) lData.push({ k: Math.floor(Math.random() * VN), y: Math.random(), a: Math.random() * 6.28, thr: Math.random() });
vs.add(lympho);
const PN = 70;
const pep = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.035, 0.22, 3, 6), new THREE.MeshStandardMaterial({ color: 0xeab54d, emissive: 0x7a5410 }), PN);
const pData = []; for (let i = 0; i < PN; i++) pData.push({ x: (Math.random() - .5) * 8, z: (Math.random() - .5) * 5, y: Math.random() * 2.6, r: Math.random() * 6.28, sp: 0.2 + Math.random() * 0.4, thr: Math.random() });
vs.add(pep);

/* ---------------------------------------------------------------- 2D histology (intestine + skin) */
const hCv = $("histo"), hx = hCv.getContext("2d");
let HW = 300, HH = 200;
function resizeHisto() {
  const r = Math.min(window.devicePixelRatio || 1, 2);
  HW = hCv.clientWidth || 300; HH = hCv.clientHeight || 200;
  hCv.width = Math.round(HW * r); hCv.height = Math.round(HH * r); hx.setTransform(r, 0, 0, r, 0, 0);
}
function rng(seed) { let x = seed; return () => (x = (x * 16807) % 2147483647) / 2147483647; }
const NV = 7, villK = Array.from({ length: NV }, (_, i) => 0.7 + ((i * 37) % 11) / 18);
function label(x, y, tx, ty, text) {
  if (HW < 250) return;
  hx.strokeStyle = "rgba(231,239,243,.55)"; hx.lineWidth = 1;
  hx.beginPath(); hx.moveTo(x, y); hx.lineTo(tx, ty); hx.stroke();
  hx.font = "10px 'JetBrains Mono', ui-monospace, monospace";
  const w = hx.measureText(text).width, left = tx < x ? tx - 3 - w : tx + 3;
  hx.fillStyle = "rgba(10,17,23,.82)"; hx.fillRect(left - 3, ty - 7, w + 6, 14);
  hx.fillStyle = "#e7eff3"; hx.textAlign = "left"; hx.textBaseline = "middle";
  hx.fillText(text, left, ty);
}
function drawHisto(s, T) {
  if (HW < 10) resizeHisto();
  hx.clearRect(0, 0, HW, HH);
  if (scopeTab === "skin") drawSkin(s, T); else drawGut(s, T);
}
function drawGut(s, T) {
  const W = HW, H = HH, base = H * 0.66, maxH = H * 0.56, wv = W / NV;
  // lumen
  const lg = hx.createLinearGradient(0, 0, 0, base); lg.addColorStop(0, "#1b1016"); lg.addColorStop(1, "#2a161d");
  hx.fillStyle = lg; hx.fillRect(0, 0, W, H);
  // gluten peptides in the lumen
  const R = rng(7);
  const ng = Math.round(s.gluten * 40);
  hx.strokeStyle = "#eab54d"; hx.lineWidth = 2; hx.lineCap = "round";
  for (let i = 0; i < ng; i++) { const x = R() * W, y = ((R() * H * 0.5 + T * 8 * (0.5 + R())) % (H * 0.5)), a = R() * 3; hx.beginPath(); hx.moveTo(x, y); hx.lineTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6); hx.stroke(); }
  // submucosa + muscularis mucosae
  hx.fillStyle = "#c98a8f"; hx.fillRect(0, base, W, H - base);
  hx.fillStyle = "#a45b63"; hx.fillRect(0, H - 10, W, 10);
  // crypts (deeper with hyperplasia)
  const cd = (H - base - 14) * (0.45 + s.crypt * 0.55);
  for (let i = 0; i <= NV; i++) {
    const x = i * wv;
    hx.fillStyle = "#e9b9c0"; hx.beginPath(); hx.roundRect ? hx.roundRect(x - 5, base - 2, 10, cd, 5) : hx.rect(x - 5, base - 2, 10, cd); hx.fill();
    hx.fillStyle = "#2a161d"; hx.fillRect(x - 1.2, base - 2, 2.4, cd - 4);
    // dividing cells: more mitosis when crypts are hyperplastic
    const nm = 1 + Math.round(s.crypt * 3);
    hx.fillStyle = "#5b2b7a"; for (let k = 0; k < nm; k++) { hx.beginPath(); hx.arc(x + (k % 2 ? 3 : -3), base + cd - 6 - k * 5, 1.6, 0, 6.29); hx.fill(); }
  }
  // villi
  const vH = Math.max(0.03, s.villi);
  for (let i = 0; i < NV; i++) {
    const hi = Math.max(0.03, Math.min(1, 1 - (1 - vH) * villK[i]));
    const cx = (i + 0.5) * wv, h = maxH * (0.88 + 0.12 * villK[i] / 1.3) * hi;
    const hw = Math.min(wv * 0.48, wv * (0.28 + (1 - hi) * 0.2));
    const top = base - h, r = Math.min(hw, Math.max(4, h));
    // lamina propria (core)
    hx.beginPath(); hx.moveTo(cx - hw, base); hx.lineTo(cx - hw, top + r); hx.quadraticCurveTo(cx - hw, top, cx, top); hx.quadraticCurveTo(cx + hw, top, cx + hw, top + r); hx.lineTo(cx + hw, base); hx.closePath();
    hx.fillStyle = s.inflam > 0.3 ? "#e79aa0" : "#f0c3c7"; hx.fill();
    // epithelium (enterocytes) as a thick border
    hx.lineWidth = 6; hx.strokeStyle = "#d98a9a"; hx.stroke();
    // brush border (microvilli): fades as damage grows
    hx.lineWidth = 1.5; hx.strokeStyle = `rgba(255,240,220,${0.85 - (1 - hi) * 0.7})`; hx.setLineDash([1.5, 1.5]);
    hx.beginPath(); hx.moveTo(cx - hw - 3, base); hx.lineTo(cx - hw - 3, top + r); hx.quadraticCurveTo(cx - hw - 3, top - 3, cx, top - 3); hx.quadraticCurveTo(cx + hw + 3, top - 3, cx + hw + 3, top + r); hx.lineTo(cx + hw + 3, base); hx.stroke(); hx.setLineDash([]);
    // enterocyte nuclei
    hx.fillStyle = "#6c3a73";
    const per = Math.max(2, Math.round(h / 7));
    for (let k = 0; k < per; k++) { const y = base - 4 - k * (h - 6) / per; hx.fillRect(cx - hw + 0.5, y, 2, 3); hx.fillRect(cx + hw - 2.5, y, 2, 3); }
    // intraepithelial lymphocytes (IEL): dark round cells in the epithelium
    const R2 = rng(100 + i), nIel = Math.round(1 + s.iel * per * 1.6);
    hx.fillStyle = "#2b145e";
    for (let k = 0; k < nIel; k++) { const side = R2() < 0.5 ? -1 : 1, y = base - 4 - R2() * (h - 4); hx.beginPath(); hx.arc(cx + side * (hw - 1.5), y, 2.1, 0, 6.29); hx.fill(); }
    // inflammatory cells in the lamina propria
    const nInf = Math.round(s.inflam * 10);
    hx.fillStyle = "#4b6fd8";
    for (let k = 0; k < nInf; k++) { hx.beginPath(); hx.arc(cx + (R2() - .5) * hw * 1.2, base - 3 - R2() * h * 0.85, 1.5, 0, 6.29); hx.fill(); }
  }
  // labels
  const lx = (1.5) * wv, lt = base - maxH * Math.max(0.03, Math.min(1, 1 - (1 - vH) * villK[1]));
  label(lx + 6, lt + 6, lx + 34, Math.max(12, lt - 8), "vellosidad");
  label(3 * wv, base + cd * 0.7, 3 * wv + 26, H - 18, "cripta");
  if (s.iel > 0.2) label(4.5 * wv + wv * 0.28, base - 10, 4.5 * wv + 40, base - 26, "linfocitos (IEL)");
  if (s.gluten > 0.2) label(W - 30, 18, W - 60, 10, "gluten");
}
function drawSkin(s, T) {
  const W = HW, H = HH, sk = s.skin;
  const surf = H * 0.16, epi = H * 0.18, dj = surf + epi;   // dermo-epidermal junction mean depth
  // dermis
  hx.fillStyle = "#f2d6d0"; hx.fillRect(0, 0, W, H);
  hx.fillStyle = "#1b1016"; hx.fillRect(0, 0, W, surf - 4);
  // collagen strokes
  hx.strokeStyle = "rgba(196,120,130,.35)"; hx.lineWidth = 1;
  const R = rng(3);
  for (let i = 0; i < 26; i++) { const x = R() * W, y = dj + 20 + R() * (H - dj - 24); hx.beginPath(); hx.moveTo(x, y); hx.bezierCurveTo(x + 10, y - 4, x + 20, y + 4, x + 32, y); hx.stroke(); }
  // blood vessels
  hx.fillStyle = "#c2464b"; for (let i = 0; i < 4; i++) { hx.beginPath(); hx.ellipse(W * (0.15 + i * 0.24), H * 0.78, 5, 3, 0, 0, 6.29); hx.fill(); }
  // dermal papillae: junction wave
  const NP = 6, pw = W / NP;
  const junction = x => dj + Math.cos((x / pw) * Math.PI * 2) * 9;
  // blister (subepidermal) at papilla 2 and 4 when sk is high
  const blister = Math.max(0, (sk - 0.4) / 0.6);
  const lift = x => { let L = 0; for (const c of [2.5, 4.5]) { const d = (x - c * pw) / (pw * 0.9); if (Math.abs(d) < 1) L = Math.max(L, (1 - d * d) * blister * 22); } return L; };
  // epidermis band
  hx.beginPath();
  for (let x = 0; x <= W; x += 3) hx.lineTo(x, surf - lift(x));
  for (let x = W; x >= 0; x -= 3) hx.lineTo(x, junction(x) - lift(x));
  hx.closePath();
  hx.fillStyle = "#c98aa6"; hx.fill();
  // stratum corneum
  hx.strokeStyle = "#f1c6d6"; hx.lineWidth = 3; hx.beginPath(); for (let x = 0; x <= W; x += 3) hx.lineTo(x, surf - 2 - lift(x)); hx.stroke();
  // keratinocyte nuclei
  hx.fillStyle = "#6c3a73";
  for (let x = 4; x < W; x += 7) for (let k = 0; k < 2; k++) { const y0 = surf - lift(x) + 6 + k * 8; if (y0 < junction(x) - lift(x) - 3) hx.fillRect(x + (k ? 3 : 0), y0, 2.2, 2.2); }
  // blister cavities (fluid)
  if (blister > 0.02) {
    for (const c of [2.5, 4.5]) {
      hx.beginPath();
      for (let x = c * pw - pw * 0.9; x <= c * pw + pw * 0.9; x += 2) hx.lineTo(x, junction(x) - lift(x));
      for (let x = c * pw + pw * 0.9; x >= c * pw - pw * 0.9; x -= 2) hx.lineTo(x, junction(x));
      hx.closePath(); hx.fillStyle = "rgba(255,246,214,.92)"; hx.fill();
    }
  }
  // IgA granular deposits at papillary tips (green, as seen with immunofluorescence)
  const iga = Math.max(sk, s.ab * 0.6);
  const R2 = rng(11);
  for (let i = 0; i < NP; i++) {
    const tipX = (i + 0.5) * pw + pw / 2 - pw / 2, ty = junction(tipX) + 4;
    const n = Math.round(iga * 9);
    hx.fillStyle = "#5dff8a";
    for (let k = 0; k < n; k++) { hx.beginPath(); hx.arc(tipX + (R2() - .5) * 14, ty + R2() * 7, 1.4, 0, 6.29); hx.fill(); }
    // neutrophil microabscess
    if (sk > 0.3) { hx.fillStyle = "#4b6fd8"; const nn = Math.round((sk - 0.3) * 10); for (let k = 0; k < nn; k++) { const x = tipX + (R2() - .5) * 12, y = ty - 2 + R2() * 6; hx.beginPath(); hx.arc(x, y, 1.3, 0, 6.29); hx.arc(x + 1.6, y + 0.6, 1.1, 0, 6.29); hx.fill(); } }
  }
  // labels
  label(W * 0.08, surf + 6, W * 0.08 + 30, 8, "epidermis");
  label(W * 0.1, H * 0.6, W * 0.1 + 26, H * 0.6 + 14, "dermis");
  if (iga > 0.12) label(1.5 * pw, junction(1.5 * pw) + 6, 1.5 * pw + 30, H * 0.48, "IgA");
  if (blister > 0.1) label(2.5 * pw, junction(2.5 * pw) - lift(2.5 * pw) / 2, 2.5 * pw + 40, 8, "ampolla");
  if (sk > 0.35) label(4.5 * pw - 4, junction(4.5 * pw) + 4, 4.5 * pw - 30, H * 0.52, "neutrófilos");
}

/* ---------------------------------------------------------------- sizing */
/* impact moments: the key turns of the story get a full-stage banner, a flash and a shockwave on the organ */
const IMPACT = [
  { when: (a, b) => a.gluten < 0.25 && b.gluten >= 0.25, k: "Alerta", t: "El gluten llegó al intestino", sub: "El sistema inmune lo confunde con un invasor y ataca", c: "#ff5d40" },
  { when: (a, b) => a.villi >= 0.5 && b.villi < 0.5, k: "Daño", t: "Las vellosidades se achatan", sub: "Menos superficie para absorber hierro, calcio y vitaminas", c: "#ff5d40" },
  { when: (a, b) => a.villi >= 0.15 && b.villi < 0.15, k: "Atrofia", t: "La pared del intestino quedó casi plana", sub: "Marsh 3c: atrofia vellositaria total", c: "#ff3b25" },
  { when: (a, b, i) => i > 0 && stops()[i].ph === "dieta" && stops()[i - 1].ph !== "dieta", k: "Dieta sin gluten", t: "El intestino empieza a repararse", sub: "Las vellosidades vuelven a crecer: lleva meses o años", c: "#52d3a6" }
];
let impPrev = null, impactGlow = 0, shock = null, shakeT = 0;
const shockMat = new THREE.MeshBasicMaterial({ color: 0xff5d40, transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
const shockMesh = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 64), shockMat); shockMesh.renderOrder = 30; scene.add(shockMesh);
function fireImpact(e) {
  const box = $("impact"); box.style.setProperty("--ic", e.c);
  $("impK").textContent = e.k; $("impT").textContent = e.t; $("impS").textContent = e.sub;
  box.classList.remove("go"); void box.offsetWidth; box.classList.add("go");
  const fl = $("flash"); fl.style.setProperty("--fc", e.c); fl.classList.remove("go"); void fl.offsetWidth; fl.classList.add("go");
  shockMat.color.set(e.c); shock = { t: 0 }; impactGlow = 0.3; shakeT = 0;
}
function impactTick(dt, s) {
  const i = Math.round(v);
  const snap = { gluten: s.gluten, villi: s.villi };
  if (impPrev && (playing || stepAnim || Math.abs(i - impPrev.i) === 1) && i >= impPrev.i) {
    for (const e of IMPACT) if (!e.done && e.when(impPrev, snap, i)) { e.done = true; fireImpact(e); break; }
  }
  if (v < 0.05) IMPACT.forEach(e => e.done = false);
  impPrev = Object.assign(snap, { i });
  impactGlow = Math.max(0, impactGlow - dt * 0.9);
  if (shock) {
    shock.t += dt; const k = shock.t / 1.3;
    shockMesh.position.copy(organs.intestino.pos); shockMesh.quaternion.copy(camera.quaternion);
    shockMesh.scale.setScalar(0.02 + k * 0.2); shockMat.opacity = Math.max(0, 1 - k) * 0.35;
    if (k >= 1) { shock = null; shockMat.opacity = 0; }
  }
  if (shakeT > 0) { shakeT -= dt; const a = shakeT * 0.012; camera.position.x += (Math.random() - .5) * a; camera.position.y += (Math.random() - .5) * a; }
}
let composer = null, bloom = null;
if (THREE.EffectComposer && THREE.UnrealBloomPass && THREE.GammaCorrectionShader) {
  try {
    const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: 4 });
    composer = new THREE.EffectComposer(renderer, rt);
    composer.addPass(new THREE.RenderPass(scene, camera));
    bloom = new THREE.UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.5, 0.78);
    composer.addPass(bloom);
    composer.addPass(new THREE.ShaderPass(THREE.GammaCorrectionShader));
  } catch (e) { composer = null; }
}
function resize() {
  const st = $("stage");
  const w = st.clientWidth, h = st.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  if (composer) { composer.setPixelRatio(Math.min(window.devicePixelRatio, w < 700 ? 1.5 : 2)); composer.setSize(w, h); }
  const vw = vCanvas.clientWidth, vh = vCanvas.clientHeight;
  vr.setSize(vw, vh, false); vcam.aspect = vw / vh; vcam.updateProjectionMatrix();
  resizeHisto();
}
new ResizeObserver(resize).observe($("stage"));
new ResizeObserver(resizeHisto).observe(hCv);
new ResizeObserver(resize).observe(vCanvas);
resize();

/* ---------------------------------------------------------------- animation */
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Sc = new THREE.Vector3(), Pv = new THREE.Vector3(), E = new THREE.Euler();
const cHealthy = new THREE.Color(0xe8a49b), cInfl = new THREE.Color(0xff3b25), cTmp = new THREE.Color();
const cVHealthy = new THREE.Color(0xf0a7a0), cVInfl = new THREE.Color(0xff4a32);
const cBone = new THREE.Color(0xeee3c8), cBoneBad = new THREE.Color(0x9c8460);
const cRed = new THREE.Color(0xd23030), cPale = new THREE.Color(0xd9a0a0), cImm = new THREE.Color(0xffb347), cAb = new THREE.Color(0xa08cff);
const emis = (mat, col, k) => mat.emissive.copy(col).multiplyScalar(k);
const red = new THREE.Color(0xff3020), amber = new THREE.Color(0xeab54d);
const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let last = performance.now(), T = 0;
function frame(now) {
  const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now; T += dt;
  if (stepAnim) {
    stepAnim.t = reduce ? 1 : Math.min(1, (now - stepAnim.t0) / stepAnim.ms);
    const a = stepAnim, k = a.t < .5 ? 2 * a.t * a.t : 1 - Math.pow(-2 * a.t + 2, 2) / 2;
    setPos(a.from + (a.to - a.from) * k);
    if (a.t >= 1) stepAnim = null;
  }
  if (playing) {
    const n = stops().length - 1;
    // slower inside the first exposure stops so the bolus trip is readable
    setPos(v + dt * PLAY_SPEED);
    if (v >= n) play(false);
  }
  const s = current;
  const pulse = reduce ? 0.8 : 0.65 + 0.35 * Math.sin(T * 3.2);

  // organs
  const intSev = ORGANS[0]._val || 0;
  siMat.color.copy(cHealthy).lerp(cInfl, s.inflam * 0.85);
  emis(siMat, red, s.inflam * (composer ? 0.35 : 0.55) * (reduce ? 0.8 : 0.8 + 0.2 * pulse));
  glowMat.opacity = s.inflam * (composer ? 0.13 : 0.28) * pulse;
  emis(stomachMat, red, s.gi * 0.5 * pulse);
  emis(liverMat, amber, s.liver * 0.45 * pulse);
  emis(brainMat, amber, s.brain * 0.5 * pulse);
  emis(mouthMat, red, s.mouth * 0.1 * pulse);
  for (let i = 0; i < aftaData.length; i++) {
    const d = aftaData[i];
    const on = s.mouth > d.th * 0.9 ? Math.min(1, (s.mouth - d.th * 0.9) * 5) : 0;
    Q.setFromUnitVectors(up, d.n);
    Sc.set(d.s * 1.7 * on + 1e-6, d.s * 0.35 * on + 1e-6, d.s * 1.7 * on + 1e-6); M.compose(d.p, Q, Sc); aftaHalo.setMatrixAt(i, M);
    Pv.copy(d.p).addScaledVector(d.n, 0.0004);
    Sc.set(d.s * on + 1e-6, d.s * 0.4 * on + 1e-6, d.s * on + 1e-6); M.compose(Pv, Q, Sc); aftaCore.setMatrixAt(i, M);
  }
  aftaHalo.instanceMatrix.needsUpdate = true; aftaCore.instanceMatrix.needsUpdate = true;
  boneMat.color.copy(cBone).lerp(cBoneBad, s.bones);
  boneMat.opacity = 0.8 - s.bones * 0.35;
  heartMat.color.copy(cRed).lerp(cPale, s.energy * 0.8);
  heart.scale.setScalar(1 + (reduce ? 0 : 0.06 * Math.max(0, Math.sin(T * 7)))); heart.scale.y *= 1.15;
  skinMat.uniforms.uRash.value = s.skin;
  skinMat.uniforms.uTime.value = T;

  // rash instances
  for (let i = 0; i < RASH_N; i++) {
    const d = rashData[i];
    const on = s.skin > d.th * 0.9 ? Math.min(1, (s.skin - d.th * 0.9) * 4) : 0;
    Sc.setScalar(d.s * on + 1e-5); M.compose(d.p, Q.identity(), Sc); rash.setMatrixAt(i, M);
  }
  rash.instanceMatrix.needsUpdate = true;
  emis(rashMat, red, 0.3 + 0.4 * pulse * s.skin);

  // bolus
  if (s.food >= 0 && s.food <= 1.04) {
    bolus.visible = true;
    const f = s.food;
    if (f < 0.4) bolus.position.copy(esoCurve.getPointAt(Math.min(1, f / 0.4)));
    else bolus.position.copy(siCurve.getPointAt(Math.min(1, (f - 0.4) / 0.6 * 0.5)));
    bolus.material.color.set(food.color);
    bolus.scale.setScalar(f < 0.4 ? 1 : 0.7);
  } else bolus.visible = false;

  // gluten peptides in intestine
  const gCount = Math.round(s.gluten * GN);
  for (let i = 0; i < GN; i++) {
    const d = gData[i];
    if (i < gCount) {
      d.u = (d.u + d.sp * dt * (reduce ? 0 : 1)) % 1;
      if (gutPts) { const n = gutPts.length / 3, k = (Math.floor(d.u * n * 7) + i * 977) % n; Pv.set(gutPts[k * 3], gutPts[k * 3 + 1], gutPts[k * 3 + 2]).add(d.o); }
      else Pv.copy(siCurve.getPointAt(d.u * 0.95)).add(d.o);
      E.set(T * 2 + i, T + i, 0); Q.setFromEuler(E); Sc.setScalar(0.0055);
    } else { Sc.setScalar(1e-5); }
    M.compose(Pv, Q, Sc); glutenIM.setMatrixAt(i, M);
  }
  glutenIM.instanceMatrix.needsUpdate = true;

  // blood: immune activity tints the stream and speeds it
  const imm = Math.max(s.il2, s.tcell);
  for (let i = 0; i < BN; i++) {
    const d = bData[i];
    d.u = (d.u + d.sp * dt * (reduce ? 0.2 : 1) * (1 + imm)) % 1;
    const p = loops[d.l].getPointAt(d.u);
    bPos[i * 3] = p.x + d.j.x; bPos[i * 3 + 1] = p.y + d.j.y; bPos[i * 3 + 2] = p.z + d.j.z;
    let c = cTmp.copy(cRed).lerp(cPale, s.energy * 0.7);
    if (d.imm < imm * 0.55) c = cTmp.copy(cImm);
    else if (d.imm > 1 - s.ab * 0.35) c = cTmp.copy(cAb);
    bCol[i * 3] = c.r; bCol[i * 3 + 1] = c.g; bCol[i * 3 + 2] = c.b;
  }
  bGeo.attributes.position.needsUpdate = true; bGeo.attributes.color.needsUpdate = true;

  // selection emphasis: dim the rest slightly
  // camera tween
  if (camTween) {
    camTween.t = Math.min(1, camTween.t + dt * 0.8);
    const k = smooth(camTween.t);
    controls.target.lerpVectors(camTween.fromT, camTween.toT, k);
    camera.position.lerpVectors(camTween.fromP, camTween.toP, k);
    if (camTween.t >= 1) camTween = null;
  }
  controls.update();
  if (heat) applyHeat(pulse);
  for (const [m, e] of boosted) m.emissive.copy(e);
  boosted.clear();
  if (hoverId || coId) for (const id of new Set([hoverId, coId].filter(Boolean))) for (const o of membersOf(id)) {
    const m = o && o.material;
    if (!m || !m.emissive || m === skinMat || boosted.has(m)) continue;
    boosted.set(m, m.emissive.clone()); m.emissive.add(id === hoverId ? hoverGlow : selGlow);
  }
  updateCaps(s);
  impactTick(dt, s);
  if (composer) { bloom.strength = 0.25 + 0.25 * s.inflam * pulse + impactGlow * 0.5; composer.render(); } else renderer.render(scene, camera);
  {
    const ct = $("cutTag");
    if (gutBest && capGroup.visible) {
      const p = gutBest.C.clone().project(camera);
      const x = (p.x * 0.5 + 0.5) * canvas.clientWidth, y = (-p.y * 0.5 + 0.5) * canvas.clientHeight;
      const close = camera.position.distanceTo(gutBest.C) < 0.2;
      ct.hidden = p.z > 1 || x < 0 || y < 40 || x > canvas.clientWidth || y > canvas.clientHeight;
      // si taparía el título del momento, el cartel va debajo del corte
      const nw = $("now");
      ct.classList.toggle("dn", y - 34 - ct.offsetHeight < nw.offsetTop + nw.offsetHeight + 6 && Math.abs(x - nw.offsetLeft) < (nw.offsetWidth + ct.offsetWidth) / 2);
      ct.style.left = x + "px"; ct.style.top = y + "px";
      const html = `<b>Intestino delgado cortado</b>Vellosidades al ${Math.round(current.villi * 100)}% de su altura<br><small>${close ? "Dedos rosados = vellosidades · capas aumentadas" : "Tocá para acercarte al corte"}</small>`;
      if (ct._h !== html) { ct.innerHTML = html; ct._h = html; }
    } else ct.hidden = true;
  }

  // tags
  const w = canvas.clientWidth, h = canvas.clientHeight;
  for (const id in tagEls) {
    const o = ORGANS.find(x => x.id === id);
    const val = o._val || 0;
    const el = tagEls[id];
    const show = id === selected || val >= 0.4 || heat;
    if (!show || (id === "intestino" && !$("cutTag").hidden)) { el.hidden = true; continue; }
    Pv.copy(organs[id].pos); if (organs[id].tagOff) Pv.add(organs[id].tagOff); body.localToWorld(Pv); Pv.project(camera);
    if (Pv.z > 1) { el.hidden = true; continue; }
    el.hidden = false;
    el.style.left = ((Pv.x + 1) / 2 * w) + "px";
    el.style.top = ((1 - Pv.y) / 2 * h) + "px";
    el.dataset.lvl = lvlOf(val);
    el.classList.toggle("sel", id === selected);
  }

  // hair
  hoverTick(now);
  calloutTick();
  hairMat.uniforms.uThin.value = s.hair * 0.45;
  hairMat.uniforms.uPatch.value = Math.max(0, s.hair - 0.4) * 0.07;
  // see the colon contents when "Heces" is selected
  const wantSee = selected === "heces";
  if (siMat.transparent !== wantSee) { siMat.transparent = wantSee; siMat.opacity = wantSee ? 0.22 : 1; siMat.depthWrite = !wantSee; siMat.needsUpdate = true; }
  // stool in the colon
  if (stool) {
    const f = fatOf(s), liquid = s.stool;
    stoolMat.color.set(0x6b4423).lerp(cTmp.set(0xd2b45e), f * 0.85);
    stoolMat.opacity = 0.95 - liquid * 0.45;
    for (let i = 0; i < stoolData.length; i++) {
      const d = stoolData[i];
      d.u = (d.u + dt * (0.008 + liquid * 0.05) * (reduce ? 0.2 : 1)) % 1;
      Pv.copy(colonPath.getPointAt(Math.min(0.999, d.u))).addScaledVector(d.o, 1 + liquid);
      const r = d.r * (1 - liquid * 0.55) * (1 + f * 0.3);
      Sc.setScalar(r); M.compose(Pv, Q.identity(), Sc); stool.setMatrixAt(i, M);
    }
    stool.instanceMatrix.needsUpdate = true;
  }
  if (scopeTab !== "3d") { drawHisto(s, T); requestAnimationFrame(frame); return; }

  // microscope
  const ang = reduce ? 0.6 : 0.6 + T * 0.12;
  vcam.position.set(Math.sin(ang) * 7.4, 2.9, Math.cos(ang) * 7.4);
  vcam.lookAt(0, 0.9, 0);
  villiMat.color.copy(cVHealthy).lerp(cVInfl, s.inflam * 0.8);
  emis(villiMat, red, s.inflam * 0.25 * pulse);
  wallMat.color.set(0xd98c86).lerp(cVInfl, s.inflam * 0.5);
  const vH = Math.max(0.04, s.villi);
  for (let i = 0; i < VN; i++) {
    const d = vData[i];
    const hi = Math.max(0.03, Math.min(1, 1 - (1 - vH) * d.k));   // each villus is damaged a bit differently
    d.hi = hi;
    const hh = VMAX * d.h * hi;
    const sway = reduce ? 0 : 0.04 * Math.sin(T * 1.5 + d.ph) * hi;
    Pv.set(d.x, hh / 2 - 0.05 + 0.1 * (1 - hi), d.z);
    E.set(sway, 0, sway * 0.7); Q.setFromEuler(E);
    // when flattened, villi become broad low mounds
    Sc.set(1 + (1 - hi) * 0.9, hh / 1.34, 1 + (1 - hi) * 0.9);
    M.compose(Pv, Q, Sc); villi.setMatrixAt(i, M);
    const cr = 0.06 + s.crypt * 0.16;
    Pv.set(d.x + 0.31, 0.005, d.z + 0.31); E.set(-Math.PI / 2, 0, 0); Q.setFromEuler(E); Sc.set(cr, cr, cr);
    M.compose(Pv, Q, Sc); crypts.setMatrixAt(i, M);
  }
  villi.instanceMatrix.needsUpdate = true; crypts.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < LN; i++) {
    const d = lData[i];
    const on = d.thr < 0.12 + s.iel * 0.88;
    const vd = vData[d.k], hi = vd.hi || vH;
    const hh = VMAX * vd.h * hi;
    Pv.set(vd.x + Math.cos(d.a) * 0.19 * (1 + (1 - hi) * 0.9), Math.max(0.05, d.y * hh), vd.z + Math.sin(d.a) * 0.19 * (1 + (1 - hi) * 0.9));
    Sc.setScalar(on ? 1 : 1e-5); M.compose(Pv, Q.identity(), Sc); lympho.setMatrixAt(i, M);
  }
  lympho.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < PN; i++) {
    const d = pData[i];
    const on = d.thr < s.gluten;
    d.y -= dt * d.sp * (reduce ? 0 : 1); if (d.y < 0.1) d.y = 2.4;
    d.r += dt;
    Pv.set(d.x, d.y + VMAX * vH * 0.5, d.z); E.set(d.r, d.r * 0.7, 0); Q.setFromEuler(E);
    Sc.setScalar(on ? 1 : 1e-5); M.compose(Pv, Q, Sc); pep.setMatrixAt(i, M);
  }
  pep.instanceMatrix.needsUpdate = true;
  vr.render(vs, vcam);

  requestAnimationFrame(frame);
}

/* ---------------------------------------------------------------- start */
buildTimeline();
buildVChart();
setPos(0);
play(false);
select("intestino", true);
requestAnimationFrame(frame);
loadAnatomy();
})();
