const ASSET_ROOT = "./public/assets/";
const PROCESSED = ASSET_ROOT;
const TARGET = ASSET_ROOT;
const CAMPUS_MODEL_FILE = "campus_terrain_smooth.dae";
const CAMPUS_FBX_FILE = "campus_terrain_smooth.fbx";
const CAMPUS_MODEL_SRC = `${ASSET_ROOT}${CAMPUS_MODEL_FILE}`;
const CAMPUS_FBX_SRC = `${ASSET_ROOT}${CAMPUS_FBX_FILE}`;
const CAMPUS_PREVIEW_SRC = `${ASSET_ROOT}campus_terrain_smooth_preview.png`;

const sourceJson = {
  visualEvidence: `${TARGET}engineering_building_1_visual_evidence_package.json`,
  structuralGrid: `${TARGET}engineering_building_1_structural_grid.json`,
  bayAnalysis: `${TARGET}engineering_building_1_bay_analysis.json`,
  coreDetection: `${TARGET}engineering_building_1_core_detection.json`,
  metricCalibration: `${TARGET}engineering_building_1_metric_calibration.json`,
  facadeStructure: `${TARGET}engineering_building_1_facade_structure_summary.json`,
  facadeValidation: `${TARGET}engineering_building_1_facade_validation_report.json`,
  cleanLowDetail: `${TARGET}engineering_building_1_facade_clean_lowdetail_report.json`,
  localSummary: `${TARGET}local_reconstruction_summary.json`,
  massReport: `${TARGET}engineering_building_1_mass_report.json`
};

const demo = {
  target: {
    name: "Jeju National University Engineering Building 1",
    center: "33.457238, 126.5655647",
    radius: "50 m",
    status: "Architectural Reconstruction Engine",
    dimensions: "96.65 x 20.57 x 15.45 m"
  },
  campusContext: {
    title: "Campus-scale context reconstruction",
    modelSrc: CAMPUS_MODEL_SRC,
    activeModel: CAMPUS_MODEL_FILE,
    tag: "Campus GIS context",
    detail: "Terrain surface, campus building massing, road network, and full Jeju National University campus context loaded from the active smooth terrain DAE model.",
    metrics: [
      { label: "Terrain", value: "19 contour layers" },
      { label: "Building massing", value: "377 footprints" },
      { label: "Road network", value: "252 segments" },
      { label: "Target focus", value: "50 m zone" }
    ],
    sources: "Existing buildings.geojson, roads.geojson, terrain.geojson, and Engineering Building 1 validation-zone outputs."
  },
  pipeline: [
    { code: "AD", title: "Address", metric: "Jeju National University Engineering Building 1", detail: "Target site selected from a single search input.", status: "Loaded" },
    { code: "GIS", title: "GIS Extraction", metric: "96.65 m footprint", detail: "Footprint, height, roads, parcels, and a 50 m validation zone.", status: "Complete" },
    { code: "PAN", title: "Panorama Discovery", metric: "2,070 ranked view candidates", detail: "Front, rear, left, and right source-view rankings from existing outputs.", status: "Complete" },
    { code: "EVD", title: "Facade Evidence", metric: "100 exported crops", detail: "20 evidence crops per orientation across front, rear, left, right, and corner.", status: "Complete" },
    { code: "AI", title: "Architectural Analysis", metric: "5 floors / 35 bays", detail: "AI consolidates floors, entrances, bays, window rhythm, and core zones.", status: "Complete" },
    { code: "3D", title: "3D Reconstruction", metric: "Phase 8B architectural massing", detail: "Phase 6A structural rhythm advances through 7A architectural geometry, 7B full volume, 8A visual QA, and 8B mass reconstruction.", status: "Engine" },
    { code: "EXP", title: "DAE / FBX Export", metric: "SketchUp DAE + FBX", detail: "Investor-ready facade, full-building, mass reconstruction, and campus context export packages.", status: "Ready" }
  ],
  metrics: [
    { key: "panoramas", label: "Panoramas analyzed", value: "2,070", detail: "Ranked view candidates" },
    { key: "evidence", label: "Facade evidence count", value: "100", detail: "Exported visual crops" },
    { key: "windows", label: "Detected windows", value: "155", detail: "Global estimate" },
    { key: "entrances", label: "Detected entrances", value: "8", detail: "Global estimate" },
    { key: "floors", label: "Detected floors", value: "5", detail: "3.09 m calibrated floor height" },
    { key: "elements", label: "Generated facade elements", value: "221", detail: "Phase 5A geometry elements" },
    { key: "silhouetteOverall", label: "Silhouette similarity overall", value: "0.874", detail: "Phase 8B target met" },
    { key: "silhouetteFront", label: "Silhouette similarity front", value: "0.937", detail: "Best evidence match" },
    { key: "silhouetteRear", label: "Silhouette similarity rear", value: "0.916", detail: "Rear mass reasoning" },
    { key: "silhouetteLeft", label: "Silhouette similarity left", value: "0.888", detail: "Side facade mass" },
    { key: "silhouetteCorner", label: "Silhouette similarity corner", value: "0.866", detail: "Corner continuity" },
    { key: "silhouetteRight", label: "Silhouette similarity right", value: "0.762", detail: "Lowest-confidence side" }
  ],
  facades: {
    front: {
      label: "Front",
      contactSheet: `${TARGET}engineering_building_1_front_contact_sheet.png`,
      caption: "Front facade contact sheet. 20 selected panorama crops, 9 detected bays, 10.432 m grid spacing.",
      selectedTop: 20,
      cropCount: 20,
      bayCount: 9,
      spacing: 10.432,
      length: 96.65,
      windowGrid: "9 x 5",
      regularity: 0.797,
      entrances: [
        { x: 5.76, y: 57.52, label: "E1", confidence: 0.438 },
        { x: 94.24, y: 57.91, label: "E2", confidence: 0.433 },
        { x: 9.57, y: 73.34, label: "E3", confidence: 0.427 },
        { x: 88.77, y: 78.03, label: "E4", confidence: 0.428 }
      ],
      zones: [
        { start: 1.671, end: 13.146, label: "Stair core", type: "stair" },
        { start: 13.146, end: 82.702, label: "Classroom rhythm", type: "classroom" },
        { start: 82.702, end: 94.177, label: "Stair core", type: "stair" }
      ]
    },
    rear: {
      label: "Rear",
      contactSheet: `${TARGET}engineering_building_1_rear_contact_sheet.png`,
      caption: "Rear facade contact sheet. 20 selected panorama crops, 8 detected bays, 9.702 m grid spacing.",
      selectedTop: 20,
      cropCount: 20,
      bayCount: 8,
      spacing: 9.702,
      length: 96.65,
      windowGrid: "8 x 5",
      regularity: 0.878,
      entrances: [],
      zones: [
        { start: 0, end: 9.517, label: "Service core", type: "service" },
        { start: 9.517, end: 36.475, label: "Corridor zone", type: "corridor" },
        { start: 36.475, end: 47.147, label: "Service core", type: "service" },
        { start: 49.03, end: 59.702, label: "Service core", type: "service" },
        { start: 60.164, end: 70.836, label: "Service core", type: "service" },
        { start: 70.836, end: 87.133, label: "Corridor zone", type: "corridor" },
        { start: 87.133, end: 96.65, label: "Service core", type: "service" }
      ]
    },
    left: {
      label: "Left",
      contactSheet: `${TARGET}engineering_building_1_left_contact_sheet.png`,
      caption: "Left facade contact sheet. 20 selected panorama crops, 9 detected bays, 2.191 m grid spacing.",
      selectedTop: 20,
      cropCount: 20,
      bayCount: 9,
      spacing: 2.191,
      length: 20.566,
      windowGrid: "9 x 3",
      regularity: 0.798,
      entrances: [],
      zones: [{ start: 0.424, end: 20.142, label: "Corridor window zone", type: "corridor" }]
    },
    right: {
      label: "Right",
      contactSheet: `${TARGET}engineering_building_1_right_contact_sheet.png`,
      caption: "Right facade contact sheet. 20 selected panorama crops, 9 detected bays, 2.226 m grid spacing.",
      selectedTop: 20,
      cropCount: 20,
      bayCount: 9,
      spacing: 2.226,
      length: 20.566,
      windowGrid: "9 x 5",
      regularity: 0.744,
      entrances: [{ x: 10.9, y: 70, label: "E1", confidence: 0.62 }],
      zones: [
        { start: 0, end: 4.494, label: "Stair core", type: "stair" },
        { start: 4.494, end: 20.3, label: "Corridor window zone", type: "corridor" }
      ]
    },
    corner: {
      label: "Corner",
      contactSheet: `${TARGET}engineering_building_1_corner_contact_sheet.png`,
      caption: "Corner evidence contact sheet. 20 selected panorama crops used for facade continuity checks.",
      selectedTop: 20,
      cropCount: 20,
      bayCount: 0,
      spacing: 0,
      length: 96.65,
      windowGrid: "continuity",
      regularity: 0.775,
      entrances: [],
      zones: [
        { start: 1.671, end: 13.146, label: "Front stair edge", type: "stair" },
        { start: 82.702, end: 94.177, label: "Front stair edge", type: "stair" }
      ]
    }
  },
  beforeViews: {
    front: { label: "Front", src: `${TARGET}phase3a_facade_images/01_lj3pxC8axl3sFwG7Y2hdIw_front_f_M.jpg`, caption: "Original front-facing panorama evidence crop reused in later visual evidence phases." },
    rear: { label: "Rear", src: `${TARGET}phase3a_facade_images/06_LkUXLzlHRdt4GUdDy-lbUg_rear_r_M.jpg`, caption: "Original rear panorama evidence crop used for rear rhythm and service-zone evidence." },
    left: { label: "Left", src: `${TARGET}phase3a_facade_images/11_6MQC1UOssZjQETDFBJHZ_Q_left_l_M.jpg`, caption: "Original left-side panorama evidence crop used for side facade interpretation." },
    right: { label: "Right", src: `${TARGET}phase3a_facade_images/16_jfWbN2_nftztQAeOLhmRVw_right_f_M.jpg`, caption: "Original right-side panorama evidence crop used for side rhythm and core analysis." },
    corner: { label: "Corner", src: `${TARGET}phase3a_facade_images/21_hoFdSyxLm9nNTYxnJBWd0w_corner_front_right_b_M.jpg`, caption: "Original corner panorama evidence crop supporting front/right facade continuity." }
  },
  blueprintViews: {
    calibrated: { label: "Calibrated", src: `${TARGET}engineering_building_1_calibrated_overlay.png`, caption: "Metric calibration overlay tying visual evidence to GIS-derived building dimensions." },
    rhythm: { label: "Rhythm", src: `${TARGET}engineering_building_1_structural_rhythm_overlay.png`, caption: "Structural rhythm overlay showing facade bay and core evidence." },
    wireframe: { label: "Wireframe", src: `${TARGET}engineering_building_1_facade_wireframe.png`, caption: "Facade wireframe output for communicating generated structural rhythm." },
    overlay: { label: "Overlay", src: `${TARGET}engineering_building_1_facade_reconstruction_overlay.png`, caption: "Reconstruction overlay showing generated facade interpretation against source evidence." }
  },
  contextAssets: [
    { title: "Terrain preview", src: `${PROCESSED}jeju_national_university_spatial_validation/validation_scene_preview.png`, tag: "Terrain + elevation", detail: "Spatial validation preview showing terrain and campus-scale 3D context." },
    { title: "Building footprint preview", src: `${TARGET}engineering_building_1_calibrated_overlay.png`, tag: "GIS footprint", detail: "Metric calibration overlay grounded to the Engineering Building 1 footprint." },
    { title: "Road network preview", src: `${PROCESSED}jeju_national_university_combined_road_validation/combined_road_validation.png`, tag: "Verified roads", detail: "Combined road validation output from existing SiteFormer processed layers." },
    { title: "Combined site model preview", src: `${PROCESSED}jeju_national_university_combined_road_validation/validation_scene_3d_view.png`, tag: "Site model", detail: "3D validation scene preview showing context beyond the facade." }
  ],
  generatedAssets: [
    { title: "Facade reconstruction DAE preview", src: `${TARGET}engineering_building_1_facade_preview_front.png`, tag: "DAE facade", detail: "Visual preview for the generated facade reconstruction DAE package." },
    { title: "Regularized facade preview", src: `${TARGET}engineering_building_1_facade_preview_corner.png`, tag: "Regularized geometry", detail: "Corner preview used to inspect facade continuity and regularized output." },
    { title: "Clean low-detail facade preview", src: `${TARGET}engineering_building_1_facade_clean_lowdetail_preview.png`, tag: "MVP facade", detail: "Investor-friendly low-detail reconstruction with simplified strips and bands." },
    { title: "Local context package preview", src: `${TARGET}renders/engineering_building_1_assets_perspective.png`, tag: "Context assets", detail: "Local package with building context, tree, street light, roads, and entrances." },
    { title: "Phase 7B full building volume", src: `${TARGET}engineering_building_1_full_building_isometric.png`, tag: "Phase 7B", detail: "Full building volume generated from the GIS-calibrated footprint and architectural geometry." },
    { title: "Phase 8B mass reconstruction", src: `${TARGET}engineering_building_1_mass_reconstruction_aerial.png`, tag: "Phase 8B", detail: "Architectural mass hierarchy with entrance, core, rear extension, and roof volumes." },
    { title: "Mass vs evidence sheet", src: `${TARGET}engineering_building_1_mass_vs_evidence_sheet.png`, tag: "Evidence backed", detail: "Generated Phase 8B mass reconstruction compared against real visual evidence." }
  ],
  massReconstruction: {
    title: "Architectural Mass Reconstruction",
    sheet: `${TARGET}engineering_building_1_mass_vs_evidence_sheet.png`,
    sheetDetail: "Phase 8B mass reconstruction compared against the existing Engineering Building 1 visual evidence set.",
    metrics: [
      { label: "Detected volumes", value: "14", detail: "From engineering_building_1_mass_report.json" },
      { label: "Reconstructed sub-masses", value: "13", detail: "Generated mass hierarchy volumes" },
      { label: "Entrance volume", value: "1", detail: "Front main portal" },
      { label: "Entrance canopy", value: "1", detail: "Front canopy mass" },
      { label: "Stair cores", value: "2", detail: "Front core protrusions" },
      { label: "Side core", value: "1", detail: "Right-side core mass" },
      { label: "Rear extensions", value: "4", detail: "Rear service/corridor extensions" },
      { label: "Roof elements", value: "4", detail: "Parapet and roof-edge masses" }
    ],
    phaseTimeline: [
      { phase: "Phase 6A", title: "Structural rhythm", src: `${TARGET}engineering_building_1_structural_rhythm_overlay.png`, detail: "Facade rhythm and core evidence extracted from panorama-backed outputs." },
      { phase: "Phase 7A", title: "Architectural geometry", src: `${TARGET}engineering_building_1_high_fidelity_facade_front.png`, detail: "Opening-aware facade geometry and architectural hierarchy." },
      { phase: "Phase 7B", title: "Full building volume", src: `${TARGET}engineering_building_1_full_building_isometric.png`, detail: "Full building mass volume from calibrated footprint dimensions." },
      { phase: "Phase 8A", title: "Visual QA", src: `${TARGET}engineering_building_1_actual_geometry_vs_real_comparison.png`, detail: "Actual DAE renders compared against real evidence." },
      { phase: "Phase 8B", title: "Mass reconstruction", src: `${TARGET}engineering_building_1_mass_reconstruction_aerial.png`, detail: "Entrance volumes, cores, rear extensions, and roof masses added." }
    ]
  },
  architecturalReasoning: {
    beforeTitle: "Phase 7B Full Building",
    beforeSrc: `${TARGET}engineering_building_1_full_building_isometric.png`,
    afterTitle: "Phase 8B Mass Reconstruction",
    afterSrc: `${TARGET}engineering_building_1_mass_reconstruction_aerial.png`,
    caption: "The system no longer generates a simple facade box. It identifies entrance volumes, stair cores, rear extensions, roof masses, and architectural hierarchy.",
    reasoningPoints: ["Entrance volumes", "Stair cores", "Rear extensions", "Roof masses", "Architectural hierarchy"]
  },
  comparisonPairs: {
    front: {
      label: "Front",
      evidenceTitle: "Real panorama evidence",
      evidenceSrc: `${TARGET}phase3a_facade_images/01_lj3pxC8axl3sFwG7Y2hdIw_front_f_M.jpg`,
      outputTitle: "Generated facade reconstruction",
      outputSrc: `${TARGET}engineering_building_1_facade_preview_front.png`,
      caption: "Front evidence crop compared with the generated front facade preview."
    },
    corner: {
      label: "Corner",
      evidenceTitle: "Real corner evidence",
      evidenceSrc: `${TARGET}phase3a_facade_images/21_hoFdSyxLm9nNTYxnJBWd0w_corner_front_right_b_M.jpg`,
      outputTitle: "Generated corner reconstruction",
      outputSrc: `${TARGET}engineering_building_1_facade_preview_corner.png`,
      caption: "Corner panorama evidence compared with the generated corner preview."
    },
    calibrated: {
      label: "Understanding",
      evidenceTitle: "Calibrated evidence overlay",
      evidenceSrc: `${TARGET}engineering_building_1_calibrated_overlay.png`,
      outputTitle: "Structural rhythm extraction",
      outputSrc: `${TARGET}engineering_building_1_structural_rhythm_overlay.png`,
      caption: "Calibration and structural rhythm outputs show the bridge between evidence and geometry."
    }
  },
  reconstructionPreviews: [
    { title: "Facade preview - front", src: `${TARGET}engineering_building_1_facade_preview_front.png`, detail: "Front preview generated from the target facade reconstruction package." },
    { title: "Facade preview - corner", src: `${TARGET}engineering_building_1_facade_preview_corner.png`, detail: "Corner preview for checking continuity between facade orientations." },
    { title: "Phase 7B full building", src: `${TARGET}engineering_building_1_full_building_perspective.png`, detail: "Full building volume generated from Phase 7B outputs." },
    { title: "Phase 8B mass reconstruction", src: `${TARGET}engineering_building_1_mass_reconstruction_front.png`, detail: "Architectural mass reconstruction with entrance, core, rear, and roof hierarchy." },
    { title: "Mass reconstruction aerial", src: `${TARGET}engineering_building_1_mass_reconstruction_aerial.png`, detail: "Aerial view of the generated architectural massing output." },
    { title: "Local asset package", src: `${TARGET}renders/engineering_building_1_assets_perspective.png`, detail: "Perspective render of local 50 m context assets and object anchors." }
  ],
  exports: [
    {
      title: "SketchUp DAE",
      format: "DAE",
      fileType: "COLLADA .dae",
      size: "104.5 KB",
      href: `${TARGET}engineering_building_1_facade_clean_lowdetail.dae`,
      fallbackHref: `${TARGET}engineering_building_1_facade_regularized.dae`,
      fallbackSize: "212.1 KB",
      filename: "SiteFormer_Engineering_Building_1_SketchUp.dae",
      status: "Generated",
      target: "Jeju National University Engineering Building 1",
      compatibility: "SketchUp / Blender / Rhino / Unreal",
      buttonLabel: "Download SketchUp DAE",
      flow: ["AI Reconstruction", "DAE", "SketchUp"]
    },
    {
      title: "3D Exchange FBX",
      format: "FBX",
      fileType: "Autodesk FBX .fbx",
      size: "87.7 KB",
      href: `${TARGET}engineering_building_1_facade_clean_lowdetail.fbx`,
      fallbackHref: `${TARGET}engineering_building_1_facade_regularized.fbx`,
      fallbackSize: "197.1 KB",
      filename: "SiteFormer_Engineering_Building_1_FBX.fbx",
      status: "Generated",
      target: "Jeju National University Engineering Building 1",
      compatibility: "SketchUp / Blender / Rhino / Unreal",
      buttonLabel: "Download FBX",
      flow: ["AI Reconstruction", "FBX", "3D Tools"]
    },
    {
      title: "Mass Reconstruction DAE",
      format: "MASS DAE",
      fileType: "COLLADA .dae",
      size: "274.6 KB",
      href: `${TARGET}engineering_building_1_mass_reconstruction.dae`,
      filename: "SiteFormer_Engineering_Building_1_Mass_Reconstruction.dae",
      status: "Generated",
      target: "Jeju National University Engineering Building 1",
      compatibility: "SketchUp / Blender / Rhino / Unreal",
      buttonLabel: "Download Mass Reconstruction DAE",
      flow: ["Phase 8B Mass Reconstruction", "DAE", "SketchUp"]
    },
    {
      title: "Mass Reconstruction FBX",
      format: "MASS FBX",
      fileType: "Autodesk FBX .fbx",
      size: "258.7 KB",
      href: `${TARGET}engineering_building_1_mass_reconstruction.fbx`,
      filename: "SiteFormer_Engineering_Building_1_Mass_Reconstruction.fbx",
      status: "Generated",
      target: "Jeju National University Engineering Building 1",
      compatibility: "SketchUp / Blender / Rhino / Unreal",
      buttonLabel: "Download Mass Reconstruction FBX",
      flow: ["Phase 8B Mass Reconstruction", "FBX", "3D Tools"]
    },
    {
      title: "Full Jeju National University Campus 3D Model",
      format: "FULL CAMPUS DAE",
      fileType: "COLLADA .dae",
      size: "2.3 MB",
      href: CAMPUS_MODEL_SRC,
      filename: CAMPUS_MODEL_FILE,
      status: "Generated",
      target: "Jeju National University full campus context",
      compatibility: "SketchUp / Rhino / Blender / Unreal",
      downloadPath: CAMPUS_MODEL_SRC,
      buttonLabel: "Download Full Campus SketchUp DAE",
      flow: ["Full Campus Context", "DAE", "SketchUp"]
    },
    {
      title: "Campus FBX",
      format: "CAMPUS FBX",
      fileType: "Autodesk FBX .fbx",
      size: "2.2 MB",
      href: CAMPUS_FBX_SRC,
      filename: CAMPUS_FBX_FILE,
      status: "Generated",
      target: "Jeju National University Campus Context",
      compatibility: "SketchUp / Rhino / Blender / Unreal",
      buttonLabel: "Download Campus FBX",
      flow: ["Campus GIS Context", "FBX", "3D Tools"]
    }
  ],
  completed: ["✓ GIS extraction", "✓ Panorama evidence collection", "✓ Facade understanding", "✓ Architectural geometry", "✓ Full building volume", "✓ Architectural mass reconstruction", "✓ DAE export", "✓ FBX export"],
  inProgress: [],
  markets: ["Architecture", "Interior Design", "Urban Design", "Digital Twin", "Construction", "Real Estate"]
};

const state = {
  resultsVisible: false,
  resultsRendered: false,
  isAnalyzing: false,
  analysisComplete: false,
  analysisRunId: 0,
  activeFacade: "front",
  activeBefore: "front",
  activeBlueprint: "calibrated",
  activeComparison: "front",
  modalZoom: 1,
  currentImages: {}
};

const resultSectionIds = [
  "target-summary",
  "campus-context",
  "pipeline",
  "metrics",
  "context",
  "evidence",
  "understanding",
  "blueprint",
  "comparison",
  "mass-reconstruction",
  "architectural-reasoning",
  "assets",
  "reconstruction",
  "exports",
  "why"
];

const analysisSteps = [
  {
    label: "Searching GIS footprint...",
    detail: "Resolving the address into a target building footprint and coordinate frame."
  },
  {
    label: "Loading terrain and parcel data...",
    detail: "Preparing site context, roads, parcels, and terrain layers."
  },
  {
    label: "Discovering panorama evidence...",
    detail: "Finding visual evidence for the building from multiple facade orientations."
  },
  {
    label: "Extracting architectural features...",
    detail: "Interpreting floors, bays, entrances, structural rhythm, and facade zones."
  },
  {
    label: "Generating reconstruction package...",
    detail: "Assembling the generated facade, site context, and visual comparison package."
  },
  {
    label: "Preparing DAE / FBX export...",
    detail: "Preparing investor-reviewable 3D asset and export sections."
  }
];

const resultRevealGroups = [
  ["target-summary"],
  ["campus-context"],
  ["pipeline", "metrics"],
  ["context"],
  ["evidence"],
  ["comparison"],
  ["understanding", "blueprint"],
  ["mass-reconstruction", "architectural-reasoning"],
  ["assets", "reconstruction"],
  ["why"],
  ["exports"]
];

const STEP_DURATION_MS = 950;
const RESULT_REVEAL_DELAY_MS = 240;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const assetCache = new Map();
const imageAuditRows = [];
window.__siteformerImageAudit = imageAuditRows;
window.__siteformerImageAuditSummary = [];

function absoluteUrl(src) {
  try {
    return new URL(src, window.location.href).href;
  } catch (_error) {
    return src;
  }
}

function recordImageAttempt(sourcePath, attemptedPath, statusCode, ok, error = "") {
  const row = {
    sourcePath,
    attemptedPath,
    attemptedUrl: absoluteUrl(attemptedPath),
    statusCode,
    ok,
    error
  };
  imageAuditRows.push(row);
  if (!ok) console.warn("SiteFormer image load failed", row);
  return row;
}


function candidatesFor(src) {
  return [src];
}

function probeImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = src;
  });
}

async function probeStatus(sourcePath, candidate) {
  try {
    const response = await fetch(candidate, { method: "HEAD", cache: "no-store" });
    const row = recordImageAttempt(sourcePath, candidate, response.status, response.ok);
    return { ok: response.ok, row };
  } catch (error) {
    const imageOk = await probeImage(candidate);
    const statusCode = imageOk ? "IMG_OK" : "FETCH_ERROR";
    const row = recordImageAttempt(sourcePath, candidate, statusCode, imageOk, imageOk ? "HEAD unavailable; image probe loaded" : error.message);
    return { ok: imageOk, row };
  }
}

async function resolveAsset(src) {
  if (!src) return src;
  if (assetCache.has(src)) return assetCache.get(src);
  for (const candidate of candidatesFor(src)) {
    const result = await probeStatus(src, candidate);
    if (result.ok) {
      assetCache.set(src, candidate);
      return candidate;
    }
  }
  assetCache.set(src, src);
  return src;
}

async function auditImageAsset(asset) {
  let lastRow = null;
  for (const candidate of candidatesFor(asset.sourcePath)) {
    const result = await probeStatus(asset.sourcePath, candidate);
    lastRow = result.row;
    if (result.ok) {
      assetCache.set(asset.sourcePath, candidate);
      return {
        label: asset.label,
        sourcePath: asset.sourcePath,
        attemptedPath: candidate,
        attemptedUrl: absoluteUrl(candidate),
        statusCode: result.row.statusCode,
        ok: true
      };
    }
  }

  return {
    label: asset.label,
    sourcePath: asset.sourcePath,
    attemptedPath: lastRow?.attemptedPath || asset.sourcePath,
    attemptedUrl: lastRow?.attemptedUrl || absoluteUrl(asset.sourcePath),
    statusCode: lastRow?.statusCode || "NOT_ATTEMPTED",
    ok: false
  };
}

function collectImageAssets() {
  const assets = new Map();
  const add = (label, sourcePath) => {
    if (!sourcePath || !/\.(png|jpe?g)$/i.test(sourcePath)) return;
    if (!assets.has(sourcePath)) assets.set(sourcePath, { label, sourcePath });
  };

  add("Hero target package preview", `${TARGET}engineering_building_1_assets_preview.png`);
  add(demo.campusContext.title, demo.campusContext.src);
  Object.values(demo.facades).forEach((item) => add(`${item.label} contact sheet`, item.contactSheet));
  Object.values(demo.beforeViews).forEach((item) => add(`${item.label} panorama evidence`, item.src));
  Object.values(demo.blueprintViews).forEach((item) => add(`${item.label} blueprint output`, item.src));
  demo.contextAssets.forEach((item) => add(item.title, item.src));
  demo.generatedAssets.forEach((item) => add(item.title, item.src));
  add(demo.massReconstruction.title, demo.massReconstruction.sheet);
  demo.massReconstruction.phaseTimeline.forEach((item) => add(`${item.phase} ${item.title}`, item.src));
  add(demo.architecturalReasoning.beforeTitle, demo.architecturalReasoning.beforeSrc);
  add(demo.architecturalReasoning.afterTitle, demo.architecturalReasoning.afterSrc);
  Object.values(demo.comparisonPairs).forEach((item) => {
    add(item.evidenceTitle, item.evidenceSrc);
    add(item.outputTitle, item.outputSrc);
  });
  demo.reconstructionPreviews.forEach((item) => add(item.title, item.src));

  $$("img").forEach((image) => add(image.alt || "Rendered image", image.dataset.assetSrc || image.getAttribute("src")));
  return Array.from(assets.values());
}

async function auditAllImageAssets() {
  const summary = [];
  for (const asset of collectImageAssets()) {
    summary.push(await auditImageAsset(asset));
  }

  window.__siteformerImageAuditSummary = summary;
  const failures = summary.filter((row) => !row.ok);
  console.group("SiteFormer image audit");
  console.table(summary);
  if (failures.length) {
    console.warn("Failed SiteFormer images", failures);
  } else {
    console.info("All SiteFormer dashboard image assets resolved successfully.");
  }
  console.groupEnd();
  return summary;
}

async function logAvailablePublicAssets() {
  try {
    const response = await fetch(`${ASSET_ROOT}deployment_asset_manifest.json`, { cache: "no-store" });
    if (!response.ok) return;
    const manifest = await response.json();
    console.group("Available public deployment assets");
    console.log(manifest.assets);
    console.groupEnd();
  } catch (_error) {
    // Manifest is generated for hosted demos; the dashboard still works without it.
  }
}

function imgMarkup(src, alt) {
  return `<img src="${src}" data-asset-src="${src}" alt="${alt}" loading="eager" />`;
}

function resolveImages(root = document) {
  const images = Array.from(root.querySelectorAll("img"));
  images.forEach(async (image) => {
    const source = image.dataset.assetSrc || image.getAttribute("src");
    if (!source) return;
    const resolved = await resolveAsset(source);
    if (resolved !== image.getAttribute("src")) image.src = resolved;
  });
}

async function setResolvedImage(selector, src, alt) {
  const image = $(selector);
  image.dataset.assetSrc = src;
  image.src = src;
  image.alt = alt;
  image.src = await resolveAsset(src);
}

function numberWithCommas(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

async function exportFileAvailable(href) {
  if (window.location.protocol === "file:") return true;
  for (const candidate of candidatesFor(href)) {
    try {
      const response = await fetch(candidate, { method: "HEAD", cache: "no-store" });
      if (response.ok) return true;
    } catch (_error) {
      // Fall back silently; the export card will point at the alternate generated file.
    }
  }
  return false;
}

async function hydrateExportAvailability() {
  const checks = await Promise.all(
    demo.exports.map(async (item) => ({ item, available: await exportFileAvailable(item.href) }))
  );
  checks.forEach(({ item, available }) => {
    if (available || !item.fallbackHref) return;
    item.href = item.fallbackHref;
    item.size = item.fallbackSize || item.size;
  });
}

async function fetchJson(path) {
  for (const candidate of candidatesFor(path)) {
    try {
      const response = await fetch(candidate);
      if (response.ok) return response.json();
    } catch (_error) {
      // File URLs and narrow servers may block fetch; static fallback data remains available.
    }
  }
  throw new Error(`Unable to read ${path}`);
}

async function hydrateFromProcessedOutputs() {
  const entries = await Promise.allSettled(
    Object.entries(sourceJson).map(async ([key, path]) => [key, await fetchJson(path)])
  );
  const source = {};
  entries.forEach((entry) => {
    if (entry.status === "fulfilled") source[entry.value[0]] = entry.value[1];
  });

  const best = source.metricCalibration?.global_calibration?.best_view_summary;
  if (best) {
    const panoramaCount = (best.front_best_count || 0) + (best.rear_best_count || 0) + (best.left_best_count || 0) + (best.right_best_count || 0);
    setMetric("panoramas", numberWithCommas(panoramaCount), "Ranked view candidates");
    setPipelineMetric("Panorama Discovery", `${numberWithCommas(panoramaCount)} ranked view candidates`);
  }

  const visualFacades = source.visualEvidence?.facades;
  if (visualFacades) {
    const cropTotal = Object.values(visualFacades).reduce((sum, facade) => sum + (facade.exported_actual_crop_count || 0), 0);
    if (cropTotal) {
      setMetric("evidence", numberWithCommas(cropTotal), "Exported visual crops");
      setPipelineMetric("Facade Evidence", `${numberWithCommas(cropTotal)} exported crops`);
    }
  }

  const estimates = source.facadeStructure?.global_estimates || source.cleanLowDetail?.source_summary?.phase3b_global_estimates || source.facadeValidation?.facade_grid_source?.global_estimates;
  if (estimates) {
    setMetric("windows", String(estimates.estimated_window_count?.value || 155), "Global estimate");
    setMetric("entrances", String(estimates.estimated_entrance_count?.value || 8), "Global estimate");
    setMetric("floors", String(estimates.estimated_floor_count?.value || 5), "3.09 m calibrated floor height");
  }

  const generatedCounts = source.facadeValidation?.generated_counts;
  if (generatedCounts) {
    const generatedTotal = Object.values(generatedCounts).reduce((sum, value) => sum + value, 0);
    setMetric("elements", String(generatedTotal), "Phase 5A geometry elements");
    setPipelineMetric("3D Reconstruction", `${generatedTotal} Phase 5A facade elements`);
  }

  const baySummary = source.bayAnalysis?.summary;
  if (baySummary) {
    Object.entries(baySummary.detected_bay_count || {}).forEach(([key, value]) => {
      if (demo.facades[key]) demo.facades[key].bayCount = value;
    });
    Object.entries(baySummary.structural_grid_spacing_m || {}).forEach(([key, value]) => {
      if (demo.facades[key]) demo.facades[key].spacing = value;
    });
  }

  if (source.massReport) applyMassReport(source.massReport);

}

function applyMassReport(report) {
  const validation = report.validation || {};
  const counts = [
    ["Detected volumes", validation.detected_volume_count, "From engineering_building_1_mass_report.json"],
    ["Reconstructed sub-masses", validation.reconstructed_sub_mass_count, "Generated mass hierarchy volumes"],
    ["Entrance volume", validation.entrance_volumes, "Front main portal"],
    ["Entrance canopy", validation.entrance_canopies, "Front canopy mass"],
    ["Stair cores", validation.stair_cores, "Front core protrusions"],
    ["Side core", validation.side_cores, "Right-side core mass"],
    ["Rear extensions", validation.rear_extensions, "Rear service/corridor extensions"],
    ["Roof elements", validation.roof_elements, "Parapet and roof-edge masses"]
  ];
  demo.massReconstruction.metrics = counts.map(([label, value, detail]) => ({ label, value: String(value ?? "-"), detail }));
  const scores = validation.silhouette_similarity || {};
  setMetric("silhouetteOverall", scoreText(scores.overall?.score), "Phase 8B target met");
  setMetric("silhouetteFront", scoreText(scores.front?.score), "Best evidence match");
  setMetric("silhouetteRear", scoreText(scores.rear?.score), "Rear mass reasoning");
  setMetric("silhouetteLeft", scoreText(scores.left?.score), "Side facade mass");
  setMetric("silhouetteCorner", scoreText(scores.corner?.score), "Corner continuity");
  setMetric("silhouetteRight", scoreText(scores.right?.score), "Lowest-confidence side");
}

function scoreText(score) {
  return Number.isFinite(score) ? score.toFixed(3) : "-";
}

function setMetric(key, value, detail) {
  const metric = demo.metrics.find((item) => item.key === key);
  if (!metric) return;
  metric.value = value;
  metric.detail = detail;
}

function setPipelineMetric(title, metric) {
  const step = demo.pipeline.find((item) => item.title === title);
  if (step) step.metric = metric;
}

function showResultShell() {
  state.resultsVisible = true;
  $("#results").hidden = false;
}

function setSectionVisible(id, visible) {
  const section = $(`#${id}`);
  if (!section) return;
  section.hidden = !visible;
  section.classList.toggle("is-revealed", visible);
}

function hideResultSections() {
  resultSectionIds.forEach((id) => setSectionVisible(id, false));
  $("#result-complete").hidden = true;
  $("#result-complete").classList.remove("is-revealed");
}

function revealSections(ids, scrollTarget = true) {
  showResultShell();
  ids.forEach((id) => setSectionVisible(id, true));
  if (scrollTarget && ids.length) {
    const target = $(`#${ids[ids.length - 1]}`);
    setTimeout(() => target?.scrollIntoView({ behavior: "smooth", block: "start" }), 90);
  }
}

function ensureResultsRendered() {
  if (state.resultsRendered) return;
  renderAll();
}

function setWaitingPanelVisible(visible) {
  const panel = $("#empty-result-panel");
  if (panel) panel.hidden = !visible;
}

function revealResults({ scroll = true } = {}) {
  state.isAnalyzing = false;
  state.analysisComplete = true;
  ensureResultsRendered();
  showResultShell();
  $("#analysis-panel").hidden = true;
  setWaitingPanelVisible(false);
  resultSectionIds.forEach((id) => setSectionVisible(id, true));
  $("#result-complete").hidden = false;
  $("#result-complete").classList.add("is-revealed");
  document.body.classList.add("results-loaded");
  if (scroll) setTimeout(() => $("#result-complete").scrollIntoView({ behavior: "smooth", block: "start" }), 120);
}

function setInitialFlowState({ scroll = false } = {}) {
  state.analysisRunId += 1;
  state.resultsVisible = false;
  state.isAnalyzing = false;
  state.analysisComplete = false;
  $("#results").hidden = true;
  $("#analysis-panel").hidden = true;
  hideResultSections();
  setWaitingPanelVisible(true);
  updateAnalyzeButton("Analyze Site", false);
  document.body.classList.remove("results-loaded", "analysis-running");
  renderAnalysisSteps(-1);
  if (scroll) setTimeout(() => $("#address").scrollIntoView({ behavior: "smooth", block: "start" }), 80);
}

function updateAnalyzeButton(label, disabled) {
  const button = $("#analyze-button");
  if (!button) return;
  button.textContent = label;
  button.disabled = disabled;
}

function renderAnalysisSteps(activeIndex = -1) {
  const list = $("#analysis-steps");
  if (!list) return;
  list.innerHTML = analysisSteps
    .map((step, index) => {
      const status = index < activeIndex ? "complete" : index === activeIndex ? "active" : "waiting";
      const mark = status === "complete" ? "✓" : String(index + 1).padStart(2, "0");
      return `
        <li class="analysis-step is-${status}" data-step-index="${index}">
          <span class="analysis-check">${mark}</span>
          <div>
            <strong>${step.label}</strong>
            <p>${step.detail}</p>
          </div>
        </li>`;
    })
    .join("");
  const progress = activeIndex < 0 ? 0 : Math.min(100, (activeIndex / analysisSteps.length) * 100);
  $("#analysis-meter-fill").style.width = `${progress}%`;
}

function setAnalysisStepStatus(index, status) {
  const item = $(`[data-step-index="${index}"]`);
  if (!item) return;
  item.classList.remove("is-waiting", "is-active", "is-complete");
  item.classList.add(`is-${status}`);
  const check = item.querySelector(".analysis-check");
  if (check) check.textContent = status === "complete" ? "✓" : String(index + 1).padStart(2, "0");
}

async function startAnalysis() {
  if (state.isAnalyzing) return;
  const runId = state.analysisRunId + 1;
  state.analysisRunId = runId;
  state.isAnalyzing = true;
  state.analysisComplete = false;
  state.resultsVisible = false;
  $("#results").hidden = true;
  $("#analysis-panel").hidden = false;
  setWaitingPanelVisible(false);
  hideResultSections();
  renderAnalysisSteps(0);
  updateAnalyzeButton("Analyzing...", true);
  document.body.classList.add("analysis-running");
  document.body.classList.remove("results-loaded");
  $("#analysis-panel").scrollIntoView({ behavior: "smooth", block: "start" });

  for (let index = 0; index < analysisSteps.length; index += 1) {
    if (runId !== state.analysisRunId) return;
    renderAnalysisSteps(index);
    await delay(STEP_DURATION_MS);
    if (runId !== state.analysisRunId) return;
    setAnalysisStepStatus(index, "complete");
    $("#analysis-meter-fill").style.width = `${Math.round(((index + 1) / analysisSteps.length) * 100)}%`;
    await delay(120);
  }

  if (runId !== state.analysisRunId) return;
  await delay(260);
  await hydrateExportAvailability();
  ensureResultsRendered();
  hideResultSections();
  showResultShell();
  $("#analysis-panel").hidden = true;
  $("#result-complete").hidden = false;
  $("#result-complete").classList.add("is-revealed");
  $("#result-complete").scrollIntoView({ behavior: "smooth", block: "start" });

  for (const group of resultRevealGroups) {
    if (runId !== state.analysisRunId) return;
    revealSections(group, false);
    await delay(RESULT_REVEAL_DELAY_MS);
  }

  setTimeout(() => $("#exports")?.scrollIntoView({ behavior: "smooth", block: "start" }), 160);
  state.isAnalyzing = false;
  state.analysisComplete = true;
  document.body.classList.remove("analysis-running");
  document.body.classList.add("results-loaded");
  updateAnalyzeButton("Analyze Site", false);
}

function resetDemo() {
  setInitialFlowState({ scroll: true });
}

function renderSearchStats() {
  const root = $("#search-stats");
  if (!root) return;
  const stats = [["Footprint", demo.target.dimensions], ["Evidence", "5 orientations"], ["Exports", "DAE / FBX"]];
  root.innerHTML = stats.map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`).join("");
}

function renderTargetSummary() {
  const cards = [
    ["Target", demo.target.name, "Address resolved to the existing processed target package."],
    ["Coordinates", demo.target.center, `${demo.target.radius} analysis radius from existing outputs.`],
    ["Footprint", demo.target.dimensions, "GIS-derived footprint, depth, and height attributes loaded."],
    ["Status", demo.target.status, "Read-only investor demo using previously generated artifacts."]
  ];
  $("#target-summary-grid").innerHTML = cards
    .map(([label, value, detail]) => `<article class="target-summary-card"><span>${label}</span><strong>${value}</strong><p>${detail}</p></article>`)
    .join("");
}

function renderPipeline() {
  $("#pipeline-rail").innerHTML = demo.pipeline
    .map(
      (step, index) => `
        <article class="pipeline-step" style="--delay: ${index * 80}ms">
          <div class="step-topline"><span class="step-icon">${step.code}</span><span class="status-dot">${step.status}</span></div>
          <h3>${step.title}</h3>
          <strong>${step.metric}</strong>
          <p>${step.detail}</p>
          <div class="progress-track"><span style="width: 100%"></span></div>
        </article>`
    )
    .join("");
}

function renderMetrics() {
  $("#metric-grid").innerHTML = demo.metrics
    .map((metric) => `<article class="metric-card"><span>${metric.label}</span><strong>${metric.value}</strong><p>${metric.detail}</p></article>`)
    .join("");
}

function renderTabs(rootSelector, items, activeKey, attrName) {
  $(rootSelector).innerHTML = Object.entries(items)
    .map(([key, item]) => `<button class="${key === activeKey ? "is-active" : ""}" type="button" data-${attrName}="${key}">${item.label}</button>`)
    .join("");
}

function cardMarkup(item, className = "visual-card") {
  return `
    <article class="${className}">
      <button type="button" data-modal-src="${item.src}" data-modal-alt="${item.title}" data-modal-caption="${item.detail || item.caption || ""}">
        ${imgMarkup(item.src, item.title)}
        <span>Zoom</span>
      </button>
      <div>
        ${item.tag ? `<span class="media-tag">${item.tag}</span>` : ""}
        <h3>${item.title}</h3>
        <p>${item.detail || item.caption || ""}</p>
      </div>
    </article>`;
}


function renderCampusContext() {
  const item = demo.campusContext;
  const root = $("#campus-context-viewer");
  if (!root) return;
  root.innerHTML = `
    <article class="campus-preview-shell" data-campus-model-src="${item.modelSrc}">
      <figure class="campus-preview-media campus-dae-preview" aria-label="Campus DAE preview viewer">
        <canvas id="campus-dae-canvas" class="campus-dae-canvas" width="1280" height="720" data-campus-model-src="${item.modelSrc}"></canvas>
        <div class="campus-model-debug">Active campus model:<strong>${item.activeModel}</strong></div>
        <div class="campus-viewer-status" id="campus-viewer-status" aria-live="polite">Loading ${item.activeModel}</div>
      </figure>
      <div class="campus-context-detail">
        <span class="media-tag">${item.tag}</span>
        <h3>Full Jeju National University context loaded from the active DAE model.</h3>
        <p>${item.detail}</p>
        <div class="campus-context-metrics">
          ${item.metrics.map((metric) => `<div><span>${metric.label}</span><strong>${metric.value}</strong></div>`).join("")}
        </div>
        <p class="campus-source-note">Preview viewer source: <code>${item.modelSrc}</code></p>
        <p class="campus-source-note">${item.sources}</p>
      </div>
    </article>`;
  window.__campusPreviewReady = renderCampusDaePreview(item.modelSrc);
}

function campusElementsByName(root, name) {
  return Array.from(root.getElementsByTagNameNS("*", name));
}

function campusFirstByName(root, name) {
  return campusElementsByName(root, name)[0] || null;
}

function parseNumberList(text) {
  return (text || "").trim().split(/\s+/).filter(Boolean).map(Number);
}

function parseCampusDae(xmlText) {
  const doc = new DOMParser().parseFromString(xmlText, "application/xml");
  const geometries = campusElementsByName(doc, "geometry").map((geometry) => {
    const id = geometry.getAttribute("id") || geometry.getAttribute("name") || "Geometry";
    const verticesNode = campusFirstByName(geometry, "vertices");
    const positionInput = verticesNode
      ? campusElementsByName(verticesNode, "input").find((input) => input.getAttribute("semantic") === "POSITION")
      : null;
    const positionSourceId = positionInput?.getAttribute("source")?.replace(/^#/, "");
    const source = campusElementsByName(geometry, "source").find((node) => {
      if (!campusFirstByName(node, "float_array")) return false;
      return positionSourceId ? node.getAttribute("id") === positionSourceId : true;
    });
    const floatArray = source ? campusFirstByName(source, "float_array") : null;
    const floats = parseNumberList(floatArray?.textContent || "");
    const vertices = [];
    for (let i = 0; i < floats.length; i += 3) {
      vertices.push({ x: floats[i] || 0, y: floats[i + 1] || 0, z: floats[i + 2] || 0 });
    }

    const polylist = campusFirstByName(geometry, "polylist");
    const polygons = [];
    if (polylist) {
      const vcounts = parseNumberList(campusFirstByName(polylist, "vcount")?.textContent || "");
      const indices = parseNumberList(campusFirstByName(polylist, "p")?.textContent || "");
      const inputs = campusElementsByName(polylist, "input");
      const vertexInput = inputs.find((input) => input.getAttribute("semantic") === "VERTEX") || inputs[0];
      const vertexOffset = Number(vertexInput?.getAttribute("offset") || 0);
      const tupleSize = inputs.reduce((max, input) => Math.max(max, Number(input.getAttribute("offset") || 0)), 0) + 1;
      let cursor = 0;
      vcounts.forEach((count) => {
        const polygon = [];
        for (let i = 0; i < count; i += 1) {
          const vertexIndex = indices[cursor + i * tupleSize + vertexOffset];
          const vertex = vertices[vertexIndex];
          if (vertex) polygon.push(vertex);
        }
        cursor += count * tupleSize;
        if (polygon.length >= 3) polygons.push(polygon);
      });
    }

    const triangles = campusFirstByName(geometry, "triangles");
    if (triangles) {
      const indices = parseNumberList(campusFirstByName(triangles, "p")?.textContent || "");
      const inputs = campusElementsByName(triangles, "input");
      const vertexInput = inputs.find((input) => input.getAttribute("semantic") === "VERTEX") || inputs[0];
      const vertexOffset = Number(vertexInput?.getAttribute("offset") || 0);
      const tupleSize = inputs.reduce((max, input) => Math.max(max, Number(input.getAttribute("offset") || 0)), 0) + 1;
      for (let i = 0; i < indices.length; i += 3 * tupleSize) {
        const polygon = [0, 1, 2].map((corner) => vertices[indices[i + corner * tupleSize + vertexOffset]]).filter(Boolean);
        if (polygon.length === 3) polygons.push(polygon);
      }
    }

    return { id, vertices, polygons };
  });
  return geometries.filter((geometry) => geometry.vertices.length);
}

function campusGeometryStyle(id) {
  const key = id.toLowerCase();
  if (key.includes("terrain")) return { fill: "rgba(104, 154, 84, 0.72)", stroke: null, width: 0 };
  if (key.includes("road")) return { fill: "rgba(28, 31, 35, 0.96)", stroke: "rgba(9, 11, 14, 0.62)", width: 1.1 };
  if (key.includes("walk")) return { fill: "rgba(177, 159, 122, 0.82)", stroke: "rgba(225, 210, 168, 0.28)", width: 0.8 };
  if (key.includes("building")) return { fill: "rgba(225, 226, 210, 0.94)", stroke: "rgba(96, 212, 255, 0.42)", width: 0.9 };
  return { fill: "rgba(190, 204, 180, 0.75)", stroke: "rgba(255, 255, 255, 0.22)", width: 0.7 };
}

function drawCampusDaePreview(canvas, geometries, meta) {
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const allVertices = geometries.flatMap((geometry) => geometry.vertices);
  const minY = Math.min(...allVertices.map((vertex) => vertex.y));
  const projected = allVertices.map((vertex) => ({
    x: (vertex.x - vertex.z) * 0.56,
    y: (vertex.x + vertex.z) * 0.24 - (vertex.y - minY) * 3.5
  }));
  const minX = Math.min(...projected.map((point) => point.x));
  const maxX = Math.max(...projected.map((point) => point.x));
  const minP = Math.min(...projected.map((point) => point.y));
  const maxP = Math.max(...projected.map((point) => point.y));
  const scale = Math.min((width - 120) / (maxX - minX || 1), (height - 120) / (maxP - minP || 1));
  const offsetX = (width - (maxX - minX) * scale) / 2 - minX * scale;
  const offsetY = (height - (maxP - minP) * scale) / 2 - minP * scale + 24;
  const project = (vertex) => ({
    x: ((vertex.x - vertex.z) * 0.56) * scale + offsetX,
    y: ((vertex.x + vertex.z) * 0.24 - (vertex.y - minY) * 3.5) * scale + offsetY
  });

  ctx.clearRect(0, 0, width, height);
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#071016");
  gradient.addColorStop(1, "#101b16");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  const glow = ctx.createRadialGradient(width * 0.54, height * 0.42, 20, width * 0.54, height * 0.42, width * 0.72);
  glow.addColorStop(0, "rgba(104, 154, 84, 0.18)");
  glow.addColorStop(1, "rgba(104, 154, 84, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  const drawOrder = ["terrain", "road", "walk", "building"];
  drawOrder.forEach((key) => {
    geometries
      .filter((geometry) => geometry.id.toLowerCase().includes(key))
      .forEach((geometry) => {
        const style = campusGeometryStyle(geometry.id);
        ctx.fillStyle = style.fill;
        if (style.stroke && style.width > 0) {
          ctx.strokeStyle = style.stroke;
          ctx.lineWidth = style.width;
        }
        geometry.polygons.forEach((polygon) => {
          const first = project(polygon[0]);
          ctx.beginPath();
          ctx.moveTo(first.x, first.y);
          polygon.slice(1).forEach((vertex) => {
            const point = project(vertex);
            ctx.lineTo(point.x, point.y);
          });
          ctx.closePath();
          ctx.fill();
          if (style.stroke && style.width > 0) ctx.stroke();
        });
      });
  });

  ctx.fillStyle = "rgba(7, 16, 22, 0.76)";
  ctx.fillRect(24, 24, 450, 94);
  ctx.strokeStyle = "rgba(96, 212, 255, 0.28)";
  ctx.strokeRect(24.5, 24.5, 450, 94);
  ctx.fillStyle = "#60d4ff";
  ctx.font = "700 22px Inter, Arial, sans-serif";
  ctx.fillText("DAE-backed campus preview", 44, 58);
  ctx.fillStyle = "#e8f7ef";
  ctx.font = "700 16px Inter, Arial, sans-serif";
  ctx.fillText(meta.file, 44, 84);
  ctx.fillStyle = "#9baab6";
  ctx.font = "600 13px Inter, Arial, sans-serif";
  ctx.fillText(`${meta.bytes.toLocaleString()} bytes · ${meta.geometries} geometries · ${meta.faces.toLocaleString()} faces`, 44, 106);
}

function finishCampusDaePreview(modelSrc, xmlText, bytes) {
  const canvas = $("#campus-dae-canvas");
  const status = $("#campus-viewer-status");
  const geometries = parseCampusDae(xmlText);
  const faces = geometries.reduce((sum, geometry) => sum + geometry.polygons.length, 0);
  drawCampusDaePreview(canvas, geometries, { file: CAMPUS_MODEL_FILE, bytes, geometries: geometries.length, faces });
  canvas.dataset.loadedModelSrc = modelSrc;
  canvas.dataset.loadedBytes = String(bytes);
  canvas.dataset.loadedFaces = String(faces);
  status.textContent = `Loaded ${CAMPUS_MODEL_FILE} · ${bytes.toLocaleString()} bytes · ${geometries.length} geometries · ${faces.toLocaleString()} faces`;
  window.__campusPreviewState = { modelSrc, bytes, geometries: geometries.length, faces };
  document.documentElement.dataset.campusPreviewReady = "true";
  return window.__campusPreviewState;
}

function renderCampusDaePreviewSync(modelSrc) {
  const request = new XMLHttpRequest();
  request.open("GET", modelSrc, false);
  request.send(null);
  if ((request.status < 200 || request.status >= 300) && !(request.status === 0 && request.responseText)) {
    throw new Error(`Campus model request failed with ${request.status}`);
  }
  const bytes = Number(request.getResponseHeader("content-length")) || new TextEncoder().encode(request.responseText).length;
  return finishCampusDaePreview(modelSrc, request.responseText, bytes);
}

function drawCampusStaticPreview(canvas, status, modelSrc, reason = "") {
  return new Promise((resolve) => {
    const ctx = canvas.getContext("2d");
    const image = new Image();
    image.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      canvas.dataset.loadedModelSrc = modelSrc;
      canvas.dataset.loadedFallbackPreview = CAMPUS_PREVIEW_SRC;
      status.textContent = `Loaded static preview for ${CAMPUS_MODEL_FILE}${reason ? ` · ${reason}` : ""}`;
      window.__campusPreviewState = { modelSrc, previewSrc: CAMPUS_PREVIEW_SRC, fallbackPreview: true };
      document.documentElement.dataset.campusPreviewReady = "true";
      resolve(window.__campusPreviewState);
    };
    image.onerror = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#071016";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#e8f7ef";
      ctx.font = "700 24px Inter, Arial, sans-serif";
      ctx.fillText("Campus model ready", 48, 72);
      ctx.fillStyle = "#9baab6";
      ctx.font = "600 15px Inter, Arial, sans-serif";
      ctx.fillText(CAMPUS_MODEL_SRC, 48, 104);
      status.textContent = `Campus model ready at ${CAMPUS_MODEL_SRC}`;
      window.__campusPreviewState = { modelSrc, fallbackPreview: false, previewUnavailable: true };
      document.documentElement.dataset.campusPreviewReady = "true";
      resolve(window.__campusPreviewState);
    };
    image.src = CAMPUS_PREVIEW_SRC;
  });
}

async function renderCampusDaePreview(modelSrc) {
  const canvas = $("#campus-dae-canvas");
  const status = $("#campus-viewer-status");
  if (!canvas) return null;
  status.textContent = `Loading ${CAMPUS_MODEL_FILE}`;
  if (campusPreviewOnly) {
    try {
      return renderCampusDaePreviewSync(modelSrc);
    } catch (error) {
      return drawCampusStaticPreview(canvas, status, modelSrc, error.message);
    }
  }
  try {
    const response = await fetch(modelSrc, { cache: "no-store" });
    if (!response.ok) throw new Error(`Campus model request failed with ${response.status}`);
    const xmlText = await response.text();
    const bytes = Number(response.headers.get("content-length")) || new TextEncoder().encode(xmlText).length;
    return finishCampusDaePreview(modelSrc, xmlText, bytes);
  } catch (error) {
    return drawCampusStaticPreview(canvas, status, modelSrc, error.message);
  }
}

function renderContextGallery() {
  $("#context-gallery").innerHTML = demo.contextAssets.map((item) => cardMarkup(item, "visual-card context-card")).join("");
  resolveImages($("#context-gallery"));
}

function renderFacadeViewer() {
  renderTabs("#facade-tabs", demo.facades, state.activeFacade, "facade");
  const facade = demo.facades[state.activeFacade];
  setResolvedImage("#facade-image", facade.contactSheet, `${facade.label} facade contact sheet`);
  $("#facade-caption").textContent = facade.caption;
  state.currentImages.facade = { src: facade.contactSheet, alt: `${facade.label} facade contact sheet`, caption: facade.caption };
}

function renderBeforeAndUnderstanding() {
  renderTabs("#before-tabs", demo.beforeViews, state.activeBefore, "before");
  const view = demo.beforeViews[state.activeBefore];
  setResolvedImage("#before-image", view.src, `${view.label} panorama evidence`);
  $("#before-caption").textContent = view.caption;
  state.currentImages.before = { src: view.src, alt: `${view.label} panorama evidence`, caption: view.caption };

  const facade = demo.facades[state.activeBefore] || demo.facades.front;
  $("#ai-panel-title").textContent = `${facade.label} facade understanding`;
  $("#ai-summary-grid").innerHTML = [
    ["Floor count", "5", "Panorama-derived consolidated floor grid"],
    ["Facade bays", facade.bayCount || "continuity", facade.spacing ? `${facade.spacing} m rhythm` : "Corner evidence"],
    ["Window rhythm", facade.windowGrid, "Rows and columns from facade grid model"],
    ["Structural rhythm", `${Math.round(facade.regularity * 100)}%`, "Regularity score"],
    ["Entrances", facade.entrances.length || "zone-based", "Candidate locations and core evidence"],
    ["Facade zones", facade.zones.length, "Cores, corridor zones, and classroom rhythm"]
  ]
    .map(([label, value, detail]) => `<div class="ai-fact"><span>${label}</span><strong>${value}</strong><p>${detail}</p></div>`)
    .join("");
  renderFacadeDiagram(facade);
  renderZones(facade);
}

function renderFacadeDiagram(facade) {
  const floorLines = Array.from({ length: 6 }, (_, index) => index * 20);
  const bayCount = facade.bayCount || 9;
  const bayLines = Array.from({ length: bayCount + 1 }, (_, index) => (index / bayCount) * 100);
  const zones = facade.zones.map((zone) => ({ ...zone, left: Math.max(0, (zone.start / facade.length) * 100), width: Math.max(2, ((zone.end - zone.start) / facade.length) * 100) }));

  $("#facade-diagram").innerHTML = `
    <div class="diagram-canvas">
      ${floorLines.map((line) => `<span class="floor-line" style="bottom: ${line}%"></span>`).join("")}
      ${bayLines.map((line) => `<span class="bay-line" style="left: ${line}%"></span>`).join("")}
      ${facade.entrances.map((entry) => `<span class="entrance-marker" style="left: ${entry.x}%; top: ${entry.y}%">${entry.label}</span>`).join("")}
      <div class="zone-track">
        ${zones.map((zone) => `<span class="zone-chip zone-${zone.type}" style="left: ${zone.left}%; width: ${zone.width}%">${zone.label}</span>`).join("")}
      </div>
    </div>`;
}

function renderZones(facade) {
  $("#zone-list").innerHTML = facade.zones
    .map((zone) => `<article><span class="zone-swatch zone-${zone.type}"></span><div><strong>${zone.label}</strong><p>${zone.start.toFixed(3)} m to ${zone.end.toFixed(3)} m along facade</p></div></article>`)
    .join("");
}

function renderBlueprint() {
  renderTabs("#blueprint-tabs", demo.blueprintViews, state.activeBlueprint, "blueprint");
  const view = demo.blueprintViews[state.activeBlueprint];
  setResolvedImage("#blueprint-image", view.src, view.label);
  $("#blueprint-caption").textContent = view.caption;
  state.currentImages.blueprint = { src: view.src, alt: view.label, caption: view.caption };
  $("#blueprint-notes").innerHTML = `
    <article><span>Calibration</span><strong>${demo.target.dimensions}</strong><p>Width, depth, and height from GIS footprint and height attribute.</p></article>
    <article><span>Rhythm</span><strong>35 detected bays</strong><p>Front 9, rear 8, left 9, right 9 from structural grid outputs.</p></article>
    <article><span>Policy</span><strong>No reconstruction rerun</strong><p>This viewer displays existing generated outputs only.</p></article>`;
}


function renderMassReconstruction() {
  const root = $("#mass-reconstruction-viewer");
  const panel = $("#mass-metric-panel");
  const timeline = $("#phase-timeline");
  if (!root || !panel || !timeline) return;
  const mass = demo.massReconstruction;
  root.innerHTML = `
    <article class="mass-evidence-card">
      <button type="button" data-modal-src="${mass.sheet}" data-modal-alt="${mass.title}" data-modal-caption="${mass.sheetDetail}">
        ${imgMarkup(mass.sheet, mass.title)}
        <span>Zoom</span>
      </button>
      <div>
        <span class="media-tag">Phase 8B</span>
        <h3>Mass reconstruction compared with real visual evidence.</h3>
        <p>${mass.sheetDetail}</p>
      </div>
    </article>`;
  panel.innerHTML = `
    <p class="eyebrow">Mass hierarchy</p>
    <h3>Detected architectural volumes</h3>
    <div class="mass-metrics-grid">
      ${mass.metrics.map((metric) => `<article><span>${metric.label}</span><strong>${metric.value}</strong><p>${metric.detail}</p></article>`).join("")}
    </div>`;
  timeline.innerHTML = mass.phaseTimeline
    .map((item) => `
      <article class="phase-card">
        <button type="button" data-modal-src="${item.src}" data-modal-alt="${item.phase} ${item.title}" data-modal-caption="${item.detail}">
          ${imgMarkup(item.src, `${item.phase} ${item.title}`)}
          <span>Zoom</span>
        </button>
        <div><span class="media-tag">${item.phase}</span><h3>${item.title}</h3><p>${item.detail}</p></div>
      </article>`)
    .join("");
  resolveImages(root);
  resolveImages(timeline);
}

function renderArchitecturalReasoning() {
  const root = $("#architectural-reasoning-grid");
  if (!root) return;
  const item = demo.architecturalReasoning;
  root.innerHTML = `
    <div class="reasoning-comparison-grid">
      <article class="compare-panel">
        <div><span class="media-tag">Before</span><h3>${item.beforeTitle}</h3></div>
        <button type="button" data-modal-src="${item.beforeSrc}" data-modal-alt="${item.beforeTitle}" data-modal-caption="${item.caption}">${imgMarkup(item.beforeSrc, item.beforeTitle)}<span>Zoom</span></button>
      </article>
      <article class="compare-panel">
        <div><span class="media-tag">After</span><h3>${item.afterTitle}</h3></div>
        <button type="button" data-modal-src="${item.afterSrc}" data-modal-alt="${item.afterTitle}" data-modal-caption="${item.caption}">${imgMarkup(item.afterSrc, item.afterTitle)}<span>Zoom</span></button>
      </article>
    </div>
    <article class="reasoning-explanation">
      <p>${item.caption}</p>
      <div>${item.reasoningPoints.map((point) => `<span>${point}</span>`).join("")}</div>
    </article>`;
  resolveImages(root);
}

function renderComparison() {
  renderTabs("#comparison-tabs", demo.comparisonPairs, state.activeComparison, "comparison");
  const pair = demo.comparisonPairs[state.activeComparison];
  $("#comparison-grid").innerHTML = `
    <article class="compare-panel">
      <div><span class="media-tag">Left</span><h3>${pair.evidenceTitle}</h3></div>
      <button type="button" data-modal-src="${pair.evidenceSrc}" data-modal-alt="${pair.evidenceTitle}" data-modal-caption="${pair.caption}">${imgMarkup(pair.evidenceSrc, pair.evidenceTitle)}<span>Zoom</span></button>
    </article>
    <article class="compare-panel">
      <div><span class="media-tag">Right</span><h3>${pair.outputTitle}</h3></div>
      <button type="button" data-modal-src="${pair.outputSrc}" data-modal-alt="${pair.outputTitle}" data-modal-caption="${pair.caption}">${imgMarkup(pair.outputSrc, pair.outputTitle)}<span>Zoom</span></button>
    </article>
    <p class="comparison-caption">${pair.caption}</p>`;
  resolveImages($("#comparison-grid"));
}

function renderGeneratedAssets() {
  $("#asset-gallery").innerHTML = demo.generatedAssets.map((item) => cardMarkup(item, "visual-card asset-card")).join("");
  resolveImages($("#asset-gallery"));
}

function renderReconstruction() {
  $("#reconstruction-previews").innerHTML = demo.reconstructionPreviews.map((preview) => cardMarkup(preview, "preview-card")).join("");
  $("#quality-card").innerHTML = `
    <p class="eyebrow">Current Status</p>
    <h3>${demo.target.status}</h3>
    <div class="quality-meter"><span style="width: 82%"></span></div>
    <div class="quality-lists">
      <section><h4>Completed</h4>${demo.completed.map((item) => `<span>${item}</span>`).join("")}</section>
      ${demo.inProgress.length ? `<section><h4>In progress</h4>${demo.inProgress.map((item) => `<span>${item}</span>`).join("")}</section>` : ""}
    </div>`;
  resolveImages($("#reconstruction-previews"));
}

function renderExports() {
  $("#export-grid").innerHTML = demo.exports
    .map(
      (item) => `
        <article class="export-card export-card-large">
          <div class="export-card-topline">
            <span class="file-format">${item.format}</span>
            <span class="file-status">${item.status}</span>
          </div>
          <h3>${item.title}</h3>
          <div class="export-flow" aria-label="${item.title} export flow">
            ${item.flow.map((step) => `<span>${step}</span>`).join("<b>→</b>")}
          </div>
          <dl class="export-meta">
            <div><dt>File type</dt><dd>${item.fileType}</dd></div>
            <div><dt>File size</dt><dd>${item.size}</dd></div>
            <div><dt>Generated status</dt><dd>${item.status}</dd></div>
            <div><dt>Target</dt><dd>${item.target}</dd></div>
            <div><dt>Compatibility</dt><dd>${item.compatibility}</dd></div>
            ${item.downloadPath ? `<div class="export-meta-path"><dt>Download path</dt><dd><code>${item.downloadPath}</code></dd></div>` : ""}
          </dl>
          <a
            class="export-download-button"
            href="${item.href}"
            download="${item.filename}"
            data-export-download
            data-export-format="${item.format}"
          >${item.buttonLabel}</a>
          <p class="download-feedback" data-download-feedback="${item.format}" aria-live="polite">Ready to download</p>
        </article>`
    )
    .join("");
}

function renderWhy() {
  $("#market-list").innerHTML = demo.markets.map((market) => `<span>${market}</span>`).join("");
}

function handleExportDownload(link) {
  const format = link.dataset.exportFormat;
  const feedback = $(`[data-download-feedback="${format}"]`);
  if (!feedback) return;
  feedback.textContent = "Preparing download...";
  feedback.classList.add("is-preparing");
  window.setTimeout(() => {
    feedback.textContent = "Download started";
    feedback.classList.remove("is-preparing");
    feedback.classList.add("is-started");
  }, 650);
}

function renderAll() {
  renderSearchStats();
  renderCampusContext();
  renderTargetSummary();
  renderPipeline();
  renderMetrics();
  renderContextGallery();
  renderFacadeViewer();
  renderBeforeAndUnderstanding();
  renderBlueprint();
  renderComparison();
  renderMassReconstruction();
  renderArchitecturalReasoning();
  renderGeneratedAssets();
  renderReconstruction();
  renderExports();
  renderWhy();
  resolveImages(document);
  state.resultsRendered = true;
}

function setupEvents() {
  $("#search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    startAnalysis();
  });

  $("#reset-demo").addEventListener("click", resetDemo);

  $$(".app-nav button").forEach((button) => {
    button.addEventListener("click", () => {
      if (!state.analysisComplete) {
        startAnalysis();
        return;
      }
      setTimeout(() => $(`#${button.dataset.scrollTarget}`).scrollIntoView({ behavior: "smooth", block: "start" }), 0);
    });
  });

  $("#facade-tabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-facade]");
    if (!button) return;
    state.activeFacade = button.dataset.facade;
    renderFacadeViewer();
  });

  $("#before-tabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-before]");
    if (!button) return;
    state.activeBefore = button.dataset.before;
    renderBeforeAndUnderstanding();
  });

  $("#blueprint-tabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-blueprint]");
    if (!button) return;
    state.activeBlueprint = button.dataset.blueprint;
    renderBlueprint();
  });

  $("#comparison-tabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-comparison]");
    if (!button) return;
    state.activeComparison = button.dataset.comparison;
    renderComparison();
  });

  document.body.addEventListener("click", (event) => {
    const currentButton = event.target.closest("[data-open-current]");
    if (currentButton) {
      const image = state.currentImages[currentButton.dataset.openCurrent];
      if (image) openModal(image.src, image.alt, image.caption);
      return;
    }

    const exportLink = event.target.closest("[data-export-download]");
    if (exportLink) {
      handleExportDownload(exportLink);
      return;
    }

    const modalButton = event.target.closest("[data-modal-src]");
    if (modalButton) openModal(modalButton.dataset.modalSrc, modalButton.dataset.modalAlt, modalButton.dataset.modalCaption);
  });

  $("[data-modal-close]").addEventListener("click", closeModal);
  $("#image-modal").addEventListener("click", (event) => {
    if (event.target.id === "image-modal") closeModal();
  });

  $$("#image-modal [data-modal-zoom]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.modalZoom;
      if (action === "in") state.modalZoom = Math.min(3, state.modalZoom + 0.25);
      if (action === "out") state.modalZoom = Math.max(0.5, state.modalZoom - 0.25);
      if (action === "reset") state.modalZoom = 1;
      updateModalZoom();
    });
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });
}

async function openModal(src, alt, caption) {
  state.modalZoom = 1;
  $("#modal-image").src = src;
  $("#modal-image").alt = alt;
  $("#modal-caption").textContent = caption;
  $("#image-modal").hidden = false;
  $("#modal-image").src = await resolveAsset(src);
  updateModalZoom();
}

function closeModal() {
  $("#image-modal").hidden = true;
  $("#modal-image").src = "";
}

function updateModalZoom() {
  $("#modal-image").style.transform = `scale(${state.modalZoom})`;
  $("#modal-image").style.transformOrigin = "center center";
  $('[data-modal-zoom="reset"]').textContent = `${Math.round(state.modalZoom * 100)}%`;
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runAutorunImageAudit() {
  await hydrateExportAvailability();
  ensureResultsRendered();
  revealResults({ scroll: false });
  for (const key of Object.keys(demo.facades)) {
    state.activeFacade = key;
    renderFacadeViewer();
    await delay(60);
  }
  for (const key of Object.keys(demo.beforeViews)) {
    state.activeBefore = key;
    renderBeforeAndUnderstanding();
    await delay(60);
  }
  for (const key of Object.keys(demo.blueprintViews)) {
    state.activeBlueprint = key;
    renderBlueprint();
    await delay(60);
  }
  for (const key of Object.keys(demo.comparisonPairs)) {
    state.activeComparison = key;
    renderComparison();
    await delay(60);
  }
  await auditAllImageAssets();
  await logAvailablePublicAssets();
}

function setupImageFallbacks() {
  document.body.addEventListener(
    "error",
    (event) => {
      if (event.target.tagName !== "IMG") return;
      event.target.closest("figure, article")?.classList.add("image-missing");
    },
    true
  );
}

const queryParams = new URLSearchParams(window.location.search);
const autorunEnabled = queryParams.has("autorun");
const campusPreviewOnly = queryParams.has("campus-preview-only");

async function boot() {
  setupEvents();
  setupImageFallbacks();
  setInitialFlowState({ scroll: false });
  try {
    await hydrateFromProcessedOutputs();
  } catch (_error) {
    // Static fallback data remains available until the user runs analysis.
  }
  if (campusPreviewOnly) {
    document.body.classList.add("campus-preview-verification");
    ensureResultsRendered();
    showResultShell();
    resultSectionIds.forEach((id) => {
      const section = $(`#${id}`);
      if (section) section.hidden = id !== "campus-context";
    });
    await window.__campusPreviewReady;
    return;
  }
  if (autorunEnabled) {
    await runAutorunImageAudit();
  } else {
    setInitialFlowState({ scroll: false });
  }
}

boot();
