import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const projectRoot = dirname(scriptDirectory);
const biomeTargets = [
	"app",
	"i18n",
	"scripts",
	"server",
	"nuxt.config.ts",
	"package.json",
	"tsconfig.json",
];
const biomeBinary =
	process.platform === "win32"
		? join(projectRoot, "node_modules", ".bin", "biome.cmd")
		: join(projectRoot, "node_modules", ".bin", "biome");

const shouldWrite = process.argv.includes("--fix");
const result = spawnSync(
	biomeBinary,
	[
		"check",
		...biomeTargets,
		"--linter-enabled=false",
		"--organize-imports-enabled=false",
		...(shouldWrite ? ["--write"] : []),
	],
	{
		cwd: projectRoot,
		stdio: "inherit",
	},
);

if (result.error) {
	throw result.error;
}

process.exitCode = result.status ?? 1;
