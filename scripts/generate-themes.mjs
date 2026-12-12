// lgtm-data/ 内のテーマファイルから、テーマ一覧を自動生成するスクリプト
// （以前の Next.js 版と同じく、lgtm-data/ にファイルを置くだけでテーマが追加されます）
import { readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const HIDDEN_THEMES = ["error", "opengraph"];

const themes = readdirSync(path.join(root, "lgtm-data"))
  .filter((file) => file.endsWith(".tsx"))
  .map((file) => path.parse(file).name)
  .sort();

const header =
  "// このファイルは scripts/generate-themes.mjs で自動生成されます。直接編集しないでください。\n";
const toIdentifier = (name) => "theme_" + name.replace(/[^a-zA-Z0-9]/g, "_");

// 画像 API（Pages Functions）用：テーマ名 → 画像データ関数
writeFileSync(
  path.join(root, "src/server/themes.generated.ts"),
  header +
    'import type { GetLgtmData } from "@/types/lgtm-data";\n' +
    themes
      .map((name) => `import ${toIdentifier(name)} from "@/lgtm-data/${name}";`)
      .join("\n") +
    "\n\nexport const themes: Record<string, GetLgtmData> = {\n" +
    themes.map((name) => `  "${name}": ${toIdentifier(name)},`).join("\n") +
    "\n};\n",
);

// 画面用：一覧に表示するテーマ名
writeFileSync(
  path.join(root, "src/lib/themes.generated.ts"),
  header +
    "export const themeNames: string[] = " +
    JSON.stringify(themes.filter((name) => !HIDDEN_THEMES.includes(name))) +
    ";\n",
);

console.log(`generated ${themes.length} themes`);
