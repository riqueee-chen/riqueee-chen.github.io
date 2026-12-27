/* Original portfolio numbers are stable. Only the sequence of the entries
   below determines the folio order. Entries with the same project form a set. */
const catalogue = {
  projects: {
    '03': {
      title: 'Contrapartida',
      subtitle: 'The Unfinished Factory',
      place: ['Vila Carioca, São Paulo, Brazil', '巴西，圣保罗，Vila Carioca'],
      short: ['São Paulo, Brazil', '巴西，圣保罗'],
      sources: [
        ['GeoSampa', 'https://geosampa.prefeitura.sp.gov.br/'],
        ['© OpenStreetMap contributors', 'https://www.openstreetmap.org/copyright'],
        ['MEYE / Mikkel Eye', 'https://meye.dk/info/'],
        ['Skalgubbar / Teodor Javanaud Emdén', 'https://skalgubbar.se/read-me/'],
        ['Poly Haven', 'https://polyhaven.com/'],
        ['ambientCG', 'https://ambientcg.com/']
      ]
    },
    '04': {
      title: 'Santa Maria di Cartignano',
      subtitle: 'From Shared Worship to Shared Listening',
      place: ['Bussi sul Tirino, Abruzzo, Italy', '意大利，阿布鲁佐，Bussi sul Tirino'],
      short: ['Abruzzo, Italy', '意大利，阿布鲁佐'],
      sources: [
        ['Reuse Italy / RE16, Reuse the Convent'],
        ['Skalgubbar / Teodor Javanaud Emdén', 'https://skalgubbar.se/read-me/'],
        ['Poly Haven / White Maple Veneer', 'https://polyhaven.com/']
      ]
    }
  },
  plates: [
    { id: '03-lane', project: '03', title: ['The public lane', '公共巷'], width: 2560, height: 1420, bleed: true },
    { id: '04-nave', project: '04', title: ['The nave looking towards the apse', '从中殿望向后殿'], width: 2560, height: 1138, bleed: true },
    { id: '03-shed', project: '03', title: ['The north shed', '北棚'], width: 2560, height: 2165, smallWidth: 1280, drawing: true },
    { id: '04-church', project: '04', title: ['Exploded study of the surviving church', '教堂现存构件分解图'], width: 2560, height: 2422, smallWidth: 1280, drawing: true },
    { id: '03-vila', project: '03', title: ['Five interventions along Line 2', '2 号线沿线五处设计'], width: 2560, height: 1430 },
    { id: '04-model', project: '04', title: ['From the apse towards the bell gable, digital scale model', '从后殿望向钟墙，数字模型'], width: 1828, height: 2560 },
    { id: '03-map', project: '03', title: ['Tamanduateí', '塔曼杜阿特伊站区'], width: 3738, height: 3336, smallWidth: 1280 },
    { id: '03-viaduct', project: '03', title: ['Beneath Line 2', '2 号线高架下'], width: 2560, height: 1663, smallWidth: 1280, drawing: true },
    { id: '03-workshops', project: '03', title: ['Workshops and housing', '工坊与住宅'], width: 2560, height: 2015, smallWidth: 1280, drawing: true },
    { id: '03-market', project: '03', title: ['Market day', '集市日'], width: 2560, height: 1410, bleed: true },
    { id: '03-skate', project: '03', title: ['The skate court', '滑板场'], width: 2560, height: 1252, smallWidth: 1280, drawing: true }
  ]
};

if (typeof module !== 'undefined') module.exports = catalogue;
