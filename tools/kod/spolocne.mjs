// spoločné pre nástroje tools/kod (cesty, eslint, acorn)
import {createRequire} from 'module'; import path from 'path'; import {fileURLToPath} from 'url';
export const KOREN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const SRC = path.join(KOREN, 'vaznik-src/src');
const req = createRequire(path.join(KOREN, 'vaznik-src/package.json'));
export const acorn = req('acorn'), walk = req('acorn-walk');
const {ESLint} = req('eslint');
export const eslint = () => new ESLint({cwd: SRC, overrideConfigFile: path.join(path.dirname(fileURLToPath(import.meta.url)), 'eslint.config.mjs')});
export const parse = s => acorn.parse(s, {ecmaVersion: 'latest', sourceType: 'module', locations: true});
export const lintAll = async () => (await eslint().lintFiles(['.']));
