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
    "02": {
      title: "Flows and Frictions",
      subtitle: "Spatial Reactivation through Rider Practices",
      place: "Wujiaochang, Shanghai, China",
      sources: [
        [
          "© OpenStreetMap contributors",
          "https://www.openstreetmap.org/copyright"
        ]
      ],
      intro: "In Wujiaochang, delivery platforms set tight arrival times while leaving riders to wait near restaurants between orders. On streets laid out for movement alone, waiting is treated as an intrusion. Yet waiting is part of their labour, so riders have as much right to pause on the pavement as others have to pass through. Canopies placed where riders already stop cover bike racks and benches beside footways and service lanes, offering space to rest without narrowing the route."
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
    "04": {
      title: "Pingliang Road",
      subtitle: "The Pedestrian Spine",
      place: "Yangpu, Shanghai, China",
      sources: [],
      intro: "Around Pingliang Road, institutional walls and service entrances force residents to detour when walking from older low-rise housing to nearby shops. On Shenyang Road, a raised crossing joins opposite footways at street level between café and workshop entrances. Across Weinan Road, an elevated walkway connects to the hall’s upper doors by a short stair and offers a corner bench where the path turns. A public passage becomes a street when it reaches building doorways and gives neighbours room to pause and meet."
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
      text: "Beneath the Line 2 viaduct, three blocks of similar length hold eight grey-hatched plots in B2, one in L1, and two in F1. Following the legend, red hatching in C1 to C4 records housing permits beside industrial licences.",
      kind: "drawings"
    },
    {
      id: "03-vila", project: "01",
      width: 2560,
      height: 1430,
      title: "Five sites along Line 2",
      alt: "Aerial view of a grey digital model of Vila Carioca, highlighting five coloured sites along the diagonal Metrô Line 2 viaduct from Tamanduateí station.",
      text: "Leaving Tamanduateí station, one walk traces five coloured insertions along Line 2 in the grey model. Heading west, it passes the viaduct workshops and raised slabs, cuts through the north shed, and reaches the market and skate court.",
      kind: "models"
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
      id: "wj-peak", project: "02",
      width: 2560,
      height: 1205,
      smallWidth: 1120,
      bleed: true,
      title: "Zhengtong Road at peak time",
      alt: "Eye-level rendering along a pink cycle strip beneath steel canopies on Zhengtong Road, with traffic at left, a seated rider on a planter bench, and shopfronts at right.",
      text: "Keeping the outer row clear at peak times lets the cycle strip run straight through the proposed Zhengtong Road shelters. Riders park behind the green screen and wait on the planter edge, so the shopfront footway stays open."
    },
    {
      id: "wj-map", project: "02",
      width: 2662,
      height: 3200,
      smallWidth: 1065,
      drawing: true,
      title: "Wujiaochang area plan",
      alt: "Grey area plan of Wujiaochang showing dashed distance rings around the central roundabout, Line 10 with two stations, red food-outlet dots, and numbered canopy sites 01 to 03.",
      text: "Within 400 m of Wujiaochang roundabout, three proposed canopies mark mall edges near food outlets between two Line 10 stations. Markers 01 and 03 border Wanda Plaza on Zhengtong and Handan Roads, with 02 south of Hopson One."
    },
    {
      id: "wj-edges", project: "02",
      width: 3200,
      height: 803,
      smallWidth: 1280,
      drawing: true,
      title: "One frame at three edges",
      alt: "Three side-by-side axonometric line drawings with lifted roof outlines, showing the same steel canopy along a shopfront, a service lane, and a glazed stair enclosure.",
      text: "One proposed steel frame adapts from left to right across a shopfront, a service lane, and an existing stair. Lifted roof planes show how bays, screens, and racks adjust around the cycle strip, van lane, and stair landing."
    },
    {
      id: "wj-bay", project: "02",
      width: 3200,
      height: 2224,
      smallWidth: 1280,
      drawing: true,
      title: "Wanda Plaza outer bay",
      alt: "Plan of the Wanda Plaza shelter flanked by tree planters between a shopfront footway above and a pink cycle strip below, with movement arrows.",
      text: "Bays of 4 m, 6 m, and 4 m hold racks clear of the upper footway and place kerbside parking at both ends. A dashed red arrow leads from the pink strip through a left-bay gap to the shops."
    },
    {
      id: "wj-lane", project: "02",
      width: 1571,
      height: 740,
      smallWidth: 1120,
      title: "Crossing behind Hopson One",
      alt: "Eye-level rendering along Hopson One's service lane, with riders beneath a steel shelter at left, midground zebra stripes ahead of an approaching white van, and shopfronts at right.",
      text: "Across the service lane from Hopson One, the proposed shelter lets waiting riders watch the kitchen doors clear of the loading area. Ahead, white stripes mark the foot crossing between the parked bikes and the mall frontage."
    },
    {
      id: "wj-gap", project: "02",
      width: 3200,
      height: 2224,
      smallWidth: 1280,
      drawing: true,
      title: "Service lane and rack gap",
      alt: "Plan of the Hopson One service lane showing a van, zebra crossing, and three-bay shelter with bike racks, a lane-facing bench, and movement arrows.",
      text: "Across three 7 m bays, a break in the left racks meets the zebra crossing, keeping the lane-facing bench separate in the centre. From that gap, a dashed red arrow crosses the van lane to the kitchens above."
    },
    {
      id: "wj-landing", project: "02",
      width: 1571,
      height: 740,
      smallWidth: 1120,
      title: "Handan Road stair landing",
      alt: "Rendering under the Handan Road canopy towards the glazed Wujiaochang Station stair, with a seated figure on a timber bench at left and parked delivery e-bikes at right.",
      text: "Stopping the bike racks one bay short of the existing stair gives Line 10 passengers room to turn towards the planted square at left. Under the shade mesh, timber benches face the racks across a clear central path."
    },
    {
      id: "wj-stair", project: "02",
      width: 3200,
      height: 771,
      smallWidth: 1280,
      drawing: true,
      title: "Canopy and stair section",
      alt: "Longitudinal section showing a four-bay flat-roofed shelter with parked bikes at left, two figures in the open fourth bay, and a sloping glazed stair enclosure with three elevation markers at right.",
      text: "Meeting the existing stair enclosure at +3.86 m, the flat canopy carries cover straight to the +0.45 m landing. Bike racks fill the three left bays, and the fourth stays open beside the stair descending to -3.15 m."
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
      id: "pl-crossing", project: "04",
      width: 2560,
      height: 1124,
      smallWidth: 1120,
      bleed: true,
      title: "Shenyang Road crossing",
      alt: "Eye-level rendering looking along Shenyang Road past a striped crossing between two towers, with orange-red walkways above the glazed workshop at left and café at right.",
      text: "Between the south workshop and north café, a raised crossing joins both footways at one level on Shenyang Road. Steps on the left climb to the upper walk, and both glazed frontages open straight onto wide pavements."
    },
    {
      id: "pl-model", project: "04",
      width: 2560,
      height: 1707,
      smallWidth: 1120,
      title: "Neighbourhood study model",
      alt: "Photograph of a physical study model on pale wood, where an orange walkway threads white blocks towards two tall towers beside an elevated viaduct.",
      text: "Picked out in orange against white blocks, the new walkway links separate plots along Shenyang Road into one route. Looking east from Meizhou Road, the study model traces it from the kindergarten to both towers beside the viaduct.",
      kind: "models"
    },
    {
      id: "pl-walk", project: "04",
      width: 2225,
      height: 3200,
      smallWidth: 890,
      drawing: true,
      title: "Street and elevated walk",
      alt: "Oblique drawing oriented east at top along Shenyang Road, showing an orange elevated walkway alongside cutaway interiors of the public buildings up to the two towers.",
      text: "With east at the top, cutaway interiors show the Shenyang Road walkway reaching public entrances along both sides. From the kindergarten at lower left, the route crosses Weinan Road past the hall and turns along Ningguo Road."
    },
    {
      id: "pl-school", project: "04",
      width: 2156,
      height: 1188,
      smallWidth: 1120,
      title: "Kindergarten gate canopy",
      alt: "Eye-level rendering of the three-storey kindergarten behind an orange-red canopy and tall perforated portal at right, with families and cyclists on the paved street.",
      text: "Opposite the Great Wall Hotel, the shared street continues beneath a perforated canopy straight to the kindergarten gate. Parents, children, and cyclists cross and linger on the level paving outside the glazed entrance and tall portal at right."
    },
    {
      id: "pl-hall", project: "04",
      width: 2182,
      height: 1455,
      smallWidth: 1120,
      title: "Bridge across Weinan Road",
      alt: "Aerial rendering of the orange-red walkway bridging Weinan Road to widen beside the pale hall, with street trees, a broad stair, and a tiled-roof building at right.",
      text: "The elevated walkway spans Weinan Road above junction traffic and widens into a landing beside the hall. From that deck, a short flight drops one metre to the upper doors, while a broad stair climbs across the street."
    },
    {
      id: "pl-seat", project: "04",
      width: 1808,
      height: 996,
      smallWidth: 1120,
      title: "Corner seat by the hall",
      alt: "Eye-level rendering on the deck outside the hall, with a timber-topped corner seat at left, the recessed doorway in the centre, and walkers passing at right.",
      text: "Where the walkway turns past the hall, a wider deck fits an L-shaped seat along the inner rail without narrowing the path. Timber boards cap the folded metal bench, letting passers-by pause beside the recessed doorway."
    },
    {
      id: "pl-stair", project: "04",
      width: 2079,
      height: 1386,
      smallWidth: 1120,
      title: "Stepped terrace and bookshop",
      alt: "Aerial rendering of the stepped terrace beneath the south tower, between the north tower at left and the tiled-roof bookshop beside the orange-red walkway.",
      text: "Beside the tiled-roof bookshop, the walkway turns into a broad public stair beneath the south-tower apartments. Timber benches and planted beds line the wide landings, giving visitors places to sit overlooking the forecourt and Shenyang Road."
    },
    {
      id: "pl-workshop", project: "04",
      width: 2156,
      height: 1235,
      smallWidth: 1120,
      title: "Workshop beneath the stair",
      alt: "Eye-level rendering beneath the sloping orange-red stair soffit and angled piers, looking into the tall glazed workshop with outdoor steps climbing at lower right.",
      text: "Beneath the rising stair, the ground corner of the south tower opens as a tall glazed workshop. Full-height glazing runs past the angled piers, keeping worktables and shelves visible to people on the forecourt bench and outdoor steps."
    },
    {
      id: "pl-section", project: "04",
      width: 3200,
      height: 1753,
      smallWidth: 1280,
      drawing: true,
      title: "South tower stair section",
      alt: "Section drawing of the south tower's lower apartment storeys above angled piers, with a planted stair climbing left to right over the glazed workshop to an orange-edged landing.",
      text: "Showing two apartment storeys above angled piers, this section follows the public stair over the glazed workshop to an orange-edged landing. People walk and sit beside planters on the stepped treads directly above visitors at the ground-floor tables."
    },
    {
      id: "pl-towers", project: "04",
      width: 2560,
      height: 1154,
      smallWidth: 1120,
      title: "Approach between the towers",
      alt: "Elevated perspective down tree-lined Shenyang Road between the two towers, with an orange-red stair climbing past the workshop at left and an upper walkway above the café at right.",
      text: "Walkways on both tower podiums make Shenyang Road a two-level street beside the tree canopies. On the left, steps climb past the workshop towards the bookshop, and walkers on the right pause outside reading-room windows above the café."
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
      text: "Seen side on, this digital model pairs vertical posts and a horizontal steel truss with the five semicircular arches below. The open grey framing stands cleanly against the white stone arcade.",
      kind: "models"
    },
    {
      id: "04-model", project: "05",
      width: 1828,
      height: 2560,
      title: "Apse towards the bell gable",
      alt: "Oblique view of a digital model on stepped wood contours, looking from the semicircular white apse along the framed roof towards the bell gable.",
      text: "This digital model looks from the uncovered semicircular apse towards the bell gable at the far end. The new roof stops short of the curved apse and stays below the bell arch.",
      kind: "models"
    },
    {
      id: "04-road", project: "05",
      width: 2560,
      height: 1707,
      smallWidth: 1120,
      title: "View across the road",
      alt: "Oblique digital model on stepped wood contours seen across the road, placing the church at left beside a sunken court and small roofed block.",
      text: "Viewed from across the road, this overall digital model holds the hillside, steps, and sunken court within one wooden contour block. The stepped layers set the court directly into the slope.",
      kind: "models"
    }
  ],
  ui: {
    projects: "Projects",
    filter: "Filter",
    all: "All",
    views: "Views",
    drawings: "Drawings",
    photos: "Source photographs",
    noResults: "No matching plates",
    openIndex: "Open index",
    preview: "Preview",
    source: "Source",
    licence: "Licence",
    changes: "Changes",
    about: "About",
    contact: "Contact",
    other: "Other Work",
    work: "Selected Work",
    credits: "Credits",
    back: "Back",
    models: "Models"
  },
  bio: [
    "I study urban design at Tongji University. In a team masterplan for Shanghai’s Jiangsu Road, I proposed setting the theatre steps back so waiting audiences leave the lane clear for neighbours.",
    "What gives someone with no parcel to trade the power to alter a street? On São Paulo’s periphery, some working families built homes along private streets and organised for municipal recognition and services, while in Ipiranga a textile mill exchanged one block for two stretches of public street. I want to read drawings, petitions and land records to trace who sought to redraw boundaries and who could decide."
  ],
  contact: {
    name: "iamnotChris@proton.me",
    href: "mailto:iamnotChris@proton.me"
  },
  photoCredits: [["Kristoffer Trolle","https://commons.wikimedia.org/wiki/File:Meituan_delivery_rider_resting_on_his_scooter,_China_(2024).jpg","CC BY 4.0","https://creativecommons.org/licenses/by/4.0","Cut out, matched to perspective, composited and adjusted for colour","Wikimedia Commons","Meituan delivery rider resting on his scooter, China (2024).jpg"],["TurnOnTheNight","https://commons.wikimedia.org/wiki/File:Food_delivery_worker_with_Meituan_costume_and_Ele.me_box_in_Daqing_20250601143212.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cut out, composited and adjusted for colour","Wikimedia Commons","Food delivery worker with Meituan costume and Ele.me box in Daqing 20250601143212.jpg"],["黎飞羽","https://commons.wikimedia.org/wiki/File:%E6%AD%A3%E5%9C%A8%E9%80%81%E5%A4%96%E5%8D%96%E7%9A%84%E5%A4%96%E5%8D%96%E5%91%98.jpg","CC BY 4.0","https://creativecommons.org/licenses/by/4.0","Cut out, matched to perspective and adjusted for colour","Wikimedia Commons","正在送外卖的外卖员.jpg"],["Benlisquare","https://commons.wikimedia.org/wiki/File:Food_delivery_driver_in_Qingdao.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cut out, matched to perspective and adjusted for colour","Wikimedia Commons","Food delivery driver in Qingdao.jpg"],["Shwangtianyuan","https://commons.wikimedia.org/wiki/File:Hopson_One,_Wujiaochang,_Shanghai.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cropped, corrected for perspective, mapped as texture and adjusted for colour","Wikimedia Commons","Hopson One, Wujiaochang, Shanghai.jpg"],["4084470 0.smil","https://commons.wikimedia.org/wiki/File:A_Popeyes_Restaurant_in_Wujiaochang,_Yangpu,_Shanghai,_China_20250727.jpg","CC BY 4.0","https://creativecommons.org/licenses/by/4.0","Cropped, corrected for perspective, mapped as texture and adjusted for colour","Wikimedia Commons","A Popeyes Restaurant in Wujiaochang, Yangpu, Shanghai, China 20250727.jpg"],["Shwangtianyuan","https://commons.wikimedia.org/wiki/File:Taco_Bell_at_Wanda_Plaza_Wujiaochang.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cropped, corrected for perspective, mapped as texture and adjusted for colour","Wikimedia Commons","Taco Bell at Wanda Plaza Wujiaochang.jpg"],["陳威廷","https://commons.wikimedia.org/wiki/File:Wujiaochang,_Yangpu,_Shanghai,_China_-_panoramio_(9).jpg","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","Cropped, corrected for perspective, mapped as texture and adjusted for colour","Wikimedia Commons","Wujiaochang, Yangpu, Shanghai, China - panoramio (9).jpg"],["MomodaniSakura","https://commons.wikimedia.org/wiki/File:%E4%B8%8A%E6%B5%B7%E4%BA%94%E8%A7%92%E5%9C%BA%E4%B8%87%E8%BE%BE%E5%B9%BF%E5%9C%BA.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cropped, corrected for perspective, mapped as texture and adjusted for colour","Wikimedia Commons","上海五角场万达广场.jpg"],["Shwangtianyuan","https://commons.wikimedia.org/wiki/File:Mixue_at_Zhengtong_Road,_Yangpu_District-20240309.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cropped, corrected for perspective, mapped as texture and adjusted for colour","Wikimedia Commons","Mixue at Zhengtong Road, Yangpu District-20240309.jpg"],["Shwangtianyuan","https://commons.wikimedia.org/wiki/File:Nayuki_at_Wanda_Plaza_Wujiaochang.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cropped, corrected for perspective, mapped as texture and adjusted for colour","Wikimedia Commons","Nayuki at Wanda Plaza Wujiaochang.jpg"],["Shwangtianyuan","https://commons.wikimedia.org/wiki/File:Perfect_Diary_at_Wanda_Plaza_Wujiaochang.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cropped, corrected for perspective, mapped as texture and adjusted for colour","Wikimedia Commons","Perfect Diary at Wanda Plaza Wujiaochang.jpg"],["Shwangtianyuan","https://commons.wikimedia.org/wiki/File:Xiandelai_and_Dahuchun_at_food_court_of_First_Foodmall_Wujiaochang.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cropped, corrected for perspective, mapped as texture and adjusted for colour","Wikimedia Commons","Xiandelai and Dahuchun at food court of First Foodmall Wujiaochang.jpg"],["Shwangtianyuan","https://commons.wikimedia.org/wiki/File:Xiao_Shaoxing_at_food_court_of_First_Foodmall_Wujiaochang.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cropped, corrected for perspective, mapped as texture and adjusted for colour","Wikimedia Commons","Xiao Shaoxing at food court of First Foodmall Wujiaochang.jpg"],["HSeqao MLSGA","https://commons.wikimedia.org/wiki/File:SZ_%E6%B7%B1%E5%9C%B3_Shenzhen_%E9%BE%8D%E5%B4%97_Longgang_%E9%BE%8D%E5%B4%97%E5%A4%A7%E9%81%93_Blvd_Road_n_%E4%BF%9D%E5%BA%B7%E8%B7%AF_Baokang_Road_%E5%A4%A9%E8%99%B9%E5%95%86%E5%A0%B4_Rainbow_Shopping_mall_%E7%BE%8E%E5%9C%98_Meituan_food_delivery_worker_uniform_yellow_October_2025_R12S.jpg","CC0 1.0","https://creativecommons.org/publicdomain/zero/1.0/deed.en","Cut out, matched to perspective and adjusted for colour","Wikimedia Commons","SZ 深圳 Shenzhen 龍崗 Longgang 龍崗大道 Blvd Road n 保康路 Baokang Road 天虹商場 Rainbow Shopping mall 美團 Meituan food delivery worker uniform yellow October 2025 R12S.jpg"],["Rlwo MEUAD 20082","https://commons.wikimedia.org/wiki/File:SZ_%E6%B7%B1%E5%9C%B3_Shenzhen_%E9%BE%8D%E8%8F%AF_Longhua_%E6%99%AF%E9%BE%8D%E5%BB%BA%E8%A8%AD%E8%B7%AF_Jinglong_Jianshe_Road_%E5%A3%B9%E6%96%B9%E5%A4%A9%E5%9C%B0_Uniwalk_Mall_restaurant_February_2024_R12S_319.jpg","CC0 1.0","https://creativecommons.org/publicdomain/zero/1.0/deed.en","Cut out, matched to perspective and adjusted for colour","Wikimedia Commons","SZ 深圳 Shenzhen 龍華 Longhua 景龍建設路 Jinglong Jianshe Road 壹方天地 Uniwalk Mall restaurant February 2024 R12S 319.jpg"],["Daniel Case","https://commons.wikimedia.org/wiki/File:Parked_motorbikes_in_Pudong.jpg","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","Cut out, matched to perspective, composited and adjusted for colour","Wikimedia Commons","Parked motorbikes in Pudong.jpg"],["4084470 0.smil","https://commons.wikimedia.org/wiki/File:Domino's_delivery_bikes_in_Shanghai,_China.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cut out, matched to perspective, composited and adjusted for colour","Wikimedia Commons","Domino's delivery bikes in Shanghai, China.jpg"],["Shwangtianyuan","https://commons.wikimedia.org/wiki/File:Dingdong_delivery_bicycles_at_Lianfeng_Square-20260314.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cut out, composited and adjusted for colour","Wikimedia Commons","Dingdong delivery bicycles at Lianfeng Square-20260314.jpg"],["Shwangtianyuan","https://commons.wikimedia.org/wiki/File:Eleme_e-bike.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cut out, composited and adjusted for colour","Wikimedia Commons","Eleme e-bike.jpg"],["Shwangtianyuan","https://commons.wikimedia.org/wiki/File:Eleme_Ebikes_in_Suzhou-20180828.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cut out, matched to perspective and adjusted for colour","Wikimedia Commons","Eleme Ebikes in Suzhou-20180828.jpg"],["GaryDeanAustin","https://commons.wikimedia.org/wiki/File:Hangzhou_Scooters.JPG","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cut out, matched to perspective and adjusted for colour","Wikimedia Commons","Hangzhou Scooters.JPG"],["Syced","https://commons.wikimedia.org/wiki/File:Honda_electric_scooter_sold_in_China.jpg","CC0 1.0","https://creativecommons.org/publicdomain/zero/1.0/deed.en","Cut out, composited and adjusted for colour","Wikimedia Commons","Honda electric scooter sold in China.jpg"],["McKay Savage","https://commons.wikimedia.org/wiki/File:Parking_Electric_Scooters_Chengdu.jpg","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","Cut out, matched to perspective and adjusted for colour","Wikimedia Commons","Parking Electric Scooters Chengdu.jpg"],["Ominae","https://commons.wikimedia.org/wiki/File:BYD_white_sedan.JPG","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cut out, matched to perspective and adjusted for colour","Wikimedia Commons","BYD white sedan.JPG"],["Dinkun Chen","https://commons.wikimedia.org/wiki/File:ISUZU_ELF_N-SERIES_China(174).jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","Cut out, matched to perspective and adjusted for colour","Wikimedia Commons","ISUZU ELF N-SERIES China(174).jpg"],["C A","https://www.pexels.com/photo/people-on-street-next-to-buildings-2896063/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","People on street next to buildings"],["zydeaosika","https://www.pexels.com/photo/people-walking-on-train-station-3960078/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","People walking on train station"],["Chun-ja Bustamante","https://www.pexels.com/photo/a-woman-in-a-white-long-sleeved-shirt-holding-a-tote-bag-5189976/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","A woman in a white long sleeved shirt holding a tote bag"],["Samson Katt","https://www.pexels.com/photo/calm-couple-sitting-on-bench-on-street-5225484/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Calm couple sitting on bench on street"],["billow926","https://www.pexels.com/photo/a-scooter-parked-beside-an-oriental-store-5383199/","Pexels","https://www.pexels.com/license/","Cut out, composited and adjusted for colour","Pexels","A scooter parked beside an oriental store"],["Ondosan Sinaga","https://www.pexels.com/photo/stylish-young-ethnic-guy-resting-on-bench-near-telephone-booth-and-looking-at-camera-6027928/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Stylish young ethnic guy resting on bench near telephone booth and looking at camera"],["Ella Wei","https://www.pexels.com/photo/chefs-preparing-on-an-open-kitchen-6549194/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Chefs preparing on an open kitchen"],["Omar Ramadan","https://www.pexels.com/photo/teenage-boy-using-smartphone-on-park-bench-7065319/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Teenage boy using smartphone on park bench"],["John Diez","https://www.pexels.com/photo/trendy-ethnic-woman-with-textile-bag-in-street-7578420/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Trendy ethnic woman with textile bag in street"],["Vintxg Rikoz","https://www.pexels.com/photo/woman-with-a-tote-bag-walking-down-the-street-9304523/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Woman with a tote bag walking down the street"],["Nguyễn Danh","https://www.pexels.com/photo/a-woman-carrying-a-tote-bag-walking-on-the-street-10752096/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","A woman carrying a tote bag walking on the street"],["Cyndi","https://www.pexels.com/photo/electric-scooter-parked-on-street-side-14573517/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Electric scooter parked on street side"],["Sheldon Li","https://www.pexels.com/photo/people-walking-in-city-18763429/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","People walking in city"],["tslui","https://www.pexels.com/photo/a-person-riding-on-a-motor-scooter-on-a-street-in-city-20571616/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","A person riding on a motor scooter on a street in city"],["Mia Dalisay","https://www.pexels.com/photo/motor-scooter-parked-on-pavement-20649111/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Motor scooter parked on pavement"],["Maria Burnay","https://www.pexels.com/photo/cook-preparing-street-food-24349885/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Cook preparing street food"],["Maria Burnay","https://www.pexels.com/photo/people-walking-on-street-in-city-24349895/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","People walking on street in city"],["Maria Burnay","https://www.pexels.com/photo/people-shopping-in-stores-24349911/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","People shopping in stores"],["金枫 郭","https://www.pexels.com/photo/street-food-vendor-serving-customers-outdoors-28699434/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Street food vendor serving customers outdoors"],["mitbg000","https://www.pexels.com/photo/urban-scene-with-pedestrian-at-crosswalk-29204340/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Urban scene with pedestrian at crosswalk"],["Marcelo Mora","https://www.pexels.com/photo/street-scene-with-people-sitting-on-benches-30481274/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Street scene with people sitting on benches"],["Usman AbdulrasheedGambo","https://www.pexels.com/photo/people-walking-in-historic-shanghai-street-30748630/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","People walking in historic shanghai street"],["Tiwi Riders","https://www.pexels.com/photo/man-riding-yellow-scooter-on-urban-road-30864548/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Man riding yellow scooter on urban road"],["dongfang xiaowu","https://www.pexels.com/photo/street-scene-at-shanghai-s-food-stall-with-people-33982050/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Street scene at shanghai s food stall with people"],["Teresa Wang","https://www.pexels.com/photo/urban-traffic-on-elevated-highway-in-shanghai-34236811/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Urban traffic on elevated highway in shanghai"],["开 心","https://www.pexels.com/photo/nighttime-food-delivery-riders-gathering-for-dispatch-34493829/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Nighttime food delivery riders gathering for dispatch"],["Bruna Santos","https://www.pexels.com/photo/busy-urban-intersection-in-shanghai-china-35132186/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Busy urban intersection in shanghai china"],["Matthew Jesús","https://www.pexels.com/photo/food-delivery-rider-in-xia-men-shi-china-35336037/","Pexels","https://www.pexels.com/license/","Cut out, composited and adjusted for colour","Pexels","Food delivery rider in xia men shi china"],["Andy Lee","https://www.pexels.com/photo/busy-shopping-street-in-urban-asian-city-36709541/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Busy shopping street in urban asian city"],["Anderson Wei","https://www.pexels.com/photo/traffic-under-shanghai-elevated-highway-36791732/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Traffic under shanghai elevated highway"],["Yudi Ding","https://www.pexels.com/photo/street-scene-with-delivery-driver-and-cafe-patrons-37238903/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Street scene with delivery driver and cafe patrons"],["Yudi Ding","https://www.pexels.com/photo/street-view-of-historic-building-with-scooters-37238913/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Street view of historic building with scooters"],["icy pomelo Allen","https://www.pexels.com/photo/busy-street-scene-in-downtown-shanghai-china-37520279/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Busy street scene in downtown shanghai china"],["icy pomelo Allen","https://www.pexels.com/photo/delivery-worker-on-busy-shanghai-intersection-37520283/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Delivery worker on busy shanghai intersection"],["Anderson Wei","https://www.pexels.com/photo/pedestrian-crossing-a-busy-shanghai-intersection-38850289/","Pexels","https://www.pexels.com/license/","Cut out, matched to perspective and adjusted for colour","Pexels","Pedestrian crossing a busy shanghai intersection"]]
};

if (typeof module !== 'undefined') module.exports = catalogue;
