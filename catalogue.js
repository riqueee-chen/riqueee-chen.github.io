// Chapter numbers follow the bound edition. Plate IDs keep published links stable.
const catalogue = {
  author: "Rique Chen",
  projects: {
    "01": {
      title: "Contrapartida",
      subtitle: "The Unfinished Factory",
      place: "Vila Carioca, São Paulo, Brazil",
      sources: [
        [
          "GeoSampa",
          "https://geosampa.prefeitura.sp.gov.br/"
        ],
        [
          "© OpenStreetMap contributors",
          "https://www.openstreetmap.org/copyright"
        ],
        [
          "MEYE / Mikkel Eye",
          "https://meye.dk/info/"
        ],
        [
          "Skalgubbar / Teodor Javanaud Emdén",
          "https://skalgubbar.se/read-me/"
        ],
        [
          "Poly Haven",
          "https://polyhaven.com/"
        ],
        [
          "ambientCG",
          "https://ambientcg.com/"
        ]
      ],
      intro: "Across São Paulo, land division often preceded permanent building, leaving blocks to be completed over time. In Vila Carioca, continuous factory roofs already span property lines, yet leases remain split by plot. Fixed public works would keep the roof, structure and drainage usable as leases change. Along each property line, colonnades with movable panels would let adjoining tenants negotiate which bays to share, while cross lanes stay open even when panels are closed. Contrapartida proposes public investment on the condition that existing users remain in place and share in deciding how the ground is allocated."
    },
    "03": {
      title: "Jiangsu Road",
      subtitle: "Thresholds of Care",
      place: "Changning, Shanghai, China",
      role: [
        "Four-person masterplan",
        "Individual work / Housing study, east corridor (Arts and Play Lane) and the school entrance on Jiangsu Road"
      ],
      sources: [
        [
          "Show it Better / Urban Trees"
        ]
      ],
      intro: "East of Jiangsu Road, beyond Changning Silicon Alley, compound walls interrupt daily walks and older residents often have to climb stairs to get home. Conserving a historic lilong begins with allowing existing residents to go on living here. Adding usable space between doorway and lane lets daily care and public culture happen locally. Outside the theatre, audiences wait on the steps, leaving the lane clear for passing neighbours. Adapted flats provide ground-floor bedrooms reached without stairs. Elsewhere, courtyards open to the public while households return home along separate outer galleries."
    },
    "05": {
      title: "Santa Maria di Cartignano",
      subtitle: "From Shared Worship to Shared Listening",
      place: "Bussi sul Tirino, Abruzzo, Italy",
      sources: [
        [
          "Reuse Italy / RE16, Reuse the Convent"
        ],
        [
          "Skalgubbar / Teodor Javanaud Emdén",
          "https://skalgubbar.se/read-me/"
        ],
        [
          "Poly Haven / White Maple Veneer",
          "https://polyhaven.com/"
        ]
      ],
      intro: "The abandoned church has lost its roof, and the fresco that once filled the apse has been removed, yet the flanking stone arcades still draw the eye towards the bare wall. Worshippers once looked towards that painting. A proposed light translucent roof between the stone arches would shelter performances, with musicians before the apse and listeners in the nave. Seated there, people would still face one place to listen together."
    }
  },
  plates: [
    {
      id: "03-lane", project: "01",
      width: 2560,
      height: 1420,
      bleed: true,
      title: "The public lane",
      alt: "Eye-level perspective along a paved pedestrian lane between two-storey flats under open steel roof trusses, with a long table opposite a planter bench.",
      text: "Opening the roof above the old steel trusses brings daylight between two rows of flats. A long table faces a bench built into the planter, and residents pass behind the bench to reach their front doors."
    },
    {
      id: "03-map", project: "01",
      width: 3738,
      height: 3336,
      smallWidth: 1280,
      title: "Tamanduateí",
      alt: "Vila Carioca map with Metrô Line 2 in red across hatched blocks B2, L1, and F1 towards Tamanduateí, beside red permit areas C1 to C4.",
      text: "Beneath the Line 2 viaduct, three blocks of similar length hold eight grey-hatched plots in B2, one in L1, and two in F1. Following the legend, red hatching in C1 to C4 records housing permits beside industrial licences."
    },
    {
      id: "03-vila", project: "01",
      width: 2560,
      height: 1430,
      title: "Five sites along Line 2",
      alt: "Aerial view of a grey digital model of Vila Carioca, highlighting five coloured sites along the diagonal Metrô Line 2 viaduct from Tamanduateí station.",
      text: "Leaving Tamanduateí station, one walk traces five coloured insertions along Line 2 in the grey model. Heading west, it passes the viaduct workshops and raised slabs, cuts through the north shed, and reaches the market and skate court."
    },
    {
      id: "03-viaduct", project: "01",
      width: 2560,
      height: 1663,
      smallWidth: 1280,
      drawing: true,
      title: "Beneath Line 2",
      alt: "Cross-section drawing from a repair shop beneath flats at left, across a planted forecourt, to a Line 2 metro pier and stall canopy at right.",
      text: "On the left, repairers slide the workshop doors shut, while a trader at the metro pier folds the awning and wheels the cart away. Either way, four metres stay clear for pedestrians walking along the forecourt."
    },
    {
      id: "03-workshops", project: "01",
      width: 2560,
      height: 2015,
      smallWidth: 1280,
      drawing: true,
      title: "Workshops and housing",
      alt: "Cross-section drawing of a ground-floor workshop under a steel truss, separated by a narrow bearing gap from a raised lift lobby, terrace, and flats above.",
      text: "The workshop opens onto the forecourt with rear deliveries, and a side entrance brings residents to the lifts. Above the bearing gap, a raised deck shared by three towers sits one storey below the first flats."
    },
    {
      id: "03-shed", project: "01",
      width: 2560,
      height: 2165,
      smallWidth: 1280,
      drawing: true,
      title: "The north shed",
      alt: "Cutaway oblique drawing of a cross lane through flats and a shared court, with red sliding panels extended at left and stacked at right.",
      text: "Sliding panels follow the plot boundaries, letting tenants close bays without sealing the block. Drawn in red, they extend on the left and stack on the right, stopping at the lane posts to keep the passage open."
    },
    {
      id: "03-market", project: "01",
      width: 2560,
      height: 1410,
      title: "Market day",
      alt: "Eye-level perspective of an open market canopy and fenced sand court beneath Line 2, with a corrugated storeroom wall and Feira sign at left.",
      text: "On market days, six wheeled carts roll out from the corrugated storeroom on the left to fill three-metre bays beside the sand court. Once trade ends, stallholders fold the canopies and store the carts, freeing the bays for spectators."
    },
    {
      id: "03-skate", project: "01",
      width: 2560,
      height: 1252,
      smallWidth: 1280,
      drawing: true,
      title: "The skate court",
      alt: "Cutaway oblique drawing with the Line 2 viaduct opened across the centre, showing sunken skate zones, a market canopy, and a fenced sand court.",
      text: "The bowl and straight run sit 720 mm below the paving, so a level walk leads directly between them to the market. Left of that crossing, four trees shade a worktable beside the cycle track for changing wheels."
    },
    {
      id: "js-court", project: "03",
      width: 2560,
      height: 1440,
      smallWidth: 1120,
      bleed: true,
      title: "Xinhai Housing bookshop court",
      alt: "Rendering of a tree-shaded paved court at Xinhai Housing, with a ground-floor bookshop at left beneath outer access galleries and another slab at right.",
      text: "Keeping residential entries on outer galleries and separate stairs lets three linked courts open at ground level. Below those mesh-railed walkways, the brick-framed bookshop sets wooden shelves straight onto the tree-shaded paving."
    },
    {
      id: "js-lane", project: "03",
      width: 2560,
      height: 758,
      smallWidth: 1280,
      drawing: true,
      title: "Arts and Play Lane",
      alt: "Oblique axonometric of pale grey neighbourhood blocks threaded by a continuous grey-green ground plane with nine dark green sites from left to right.",
      text: "Nine dark green sites mark a 1.2 km route from Wuding West Road at left to Xinhai Housing at right. Against the pale grey massing, one continuous ground plane links streets, lanes, and shared courts."
    },
    {
      id: "js-theatre", project: "03",
      width: 2043,
      height: 1441,
      smallWidth: 1120,
      title: "Print workshop and theatre",
      alt: "Eye-level rendering looking along a tree-lined paved lane between a glazed vaulted print workshop on the left and broad theatre steps on the right.",
      text: "Broad rose-tinted steps pull the theatre waiting area back from the shared lane. Opposite, the vaulted print workshop opens behind full-height glazing so passing neighbours can pause at the edge or walk straight through."
    },
    {
      id: "js-cut", project: "03",
      width: 2560,
      height: 1403,
      smallWidth: 1280,
      drawing: true,
      title: "Typical lane cutaway",
      alt: "Black-and-white cutaway axonometric looking east across a lane, between a sliced housing block and low pavilion at left and a two-storey building at right.",
      text: "Looking east across a typical lane, thickened edges replace compound walls. A shaded forecourt and low pavilion buffer the sliced housing block at left, while a glazed ground floor and planted upper balcony open the two-storey frontage at right."
    },
    {
      id: "js-walk", project: "03",
      width: 2188,
      height: 1800,
      smallWidth: 1120,
      title: "Beneath the reading bridge",
      alt: "Rendering looking along a paved passage under a glazed first-floor reading bridge linking the canteen at left to shaded offices at right.",
      text: "A glazed first-floor bridge connects the community canteen to the offices so the ground stays open between two squares. On the paving below, people walk straight beneath the lit reading span."
    },
    {
      id: "js-chess", project: "03",
      width: 2560,
      height: 1440,
      smallWidth: 1120,
      title: "Chess pavilion at Lecun",
      alt: "Rendering of an open paved square at Lecun, with No. 50 on the left facing a triple-gabled timber chess pavilion on the right.",
      text: "Opposite the green-shuttered facade of No. 50, Lecun, a low triple-gabled timber pavilion shelters chess tables beside the paved square. Slender posts and wide openings keep the historic house in clear view from the seating."
    },
    {
      id: "js-water", project: "03",
      width: 2560,
      height: 1440,
      smallWidth: 1120,
      title: "Water court by the canteen",
      alt: "Rendering of an open water court with low fountain jets and timber benches, framed by offices at left and the sawtooth-roofed canteen at right.",
      text: "Without a dividing wall, the sawtooth-roofed community canteen at right and the shaded office block at left front one shallow reflecting basin. Long timber benches and planted edges frame the low fountain jets across the paved square."
    },
    {
      id: "04-nave", project: "05",
      width: 2560,
      height: 1138,
      bleed: true,
      title: "Looking towards the apse",
      alt: "Interior view down the stone nave towards the bare apse, with two banks of chairs facing a violinist on stage under a translucent roof.",
      text: "The Deesis fresco once faced the congregation from this apse and was detached in 1950. Under a light translucent roof, the stage places musicians before that same bare wall, facing listeners in the nave."
    },
    {
      id: "04-site", project: "05",
      width: 2180,
      height: 1723,
      smallWidth: 1120,
      title: "Church below the valley road",
      alt: "Aerial rendering of the ruined stone church between a curving valley road in the foreground and a wooded slope behind, with a translucent canopy.",
      text: "Tucked between the curving valley road and a steep wooded hillside, the ruined church sits lower than the roadside in a narrow pocket. A light translucent roof spans the open masonry while staying below the surviving bell gable."
    },
    {
      id: "04-church", project: "05",
      width: 2560,
      height: 2422,
      smallWidth: 1280,
      drawing: true,
      title: "Exploded church study",
      alt: "Exploded axonometric drawing of the ruined stone church, separating its flanking arcades, bell gable, three plan layers, and green-tinted end-bay roof timbers.",
      text: "Consolidated in 1968 with an open nave, the church retains two stone arcades running from bell gable to apse. Separating the walls, plan layers, and end-bay timbers records the surviving masonry that defines the hall."
    },
    {
      id: "04-court", project: "05",
      width: 1984,
      height: 1568,
      smallWidth: 1120,
      title: "Steps to the entrance court",
      alt: "Overhead rendering of wide steps dropping from the road at lower right into a paved court around a tree before the stone church at left.",
      text: "Because the road runs above the church floor, broad steps lead visitors down into a square paved court. Set around one tree and a bench, this open forecourt gives audiences room to wait before entering the church."
    },
    {
      id: "04-plan", project: "05",
      width: 2560,
      height: 1896,
      smallWidth: 1280,
      drawing: true,
      title: "Ground floor plan",
      alt: "Ground floor plan over contours with the stepped court at left, nave and hillside gallery at right, and markers A to C and P3.",
      text: "From the stepped court at left, a level floor runs between two seating banks towards the apse, with the gallery along the lower hillside wall. Dots A, B, and C mark model views, and P3 locates the clamped pier."
    },
    {
      id: "04-gallery", project: "05",
      width: 1750,
      height: 995,
      smallWidth: 1120,
      title: "From the hillside gallery",
      alt: "Interior view along the hillside gallery past a steel-clamped pier and sheer curtain, with a facade model at right and concert seating at left.",
      text: "Visitors follow the outer wall past the facade model at right without crossing the seating. External steel clamps wrap the foreground pier to leave the stone unperforated, and linen curtains can screen the exhibits during performances."
    },
    {
      id: "04-section", project: "05",
      width: 2560,
      height: 1022,
      smallWidth: 1280,
      drawing: true,
      title: "Section towards the apse",
      alt: "Transverse section looking towards the apse between cut stone piers, with the higher valley road at left, rising hillside at right, and elevation markers.",
      text: "The church lies sunken between the valley road on the left and the rising hillside on the right. High above each stone arcade, a narrow gap leaves a strip of light."
    },
    {
      id: "04-roof", project: "05",
      width: 1820,
      height: 1635,
      smallWidth: 1120,
      title: "Arcade and canopy",
      alt: "Close side view of a digital model showing five white roadside arches behind low walls beneath an open grey roof frame and translucent panels.",
      text: "Seen side on, this digital model pairs vertical posts and a horizontal steel truss with the five semicircular arches below. The open grey framing stands cleanly against the white stone arcade."
    },
    {
      id: "04-model", project: "05",
      width: 1828,
      height: 2560,
      title: "Apse towards the bell gable",
      alt: "Oblique view of a digital model on stepped wood contours, looking from the semicircular white apse along the framed roof towards the bell gable.",
      text: "This digital model looks from the uncovered semicircular apse towards the bell gable at the far end. The new roof stops short of the curved apse and stays below the bell arch."
    },
    {
      id: "04-road", project: "05",
      width: 2560,
      height: 1707,
      smallWidth: 1120,
      title: "View across the road",
      alt: "Oblique digital model on stepped wood contours seen across the road, placing the church at left beside a sunken court and small roofed block.",
      text: "Viewed from across the road, this overall digital model holds the hillside, steps, and sunken court within one wooden contour block. The stepped layers set the court directly into the slope."
    }
  ]
};

if (typeof module !== 'undefined') module.exports = catalogue;
