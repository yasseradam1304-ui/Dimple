import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";

mermaid.initialize({
  startOnLoad: false,
  securityLevel: "strict",
  theme: "base",
  themeVariables: {
    darkMode: true,
    background: "#111721",
    primaryColor: "#25233a",
    primaryTextColor: "#edf1f8",
    primaryBorderColor: "#a894ff",
    lineColor: "#62d6d0",
    secondaryColor: "#1d3034",
    tertiaryColor: "#27233b",
    textColor: "#edf1f8",
    mainBkg: "#25233a",
    nodeBorder: "#a894ff",
    clusterBkg: "#171e2a",
    clusterBorder: "#46516a",
    fontFamily: "Inter, Segoe UI, sans-serif",
  },
});

const translations = {
  fr: {
    help: "Aide", about: "À propos", localAnalysis: "Analyse locale",     heroEyebrow: "OUTIL LOCAL · OPEN SOURCE",
    heroTitle: "Vos dossiers.<br><span>Expliqués simplement.</span>",
    heroDescription: "Comprenez la structure des dossiers volumineux. Importez un dossier, lancez l’analyse et explorez son arborescence — sans envoyer vos fichiers ailleurs.",
    importFolder: "Importer un dossier", privacy: "Vos fichiers restent sur votre appareil",
    previewCaption: "Structure détectée · graphe interactif",
    featureExploreTitle: "Explorez votre dossier",
    featureExploreText: "Naviguez dans les sous-dossiers et les fichiers volumineux.",
    featureGraphTitle: "Comprenez la structure",
    featureGraphText: "Suivez les dossiers et leurs fichiers sur un diagramme Mermaid.",
    featurePrivateTitle: "Gardez le contrôle",
    featurePrivateText: "L’analyse est effectuée localement. Le contenu de vos fichiers n’est pas téléversé.",
    supportedHint: "Tous les fichiers sont affichés · analyse des fichiers texte et de leurs références",
    backHome: "Accueil", projectReady: "PROJET LOCAL", changeFolder: "Changer de dossier",
    explorer: "Explorateur", sourceFiles: "Fichiers du projet", searchFiles: "Rechercher un fichier...",
    dependencyMap: "Carte des dépendances", graphHint: "Cliquez sur un nœud pour explorer ses liens",
    recenter: "Recentrer", dragHint: "Glisser pour déplacer", zoomHint: "Molette pour zoomer",
    inspector: "Inspecteur", moduleDetails: "Détails du fichier sélectionné",
    selectFile: "Sélectionnez un fichier dans l’explorateur ou sur le graphe.",
    aboutTitle: "À propos de Dimple",
    aboutText: "Un outil open source pour explorer les fichiers et leurs liens dans un projet. L’analyse se déroule dans votre navigateur et les fichiers ne quittent pas votre appareil. Les fichiers binaires apparaissent dans l’explorateur, mais leur contenu n’est pas interprété.",
    helpTitle: "Comment utiliser l’outil",
    helpStep1: "Importez un dossier de projet depuis votre appareil.",
    helpStep2: "Cliquez sur « Commencer l’analyse » pour lire les fichiers texte et détecter leurs liens internes.",
    helpStep3: "Sélectionnez un fichier dans l’explorateur ou le graphe pour afficher ses dépendances.",
    helpStep4: "Déplacez le graphe à la souris ; utilisez la molette ou les boutons pour zoomer.",
    chooseProject: "Choisissez le dossier de projet à analyser.",
    noFiles: "Aucun fichier n’a été trouvé dans ce dossier.",
    importFailed: "Impossible de lire ce dossier. Réessayez ou choisissez un autre dossier.",
    analyze: "Analyse en cours", preparing: "Préparation du graphe…", readyToAnalyze: "Dossier prêt à analyser",
    startAnalysis: "Commencer l’analyse", fileCount: "fichiers dans le dossier",
    detectedCount: "fichiers à analyser", analyzeComplete: "Analyse terminée",
    analyzedFiles: "fichiers texte analysés", dependencyCount: "liens internes détectés",
    skippedLarge: "fichiers trop volumineux ou hors quota ignorés", skippedLimit: "fichiers ignorés (limite)",
    skippedUnreadable: "fichiers illisibles ignorés", skippedBinary: "fichiers binaires listés (contenu non analysé)",
    skippedAsLarge: "fichier trop volumineux pour l’analyse", skippedAsBinary: "fichier binaire listé, contenu non analysé",
      skippedAsUnreadable: "fichier illisible", skippedAsLimit: "fichier ignoré, limite de fichiers atteinte",
    noDependencies: "Aucun lien interne détecté. Affichage de l’arborescence des fichiers.",
    filesOmittedFromTree: "fichiers masqués dans l’explorateur (limite)",
    noGraphFiles: "Aucun fichier texte n’a pu être analysé.",
    graphLimit: "Le graphe affiche les fichiers les plus connectés. L’explorateur et les détails couvrent les fichiers du dossier.",
    searchEmpty: "Aucun fichier trouvé.", folder: "Dossier", module: "Module", file: "Fichier",
    dependsOn: "Dépend de", usedBy: "Utilisé par", directDependencies: "Dépendances directes",
    importedBy: "Importé par", noDeps: "Aucune dépendance interne détectée.",
    noDependents: "Aucun autre fichier analysé ne dépend de ce fichier.",
    graphNotIncluded: "Ce fichier n’est pas dans l’aperçu du graphe. Ses dépendances restent consultables ici.",
    unableRender: "Le graphe est trop volumineux pour être affiché. Consultez les fichiers et leurs liens dans l’explorateur.",
    analysisError: "L’analyse a échoué. Vérifiez le dossier et réessayez.",
    sourceLabel: "Fichiers du dossier", languagePython: "Python", codeFiles: "fichiers",
    fileType: "Fichier", binaryFile: "Fichier binaire",
  },
  en: {
    help: "Help", about: "About", localAnalysis: "Local analysis", heroEyebrow: "LOCAL TOOL · OPEN SOURCE",
    heroTitle: "Your folders.<br><span>Explained simply.</span>",
    heroDescription: "Understand the structure of large folders. Import a folder, run the analysis and explore its structure — without sending your files anywhere.",
    importFolder: "Import a folder", privacy: "Your files stay on your device",
    previewCaption: "Structure detected · interactive graph",
    featureExploreTitle: "Explore your folder",
    featureExploreText: "Browse subfolders and large sets of files.",
    featureGraphTitle: "Understand the structure",
    featureGraphText: "Follow folders and files in a Mermaid diagram.",
    featurePrivateTitle: "Stay in control",
    featurePrivateText: "Analysis runs locally. Your file contents are never uploaded.",
    supportedHint: "All files are listed · text content and local references are analyzed",
    backHome: "Home", projectReady: "LOCAL PROJECT", changeFolder: "Change folder",
    explorer: "Explorer", sourceFiles: "Project files", searchFiles: "Search files...",
    dependencyMap: "Dependency map", graphHint: "Select a node to explore its links",
    recenter: "Recenter", dragHint: "Drag to pan", zoomHint: "Scroll to zoom",
    inspector: "Inspector", moduleDetails: "Selected file details",
    selectFile: "Select a file in the explorer or graph.",
    aboutTitle: "About Dimple",
    aboutText: "An open-source tool for exploring project files and their links. Analysis runs in your browser and your files never leave your device. Binary files appear in the explorer, but their contents are not interpreted.",
    helpTitle: "How to use the tool",
    helpStep1: "Import a project folder from your device.",
    helpStep2: "Click “Start analysis” to read text files and detect their local references.",
    helpStep3: "Select a file in the explorer or graph to view its dependencies.",
    helpStep4: "Drag the graph to pan; use the scroll wheel or buttons to zoom.",
    chooseProject: "Choose a project folder to analyze.",
    noFiles: "No files were found in this folder.",
    importFailed: "Could not read this folder. Try again or choose another folder.",
    analyze: "Analyzing", preparing: "Preparing graph…", readyToAnalyze: "Folder ready to analyze",
    startAnalysis: "Start analysis", fileCount: "files in folder",
    detectedCount: "files to analyze", analyzeComplete: "Analysis complete",
    analyzedFiles: "text files analyzed", dependencyCount: "internal links found",
    skippedLarge: "oversized or over-quota files skipped", skippedLimit: "files skipped (limit)",
    skippedUnreadable: "unreadable files skipped", skippedBinary: "binary files listed (content not analyzed)",
    skippedAsLarge: "file too large to analyze", skippedAsBinary: "binary file listed, content not analyzed",
    skippedAsUnreadable: "file could not be read", skippedAsLimit: "file skipped because the analysis limit was reached",
    noDependencies: "No internal links found. Showing the project file tree instead.",
    filesOmittedFromTree: "files hidden in explorer (limit)",
    noGraphFiles: "No text files could be analyzed.",
    graphLimit: "The graph shows the most connected files. The explorer and details include the project files.",
    searchEmpty: "No files found.", folder: "Folder", module: "Module", file: "File",
    dependsOn: "Depends on", usedBy: "Used by", directDependencies: "Direct dependencies",
    importedBy: "Imported by", noDeps: "No internal dependencies detected.",
    noDependents: "No other analyzed files depend on this file.",
    graphNotIncluded: "This file is not in the graph overview. Its dependencies are still listed here.",
    unableRender: "The graph is too large to render. Browse files and their links in the explorer.",
    analysisError: "Analysis failed. Check the folder and try again.",
    sourceLabel: "Project files", languagePython: "Python", codeFiles: "files",
    fileType: "File", binaryFile: "Binary file",
  },
  es: {
    help: "Ayuda", about: "Acerca de", localAnalysis: "Análisis local",
    heroEyebrow: "HERRAMIENTA LOCAL · CÓDIGO ABIERTO",
    heroTitle: "Tus carpetas.<br><span>Explicadas.</span>",
    heroDescription: "Comprende la estructura de carpetas y archivos grandes. Importa una carpeta y explora el diagrama sin subir tus archivos.",
    importFolder: "Importar carpeta", privacy: "Tus archivos permanecen en tu dispositivo",
    previewCaption: "Estructura detectada · gráfico interactivo",
    featureExploreTitle: "Explora la estructura", featureExploreText: "Navega por las carpetas y archivos grandes.",
    featureGraphTitle: "Comprende el proyecto", featureGraphText: "Sigue las carpetas y sus archivos en un gráfico Mermaid.",
    featurePrivateTitle: "Mantén el control", featurePrivateText: "El análisis ocurre localmente.",
    supportedHint: "Todos los tipos de archivo · análisis local",
    backHome: "Inicio", projectReady: "PROYECTO LOCAL", changeFolder: "Cambiar carpeta",
    explorer: "Explorador", sourceFiles: "Archivos del proyecto", searchFiles: "Buscar archivo...",
    module: "Elemento",
    dependencyMap: "Mapa de estructura", graphHint: "Selecciona un elemento para verlo",
    recenter: "Centrar", dragHint: "Arrastra para mover", zoomHint: "Rueda para ampliar",
    inspector: "Inspector", moduleDetails: "Detalles del elemento seleccionado",
    selectFile: "Selecciona un archivo o carpeta.",
    aboutTitle: "Acerca de Dimple",
    aboutText: "Dimple ayuda a entender la estructura de carpetas voluminosas. El análisis se realiza localmente.",
    helpTitle: "Cómo usar Dimple", helpStep1: "Importa una carpeta.", helpStep2: "Inicia el análisis.",
    helpStep3: "Selecciona una carpeta o archivo.", helpStep4: "Arrastra y amplía el gráfico.",
    chooseProject: "Elige la carpeta que deseas analizar.", noFiles: "No se encontraron archivos.",
    importFailed: "No se pudo leer la carpeta.", analyze: "Analizando", preparing: "Preparando gráfico...",
    readyToAnalyze: "Carpeta lista", startAnalysis: "Iniciar análisis", fileCount: "archivos en la carpeta",
    detectedCount: "archivos para analizar", analyzedFiles: "archivos analizados",
    dependencyCount: "vínculos internos", noDependencies: "No se encontraron vínculos internos.",
    noGraphFiles: "No se pudo analizar ningún archivo.", graphLimit: "El gráfico muestra una vista limitada.",
    searchEmpty: "No se encontraron archivos.", folder: "Carpeta", module: "Elemento", file: "Archivo",
    dependsOn: "Depende de", usedBy: "Usado por", directDependencies: "Dependencias directas",
    importedBy: "Importado por", noDeps: "Sin dependencias internas.",
    noDependents: "Ningún archivo depende de este elemento.",
    unableRender: "El gráfico no pudo mostrarse.", analysisError: "El análisis falló.",
    sourceLabel: "Archivos del proyecto", codeFiles: "archivos", fileType: "Archivo", binaryFile: "Archivo binario",
  },
  ar: {
    help: "مساعدة", about: "حول", localAnalysis: "تحليل محلي",
    heroEyebrow: "أداة محلية · مفتوحة المصدر",
    heroTitle: "مجلداتك.<br><span>تم شرحها.</span>",
    heroDescription: "افهم بنية المجلدات والملفات الكبيرة. استورد مجلداً واستكشف المخطط دون رفع ملفاتك.",
    importFolder: "استيراد مجلد", privacy: "تبقى ملفاتك على جهازك",
    previewCaption: "البنية المكتشفة · مخطط تفاعلي",
    featureExploreTitle: "استكشف البنية", featureExploreText: "تصفح المجلدات والملفات الكبيرة.",
    featureGraphTitle: "افهم المشروع", featureGraphText: "اتبع المجلدات والملفات في مخطط Mermaid.",
    featurePrivateTitle: "حافظ على خصوصيتك", featurePrivateText: "يتم التحليل داخل متصفحك.",
    supportedHint: "جميع أنواع الملفات · تحليل محلي",
    backHome: "الرئيسية", projectReady: "مشروع محلي", changeFolder: "تغيير المجلد",
    explorer: "المستكشف", sourceFiles: "ملفات المشروع", searchFiles: "البحث عن ملف...",
    module: "عناصر",
    dependencyMap: "خريطة البنية", graphHint: "اختر عنصراً لعرضه",
    recenter: "إعادة التوسيط", dragHint: "اسحب للتحريك", zoomHint: "عجلة الفأرة للتكبير",
    inspector: "المعاين", moduleDetails: "تفاصيل العنصر المحدد",
    selectFile: "اختر ملفاً أو مجلداً.",
    aboutTitle: "حول Dimple",
    aboutText: "يساعد Dimple على فهم بنية المجلدات الكبيرة. تتم المعالجة محلياً.",
    helpTitle: "طريقة استخدام Dimple", helpStep1: "استورد مجلداً.", helpStep2: "ابدأ التحليل.",
    helpStep3: "اختر مجلداً أو ملفاً.", helpStep4: "اسحب المخطط وقم بتكبيره.",
    chooseProject: "اختر المجلد المراد تحليله.", noFiles: "لم يتم العثور على ملفات.",
    importFailed: "تعذر قراءة المجلد.", analyze: "جارٍ التحليل", preparing: "جارٍ إعداد المخطط...",
    readyToAnalyze: "المجلد جاهز", startAnalysis: "بدء التحليل", fileCount: "ملفات في المجلد",
    detectedCount: "ملفات للتحليل", analyzedFiles: "ملفات تم تحليلها",
    dependencyCount: "روابط داخلية", noDependencies: "لم يتم العثور على روابط داخلية.",
    noGraphFiles: "تعذر تحليل أي ملف.", graphLimit: "يعرض المخطط عرضاً محدوداً.",
    searchEmpty: "لم يتم العثور على ملفات.", folder: "مجلد", module: "عنصر", file: "ملف",
    dependsOn: "يعتمد على", usedBy: "مستخدم بواسطة", directDependencies: "اعتماديات مباشرة",
    importedBy: "تم استيراده بواسطة", noDeps: "لا توجد اعتماديات داخلية.",
    noDependents: "لا يوجد ملف يعتمد على هذا العنصر.",
    unableRender: "تعذر عرض المخطط.", analysisError: "فشل التحليل.",
    sourceLabel: "ملفات المشروع", codeFiles: "ملفات", fileType: "ملف", binaryFile: "ملف ثنائي",
  },
};

const LANGUAGE_BADGES = {
  ".py": ["PY", "python"],
  ".js": ["JS", "javascript"], ".jsx": ["JS", "javascript"],
  ".mjs": ["JS", "javascript"], ".cjs": ["JS", "javascript"],
  ".ts": ["TS", "typescript"], ".tsx": ["TS", "typescript"],
  ".mts": ["TS", "typescript"], ".cts": ["TS", "typescript"],
  ".html": ["HT", "html"], ".htm": ["HT", "html"],
  ".css": ["# ", "css"], ".scss": ["SC", "css"], ".sass": ["SC", "css"],
  ".json": ["{}", "json"], ".jsonc": ["{}", "json"],
  ".java": ["JV", "java"], ".go": ["GO", "go"], ".rs": ["RS", "rust"],
  ".c": ["C", "c"], ".h": ["H", "c"],
  ".fs": ["FS", "fsharp"], ".fsi": ["FS", "fsharp"], ".fsx": ["FS", "fsharp"],
  ".jl": ["JL", "julia"], ".nim": ["NM", "nim"], ".ps1": ["PS", "powershell"],
  ".psm1": ["PS", "powershell"], ".psd1": ["PS", "powershell"], ".r": ["R", "r"],
  ".sol": ["SOL", "solidity"], ".zig": ["ZG", "zig"],
  ".cc": ["C+", "cpp"], ".cpp": ["C+", "cpp"], ".cxx": ["C+", "cpp"],
  ".hh": ["H+", "cpp"], ".hpp": ["H+", "cpp"], ".hxx": ["H+", "cpp"],
  ".cs": ["C#", "csharp"], ".php": ["PH", "php"], ".rb": ["RB", "ruby"],
  ".swift": ["SW", "swift"], ".kt": ["KT", "kotlin"], ".kts": ["KT", "kotlin"],
  ".dart": ["DA", "dart"], ".scala": ["SC", "scala"], ".groovy": ["GR", "groovy"],
  ".ex": ["EX", "elixir"], ".exs": ["EX", "elixir"], ".erl": ["ER", "erlang"],
  ".hs": ["HS", "haskell"], ".lhs": ["HS", "haskell"], ".ml": ["ML", "ocaml"],
  ".mli": ["ML", "ocaml"], ".clj": ["CLJ", "clojure"], ".cljs": ["CLJS", "clojure"],
  ".cljc": ["CLJ", "clojure"], ".lua": ["LU", "lua"], ".pl": ["PL", "perl"],
  ".pm": ["PL", "perl"], ".sh": ["SH", "shell"], ".bash": ["SH", "shell"],
  ".zsh": ["SH", "shell"], ".fish": ["SH", "shell"], ".sql": ["SQL", "sql"],
  ".vue": ["VUE", "vue"], ".svelte": ["SV", "svelte"], ".astro": ["AST", "astro"],
  ".txt": ["TX", "text"], ".md": ["MD", "markdown"], ".mdx": ["MD", "markdown"],
  ".yml": ["YM", "yaml"], ".yaml": ["YM", "yaml"], ".toml": ["TM", "toml"],
  ".xml": ["XM", "xml"], ".svg": ["SV", "image"], ".png": ["IM", "image"],
  ".jpg": ["IM", "image"], ".jpeg": ["IM", "image"], ".gif": ["IM", "image"],
  ".webp": ["IM", "image"], ".ico": ["IM", "image"], ".pdf": ["PD", "document"],
  ".wav": ["AU", "audio"], ".mp3": ["AU", "audio"], ".ogg": ["AU", "audio"],
  ".mp4": ["VD", "video"], ".zip": ["ZIP", "archive"],
  ".csv": ["CSV", "csv"], ".tsv": ["TSV", "csv"], ".ini": ["INI", "config"],
  ".cfg": ["CFG", "config"], ".conf": ["CFG", "config"], ".properties": ["PR", "config"],
  ".lock": ["LK", "config"], ".log": ["LOG", "text"], ".env": ["ENV", "config"],
  ".graphql": ["GQL", "graphql"], ".gql": ["GQL", "graphql"], ".proto": ["PB", "proto"],
  ".tf": ["TF", "terraform"], ".hcl": ["HCL", "terraform"], ".make": ["MK", "config"],
  ".json5": ["{}", "json"], ".less": ["LE", "css"], ".dockerfile": ["DK", "docker"],
  ".ipynb": ["NB", "notebook"],
  ".ttf": ["TF", "font"], ".otf": ["OT", "font"], ".woff": ["WF", "font"],
  ".woff2": ["WF", "font"], ".eot": ["WF", "font"],
  ".webm": ["VD", "video"], ".mov": ["VD", "video"], ".avi": ["VD", "video"],
  ".7z": ["7Z", "archive"], ".rar": ["RAR", "archive"], ".tar": ["TAR", "archive"],
  ".gz": ["GZ", "archive"], ".bz2": ["BZ", "archive"], ".xz": ["XZ", "archive"],
  ".wasm": ["WA", "binary"], ".exe": ["EXE", "binary"], ".dll": ["DLL", "binary"],
  ".so": ["SO", "binary"], ".bin": ["BIN", "binary"], ".class": ["CLS", "binary"],
  ".jar": ["JAR", "archive"], ".db": ["DB", "binary"], ".sqlite": ["DB", "binary"],
  ".psd": ["PSD", "image"], ".sketch": ["SK", "design"], ".fig": ["FG", "design"],
  ".doc": ["DOC", "document"], ".docx": ["DOC", "document"], ".xls": ["XLS", "document"],
  ".xlsx": ["XLS", "document"], ".ppt": ["PPT", "document"], ".pptx": ["PPT", "document"],
};

const GRAPH_NODE_LIMIT = 260;
const GRAPH_EDGE_LIMIT = 850;
const FILE_TREE_LIMIT = 30000;
const ANALYSIS_FILE_LIMIT = 15000;
const IGNORED_TREE_DIRECTORIES = new Set([
  ".git", ".hg", ".svn", ".idea", ".vscode", ".venv", ".tox", ".cache",
  ".next", ".nuxt", ".turbo", ".pytest_cache", ".mypy_cache", "venv",
  "env", "node_modules", "bower_components", "site-packages", "vendor",
  "pods", "build", "dist", "coverage", "__pycache__", "target", "bin", "obj",
]);
const languageSelect = document.querySelector("#language-picker");
let currentLanguage = localStorage.getItem("dependency-explorer-language") || "fr";
let selectedFiles = [];
let projectFiles = [];
let projectName = "";
let analysisWorker = null;
let analyzedFiles = [];
let fileByPath = new Map();
let dependenciesByPath = new Map();
let dependentsByPath = new Map();
let selectedPath = null;
let panZoom = null;
let graphPaths = new Set();
let graphSvg = null;
let isAnalyzing = false;
let graphWasTrimmed = false;
let graphHasNoEdges = false;
let lastAnalysisStats = null;
let lastDependencyCount = 0;
let skippedFileByPath = new Map();
let analyzedPathSet = new Set();
let currentTheme = localStorage.getItem("dimple-theme") || "dark";

function initializeMermaidTheme(theme) {
  const light = theme === "light";
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    theme: "base",
    themeVariables: {
      darkMode: !light,
      background: light ? "#f4f6fb" : "#111721",
      primaryColor: light ? "#e7eaf7" : "#25233a",
      primaryTextColor: light ? "#1b2433" : "#edf1f8",
      primaryBorderColor: light ? "#6755a7" : "#a894ff",
      lineColor: light ? "#347d80" : "#62d6d0",
      secondaryColor: light ? "#dceeed" : "#1d3034",
      tertiaryColor: light ? "#e8e3f6" : "#27233b",
      textColor: light ? "#1b2433" : "#edf1f8",
      mainBkg: light ? "#e7eaf7" : "#25233a",
      nodeBorder: light ? "#6755a7" : "#a894ff",
      clusterBkg: light ? "#edf1f7" : "#171e2a",
      clusterBorder: light ? "#9aa4b5" : "#46516a",
      fontFamily: "Inter, Segoe UI, sans-serif",
    },
  });
}

function t(key) {
  return translations[currentLanguage][key] || translations.en[key] || key;
}

function formatModuleCount(count) {
  if (currentLanguage === "ar") return `${count.toLocaleString("ar")} عنصر`;
  if (currentLanguage === "es") return `${count.toLocaleString("es")} elemento${count === 1 ? "" : "s"}`;
  if (currentLanguage === "fr") return `${count.toLocaleString("fr")} ${count === 1 ? "élément" : "éléments"}`;
  return `${count.toLocaleString("en")} ${count === 1 ? "item" : "items"}`;
}

function setLanguage(language) {
  currentLanguage = translations[language] ? language : "fr";
  localStorage.setItem("dependency-explorer-language", currentLanguage);
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  languageSelect.value = currentLanguage;

  for (const element of document.querySelectorAll("[data-i18n]")) {
    const key = element.dataset.i18n;
    if (key === "heroTitle") element.innerHTML = t(key);
    else element.textContent = t(key);
  }
  for (const element of document.querySelectorAll("[data-i18n-placeholder]")) {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  }

  document.querySelector("#zoom-in").setAttribute("aria-label", currentLanguage === "fr" ? "Zoomer" : "Zoom in");
  document.querySelector("#zoom-out").setAttribute("aria-label", currentLanguage === "fr" ? "Dézoomer" : "Zoom out");
  document.querySelector("#zoom-in").title = currentLanguage === "fr" ? "Zoomer" : "Zoom in";
  document.querySelector("#zoom-out").title = currentLanguage === "fr" ? "Dézoomer" : "Zoom out";
  updateFolderSummary();
  if (analyzedFiles.length) {
    if (selectedPath) selectFile(selectedPath, false);
    updateAnalysisSummary();
    document.querySelector("#module-count").textContent = formatModuleCount(analyzedFiles.length);
    document.querySelector("#source-label").textContent = t("sourceLabel");
    const emptyResult = document.querySelector("#file-tree .no-results");
    if (emptyResult) emptyResult.textContent = t("searchEmpty");
    updateGraphNotice();
  }
}

function setTheme(theme) {
  currentTheme = theme === "light" ? "light" : "dark";
  localStorage.setItem("dimple-theme", currentTheme);
  document.documentElement.dataset.theme = currentTheme;
  const themeButton = document.querySelector("#theme-button");
  if (themeButton) {
    themeButton.textContent = currentTheme === "light" ? "☾" : "☀";
    themeButton.setAttribute("aria-label", currentTheme === "light"
      ? "Switch to dark theme"
      : "Switch to light theme");
  }
  initializeMermaidTheme(currentTheme);
  if (analyzedFiles.length) renderGraph();
}

function getExtension(path) {
  const basename = path.split("/").pop();
  if (basename.toLowerCase() === "dockerfile" || basename.toLowerCase().startsWith("dockerfile.")) return ".dockerfile";
  if (["makefile", "gnumakefile"].includes(basename.toLowerCase())) return ".make";
  if (["license", "notice"].includes(basename.toLowerCase())) return ".txt";
  const index = basename.lastIndexOf(".");
  return index < 0 ? "" : basename.slice(index).toLowerCase();
}

function getBadge(extension) {
  return LANGUAGE_BADGES[extension] || [
    extension.slice(1, 4).toUpperCase() || "FILE",
    extension ? "other" : "file",
  ];
}

function getFileType(path) {
  const extension = getExtension(path);
  const labels = {
    ".py": "Python", ".js": "JavaScript", ".jsx": "JavaScript", ".mjs": "JavaScript",
    ".cjs": "JavaScript", ".ts": "TypeScript", ".tsx": "TypeScript", ".java": "Java",
    ".go": "Go", ".rs": "Rust", ".swift": "Swift", ".kt": "Kotlin", ".kts": "Kotlin",
    ".dart": "Dart", ".scala": "Scala", ".groovy": "Groovy", ".ex": "Elixir",
    ".exs": "Elixir", ".erl": "Erlang", ".hs": "Haskell", ".lhs": "Haskell",
    ".ml": "OCaml", ".mli": "OCaml", ".clj": "Clojure", ".cljs": "ClojureScript",
    ".cljc": "Clojure", ".lua": "Lua", ".pl": "Perl", ".pm": "Perl",
    ".sh": "Shell", ".bash": "Shell", ".zsh": "Shell", ".fish": "Shell",
    ".fs": "F#", ".fsi": "F#", ".fsx": "F#", ".jl": "Julia", ".nim": "Nim",
    ".ps1": "PowerShell", ".psm1": "PowerShell", ".psd1": "PowerShell",
    ".r": "R", ".sol": "Solidity", ".zig": "Zig",
    ".c": "C", ".h": "C/C++", ".cc": "C++", ".cpp": "C++", ".cxx": "C++",
    ".hh": "C++", ".hpp": "C++", ".hxx": "C++", ".cs": "C#", ".php": "PHP",
    ".rb": "Ruby", ".html": "HTML", ".htm": "HTML", ".css": "CSS",
    ".scss": "SCSS", ".sass": "Sass", ".less": "Less", ".json": "JSON",
    ".jsonc": "JSONC", ".json5": "JSON5", ".yaml": "YAML", ".yml": "YAML",
    ".toml": "TOML", ".xml": "XML", ".svg": "SVG", ".md": "Markdown",
    ".mdx": "MDX", ".txt": "Text", ".ipynb": "Jupyter Notebook",
    ".dockerfile": "Dockerfile", ".csv": "CSV", ".tsv": "TSV",
    ".ini": "INI", ".cfg": "Configuration", ".conf": "Configuration",
    ".properties": "Properties", ".lock": "Lock file", ".log": "Log",
    ".env": "Environment", ".graphql": "GraphQL", ".gql": "GraphQL",
    ".proto": "Protocol Buffers", ".tf": "Terraform", ".hcl": "HCL",
    ".make": "Makefile", ".png": "PNG image", ".jpg": "JPEG image",
    ".jpeg": "JPEG image", ".gif": "GIF image", ".webp": "WebP image",
    ".ico": "Icon", ".pdf": "PDF document", ".wav": "WAV audio",
    ".mp3": "MP3 audio", ".ogg": "OGG audio", ".mp4": "MP4 video",
    ".webm": "WebM video", ".zip": "ZIP archive", ".7z": "7-Zip archive",
    ".rar": "RAR archive", ".tar": "TAR archive", ".gz": "GZip archive",
    ".wasm": "WebAssembly", ".exe": "Executable", ".dll": "Dynamic library",
    ".so": "Shared library", ".bin": "Binary file", ".class": "Java bytecode",
    ".jar": "Java archive", ".db": "Database", ".sqlite": "SQLite database",
    ".ttf": "Font", ".otf": "Font", ".woff": "Font", ".woff2": "Font",
    ".eot": "Font", ".psd": "Photoshop document", ".sketch": "Sketch document",
    ".fig": "Figma file", ".doc": "Word document", ".docx": "Word document",
    ".xls": "Excel workbook", ".xlsx": "Excel workbook", ".ppt": "PowerPoint",
    ".pptx": "PowerPoint",
  };
  return labels[extension] || (extension ? `${extension.slice(1).toUpperCase()} file` : t("fileType"));
}

function getFolderName(file) {
  const relative = file.webkitRelativePath || file.name;
  const firstSeparator = relative.indexOf("/");
  return firstSeparator < 0 ? "project" : relative.slice(0, firstSeparator);
}

function getSourceCandidates(files) {
  return files.filter((file) => {
    const path = file.webkitRelativePath || file.name;
    return !path.split(/[\\/]/).some((part) =>
      IGNORED_TREE_DIRECTORIES.has(part.toLowerCase()),
    );
  });
}

function updateFolderSummary() {
  const eligibleCount = getSourceCandidates(selectedFiles).length;
  document.querySelector("#project-name").textContent = projectName || "project";
  document.querySelector("#project-summary").textContent =
    `${selectedFiles.length.toLocaleString()} ${t("fileCount")} · ${eligibleCount.toLocaleString()} ${t("detectedCount")}`;
  document.querySelector("#result-title").textContent = t("readyToAnalyze");
  document.querySelector("#result-description").textContent =
    `${eligibleCount.toLocaleString()} ${t("detectedCount")}. ${t("privacy")}.`;
  document.querySelector("#start-analysis").disabled = isAnalyzing;
}

function showFolder(fileList) {
  const files = [...fileList];
  if (!files.length) return;

  selectedFiles = files;
  projectFiles = [];
  projectName = getFolderName(files[0]);
  analyzedFiles = [];
  selectedPath = null;
  document.querySelector("#home-screen").hidden = true;
  document.querySelector("#project-screen").hidden = false;
  document.querySelector("#module-count").hidden = true;
  document.querySelector("#analysis-results").hidden = false;
  document.querySelector("#analysis-workspace").hidden = true;
  document.querySelector("#analysis-progress").hidden = true;
  document.querySelector("#analysis-error").hidden = true;
  document.querySelector("#import-error").hidden = true;
  document.querySelector("#graph-message").hidden = true;
  document.querySelector("#file-search").value = "";
  updateFolderSummary();
  document.querySelector("#project-name").focus?.();
}

function setScreenHome() {
  if (isAnalyzing) return;
  document.querySelector("#project-screen").hidden = true;
  document.querySelector("#home-screen").hidden = false;
  document.querySelector("#module-count").hidden = true;
  document.querySelector("#folder-input").value = "";
}

document.querySelector("#import-button").addEventListener("click", () => {
  document.querySelector("#import-error").hidden = true;
  const input = document.querySelector("#folder-input");
  input.value = "";
  input.click();
});
document.querySelector("#folder-input").addEventListener("change", (event) => {
  if (event.target.files?.length) showFolder(event.target.files);
});
document.querySelector("#back-home").addEventListener("click", setScreenHome);
document.querySelector("#brand-home").addEventListener("click", (event) => {
  event.preventDefault();
  setScreenHome();
});
languageSelect.addEventListener("change", () => setLanguage(languageSelect.value));
document.querySelector("#theme-button").addEventListener("click", () => {
  setTheme(currentTheme === "light" ? "dark" : "light");
});

document.querySelector("#help-button").addEventListener("click", () => {
  document.querySelector("#help-dialog").showModal();
});
document.querySelector("#about-button").addEventListener("click", () => {
  document.querySelector("#info-dialog").showModal();
});
for (const dialog of document.querySelectorAll("dialog")) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function renderTreeItem(item) {
  const listItem = document.createElement("li");
  listItem.dataset.path = item.path.toLowerCase();

  if (item.children) {
    const button = document.createElement("button");
    button.className = "tree-row tree-folder";
    button.type = "button";
    button.setAttribute("aria-expanded", "true");

    const chevron = document.createElement("span");
    chevron.className = "chevron";
    chevron.textContent = "▾";
    const folderIcon = document.createElement("span");
    folderIcon.className = "folder-icon";
    folderIcon.textContent = "▱";
    const name = document.createElement("span");
    name.className = "file-name";
    name.textContent = item.name;
    button.append(chevron, folderIcon, name);

    const children = document.createElement("ul");
    children.className = "tree-children";
    for (const child of item.children.values()) children.append(renderTreeItem(child));
    listItem.append(button, children);
    return listItem;
  }

  const button = document.createElement("button");
  button.className = "tree-row tree-file";
  button.type = "button";
  button.dataset.path = item.path;
  button.setAttribute("aria-current", "false");

  const icon = document.createElement("span");
  icon.className = `file-icon file-icon-${getBadge(item.extension)[1]}`;
  icon.textContent = getBadge(item.extension)[0];
  icon.title = item.language;
  const name = document.createElement("span");
  name.className = "file-name";
  name.textContent = item.name;
  name.title = item.path;
  button.append(icon, name);
  listItem.append(button);
  return listItem;
}

function renderFileTree() {
  const root = { name: projectName, path: projectName, children: new Map() };
  for (const file of projectFiles) {
    const parts = file.path.split("/").slice(1);
    let parent = root;
    let currentPath = parts.length ? file.path.split("/")[0] : projectName;
    for (const [index, part] of parts.entries()) {
      currentPath += `/${part}`;
      const isFile = index === parts.length - 1;
      if (!parent.children.has(part)) {
        parent.children.set(part, isFile
          ? {
            name: part,
            path: file.path,
            extension: file.extension,
            language: fileByPath.get(file.path)?.language || "File",
          }
          : { name: part, path: currentPath, children: new Map() });
      }
      parent = parent.children.get(part);
    }
  }

  const tree = document.querySelector("#file-tree");
  tree.replaceChildren();
  const rootItem = renderTreeItem(root);
  const rootButton = rootItem.querySelector(":scope > .tree-folder");
  rootButton.querySelector(".folder-icon").textContent = "▰";
  rootButton.setAttribute("aria-expanded", "true");
  tree.append(rootItem);

  const noResults = document.createElement("li");
  noResults.className = "no-results";
  noResults.textContent = t("searchEmpty");
  noResults.hidden = true;
  tree.append(noResults);

  for (const button of tree.querySelectorAll(".tree-file")) {
    const file = fileByPath.get(button.dataset.path);
    const [badge, badgeClass] = getBadge(file.extension);
    const icon = button.querySelector(".file-icon");
    icon.textContent = badge;
    icon.className = `file-icon file-icon-${badgeClass}`;
    icon.title = file.language;
  }
  document.querySelector("#source-label").textContent = t("sourceLabel");
  document.querySelector("#source-count").textContent = `${projectFiles.length.toLocaleString()} ${t("codeFiles")}`;
}

function filterTreeItem(listItem, query) {
  if (listItem.querySelector(":scope > .tree-file")) {
    const path = listItem.querySelector(":scope > .tree-file").dataset.path.toLowerCase();
    const matches = path.includes(query);
    listItem.hidden = !matches;
    return matches;
  }
  const children = listItem.querySelector(":scope > .tree-children");
  if (!children) return false;
  let hasVisibleChild = false;
  for (const child of children.children) {
    hasVisibleChild = filterTreeItem(child, query) || hasVisibleChild;
  }
  const isRoot = listItem.parentElement.id === "file-tree";
  listItem.hidden = !isRoot && !hasVisibleChild;
  if (hasVisibleChild && query) {
    listItem.querySelector(":scope > .tree-folder").setAttribute("aria-expanded", "true");
    children.hidden = false;
  }
  return hasVisibleChild;
}

document.querySelector("#file-tree").addEventListener("click", (event) => {
  const fileButton = event.target.closest(".tree-file");
  if (fileButton) {
    selectFile(fileButton.dataset.path);
    return;
  }
  const folderButton = event.target.closest(".tree-folder");
  if (folderButton) {
    const expanded = folderButton.getAttribute("aria-expanded") === "true";
    folderButton.setAttribute("aria-expanded", String(!expanded));
    folderButton.nextElementSibling.hidden = expanded;
  }
});

document.querySelector("#file-search").addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  const tree = document.querySelector("#file-tree");
  const root = tree.querySelector(":scope > li");
  if (!root) return;
  filterTreeItem(root, query);
  const visibleFiles = tree.querySelectorAll("li[data-path]:not([hidden]) > .tree-file").length;
  tree.querySelector(".no-results").hidden = !query || visibleFiles > 0;
});

function relationSection(title, paths, emptyText) {
  const section = document.createElement("section");
  section.className = "relation-section";
  const heading = document.createElement("h3");
  heading.className = "relation-heading";
  heading.textContent = title;
  const count = document.createElement("span");
  count.textContent = paths.length.toLocaleString();
  heading.append(count);

  const list = document.createElement("div");
  list.className = "relation-list";
  if (!paths.length) {
    const empty = document.createElement("p");
    empty.className = "no-relations";
    empty.textContent = emptyText;
    list.append(empty);
  } else {
    for (const path of paths) {
      const file = fileByPath.get(path);
      if (!file) continue;
      const button = document.createElement("button");
      button.className = "relation-link";
      button.type = "button";
      button.dataset.path = path;
      const icon = document.createElement("span");
      icon.className = `file-icon file-icon-${getBadge(file.extension)[1]}`;
      icon.textContent = getBadge(file.extension)[0];
      icon.title = file.language;
      const code = document.createElement("code");
      code.textContent = path;
      button.append(icon, code);
      list.append(button);
    }
  }
  section.append(heading, list);
  return section;
}

function renderDetails(path) {
  const file = fileByPath.get(path);
  const dependencies = dependenciesByPath.get(path) || [];
  const dependents = dependentsByPath.get(path) || [];
  const skippedFile = skippedFileByPath.get(path);
  const details = document.querySelector("#file-details");
  const card = document.createElement("div");
  card.className = "selected-file-card";

  const type = document.createElement("span");
  type.className = "selected-file-type";
  type.textContent = `${getBadge(file.extension)[0]} · ${file.language}`;
  card.append(type);
  if (!analyzedPathSet.has(path)) {
    const status = document.createElement("span");
    status.className = "file-analysis-status";
    const statusKeys = {
      large: "skippedAsLarge",
      binary: "skippedAsBinary",
      unreadable: "skippedAsUnreadable",
      limit: "skippedAsLimit",
    };
    status.textContent = t(statusKeys[skippedFile?.reason] || "fileType");
    card.append(status);
  }
  const code = document.createElement("code");
  code.className = "selected-file-path";
  code.textContent = path;
  card.append(code);

  const counts = document.createElement("div");
  counts.className = "relation-counts";
  for (const [value, label] of [
    [dependencies.length, t("directDependencies")],
    [dependents.length, t("importedBy")],
  ]) {
    const count = document.createElement("div");
    count.className = "relation-count";
    const strong = document.createElement("strong");
    strong.textContent = value.toLocaleString();
    const caption = document.createElement("span");
    caption.textContent = label;
    count.append(strong, caption);
    counts.append(count);
  }

  const sections = [
    relationSection(t("dependsOn"), dependencies, t("noDeps")),
    relationSection(t("usedBy"), dependents, t("noDependents")),
  ];
  details.replaceChildren(card, counts, ...sections);

  if (!graphPaths.has(path)) {
    const notice = document.createElement("p");
    notice.className = "no-relations";
    notice.style.marginTop = "12px";
    notice.textContent = t("graphNotIncluded");
    details.append(notice);
  }
}

function selectFile(path, updateTree = true) {
  if (!fileByPath.has(path)) return;
  selectedPath = path;
  if (updateTree) {
    for (const button of document.querySelectorAll("#file-tree .tree-file")) {
      button.setAttribute("aria-current", String(button.dataset.path === path));
    }
  }
  renderDetails(path);
  updateGraphSelection();
}

document.querySelector("#file-details").addEventListener("click", (event) => {
  const link = event.target.closest(".relation-link");
  if (link) selectFile(link.dataset.path);
});

function updateGraphSelection() {
  if (!graphSvg || !selectedPath) return;
  const related = new Set([
    ...(dependenciesByPath.get(selectedPath) || []),
    ...(dependentsByPath.get(selectedPath) || []),
  ]);
  const shouldDimUnrelated = related.size > 0;
  for (const group of graphSvg.querySelectorAll("g.node")) {
    const path = group.dataset.path;
    const isSelected = path === selectedPath;
    const isRelated = related.has(path);
    group.classList.toggle("is-selected", isSelected);
    group.classList.toggle("is-related", isRelated);
    group.classList.toggle("is-dimmed", shouldDimUnrelated && !isSelected && !isRelated);
    group.setAttribute("aria-pressed", String(isSelected));
  }
}

function escapeMermaidLabel(label) {
  return label
    .replace(/&/g, "#amp;")
    .replace(/"/g, "#quot;")
    .replace(/</g, "#lt;")
    .replace(/>/g, "#gt;")
    .replace(/\n/g, " ");
}

function getGraphFiles() {
  const degree = new Map(analyzedFiles.map((file) => [
    file.path,
    (dependenciesByPath.get(file.path)?.length || 0)
      + (dependentsByPath.get(file.path)?.length || 0),
  ]));
  const connectedFiles = analyzedFiles.filter((file) => degree.get(file.path) > 0);
  const candidates = connectedFiles.length ? connectedFiles : analyzedFiles;
  const ranked = [...candidates].sort((a, b) =>
    (degree.get(b.path) - degree.get(a.path)) || a.path.localeCompare(b.path),
  );
  const graphFiles = ranked.slice(0, GRAPH_NODE_LIMIT);
  const paths = new Set(graphFiles.map((file) => file.path));
  const edges = [];
  for (const file of graphFiles) {
    for (const target of dependenciesByPath.get(file.path) || []) {
      if (paths.has(target)) edges.push([file.path, target]);
    }
  }
  const trimmedEdges = edges.slice(0, GRAPH_EDGE_LIMIT);
  return {
    graphFiles,
    paths,
    edges: trimmedEdges,
    trimmed: analyzedFiles.length > graphFiles.length || edges.length > trimmedEdges.length,
  };
}

async function renderGraph() {
  const container = document.querySelector("#dependency-diagram");
  const graphMessage = document.querySelector("#graph-message");
  const notice = document.querySelector("#graph-limit-notice");
  graphMessage.hidden = true;
  notice.hidden = true;
  graphSvg = null;
  if (panZoom) {
    panZoom.destroy();
    panZoom = null;
  }
  container.replaceChildren();

  if (!analyzedFiles.length) {
    graphMessage.textContent = t("noGraphFiles");
    graphMessage.hidden = false;
    graphPaths = new Set();
    return;
  }

  const { graphFiles, paths, edges, trimmed } = getGraphFiles();
  const structureFiles = projectFiles.slice(0, GRAPH_NODE_LIMIT).map((file) => ({
    path: file.path,
    extension: file.extension,
  }));
  const renderFilesByPath = new Map(structureFiles.map((file) => [file.path, file]));
  for (const file of graphFiles) renderFilesByPath.set(file.path, file);
  const renderFiles = [...renderFilesByPath.values()];
  graphPaths = new Set(renderFiles.map((file) => file.path));
  graphWasTrimmed = trimmed || projectFiles.length > GRAPH_NODE_LIMIT;
  graphHasNoEdges = edges.length === 0;
  if (!edges.length) {
    notice.textContent = t("noDependencies");
    notice.hidden = false;
  }

  const idByPath = new Map(renderFiles.map((file, index) => [file.path, `node${index}`]));
  const lines = ["flowchart TD"];
  const rootId = "root";
  lines.push(`  ${rootId}["${escapeMermaidLabel(projectName || t("folder"))}"]`);

  const directoryIds = new Map();
  const structureEdges = new Set();
  let nextDirectoryId = 0;
  for (const file of renderFiles) {
    const segments = file.path.split("/").slice(1);
    if (!segments.length) continue;
    let parentId = rootId;
    let directoryPath = "";
    for (const segment of segments.slice(0, -1)) {
      directoryPath = directoryPath ? `${directoryPath}/${segment}` : segment;
      if (!directoryIds.has(directoryPath)) {
        const directoryId = `folder${nextDirectoryId++}`;
        directoryIds.set(directoryPath, directoryId);
        lines.push(`  ${directoryId}["${escapeMermaidLabel(segment)}"]`);
        structureEdges.add(`${parentId} --> ${directoryId}`);
      }
      parentId = directoryIds.get(directoryPath);
    }

    const nodeId = idByPath.get(file.path);
    lines.push(`  ${nodeId}["${escapeMermaidLabel(segments.at(-1))}"]`);
    structureEdges.add(`${parentId} --> ${nodeId}`);
  }
  lines.push(...structureEdges);

  for (const [from, to] of edges) {
    if (idByPath.has(from) && idByPath.has(to)) {
      lines.push(`  ${idByPath.get(from)} -.-> ${idByPath.get(to)}`);
    }
  }
  lines.push("  classDef directory fill:#1d3034,stroke:#62d6d0,color:#edf1f8");
  lines.push(`  class ${rootId} directory`);
  if (directoryIds.size) {
    lines.push(`  class ${[...directoryIds.values()].join(",")} directory`);
  }

  try {
    const { svg } = await mermaid.render(`dependency-graph-${Date.now()}`, lines.join("\n"));
    container.innerHTML = svg;
    graphSvg = container.querySelector("svg");
    for (const group of graphSvg.querySelectorAll("g.node")) {
      const idMatch = group.id.match(/flowchart-node(\d+)-/);
      if (!idMatch) continue;
      const file = graphFiles[Number(idMatch[1])];
      if (!file) continue;
      group.dataset.path = file.path;
      group.tabIndex = 0;
      group.setAttribute("role", "button");
      group.setAttribute("aria-label", file.path);
    }

    graphSvg.addEventListener("click", (event) => {
      const group = event.target.closest("g.node");
      if (group?.dataset.path) selectFile(group.dataset.path);
    });
    graphSvg.addEventListener("keydown", (event) => {
      const group = event.target.closest("g.node");
      if (group?.dataset.path && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        selectFile(group.dataset.path);
      }
    });

    if (typeof window.svgPanZoom !== "function") {
      throw new Error("SVG pan and zoom library could not be loaded.");
    }
    panZoom = window.svgPanZoom(graphSvg, {
      controlIconsEnabled: false,
      fit: true,
      center: true,
      minZoom: 0.15,
      maxZoom: 8,
      zoomScaleSensitivity: 0.25,
    });
    document.querySelector("#zoom-in").onclick = () => panZoom.zoomIn();
    document.querySelector("#zoom-out").onclick = () => panZoom.zoomOut();
    document.querySelector("#reset").onclick = () => {
      panZoom.resetZoom();
      panZoom.fit();
      panZoom.center();
    };
    graphMessage.hidden = true;
    updateGraphNotice();
    updateGraphSelection();
  } catch (error) {
    console.error("Could not render dependency graph:", error);
    graphMessage.textContent = t("unableRender");
    graphMessage.hidden = false;
  }
}

function updateGraphNotice() {
  const notice = document.querySelector("#graph-limit-notice");
  if (!notice) return;
  if (graphWasTrimmed) {
    notice.textContent = graphHasNoEdges
      ? `${t("noDependencies")} ${t("graphLimit")}`
      : t("graphLimit");
    notice.hidden = false;
  } else if (graphHasNoEdges && analyzedFiles.length) {
    notice.textContent = t("noDependencies");
    notice.hidden = false;
  } else {
    notice.hidden = true;
  }
}

window.addEventListener("resize", () => {
  if (!panZoom) return;
  panZoom.resize();
  panZoom.fit();
  panZoom.center();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement?.id !== "file-search"
    && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    document.querySelector("#file-search").focus();
  }
});

function showAnalysisError(message) {
  const error = document.querySelector("#analysis-error");
  error.textContent = message;
  error.hidden = false;
}

function updateAnalysisSummary() {
  if (!lastAnalysisStats) return;
  const summaryParts = [
    `${lastAnalysisStats.analyzed.toLocaleString()} ${t("analyzedFiles")}`,
    `${lastDependencyCount.toLocaleString()} ${t("dependencyCount")}`,
  ];
  if (lastAnalysisStats.skippedLarge) {
    summaryParts.push(`${lastAnalysisStats.skippedLarge.toLocaleString()} ${t("skippedLarge")}`);
  }
  if (lastAnalysisStats.skippedLimit) {
    summaryParts.push(`${lastAnalysisStats.skippedLimit.toLocaleString()} ${t("skippedLimit")}`);
  }
  if (lastAnalysisStats.skippedUnreadable) {
    summaryParts.push(`${lastAnalysisStats.skippedUnreadable.toLocaleString()} ${t("skippedUnreadable")}`);
  }
  if (lastAnalysisStats.skippedBinary) {
    summaryParts.push(`${lastAnalysisStats.skippedBinary.toLocaleString()} ${t("skippedBinary")}`);
  }
  const treeEligibleFiles = selectedFiles.filter((file) =>
    !(file.webkitRelativePath || file.name).split(/[\\/]/).some((part) =>
      IGNORED_TREE_DIRECTORIES.has(part.toLowerCase()),
    ),
  ).length;
  const omittedFiles = Math.max(0, treeEligibleFiles - FILE_TREE_LIMIT);
  if (omittedFiles) {
    summaryParts.push(`${omittedFiles.toLocaleString()} ${t("filesOmittedFromTree")}`);
  }
  document.querySelector("#project-summary").textContent = summaryParts.join(" · ");
}

async function finishAnalysis(files, stats) {
  analyzedFiles = files.sort((a, b) => a.path.localeCompare(b.path));
  analyzedPathSet = new Set(analyzedFiles.map((file) => file.path));
  skippedFileByPath = new Map(
    stats.skippedFiles.map((file) => [file.path, file]),
  );
  projectFiles = [];
  for (const file of selectedFiles) {
    const path = (file.webkitRelativePath || file.name).replace(/\\/g, "/");
    if (path.split("/").some((part) =>
      IGNORED_TREE_DIRECTORIES.has(part.toLowerCase()),
    )) continue;
    if (projectFiles.length < FILE_TREE_LIMIT) {
      projectFiles.push({ path, extension: getExtension(path) });
    }
  }
  fileByPath = new Map(projectFiles.map((file) => [file.path, {
    ...file,
    language: getFileType(file.path),
  }]));
  for (const file of analyzedFiles) fileByPath.set(file.path, file);
  const analysisLimitedPaths = new Set(
    getSourceCandidates(selectedFiles).slice(ANALYSIS_FILE_LIMIT).map((file) =>
      (file.webkitRelativePath || file.name).replace(/\\/g, "/"),
    ),
  );
  for (const path of analysisLimitedPaths) {
    if (!skippedFileByPath.has(path)) skippedFileByPath.set(path, { path, reason: "limit" });
  }
  dependenciesByPath = new Map(projectFiles.map((file) => [file.path, []]));
  for (const file of analyzedFiles) dependenciesByPath.set(file.path, file.dependencies);
  dependentsByPath = new Map(projectFiles.map((file) => [file.path, []]));
  for (const file of analyzedFiles) {
    for (const dependency of file.dependencies) {
      dependentsByPath.get(dependency)?.push(file.path);
    }
  }

  document.querySelector("#analysis-results").hidden = true;
  document.querySelector("#analysis-workspace").hidden = false;
  lastAnalysisStats = stats;
  lastDependencyCount = analyzedFiles.reduce((sum, file) => sum + file.dependencies.length, 0);
  updateAnalysisSummary();
  document.querySelector("#source-count").textContent = `${projectFiles.length.toLocaleString()} ${t("codeFiles")}`;
  document.querySelector("#module-count").textContent = formatModuleCount(analyzedFiles.length);
  document.querySelector("#module-count").hidden = false;
  renderFileTree();
  const emptySelection = document.createElement("div");
  emptySelection.className = "empty-selection";
  const emptyIcon = document.createElement("span");
  emptyIcon.className = "empty-icon";
  emptyIcon.setAttribute("aria-hidden", "true");
  emptyIcon.textContent = "◇";
  const prompt = document.createElement("p");
  prompt.textContent = t("selectFile");
  emptySelection.append(emptyIcon, prompt);
  document.querySelector("#file-details").replaceChildren(emptySelection);
  document.querySelector("#graph-limit-notice").hidden = true;
  await renderGraph();
  document.querySelector("#analysis-progress").hidden = true;
  isAnalyzing = false;
  document.querySelector("#change-folder").disabled = false;
  if (analyzedFiles.length) selectFile(analyzedFiles[0].path);
}

function startAnalysis() {
  const eligibleFiles = getSourceCandidates(selectedFiles);
  if (!eligibleFiles.length) {
    showAnalysisError(t("noFiles"));
    return;
  }
  const candidates = eligibleFiles.slice(0, ANALYSIS_FILE_LIMIT);
  if (analysisWorker) analysisWorker.terminate();
  isAnalyzing = true;
  document.querySelector("#analysis-error").hidden = true;
  document.querySelector("#analysis-results").hidden = true;
  document.querySelector("#analysis-workspace").hidden = true;
  document.querySelector("#analysis-progress").hidden = false;
  document.querySelector("#progress-message").textContent = t("analyze");
  document.querySelector("#progress-value").textContent = "0%";
  document.querySelector("#progress-bar").style.width = "0%";
  document.querySelector("#change-folder").disabled = true;

  try {
    analysisWorker = new Worker(new URL("./dependency-analyzer.worker.js?v=7", import.meta.url));
    analysisWorker.onmessage = (event) => {
      const message = event.data;
      if (message.type === "progress") {
        const percentage = message.total
          ? Math.round((message.completed / message.total) * 90)
          : 90;
        document.querySelector("#progress-message").textContent = `${t("analyze")} · ${message.completed.toLocaleString()} / ${message.total.toLocaleString()}`;
        document.querySelector("#progress-value").textContent = `${percentage}%`;
        document.querySelector("#progress-bar").style.width = `${percentage}%`;
      } else if (message.type === "complete") {
        document.querySelector("#progress-message").textContent = t("preparing");
        document.querySelector("#progress-value").textContent = "95%";
        document.querySelector("#progress-bar").style.width = "95%";
        analysisWorker.terminate();
        analysisWorker = null;
        finishAnalysis(message.files, message.stats).catch((error) => {
          console.error("Could not finish dependency analysis:", error);
          isAnalyzing = false;
          document.querySelector("#change-folder").disabled = false;
          document.querySelector("#analysis-progress").hidden = true;
          showAnalysisError(`${t("analysisError")} ${error instanceof Error ? error.message : String(error)}`);
        });
      } else if (message.type === "error") {
        analysisWorker.terminate();
        analysisWorker = null;
        isAnalyzing = false;
        document.querySelector("#change-folder").disabled = false;
        document.querySelector("#analysis-progress").hidden = true;
        showAnalysisError(`${t("analysisError")} ${message.message}`);
      }
    };
    analysisWorker.onerror = (event) => {
      console.error("Dependency analysis worker failed:", event.message);
      analysisWorker?.terminate();
      analysisWorker = null;
      isAnalyzing = false;
      document.querySelector("#change-folder").disabled = false;
      document.querySelector("#analysis-progress").hidden = true;
      const details = event.message || [event.filename, event.lineno].filter(Boolean).join(":");
      showAnalysisError(details ? `${t("analysisError")} (${details})` : t("analysisError"));
    };
    analysisWorker.postMessage({
      type: "analyze",
      files: candidates.map((file) => ({
        file,
        path: (file.webkitRelativePath || file.name).replace(/\\/g, "/"),
      })),
      discoveredFiles: eligibleFiles.length,
    });
  } catch (error) {
    console.error("Could not start dependency analysis:", error);
    isAnalyzing = false;
    document.querySelector("#change-folder").disabled = false;
    document.querySelector("#analysis-progress").hidden = true;
    showAnalysisError(`${t("analysisError")} ${error instanceof Error ? error.message : String(error)}`);
  }
}

document.querySelector("#start-analysis").addEventListener("click", startAnalysis);
document.querySelector("#change-folder").addEventListener("click", () => {
  if (!isAnalyzing) {
    const input = document.querySelector("#folder-input");
    input.value = "";
    input.click();
  }
});
document.querySelector("#graph-message").setAttribute("aria-live", "polite");
document.querySelector("#analysis-progress").setAttribute("aria-live", "polite");
document.querySelector("#graph-limit-notice")?.setAttribute("aria-live", "polite");
setTheme(currentTheme);
setLanguage(currentLanguage);
