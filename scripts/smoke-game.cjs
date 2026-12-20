const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..', 'app', 'src', 'main', 'assets');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const moduleMatch = html.match(/<script type="module">([\s\S]*?)<\/script>/);
if (!moduleMatch) throw new Error('Game module script is missing');
const source = moduleMatch[1].replace(/^import .*?;\s*$/gm, '');
new Function(source);
const city = {};
const people = {};
for (let i = 1; i <= 4; i++) {
  const file = fs.readFileSync(path.join(root, 'models-city-' + i + '.js'), 'utf8');
  const match = file.match(/Object\.assign\(window\.MC_CITY_ASSETS\|\|\{\}, (\{[\s\S]*\})\);/);
  if (!match) throw new Error('Invalid city asset bundle: models-city-' + i + '.js');
  Object.assign(city, JSON.parse(match[1]));
}
const peopleFile = fs.readFileSync(path.join(root, 'models-people.js'), 'utf8');
const peopleMatch = peopleFile.match(/window\.MC_PEOPLE_ASSETS=(\{[\s\S]*\});/);
if (!peopleMatch) throw new Error('Invalid player/NPC asset bundle');
Object.assign(people, JSON.parse(peopleMatch[1]));
const cityBlock = html.match(/const cityKeys=\[(.*?)\];/s);
const peopleBlock = html.match(/const peopleKeys=\[(.*?)\];/s);
if (!cityBlock || !peopleBlock) throw new Error('Asset manifest missing');
const keys = [...cityBlock[1].matchAll(/'([^']+)'/g)].map(x => x[1]);
const peopleKeys = [...peopleBlock[1].matchAll(/'([^']+)'/g)].map(x => x[1]);
const missing = keys.filter(k => !city[k]).concat(peopleKeys.filter(k => !people[k]));
if (missing.length) throw new Error('Missing bundled models: ' + missing.join(', '));
for (const [name, encoded] of Object.entries({...city, ...people})) {
  const bytes = Buffer.from(encoded, 'base64');
  if (bytes.subarray(0, 4).toString() !== 'glTF' || bytes.readUInt32LE(4) !== 2) {
    throw new Error('Invalid GLB header/version: ' + name);
  }
}
for (const token of ['function buildCity()', 'function flowBuild()', 'function moveObj(', 'function updateEnemies(dt)', 'function spawn()']) {
  if (!source.includes(token)) throw new Error('Missing gameplay system: ' + token);
}
if (!source.includes('preload().then(()=>{buildCity();ready=true;')) {
  throw new Error('Sunny City must be built only after its bundled models load');
}
if (!html.includes('SUNNY CITY')) throw new Error('Sunny City branding/map is missing');
if (!html.includes('"three":"./three.module.js"') || !html.includes('"three/addons/":"./three/addons/"')) throw new Error('Three.js must be bundled locally for offline play');
for (const file of ['three.module.js','three/addons/loaders/GLTFLoader.js','three/addons/utils/BufferGeometryUtils.js','three/addons/utils/SkeletonUtils.js']) {
  if (!fs.existsSync(path.join(root, file)) || fs.statSync(path.join(root, file)).size < 1000) throw new Error('Missing local Three.js dependency: ' + file);
}
console.log('MEME CONTROL smoke test passed: syntax, ' + keys.length + ' city models, ' + peopleKeys.length + ' character models, GLB headers and core survival systems.');
