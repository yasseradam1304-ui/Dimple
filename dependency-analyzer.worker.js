const LANGUAGE_BY_EXTENSION = {
  ".py": "Python",
  ".js": "JavaScript",
  ".jsx": "JavaScript",
  ".mjs": "JavaScript",
  ".cjs": "JavaScript",
  ".ts": "TypeScript",
  ".tsx": "TypeScript",
  ".mts": "TypeScript",
  ".cts": "TypeScript",
  ".java": "Java",
  ".go": "Go",
  ".rs": "Rust",
  ".swift": "Swift",
  ".kt": "Kotlin",
  ".kts": "Kotlin",
  ".dart": "Dart",
  ".scala": "Scala",
  ".groovy": "Groovy",
  ".ex": "Elixir",
  ".exs": "Elixir",
  ".erl": "Erlang",
  ".hs": "Haskell",
  ".lhs": "Haskell",
  ".ml": "OCaml",
  ".mli": "OCaml",
  ".clj": "Clojure",
  ".cljs": "ClojureScript",
  ".cljc": "Clojure",
  ".lua": "Lua",
  ".pl": "Perl",
  ".pm": "Perl",
  ".sh": "Shell",
  ".bash": "Shell",
  ".zsh": "Shell",
  ".fish": "Shell",
  ".sql": "SQL",
  ".vue": "Vue",
  ".svelte": "Svelte",
  ".astro": "Astro",
  ".html": "HTML",
  ".htm": "HTML",
  ".css": "CSS",
  ".scss": "SCSS",
  ".sass": "Sass",
  ".less": "Less",
  ".json": "JSON",
  ".jsonc": "JSONC",
  ".json5": "JSON5",
  ".yaml": "YAML",
  ".yml": "YAML",
  ".toml": "TOML",
  ".xml": "XML",
  ".svg": "SVG",
  ".md": "Markdown",
  ".mdx": "MDX",
  ".txt": "Text",
  ".ipynb": "Jupyter Notebook",
  ".dockerfile": "Dockerfile",
  ".csv": "CSV",
  ".tsv": "TSV",
  ".ini": "INI",
  ".cfg": "Configuration",
  ".conf": "Configuration",
  ".properties": "Properties",
  ".lock": "Lock file",
  ".log": "Log",
  ".env": "Environment",
  ".graphql": "GraphQL",
  ".gql": "GraphQL",
  ".proto": "Protocol Buffers",
  ".tf": "Terraform",
  ".hcl": "HCL",
  ".make": "Makefile",
  ".c": "C",
  ".h": "C/C++",
  ".cc": "C++",
  ".cpp": "C++",
  ".cxx": "C++",
  ".hh": "C++",
  ".hpp": "C++",
  ".hxx": "C++",
  ".cs": "C#",
  ".php": "PHP",
  ".rb": "Ruby",
  ".fs": "F#",
  ".fsi": "F#",
  ".fsx": "F#",
  ".jl": "Julia",
  ".nim": "Nim",
  ".ps1": "PowerShell",
  ".psm1": "PowerShell",
  ".psd1": "PowerShell",
  ".r": "R",
  ".sol": "Solidity",
  ".zig": "Zig",
};

const IGNORED_DIRECTORIES = new Set([
  ".git",
  ".hg",
  ".svn",
  ".idea",
  ".vscode",
  ".venv",
  ".tox",
  ".cache",
  ".next",
  ".nuxt",
  ".turbo",
  ".pytest_cache",
  ".mypy_cache",
  "venv",
  "env",
  "node_modules",
  "bower_components",
  "site-packages",
  "vendor",
  "pods",
  "build",
  "dist",
  "coverage",
  "__pycache__",
  "target",
  "bin",
  "obj",
]);
const MAX_FILE_BYTES = 2 * 1024 * 1024;
const MAX_TOTAL_BYTES = 512 * 1024 * 1024;
const MAX_SOURCE_FILES = 15000;
const PROGRESS_BATCH_SIZE = 30;
const CODE_EXTENSIONS = new Set([
  ".py", ".js", ".jsx", ".mjs", ".cjs", ".ts", ".tsx", ".mts", ".cts",
  ".java", ".go", ".rs", ".swift", ".kt", ".kts", ".dart", ".scala",
  ".groovy", ".ex", ".exs", ".erl", ".hs", ".lhs", ".ml", ".mli",
  ".clj", ".cljs", ".cljc", ".lua", ".pl", ".pm", ".sh", ".bash",
  ".zsh", ".fish", ".c", ".h", ".cc", ".cpp", ".cxx", ".hh", ".hpp",
  ".hxx", ".cs", ".php", ".rb", ".sql", ".vue", ".svelte", ".astro",
  ".html", ".htm", ".css", ".scss", ".sass", ".less", ".fs", ".fsi",
  ".fsx", ".jl", ".nim", ".ps1", ".psm1", ".psd1", ".r", ".sol", ".zig",
]);

function getExtension(path) {
  const basename = path.split("/").pop().toLowerCase();
  if (basename === "dockerfile" || basename.startsWith("dockerfile.")) return ".dockerfile";
  if (basename === "makefile" || basename === "gnumakefile") return ".make";
  if (basename === "license" || basename === "notice") return ".txt";
  const index = basename.lastIndexOf(".");
  return index < 0 ? "" : basename.slice(index);
}

function getLanguage(path) {
  return LANGUAGE_BY_EXTENSION[getExtension(path)] || "Text";
}

function normalizePath(path) {
  const parts = [];
  for (const part of path.replace(/\\/g, "/").split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") parts.pop();
    else parts.push(part);
  }
  return parts.join("/");
}

function sourceFiles(files) {
  return files.filter(({ file, path }) => {
    const segments = path.split(/[\\/]/);
    if (segments.some((segment) => IGNORED_DIRECTORIES.has(segment.toLowerCase()))) {
      return false;
    }
    return file;
  });
}

function decodeTextSample(buffer) {
  const bytes = new Uint8Array(buffer);
  let encoding = "utf-8";
  let offset = 0;
  if (bytes[0] === 0xff && bytes[1] === 0xfe) {
    encoding = "utf-16le";
    offset = 2;
  } else if (bytes[0] === 0xfe && bytes[1] === 0xff) {
    encoding = "utf-16be";
    offset = 2;
  }
  const decoded = new TextDecoder(encoding).decode(bytes.subarray(offset));
  const controls = [...decoded].filter((character) => {
    const code = character.codePointAt(0);
    return code === 0 || (code < 32 && ![8, 9, 10, 12, 13, 27].includes(code));
  }).length;
  if (controls > Math.max(1, decoded.length * 0.01)) return null;
  return decoded;
}

async function readTextFile(file) {
  const sampleSize = Math.min(file.size, 8192);
  const sampleBuffer = await file.slice(0, sampleSize).arrayBuffer();
  const sample = decodeTextSample(sampleBuffer);
  if (sample === null) return null;

  const buffer = sampleSize === file.size
    ? sampleBuffer
    : await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let encoding = "utf-8";
  let offset = 0;
  if (bytes[0] === 0xff && bytes[1] === 0xfe) {
    encoding = "utf-16le";
    offset = 2;
  } else if (bytes[0] === 0xfe && bytes[1] === 0xff) {
    encoding = "utf-16be";
    offset = 2;
  }
  return new TextDecoder(encoding).decode(bytes.subarray(offset));
}

function getGenericReferences(source) {
  const references = new Set();
  const patterns = [
    /(?:src|href|action|poster|data|content)\s*=\s*["']([^"'#?]+)["']/gi,
    /url\(\s*["']?([^"')?#]+)["']?\s*\)/gi,
    /["'`]((?:\.{1,2}\/|\/)?[\w@.-]+(?:\/[\w@.-]+)*\.[\w-]{1,16}(?:[?#][^"'`]*)?)["'`]/g,
    /(?<![\w./-])((?:\.{1,2}\/|\/)[\w@.-]+(?:\/[\w@.-]+)*(?:\.[\w-]{1,16})?)(?![\w.-])/g,
    /(?:^|\s)((?:[\w@.-]+\/)*[\w@.-]+\.(?:py|jsx?|mjs|cjs|tsx?|mts|cts|java|go|rs|swift|kt|kts|dart|scala|groovy|exs?|erl|lhs?|mli?|clj|cljs|cljc|lua|pl|pm|sh|bash|zsh|fish|sql|vue|svelte|astro|html?|css|scss|sass|less|jsonc?|json5|ya?ml|toml|xml|svg|mdx?|txt|ipynb|csv|tsv|ini|cfg|conf|properties|lock|log|env|graphql|gql|proto|tf|hcl|make|c|h|cc|cpp|cxx|hh|hpp|hxx|cs|php|rb|fs|fsi|fsx|jl|nim|ps1|psm1|psd1|r|sol|zig)(?:[?#][^\s]*)?)(?=\s|$)/gim,
    /\[[^\]]*\]\(([^)#?\s]+)(?:[#?][^)\s]*)?\)/g,
  ];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(source))) references.add(match[1]);
  }
  return [...references];
}

function getImportSpecifiers(source, extension) {
  const imports = new Set();
  let match;

  if (extension === ".py") {
    const fromPattern = /^\s*from\s+([.\w]+)\s+import\s+([^#\n]+)/gm;
    while ((match = fromPattern.exec(source))) {
      const base = match[1];
      imports.add(base);
      if (/^\.+$/.test(base)) {
        for (const item of match[2].split(",")) {
          const name = item.trim().split(/\s+as\s+/)[0];
          if (/^\w+$/.test(name)) imports.add(`${base}${name}`);
        }
      }
    }
    const importPattern = /^\s*import\s+([^#\n]+)/gm;
    while ((match = importPattern.exec(source))) {
      for (const item of match[1].split(",")) {
        const moduleName = item.trim().split(/\s+as\s+/)[0];
        if (/^[\w.]+$/.test(moduleName)) imports.add(moduleName);
      }
    }
  } else if (CODE_EXTENSIONS.has(extension) && extension !== ".py") {
    const patterns = [
      /\b(?:import|export)\s+(?:[\s\S]*?\s+from\s*)?["']([^"']+)["']/g,
      /\bimport\s*\(\s*["']([^"']+)["']\s*\)/g,
      /\brequire\s*\(\s*["']([^"']+)["']\s*\)/g,
      /^\s*#\s*include\s*[<"]([^>"]+)[>"]/gm,
      /^\s*import\s+["']([^"']+)["']/gm,
      /^\s*import\s+([\w./-]+)\s*;?\s*$/gm,
      /^\s*using\s+(?:static\s+)?([\w.]+)\s*;/gm,
      /^\s*#\s*include\s*["<]([^">]+)[">]/gm,
      /^\s*mod\s+([\w]+)\s*;/gm,
      /^\s*(?:require|require_relative)\s*["']([^"']+)["']/gm,
      /^\s*(?:source|dot)\s+["']?([./][\w./-]+)/gm,
      /^\s*import\s+([\w./-]+)\s*$/gm,
      /^\s*use\s+crate::([\w:]+)/gm,
      /^\s*use\s+([\w./-]+)\s*;?/gm,
      /^\s*-\s*include\s*\(\s*["']([^"']+)["']/gm,
      /^\s*(?:import|include)\s*\(?\s*["']([^"']+)["']/gm,
      /^\s*#\s*load\s+["']([^"']+)["']/gm,
      /\b(?:source|sys\.source|include)\s*\(\s*["']([^"']+)["']/g,
      /@import\s*\(\s*["']([^"']+)["']/g,
    ];
    for (const pattern of patterns) {
      while ((match = pattern.exec(source))) {
        if (match[1]) imports.add(match[1]);
      }
    }
    if (extension === ".java") {
      const javaPattern = /^\s*import\s+(?:static\s+)?([\w.]+)\s*;/gm;
      while ((match = javaPattern.exec(source))) imports.add(match[1]);
    }
    if (extension === ".go") {
      const goImportPattern = /^\s*import\s+(?:[\w.]+\s+)?["']([^"']+)["']/gm;
      while ((match = goImportPattern.exec(source))) imports.add(match[1]);
      const blockPattern = /^\s*import\s*\(([\s\S]*?)^\s*\)/gm;
      let block;
      while ((block = blockPattern.exec(source))) {
        const quoted = /["']([^"']+)["']/g;
        let item;
        while ((item = quoted.exec(block[1]))) imports.add(item[1]);
      }
    }
    if (extension === ".rs") {
      const cratePattern = /\b(?:use|pub\s+use)\s+crate::([\w:]+)/g;
      while ((match = cratePattern.exec(source))) imports.add(match[1].replace(/::/g, "/"));
    }
    if (extension === ".php") {
      const phpPattern = /^\s*use\s+([\w\\]+)\s*;/gm;
      while ((match = phpPattern.exec(source))) imports.add(match[1].replace(/\\/g, "/"));
      const requirePattern = /\b(?:require|include)(?:_once)?\s*\(?\s*["']([^"']+)["']/g;
      while ((match = requirePattern.exec(source))) imports.add(match[1]);
    }
    if (extension === ".rb") {
      const rubyPattern = /^\s*require(?:_relative)?\s*["']([^"']+)["']/gm;
      while ((match = rubyPattern.exec(source))) imports.add(match[1]);
    }
    if ([".clj", ".cljs", ".cljc"].includes(extension)) {
      const clojurePattern = /\[(?:'|`)?([\w.-]+)(?:\s|:|\])/g;
      while ((match = clojurePattern.exec(source))) imports.add(match[1].replace(/\./g, "/"));
    }
    if (extension === ".lua") {
      const luaPattern = /\brequire\s*\(?\s*["']([^"']+)["']/g;
      while ((match = luaPattern.exec(source))) imports.add(match[1].replace(/\./g, "/"));
    }
  }

  if ([".html", ".htm", ".xml", ".svg", ".css", ".scss", ".sass", ".less", ".vue", ".svelte", ".astro"].includes(extension)) {
    const importPattern = /@import\s+(?:url\()?["']?([^"'()\s;]+)["']?\)?/g;
    while ((match = importPattern.exec(source))) imports.add(match[1]);
  }
  if (extension === ".dockerfile") {
    const copyPattern = /^\s*(?:COPY|ADD)\s+(?:--\S+\s+)*(.+?)\s+\S+\s*$/gim;
    while ((match = copyPattern.exec(source))) {
      for (const item of match[1].split(/\s+/)) {
        if (!item.startsWith("--")) imports.add(item);
      }
    }
  }

  return [...new Set([...imports, ...getGenericReferences(source)])];
}

function resolveImports(records) {
  const byPath = new Map(records.map((record) => [record.path.toLowerCase(), record]));
  const byExtensionlessPath = new Map();
  const byBasename = new Map();
  const bySuffix = new Map();
  const filesByDirectory = new Map();
  const directoriesBySuffix = new Map();
  const packages = new Map();
  const projectRoot = records[0]?.path.split("/")[0] || "";

  for (const record of records) {
    const path = record.path.replace(/\.[^.]+$/, "").toLowerCase();
    byExtensionlessPath.set(path, record);
    const basename = path.split("/").pop();
    if (!byBasename.has(basename)) byBasename.set(basename, []);
    byBasename.get(basename).push(record);
    const pathParts = path.split("/");
    for (let index = 0; index < pathParts.length; index += 1) {
      const suffix = pathParts.slice(index).join("/");
      if (!bySuffix.has(suffix)) bySuffix.set(suffix, []);
      bySuffix.get(suffix).push(record);
    }
    const separator = record.path.lastIndexOf("/");
    const directory = separator < 0
      ? ""
      : record.path.slice(0, separator).toLowerCase();
    if (!filesByDirectory.has(directory)) filesByDirectory.set(directory, []);
    filesByDirectory.get(directory).push(record);
    const directoryParts = directory.split("/");
    for (let index = 0; index < directoryParts.length; index += 1) {
      const suffix = directoryParts.slice(index).join("/");
      if (!directoriesBySuffix.has(suffix)) directoriesBySuffix.set(suffix, new Set());
      directoriesBySuffix.get(suffix).add(directory);
    }

    if (record.packageName) packages.set(record.packageName, record.path);
  }

  const extensionCandidates = [
    ".py", ".js", ".jsx", ".mjs", ".cjs", ".ts", ".tsx", ".mts",
    ".cts", ".java", ".go", ".rs", ".swift", ".kt", ".kts", ".dart",
    ".scala", ".groovy", ".ex", ".exs", ".erl", ".hs", ".lhs", ".ml",
    ".mli", ".clj", ".cljs", ".cljc", ".lua", ".pl", ".pm", ".sh",
    ".bash", ".zsh", ".fish", ".c", ".h", ".cc", ".cpp", ".cxx",
    ".hh", ".hpp", ".hxx", ".cs", ".php", ".rb", ".fs", ".fsi",
    ".fsx", ".jl", ".nim", ".ps1", ".psm1", ".psd1", ".r", ".sol",
    ".zig",
  ];
  const knownExtensions = new Set(
    records.map((record) => record.extension).filter(Boolean),
  );
  const hasKnownExtension = (specifier) => {
    const normalized = specifier.toLowerCase();
    for (const extension of knownExtensions) {
      if (normalized.endsWith(extension)) return true;
    }
    return false;
  };

  function findCandidate(path) {
    const normalized = normalizePath(path).replace(/\.[^.]+$/, "").toLowerCase();
    const direct = byExtensionlessPath.get(normalized)
      || byExtensionlessPath.get(`${projectRoot}/${normalized}`);
    if (direct) return direct;

    for (const extension of extensionCandidates) {
      const file = byPath.get(`${normalized}${extension}`)
        || byPath.get(`${projectRoot}/${normalized}${extension}`);
      if (file) return file;
      const indexFile = byPath.get(`${normalized}/index${extension}`)
        || byPath.get(`${normalized}/__init__${extension}`)
        || byPath.get(`${normalized}/mod${extension}`)
        || byPath.get(`${projectRoot}/${normalized}/index${extension}`)
        || byPath.get(`${projectRoot}/${normalized}/__init__${extension}`)
        || byPath.get(`${projectRoot}/${normalized}/mod${extension}`);
      if (indexFile) return indexFile;
    }
    const directories = directoriesBySuffix.get(normalized)
      || directoriesBySuffix.get(`${projectRoot}/${normalized}`);
    if (directories?.size === 1) {
      const directory = [...directories][0];
      return filesByDirectory.get(directory)?.[0] || null;
    }
    return null;
  }

  for (const record of records) {
    const currentDirectory = record.path.includes("/")
      ? record.path.slice(0, record.path.lastIndexOf("/"))
      : "";
    const imports = record.imports;

    for (const specifier of imports) {
      let candidate = null;
      const isRelative = specifier.startsWith(".") || specifier.startsWith("/");
      if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(specifier)) continue;

      if (record.extension === ".py" && /^\.+/.test(specifier)) {
        const dots = specifier.match(/^\.+/)[0].length;
        const remainder = specifier.slice(dots).replace(/\./g, "/");
        const baseParts = currentDirectory.split("/").filter(Boolean);
        const up = Math.max(0, dots - 1);
        baseParts.splice(Math.max(0, baseParts.length - up));
        candidate = findCandidate([...baseParts, remainder].filter(Boolean).join("/"));
      } else if (isRelative) {
        candidate = findCandidate(`${currentDirectory}/${specifier}`);
      } else if (hasKnownExtension(specifier)) {
        candidate = findCandidate(`${currentDirectory}/${specifier}`)
          || findCandidate(specifier);
      } else {
        const modulePath = specifier.replace(/\\/g, "/").replace(/\./g, "/");
        candidate = findCandidate(modulePath);
        if (!candidate && record.extension === ".java") {
          const packagePath = packages.get(specifier);
          if (packagePath) candidate = byPath.get(packagePath.toLowerCase()) || null;
        }
        if (!candidate && [".java", ".cs"].includes(record.extension)) {
          const className = specifier.split(/[./\\]/).pop().toLowerCase();
          const matches = byBasename.get(className) || [];
          if (matches.length === 1) candidate = matches[0];
        }
        if (!candidate && !specifier.includes("/") && !specifier.includes(".")) {
          const matches = byBasename.get(specifier.toLowerCase()) || [];
          if (matches.length === 1) candidate = matches[0];
        }
        if (!candidate && specifier.includes("/")) {
          candidate = findCandidate(specifier);
          if (!candidate) {
            const segments = normalizePath(specifier).toLowerCase().split("/");
            const startIndex = record.extension === ".go" ? 1 : segments.length - 1;
            for (let index = startIndex; index < segments.length && !candidate; index += 1) {
              const suffix = segments.slice(index).join("/");
              const matches = bySuffix.get(suffix) || [];
              if (matches.length === 1) candidate = matches[0];
              if (!candidate && record.extension === ".go") {
                candidate = findCandidate(suffix);
              }
            }
          }
        }
      }

      if (candidate && candidate.path !== record.path) record.dependencies.add(candidate.path);
    }
  }
}

self.onmessage = async (event) => {
  if (event.data?.type !== "analyze") return;
  const sourceCandidates = sourceFiles(event.data.files || []);
  const discoveredFiles = event.data.discoveredFiles ?? sourceCandidates.length;
  const limitedCandidates = sourceCandidates.slice(0, MAX_SOURCE_FILES);
  const records = [];
  let skippedLarge = 0;
  let skippedBinary = 0;
  let totalBytes = 0;
  let skippedUnreadable = 0;
  const skippedFiles = [];

  try {
    for (let index = 0; index < limitedCandidates.length; index += 1) {
      const { file } = limitedCandidates[index];
      const path = limitedCandidates[index].path.replace(/\\/g, "/");
      if (file.size > MAX_FILE_BYTES || totalBytes + file.size > MAX_TOTAL_BYTES) {
        skippedLarge += 1;
        skippedFiles.push({ path, reason: "large" });
      } else {
        try {
          const source = await readTextFile(file);
          if (source === null) {
            skippedBinary += 1;
            skippedFiles.push({ path, reason: "binary" });
          } else {
            const extension = getExtension(path);
            const packageMatch = source.match(/^\s*package\s+([\w.]+)\s*;?/m);
            records.push({
              path,
              extension,
              language: getLanguage(path),
              imports: getImportSpecifiers(source, extension),
              packageName: packageMatch?.[1] || null,
              dependencies: new Set(),
            });
            totalBytes += file.size;
          }
        } catch {
          skippedUnreadable += 1;
          skippedFiles.push({ path, reason: "unreadable" });
        }
      }

      if ((index + 1) % PROGRESS_BATCH_SIZE === 0 || index === limitedCandidates.length - 1) {
        self.postMessage({
          type: "progress",
          completed: index + 1,
          total: limitedCandidates.length,
          skippedLarge,
        });
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
    }

    resolveImports(records);
    const files = records.map(({ path, extension, language, dependencies }) => ({
      path,
      extension,
      language,
      dependencies: [...dependencies],
    }));

    self.postMessage({
      type: "complete",
      files,
      stats: {
        discovered: discoveredFiles,
        analyzed: records.length,
        skippedLarge,
        skippedBinary,
        skippedUnreadable,
        skippedLimit: Math.max(0, discoveredFiles - limitedCandidates.length),
        totalBytes,
        skippedFiles,
      },
    });
  } catch (error) {
    self.postMessage({
      type: "error",
      message: error instanceof Error ? error.message : String(error),
    });
  }
};
