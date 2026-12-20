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
if (!source.includes('const N=160,C=2,H=160')) throw new Error('Expanded 320m Sunny City navigation grid is missing');
if (!source.includes('new THREE.PlaneGeometry(320,320)')) throw new Error('320m x 320m city ground is missing');
if (!source.includes('for(let v=-140;v<=140;v+=40)')) throw new Error('Large city street grid is missing');
if (!source.includes("['publicos/hospital',1.65,15,14]")) throw new Error('Scaled realistic city building set is missing');
if (!source.includes('new THREE.PerspectiveCamera(62')) throw new Error('Third-person perspective camera is missing');
if (!source.includes('hero.position.x-forward.x*d+right.x*.38')) throw new Error('Third-person shoulder follow camera is missing');
if (!source.includes('if(!hit(camX,camZ,.32))break')) throw new Error('Camera obstruction avoidance is missing');
if (!source.includes('realScale=1.72/Math.max(size.y,.01)')) throw new Error('Player 1.72m real-world height normalization is missing');
if (!source.includes('mobScale=1.72/Math.max(mobSize.y,.01)')) throw new Error('Meme mobs must be normalized to the same 1.72m height as the player');
if (!source.includes('new THREE.InstancedMesh(geometry,material,items.length)')) throw new Error('Dense instanced city props are missing');
if (!source.includes('kioskBody=mat(') || !source.includes('obstacles.push({x:bx+11,z:bz-11,w:4.4,d:4.1})')) throw new Error('Dense neighborhood kiosk infill is missing');
if (!source.includes('hero.position.set(0,hero.position.y,-8)')) throw new Error('Safe city-square player spawn is missing');
if (!source.includes("type:'shark'") || !source.includes("type:'log'") || !source.includes("type:'croc'") || !source.includes("type:'ballerina'")) throw new Error('Meme enemy character set is incomplete');
if (source.includes("key:'crowd_spectator_man_red_tshirt_shorts'")) throw new Error('Human crowd characters must not be used as enemies');
if (!html.includes('"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"') ||
    !html.includes('"three/addons/":"https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"')) {
  throw new Error('Three.js CDN import map is missing');
}
console.log('MEME CONTROL smoke test passed: syntax, 320m x 320m city, 160x160 navigation grid, third-person follow camera, 1.72m player scale, ' + keys.length + ' city models, ' + peopleKeys.length + ' character models, GLB headers and core survival systems.');
