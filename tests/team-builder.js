/* Rumble Train Blood Bowl Team Builder - External V5.19
   Hosted externally and loaded into GoDaddy with a tiny script tag.
*/
(function(){
// ======================================================
// V5.19 - Legacy roster identity and shared limits
// ======================================================
const LEGACY = {
  "Amazon": {"name":"Amazon","players":{"Eagle Warrior":["eagle",""],"Jaguar Warrior":["jaguar",""],"Piranha Warrior":["piranha",""],"Python Warrior":["python",""]}},
  "Black Orc": {"name":"Black Orc","players":{"Black Orc":["blackorc",""],"Goblin Bruiser":["goblinbruiser",""],"Trained Troll":["trainedtroll",""]}},
  "Bretonnian": {"name":"Bretonnian","players":{"Bretonnian Squire":["squire",""],"Grail Knight":["grail",""],"Knight Catcher":["catcher",""],"Knight Thrower":["thrower",""]}},
  "Chaos Chosen": {"name":"Chaos Chosen","players":{"Beastman Lineman":["beastman",""],"Chaos Chosen":["chosen",""],"Minotaur":["minotaur","bigguy"],"Ogre":["ogre","bigguy"],"Troll":["troll","bigguy"]},"specialGroup":{"id":"bigguy","max":1,"label":"Big Guys"},"note":"May include only one Big Guy total: Minotaur, Ogre or Troll."},
  "Chaos Dwarf": {"name":"Chaos Dwarf","players":{"Bull Centaur":["bullcentaur",""],"Chaos Dwarf Blocker":["cdblocker",""],"Flamesmith":["flamesmith",""],"Hobgoblin Lineman":["hobgoblin",""],"Minotaur":["minotaur",""],"Sneaky Stabba":["stabba",""]}},
  "Chaos Renegade": {"name":"Chaos Renegade","players":{"Renegade Dark Elf":["darkelf",""],"Renegade Goblin":["goblin",""],"Renegade Human":["human",""],"Renegade Human Thrower":["thrower",""],"Renegade Orc":["orc",""],"Renegade Skaven":["skaven",""],"Minotaur":["minotaur","bigguy"],"Ogre":["ogre","bigguy"],"Rat Ogre":["ratogre","bigguy"],"Troll":["troll","bigguy"]},"specialGroup":{"id":"bigguy","max":3,"label":"Big Guys"},"note":"May include up to three Big Guys total."},
  "Dark Elf": {"name":"Dark Elf","players":{"Dark Elf Assassin":["assassin",""],"Dark Elf Blitzer":["blitzer",""],"Dark Elf Lineman":["lineman",""],"Dark Elf Runner":["runner",""],"Witch Elf":["witchelf",""]}},
  "Dwarf": {"name":"Dwarf","players":{"Dwarf Blitzer":["blitzer",""],"Dwarf Lineman":["lineman",""],"Dwarf Runner":["runner",""],"Troll Slayer":["slayer",""],"Deathroller":["deathroller",""]}},
  "Elven Union": {"name":"Elven Union","players":{"Elf Blitzer":["blitzer",""],"Elf Catcher":["catcher",""],"Elf Lineman":["lineman",""],"Elf Thrower":["thrower",""]}},
  "Gnome": {"name":"Gnome","players":{"Altern Forest Treeman":["treeman",""],"Gnome Beastmaster":["beastmaster",""],"Gnome Illusionist":["illusionist",""],"Gnome Lineman":["lineman",""],"Woodland Fox":["fox",""]}},
  "Goblin": {"name":"Goblin","players":{"'Ooligan":["ooligan",""],"Bomma":["bomma",""],"Doom Diver":["doomdiver",""],"Fanatic":["fanatic",""],"Goblin Lineman":["lineman",""],"Loony":["loony",""],"Pogoer":["pogoer",""],"Trained Troll":["troll",""]}},
  "Halfling": {"name":"Halfling","players":{"Altern Forest Treeman":["treeman",""],"Halfling Catcher":["catcher",""],"Halfling Hefty":["hefty",""],"Halfling Hopeful":["hopeful",""]}},
  "High Elf": {"name":"High Elf","players":{"Dragon Prince":["dragonprince",""],"High Elf Lineman":["lineman",""],"Phoenix Warrior":["phoenix",""],"White Lion":["whitelion",""]}},
  "Human": {"name":"Human","players":{"Halfling Hopeful":["halfling",""],"Human Blitzer":["blitzer",""],"Human Catcher":["catcher",""],"Human Lineman":["lineman",""],"Human Thrower":["thrower",""],"Ogre":["ogre",""]}},
  "Imperial Nobility": {"name":"Imperial Nobility","players":{"Bodyguard":["bodyguard",""],"Imperial Retainer":["retainer",""],"Imperial Thrower":["thrower",""],"Noble Blitzer":["blitzer",""],"Ogre":["ogre",""]}},
  "Khorne": {"name":"Khorne","players":{"Bloodborn Marauder":["marauder",""],"Bloodseeker":["bloodseeker",""],"Bloodspawn":["bloodspawn",""],"Khorngor":["khorngor",""]}},
  "Lizardmen": {"name":"Lizardmen","players":{"Chameleon Skink":["chameleon",""],"Kroxigor":["kroxigor",""],"Saurus Blocker":["saurus",""],"Skink Lineman":["skink",""]}},
  "Necromantic Horror": {"name":"Necromantic Horror","players":{"Flesh Golem":["fleshgolem",""],"Ghoul Runner":["ghoul",""],"Werewolf":["werewolf",""],"Wraith":["wraith",""],"Zombie Lineman":["zombie",""]}},
  "Norse": {"name":"Norse","players":{"Beer Boar":["boar",""],"Norse Berserker":["berserker",""],"Norse Raider":["raider",""],"Ulfwerener":["ulf",""],"Valkyrie":["valkyrie",""],"Yhetee":["yhetee",""]}},
  "Nurgle": {"name":"Nurgle","players":{"Bloater":["bloater",""],"Pestigor":["pestigor",""],"Rotspawn":["rotspawn",""],"Rotter Lineman":["rotter",""]}},
  "Ogre": {"name":"Ogre","players":{"Gnoblar Lineman":["gnoblar",""],"Ogre Blocker":["blocker",""],"Ogre Runt Punter":["punter",""]}},
  "Old World Alliance": {"name":"Old World Alliance","players":{"Altern Forest Treeman":["treeman","bigguy"],"Dwarf Blitzer":["dwarfblitzer",""],"Dwarf Lineman":["dwarflineman",""],"Dwarf Runner":["dwarfrunner",""],"Halfling Hopeful":["halfling",""],"Human Blitzer":["humanblitzer",""],"Human Catcher":["humancatcher",""],"Human Lineman":["humanlineman",""],"Human Thrower":["humanthrower",""],"Ogre":["ogre","bigguy"],"Troll Slayer":["slayer",""]},"specialGroup":{"id":"bigguy","max":1,"label":"Big Guys"},"note":"May include only one Big Guy total: Treeman or Ogre."},
  "Orc": {"name":"Orc","players":{"Big Un Blocker":["bigun",""],"Goblin Lineman":["goblin",""],"Orc Blitzer":["blitzer",""],"Orc Lineman":["lineman",""],"Orc Thrower":["thrower",""],"Troll":["troll",""]}},
  "Shambling Undead": {"name":"Shambling Undead","players":{"Ghoul Runner":["ghoul",""],"Mummy":["mummy",""],"Skeleton Lineman":["skeleton",""],"Wight Blitzer":["wight",""],"Zombie Lineman":["zombie",""]}},
  "Skaven": {"name":"Skaven","players":{"Gutter Runner":["gutter",""],"Rat Ogre":["ratogre",""],"Skaven Blitzer":["blitzer",""],"Skaven Clanrat":["clanrat",""],"Skaven Thrower":["thrower",""]}},
  "Snotling": {"name":"Snotling","players":{"Fun Hoppa":["hoppa",""],"Fungus Flinga":["flinga",""],"Pump Wagon":["wagon",""],"Snotling Lineman":["lineman",""],"Stilty Runna":["runna",""],"Trained Troll":["troll",""]}},
  "Tomb Kings": {"name":"Tomb Kings","players":{"Skeleton Lineman":["skeleton",""],"Tomb Guardian":["guardian",""],"Tomb Kings Blitzer":["blitzer",""],"Tomb Kings Thrower":["thrower",""]}},
  "Underworld Denizens": {"name":"Underworld Denizens","players":{"Goblin Lineman":["goblin",""],"Gutter Runner":["gutter",""],"Rat Ogre":["ratogre","bigguy"],"Skaven Blitzer":["blitzer",""],"Skaven Clanrat":["clanrat",""],"Skaven Thrower":["thrower",""],"Snotling Lineman":["snotling",""],"Troll":["troll","bigguy"]},"specialGroup":{"id":"bigguy","max":1,"label":"Big Guys"},"note":"May include only one Big Guy total: Rat Ogre or Troll."},
  "Vampire": {"name":"Vampire","players":{"Thrall Lineman":["thrall",""],"Vampire Blitzer":["blitzer",""],"Vampire Runner":["runner",""],"Vampire Thrower":["thrower",""],"Vargheist":["vargheist",""]}},
  "Wood Elf": {"name":"Wood Elf","players":{"Loren Forest Treeman":["treeman",""],"Wardancer":["wardancer",""],"Wood Elf Catcher":["catcher",""],"Wood Elf Lineman":["lineman",""],"Wood Elf Thrower":["thrower",""]}},
  "Slann": {"name":"Slann (Optional)","players":{"Slann Blitzer":["blitzer",""],"Slann Catcher":["catcher",""],"Slann Lineman":["lineman",""],"Kroxigor":["kroxigor",""]},"note":"Optional roster included in the position database."},
};
// ------------------------------------------------------
// Convert Firestore records to the existing Team Builder format
// ------------------------------------------------------
function positionMatchKey(name) { return String(name).toLowerCase().replace(/^underworld denizens?\s+/, "").replace(/[^a-z0-9]/g, ""); }
function makeTeams(data) {
  const result = {}, rules = new Map(data.rosterRules.map(r => [r.roster,r]));
  for (const [name, legacy] of Object.entries(LEGACY)) {
    const r = rules.get(name); if (!r) throw new Error("Missing roster: " + name);
    const records = data.basePositions.filter(p => p.rosterId === r.id), used = new Set();
    const players = Object.entries(legacy.players).map(([oldName,[id,group]]) => {
      const matches = records.filter(p => positionMatchKey(p.position) === positionMatchKey(oldName));
      if (matches.length !== 1 || used.has(matches[0].id)) throw new Error("Position mapping failed: " + name + " / " + oldName);
      const p = matches[0]; used.add(p.id);
      return { id, position:p.position, max:p.max, cost:p.cost, ma:String(p.ma), st:String(p.st), ag:p.ag, pa:p.pa, av:p.av, skills:p.startingSkills, primary:p.primary, secondary:p.secondary, ...(group ? {group} : {}) };
    });
    if (used.size !== records.length) throw new Error("Unmapped positions: " + name);
    result[name] = { name:legacy.name, players, rerollCost:r.rerollBaseCost, apothecary:r.apothecaryAllowed, apoCost:r.apothecaryCost, coachCost:r.assistantCoachCost, coachMax:r.assistantCoachAllowed?r.assistantCoachMax:0, cheerCost:r.cheerleaderCost, cheerMax:r.cheerleaderAllowed?r.cheerleaderMax:0, minPlayers:r.minPlayers, maxPlayers:r.maxPlayers, specialGroup:legacy.specialGroup, note:legacy.note };
  }
  if (rules.size !== Object.keys(result).length) throw new Error("Unmapped roster rules.");
  return result;
}
  var mount=document.getElementById("rtbb-root");
  if(!mount){console.error("Rumble Train Team Builder: #rtbb-root not found.");return;}
  mount.textContent="Loading Blood Bowl reference data from Firebase…";
  // Load before exposing any roster controls; do not use stale local data.
  (async function(){
  try {
    const {loadFirebaseReference}=await import("../shared/firebase-reference.js");
    const data=await loadFirebaseReference();
    const TEAMS=makeTeams(data);
    mount.innerHTML="<div id=\"rt-bb-builder-v3\">\n<style>@import url('https://fonts.googleapis.com/css2?family=Graduate&display=swap');\n#rt-bb-builder-v3{--ink:#153e52;--muted:#60747e;--line:#d8e1e5;--soft:#f5f8f9;--accent:#1b607d;--accent2:#12475e;--okbg:#eef8f1;--ok:#24613a;--warnbg:#fff6df;--warn:#7b5711;--badbg:#fdecec;--bad:#8a2424;font-family:'Graduate',Impact,'Arial Black',sans-serif;color:var(--ink);width:100%;box-sizing:border-box;font-size:14px}#rt-bb-builder-v3 *{box-sizing:border-box}#rt-bb-builder-v3 button,#rt-bb-builder-v3 input,#rt-bb-builder-v3 select,#rt-bb-builder-v3 table,#rt-bb-builder-v3 th,#rt-bb-builder-v3 td,#rt-bb-builder-v3 h3,#rt-bb-builder-v3 h4{font-family:inherit}#rt-bb-builder-v3 .shell{max-width:1180px;margin:auto;padding:10px 6px 20px}#rt-bb-builder-v3 .panel{border:1px solid var(--line);border-radius:14px;background:linear-gradient(180deg,#fff,#f7f9fa);padding:18px;margin-bottom:14px}#rt-bb-builder-v3 .top{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px}#rt-bb-builder-v3 .eye{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}#rt-bb-builder-v3 .pill{border-radius:999px;background:var(--ink);color:#fff;padding:7px 11px;font-weight:800;font-size:12px}#rt-bb-builder-v3 .grid{display:grid;grid-template-columns:1.15fr 1fr 1fr .7fr;gap:10px}#rt-bb-builder-v3 label{display:block;margin:0 0 5px;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}#rt-bb-builder-v3 input,#rt-bb-builder-v3 select{width:100%;min-height:40px;border:1px solid #c8d5db;border-radius:8px;background:#fff;color:var(--ink);padding:8px 10px;font:inherit}#rt-bb-builder-v3 .meta{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px;color:var(--muted);font-size:12px}#rt-bb-builder-v3 .meta span{border:1px solid var(--line);background:#fff;border-radius:999px;padding:5px 9px}#rt-bb-builder-v3 .rule{display:none;margin-top:10px;border-left:4px solid var(--accent);background:#edf5f8;padding:9px 11px;border-radius:7px;color:#31596a;font-size:12px}#rt-bb-builder-v3 .summary{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0}#rt-bb-builder-v3 .stat{border:1px solid var(--line);border-radius:11px;background:var(--soft);padding:13px}#rt-bb-builder-v3 .stat small{display:block;color:var(--muted);font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;margin-bottom:3px}#rt-bb-builder-v3 .stat strong{font-size:21px}#rt-bb-builder-v3 h3{font-size:18px;margin:18px 0 8px}#rt-bb-builder-v3 .table-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:11px;background:#fff}#rt-bb-builder-v3 table{width:100%;border-collapse:collapse;font-size:12px}#rt-bb-builder-v3 .buy table{min-width:1140px}#rt-bb-builder-v3 .roster table{min-width:1150px}#rt-bb-builder-v3 th{background:var(--ink);color:#fff;padding:8px 7px;text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:.02em;white-space:nowrap}#rt-bb-builder-v3 td{padding:8px 7px;border-top:1px solid var(--line);vertical-align:middle}#rt-bb-builder-v3 .pos{font-weight:800;white-space:nowrap}#rt-bb-builder-v3 .skills{min-width:225px;color:#385563;line-height:1.3}#rt-bb-builder-v3 .center{text-align:center}#rt-bb-builder-v3 .access{font-weight:800;white-space:nowrap}#rt-bb-builder-v3 .qty{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}#rt-bb-builder-v3 .qty button,#rt-bb-builder-v3 .mini{width:29px;height:29px;border:0;border-radius:7px;background:var(--accent);color:#fff;font-weight:900;font-size:17px;cursor:pointer;padding:0}#rt-bb-builder-v3 .qty button:hover:not(:disabled),#rt-bb-builder-v3 .mini:hover:not(:disabled){background:var(--accent2)}#rt-bb-builder-v3 button:disabled{opacity:.28;cursor:not-allowed}#rt-bb-builder-v3 .qty .num{min-width:19px;text-align:center;font-weight:800}#rt-bb-builder-v3 .nameinput{min-width:150px;min-height:32px;padding:5px 7px}#rt-bb-builder-v3 .namecell{display:flex;gap:5px;align-items:center}#rt-bb-builder-v3 .teamnamecell{display:flex;gap:6px;align-items:center}#rt-bb-builder-v3 .teamnamecell input{flex:1;min-width:0}#rt-bb-builder-v3 .extras{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}#rt-bb-builder-v3 .extra{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:13px;border:1px solid var(--line);border-radius:11px;background:#fff}#rt-bb-builder-v3 .extra h4{margin:0 0 3px;font-size:14px}#rt-bb-builder-v3 .extra p{margin:0;color:var(--muted);font-size:11px}#rt-bb-builder-v3 .apo{width:21px;height:21px;accent-color:var(--accent)}#rt-bb-builder-v3 .status{margin-top:12px;padding:11px 13px;border-radius:9px;font-weight:700;font-size:12px;line-height:1.4}#rt-bb-builder-v3 .ok{background:var(--okbg);color:var(--ok);border:1px solid #c9e5d0}#rt-bb-builder-v3 .warn{background:var(--warnbg);color:var(--warn);border:1px solid #efdca8}#rt-bb-builder-v3 .bad{background:var(--badbg);color:var(--bad);border:1px solid #efc4c4}#rt-bb-builder-v3 .toolbar{display:flex;flex-wrap:wrap;justify-content:space-between;gap:9px;margin-top:12px;align-items:center}#rt-bb-builder-v3 .buttons{display:flex;flex-wrap:wrap;gap:7px}#rt-bb-builder-v3 .btn{border:1px solid #b9c6cc;border-radius:8px;background:#fff;color:var(--ink);padding:9px 12px;font:inherit;font-weight:800;cursor:pointer}#rt-bb-builder-v3 .btn.primary{background:var(--accent);border-color:var(--accent);color:#fff}#rt-bb-builder-v3 .btn:hover{background:#f2f5f6}#rt-bb-builder-v3 .btn.primary:hover{background:var(--accent2)}#rt-bb-builder-v3 .note{color:var(--muted);font-size:10px;line-height:1.4;max-width:620px}#rt-bb-builder-v3 .versiontag{margin-top:10px;text-align:center;color:#a9b3b8;font-size:9px;font-weight:400;letter-spacing:.04em}#rt-bb-builder-v3 .empty{padding:18px;color:var(--muted);text-align:center;font-style:italic}#rt-bb-builder-v3 .remove{background:#fff!important;color:#8a2424!important;border:1px solid #e5bcbc!important;font-size:15px}#rt-bb-builder-v3 .remove:hover{background:#fff3f3!important}@media(max-width:780px){#rt-bb-builder-v3 .shell{padding:5px}#rt-bb-builder-v3 .grid{grid-template-columns:1fr 1fr}#rt-bb-builder-v3 .summary{grid-template-columns:1fr}#rt-bb-builder-v3 .extras{grid-template-columns:1fr}#rt-bb-builder-v3 .toolbar{align-items:stretch;flex-direction:column}#rt-bb-builder-v3 .buttons{width:100%}#rt-bb-builder-v3 .btn{flex:1} }@media(max-width:520px){#rt-bb-builder-v3 .grid{grid-template-columns:1fr}}@media print{#rt-bb-builder-v3 .versiontag{display:none!important}}\n</style>\n<div class=\"shell\">\n<section class=\"panel\"><div class=\"top\"><div class=\"eye\">Rumble Train Blood Bowl • Third Season Team Builder</div><div class=\"pill\" id=\"bbTeamPill\">Bretonnian</div></div><div class=\"grid\"><div><label for=\"bbTeam\">Choose Team</label><select id=\"bbTeam\"></select></div><div><label for=\"bbTeamName\">Team Name</label><div class=\"teamnamecell\"><input id=\"bbTeamName\" maxlength=\"60\" placeholder=\"e.g. Carcassonne Crushers\"><button class=\"mini\" id=\"bbTeamNameRandom\" type=\"button\" title=\"Generate a team-appropriate name\">🎲</button></div></div><div><label for=\"bbCoachName\">Coach Name</label><input id=\"bbCoachName\" maxlength=\"60\" placeholder=\"Coach name\"></div><div><label for=\"bbBudget\">Budget (gp)</label><input id=\"bbBudget\" type=\"number\" min=\"0\" step=\"5000\" value=\"1000000\"></div></div><div id=\"bbMeta\" class=\"meta\"></div><div id=\"bbRule\" class=\"rule\"></div></section>\n<div class=\"summary\"><div class=\"stat\"><small>Players</small><strong id=\"bbPlayerCount\">0 / 16</strong></div><div class=\"stat\"><small>Team Cost</small><strong id=\"bbTeamCost\">0</strong></div><div class=\"stat\"><small>Treasury Remaining</small><strong id=\"bbRemaining\">1,000,000</strong></div></div>\n<h3>Choose Players</h3><div class=\"table-wrap buy\"><table><thead><tr><th>Qty</th><th>Position</th><th>Max</th><th>Cost</th><th>MA</th><th>ST</th><th>AG</th><th>PA</th><th>AV</th><th>Starting Skills / Traits</th><th>Primary</th><th>Secondary</th></tr></thead><tbody id=\"bbPlayerRows\"></tbody></table></div>\n<h3>Team Extras</h3><div class=\"extras\">\n<div class=\"extra\"><div><h4>Team Re-rolls</h4><p id=\"bbRerollText\"></p></div><div class=\"qty\"><button id=\"bbRerollMinus\" type=\"button\">−</button><span id=\"bbRerolls\" class=\"num\">0</span><button id=\"bbRerollPlus\" type=\"button\">+</button></div></div>\n<div class=\"extra\"><div><h4>Apothecary</h4><p id=\"bbApoText\"></p></div><input class=\"apo\" id=\"bbApo\" type=\"checkbox\"></div>\n<div class=\"extra\"><div><h4>Assistant Coaches</h4><p id=\"bbCoachText\">0–6 • 10,000 each</p></div><div class=\"qty\"><button id=\"bbCoachMinus\" type=\"button\">−</button><span id=\"bbCoaches\" class=\"num\">0</span><button id=\"bbCoachPlus\" type=\"button\">+</button></div></div>\n<div class=\"extra\"><div><h4>Cheerleaders</h4><p id=\"bbCheerText\">0–6 • 10,000 each</p></div><div class=\"qty\"><button id=\"bbCheerMinus\" type=\"button\">−</button><span id=\"bbCheer\" class=\"num\">0</span><button id=\"bbCheerPlus\" type=\"button\">+</button></div></div>\n<div class=\"extra\"><div><h4>Dedicated Fans</h4><p>0–3 • 5,000 each</p></div><div class=\"qty\"><button id=\"bbFansMinus\" type=\"button\">−</button><span id=\"bbFans\" class=\"num\">0</span><button id=\"bbFansPlus\" type=\"button\">+</button></div><input id=\"bbTeamFile\" type=\"file\" accept=\".json,.rtbb,application/json\" style=\"display:none\">\n</div>\n</div>\n<h3>Your Roster</h3><div class=\"table-wrap roster\"><table><thead><tr><th>#</th><th>Player Name</th><th>Position</th><th>MA</th><th>ST</th><th>AG</th><th>PA</th><th>AV</th><th>Starting Skills / Traits</th><th>Cost</th><th></th></tr></thead><tbody id=\"bbRosterRows\"></tbody></table></div>\n<div id=\"bbStatus\" class=\"status warn\" role=\"status\" aria-live=\"polite\"></div>\n<div class=\"toolbar\"><div class=\"note\">Save creates a portable roster file you can keep and load again later.</div><div class=\"buttons\"><button class=\"btn\" id=\"bbLoad\" type=\"button\">Load Team File</button><button class=\"btn primary\" id=\"bbSave\" type=\"button\">Save Team File</button><button class=\"btn primary\" id=\"bbPrint\" type=\"button\">Print Roster</button><button class=\"btn\" id=\"bbReset\" type=\"button\">Clear Team</button></div></div>\n<div class=\"versiontag\">Team Builder v5.19</div>\n</div>\n</div>";
  (function(){

const REROLL_MAX=8,FAN_COST=5000,FAN_MAX=3;
let uid=1,state={team:"Bretonnian",roster:[],rerolls:0,apothecary:false,coaches:0,cheerleaders:0,fans:0};
const N={
human:[
["Alric","Dieter","Franz","Otto","Viktor","Wilhelm","Greta","Marta","Adelbert","Bruno","Conrad","Emil","Frieda","Gisela","Heinrich","Johann","Klara","Lukas","Matthias","Nina","Rudolf","Sabine","Ulrich","Werner","Anika","Elsa","Felix","Gregor","Helga","Karl","Lena","Markus"],
["Bauer","Kruger","Schmidt","Reikmann","Adler","Weiss","Falk","Stein","Becker","Braun","Eberhardt","Fischer","Grimm","Hartmann","Jaeger","Keller","Klein","Kohl","Lenz","Meier","Reuter","Schultz","Vogel","Wagner","Zimmer","Brandt","Kramer","Lang","Richter","Sommer","Wolf","Zeller"]
],
breton:[
["Marc","Luc","Etienne","Gaston","Remy","Alain","Hugo","Tristan","Andre","Armand","Bastien","Cedric","Claude","Damien","Edouard","Fabien","Gerard","Henri","Jacques","Julien","Laurent","Mathieu","Nicolas","Olivier","Pascal","Quentin","Renaud","Sebastien","Thierry","Valentin","Yves","Aveline"],
["Beaufort","Couronne","D'Aubigny","Montclair","Valois","Renard","Leclerc","Duval","Belleme","Chastain","D'Artois","Devereux","Fontaine","Giraud","Lacroix","Marceau","Moreau","Navarre","Perrin","Rochefort","Savard","Tremblay","Villeneuve","Vionnet","Beauchamp","Charbonneau","Desrosiers","Fournier","Lefevre","Mercier","Rousseau","Valliere"]
],
bretonNoble:[
["Amaury","Arnaud","Bertrand","Charles","Gautier","Geoffroi","Guillaume","Jean","Louis","Philippe","Raoul","Roland","Theobald","Thibault","Yvain","Galahad","Lancel","Percival","Renaud","Odo","Herve","Gilles","Benoit","Enguerrand","Aimeric","Florian","Lionel","Marcel","Pasquier","Remi","Tancred","Valeran"],
["de Brionne","de Couronne","de Gisoreux","de Montfort","de Parravon","de Quenelles","de Bastonne","de Bordeleaux","de Carcassonne","de L'Anguille","de Lyonesse","de Mousillon","de Valence","de Rochefort","de Montclair","de Beaumont","de Chalon","de Clairmont","de Vienne","de Roussillon","de Valois","de Beaufort","de Navarre","de Bellac","de Auvray","de Chastel","de Fontaine","de Marais","de Villiers","de Riviere","de Sancerre","de Touraine"]
],
norse:[
["Bjorn","Erik","Hakon","Ivar","Leif","Sigrid","Astrid","Freya","Arne","Bodil","Einar","Frode","Gudrun","Halfdan","Ingrid","Jorund","Kari","Kjell","Liv","Magnus","Njal","Ragna","Sven","Torsten","Ulf","Viggo","Yrsa","Asgeir","Brynhild","Dag","Eirik","Solveig"],
["Ironson","Frostborn","Redaxe","Wolfkin","Stormhand","Icevein","Bearsson","Skullsplitter","Axebiter","Bloodoath","Coldhammer","Doomsail","Frostbeard","Grimsson","Hearthguard","Iceblood","Longship","Oathkeeper","Ravensson","Sea-Wolf","Shieldbane","Snowborn","Stormcrow","Thunderskull","Trollbane","Winterhand","Wyrmslayer","Rimeheart","Fjordborn","Steelfang","Warborn","Whiteaxe"]
],
dwarf:[
["Dori","Brokk","Thrain","Gotrek","Kili","Rurik","Hilda","Brynja","Bardin","Bori","Dagna","Durin","Edda","Fargrim","Grom","Harrek","Kelda","Korin","Mardin","Norri","Odrin","Ragna","Skalf","Thora","Ulfar","Varek","Yngri","Brom","Dorin","Grundi","Kraggi","Vala"],
["Ironbeard","Stonefist","Goldhelm","Grudgeborn","Deepdelver","Anvilhand","Coppervein","Oathkeeper","Alebelly","Blackhammer","Bronzebeard","Coalbraid","Darkforge","Firemantle","Gemcutter","Granitejaw","Hammerhand","Ironbrow","Longbeard","Mithrilborn","Oakenshield","Rockbreaker","Silvervein","Steeltoe","Stonehelm","Strongarm","Thunderforge","Tunnelborn","Warhammer","Goldbraid","Runehand","Forgeheart"]
],
elf:[
["Aerion","Caelir","Elowen","Faelar","Lethan","Sylvar","Vaelis","Yvraine","Aelar","Althaea","Caladrel","Daelis","Elaria","Erevan","Ilyana","Kaelis","Laeriel","Maelis","Naevys","Orelion","Rhiannon","Saelis","Talindra","Theren","Valanthe","Xyrion","Ysara","Ariandel","Celemir","Elandra","Lorien","Seraphiel"],
["Moonleaf","Starwind","Silverbranch","Dawnrunner","Nightbloom","Swiftarrow","Brightsong","Shadowmere","Autumnvale","Dewglade","Evenstar","Frostpetal","Glimmerwood","Goldenbough","Greenmantle","Lightstep","Mistwalker","Oakwhisper","Rainshadow","Rivergleam","Silvergrove","Skyweaver","Snowthorn","Starbloom","Sunshadow","Thistledown","Wildsong","Windrider","Moonbrook","Dawnspear","Nightwind","Brightleaf"]
],
orc:[
["Grub","Morg","Ruk","Snag","Uzg","Basha","Grot","Zog","Brakka","Drog","Gaz","Gorbad","Grish","Krug","Makka","Narg","Rakka","Skab","Throg","Ugmak","Varz","Wazg","Zruk","Bog","Drakka","Ghaz","Krag","Mugluk","Ragz","Skor","Urk","Zagga"],
["Badtoof","Bonekrak","Gitstompa","Skullbash","Mudgutz","Ironjaw","Nosebitta","Kickface","Armrippa","Backbreaka","Bloodlug","Bootstompa","Choppa","Facekrumpa","Fangsnappa","Gitzappa","Goregut","Headbutta","Jawkrakka","Kneebasha","Legbreaka","Necksnappa","Ribsmasha","Skullkrumpa","Spinecrusha","Teefkikka","Throatgrabba","Toofspitta","Warbash","Wreckface","Gutzmasha","Bonechewa"]
],
goblin:[
["Nib","Skab","Giz","Snikk","Bogg","Runt","Zib","Mog","Fizz","Kip","Nob","Pikk","Razz","Skrik","Titch","Wibble","Yap","Zapp","Bik","Crik","Dib","Flik","Griz","Jib","Krak","Lug","Mib","Pug","Snik","Vim","Wazz","Zig"],
["Stinkfoot","Nosepick","Mudpocket","Sneakstab","Rottoof","Shinbite","Backstabba","Fungusbreath","Gitznip","Bogsniff","Earchew","Footlick","Gloomgrin","Kneebite","Muckface","Ratbag","Scabnose","Snotrag","Spitbucket","Toadlick","Wormgut","Grotzap","Mudpaw","Scrapfinger","Skulkfoot","Stabtoe","Teefnick","Bumblenose","Crookfang","Nibbles","Slimehand","Picknose"]
],
chaos:[
["Vark","Khar","Zhul","Mord","Skar","Drav","Kor","Threx","Azrak","Baal","Drek","Ghar","Kraz","Malek","Nax","Rauth","Sethrak","Torg","Vaal","Xarn","Zor","Draz","Korl","Murg","Rhaz","Sarth","Vex","Zhar","Karn","Gorth","Thul","Xerak"],
["Doomhand","Goreborn","Blackhorn","Rotmaw","Bloodmark","Ironhide","Warpfang","Fellblade","Ashbringer","Bloodtide","Bonecrown","Darkscar","Dreadfist","Fleshrender","Grimhoof","Hellbrand","Ironmaw","Nightbane","Plaguehand","Rageborn","Redclaw","Skullbrand","Soulrender","Stormbane","Voidfang","Warpscar","Woeheart","Doomscar","Goreblade","Blackblood","Rotfang","Fellhorn"]
],
skaven:[
["Skrit","Vreek","Rikkit","Snazz","Queek","Tretch","Skreek","Visk","Chikk","Fisk","Gnaw","Kreek","Nikkit","Pask","Ratch","Skit","Squeek","Tik","Vritt","Zikk","Kritch","Nash","Pritt","Rikk","Skab","Skritt","Trik","Verm","Vreekit","Whisk","Zrit","Krik"],
["Gnawtail","Quickclaw","Warpwhisker","Scabfur","Blackpaw","Sneakstab","Rotfang","Chitterspike","Biteback","Foulwhisker","Greyfur","Knifeclaw","Mangehide","Mucktail","Needletooth","Plaguepaw","Quickfang","Rotcoat","Scurryfoot","Skittertail","Slit-ear","Snaggletooth","Sootfur","Spiteclaw","Stinktail","Twitchwhisker","Warpclaw","Wormtail","Yellowfang","Slinkpaw","Scratchear","Blightfur"]
],
undead:[
["Vlad","Morcant","Severin","Lucan","Ghast","Radu","Mirela","Ysabel","Alaric","Bela","Cassian","Dorian","Elspeth","Gregor","Helena","Iancu","Kaspar","Lazar","Marius","Nadja","Oskar","Petru","Sabina","Tomas","Valeria","Wolfram","Zoran","Dragan","Emil","Katarina","Mircea","Sorina"],
["Graves","Nightmoor","Blackcrypt","Boneward","Duskhollow","Graveborn","Coldblood","Ashen","Blackveil","Bonecroft","Darkgrave","Deadmoor","Duskbane","Grimward","Hollowgrave","Mournveil","Nightfall","Rotwood","Shadowcrypt","Skullward","Stonegrave","Wraithmoor","Blackthorn","Coldgrave","Deathwhisper","Greycrypt","Mooncrypt","Ravenmoor","Shroud","Tombward","Gravewind","Nightshade"]
],
vampire:[
["Adrian","Aurelia","Cassius","Carmilla","Darius","Elena","Lucien","Octavia","Valerian","Vespera","Ambrose","Celeste","Dominic","Isolde","Lysander","Marcella","Nikola","Ophelia","Raphael","Seraphina","Silas","Theodora","Victor","Vivienne","Alessio","Drusilla","Leontes","Morgana","Roderic","Selene","Tristan","Verena"],
["Dracul","von Carstein","Nightveil","Bloodrose","Ravencrest","de Nocturne","Blackthorne","Duskborne","Gravecourt","Mournspire","Sanguine","Vespertil","Darkmere","Crimson","Moonfall","Nightshade","Redgrave","Shadowfen","Vane","Wolfsbane","Dreadmoor","Morcant","Noctis","Ravenwood","Silverbane","Thornveil","Valemont","Blackrose","Coldharbour","Duskwood","Grimcourt","Nightborne"]
],
lizard:[
["Itzi","Klaq","Xili","Teko","Slaq","Krix","Zunki","Tlat","Aqto","Chak","Ixi","Kroq","Maz","Nakai","Oxy","Qitz","Rok","Sotek","Tehu","Tiktaq","Uto","Xla","Yuq","Zaq","Klaqxi","Tziki","Huatl","Koxi","Quetz","Sauri","Tichi","Xotli"],
["Sunscale","Stonecrest","Bloodclaw","Reedstalker","Templeborn","Coldeye","Marshfang","Goldscale","Brightcrest","Deepwater","Emberhide","Jadeback","Mossclaw","Obsidian","Raincrest","Riverjaw","Scarhide","Skycrest","Stoneback","Swampclaw","Thundercrest","Treefang","Vineback","Warmstone","Wetclaw","Whitecrest","Jadeclaw","Mudscale","Nightcrest","Reedscale","Sunclaw","Templehide"]
],
small:[
["Pip","Milo","Tilly","Nibs","Poppy","Bram","Tuck","Willa","Alfie","Benny","Clover","Daisy","Eddie","Fennel","Gilly","Hattie","Jasper","Lottie","Merry","Nell","Ollie","Posy","Rosie","Sammy","Toby","Winnie","Basil","Mabel","Percy","Pippa","Rufus","Willow"],
["Goodbarrel","Underhill","Crumblepot","Applecheek","Shortstep","Copperkettle","Bramblefoot","Honeybun","Biscuit","Bumblebee","Buttercup","Ciderbottom","Dewberry","Dimplefoot","Fairweather","Fiddlefern","Greenbottle","Jamjar","Meadowbrook","Muffin","Nettlewick","Oatcake","Pebbletoe","Puddingfoot","Quickkettle","Rosehip","Thistlepot","Tumblebrook","Warmbread","Whistlewick","Berrybush","Teacup"]
],
ogre:[
["Gronk","Bogg","Mung","Thud","Krum","Gnasher","Lug","Bigga","Bash","Bloat","Chug","Dreg","Fug","Gorb","Hunk","Krag","Mogg","Nug","Rug","Slab","Thunk","Ug","Wump","Zug","Brug","Crag","Drub","Gug","Kurg","Murg","Slug","Tug"],
["Bonechewer","Gutbuster","Clubfoot","Meatfist","Skullcrack","Stompgut","Bigbelly","Ironbelch","Boulderback","Crushbone","Fatneck","Fistface","Gutbucket","Hamfist","Heavyhand","Jawbreaker","Kegbelly","Meathead","Rockgut","Skullbutt","Slabside","Stonegut","Thickneck","Treebreaker","Wallop","Widebelly","Bonegrinder","Clubhead","Meatwall","Stumpfist","Thudbelly","Ironstomach"]
],
amazon:[
["Xara","Naya","Kora","Tala","Zia","Amara","Ixa","Suri","Ayla","Cira","Dara","Elya","Iara","Kaya","Luma","Maya","Nira","Ona","Raya","Sana","Teya","Vala","Yara","Zara","Anaya","Cala","Ixchel","Nahara","Oyana","Talia","Xima","Zuri"],
["Sunclaw","Jaguarstep","Vinewhip","Stormfeather","Brightspear","Riverfang","Mooncat","Goldspear","Brightclaw","Cloudrunner","Dawnfang","Eaglecry","Firevine","Jaguarspear","Moonfeather","Nightcat","Rainrunner","Redflower","Riverclaw","Skyhunter","Snakebite","Starvine","Stonecat","Stormspear","Sunrunner","Thunderbird","Wildclaw","Windfeather","Brightvine","Moonrunner","Rainfang","Sunfeather"]
]
};

function nameCat(p){
  const s=p.position,t=state.team;
  if(t==="Bretonnian"&&/Grail Knight/i.test(s))return"bretonNoble";
  if(/Goblin|Snotling/i.test(s))return"goblin";
  if(/Skaven|Gutter|Stormvermin|Rat Ogre/i.test(s))return"skaven";
  if(/Orc|Troll/i.test(s))return"orc";
  if(/Dwarf/i.test(s))return"dwarf";
  if(/Elf/i.test(s))return"elf";
  if(/Halfling|Gnome/i.test(s))return"small";
  if(/Ogre/i.test(s))return"ogre";
  if(t==="Bretonnian")return"breton";
  if(/Norse/.test(t))return"norse";
  if(/Amazon/.test(t))return"amazon";
  if(/Lizardmen|Slann/.test(t))return"lizard";
  if(/Vampire/.test(t))return"vampire";
  if(/Undead|Necromantic|Tomb Kings/.test(t))return"undead";
  if(/Chaos|Khorne|Nurgle/.test(t))return"chaos";
  if(/Dark Elf|Elven|High Elf|Wood Elf/.test(t))return"elf";
  if(/Dwarf/.test(t))return"dwarf";
  if(/Goblin|Snotling/.test(t))return"goblin";
  if(/Orc/.test(t))return"orc";
  if(/Skaven|Underworld/.test(t))return"skaven";
  if(/Gnome|Halfling/.test(t))return"small";
  if(/Ogre/.test(t))return"ogre";
  return"human";
}

function randomName(p,currentUid){
  const a=N[nameCat(p)]||N.human;
  const used=new Set(state.roster.filter(r=>r.uid!==currentUid&&r.name).map(r=>r.name.trim().toLowerCase()));
  let n="";
  for(let i=0;i<100;i++){
    n=a[0][Math.random()*a[0].length|0]+" "+a[1][Math.random()*a[1].length|0];
    if(!used.has(n.toLowerCase()))return n;
  }
  return n;
}


const TN={
amazon:[["Jaguar","Sun Temple","River","Moon Spear","Golden Serpent","Emerald","Storm Feather","Wild Cat","Thunder Vine","Jungle"],["Warriors","Huntresses","Spears","Prowlers","Jaguars","Storm","Queens","Claws","Raiders","Furies"]],
blackorc:[["Ironjaw","Badlands","Black Crag","Bone Pit","Skull Rock","Goretoof","Red Dust","Ironhide","War Camp","Brutal"],["Bruisers","Bonebreakers","Blockers","Bashers","Maulers","Skullcrushers","Stompers","Breakers","Brutes","Wreckers"]],
breton:[["Carcassonne","Couronne","Brionne","Montfort","Parravon","Bastonne","Bordeleaux","Quenelles","Lyonesse","Gisoreux","Beaufort","Rochefort"],["Crushers","Cavaliers","Paladins","Lions","Knights","Chargers","Grail Seekers","Lancers","Gallants","Templars","Hawklords","Champions"]],
chaos:[["Doomspire","Warpstone","Black Altar","Fell","Blood Mark","Dark Oath","Skull Throne","Iron Pact","Void","Ashen"],["Reavers","Chosen","Marauders","Doombringers","Warband","Slayers","Destroyers","Ravagers","Fellblades","Tormentors"]],
chaosdwarf:[["Ashen Forge","Obsidian","Black Furnace","Iron Tower","Molten","Deep Forge","Cinder","Brass Citadel","Fire Mountain","Dark Anvil"],["Tyrants","Anvils","Overlords","Forgemasters","Firebeards","Taskmasters","Ironclads","Blightsmiths","Hammerers","Destroyers"]],
renegade:[["Broken Oath","Dreadport","Black Flag","Freeblade","Outcast","Crooked Crown","Iron Pact","No Banner","Rogue","Forsaken"],["Renegades","Misfits","Marauders","Outlaws","Reavers","Mercenaries","Turncoats","Exiles","Scoundrels","Warband"]],
darkelf:[["Blackspire","Night Coast","Obsidian","Dread Tower","Shadow","Dark Moon","Cold Harbour","Black Rose","Ebon","Twilight"],["Nightblades","Corsairs","Assassins","Dreadlords","Shadowhawks","Executioners","Raiders","Vipers","Blackguards","Ravens"]],
dwarf:[["Ironhold","Stonegate","Gold Peak","Deep Delve","Anvil","Grudgebearer","Copper Mountain","Granite","Underhall","Forge"],["Hammerers","Grudgebearers","Ironbeards","Anvils","Miners","Stonebreakers","Longbeards","Runeguard","Oathkeepers","Alemasters"]],
elf:[["Silver Coast","Starwood","Dawnspire","Moonvale","Brightwater","Skyglass","Golden Grove","Crystal","Sun Court","White Tower"],["Comets","Blades","Stars","Phoenixes","Swiftwinds","Eagles","Gliders","Dancers","Lancers","Luminaries"]],
gnome:[["Mossybank","Toadstool","Clockwork","Bramble","Acorn","Tinker's","Mushroom","Pebblebrook","Fernhill","Dewdrop"],["Tricksters","Tinkerers","Burrowers","Gadgets","Sneaks","Sprinters","Whizzers","Pranksters","Foxes","Fireflies"]],
goblin:[["Muckpit","Bog","Sneaky","Rust Bucket","Fungus","Scrapheap","Stinkwater","Mudpuddle","Crooked","Bad Moon"],["Sneaks","Gitz","Stabbers","Schemers","Loons","Scrappers","Runtz","Mobs","Muckers","Backstabbers"]],
halfling:[["Appleford","Honeymead","Greenfield","Buttercup","Pie Hill","Ciderbrook","Bramble","Warm Hearth","Oatfield","Merry"],["Pie-Raiders","Pantry Pirates","Second Breakfasts","Muffins","Cooks","Gardeners","Shortsteps","Feasters","Bakers","Bramblefoots"]],
human:[["Rumbletown","Crown City","Rivergate","North Road","Hammerfall","Whitebridge","Red Keep","Kingsport","Old Town","Westgate"],["Reavers","Griffons","Warriors","Blades","Lions","Chargers","Marauders","Titans","Guard","Comets"]],
imperial:[["Royal Court","Crown","Golden Throne","High City","Grand","Imperial","Noble","Lion Gate","Regal","Palace"],["Griffons","Lions","Guard","Cavaliers","Eagles","Sentinels","Dukes","Champions","Halberdiers","Glory"]],
khorne:[["Blood Arena","Skull Throne","Crimson","Red Axe","Brass","War Altar","Blood Mark","Gore","Chain","Rage"],["Ravagers","Slaughterers","Bloodletters","Skulltakers","Reapers","Berserkers","Butchers","Executioners","Destroyers","Furies"]],
lizard:[["Sun Temple","Jade","Temple City","Emerald","Marsh","Gold Scale","Obsidian","Sacred Pool","Thunder","Star Chamber"],["Scalebacks","Saurians","Cold Ones","Temple Guard","Sunclaws","Raptors","Thunderlizards","Jaws","Crested","Serpents"]],
necromantic:[["Graveyard","Morr's Gate","Black Moon","Howling","Dusk","Deadwood","Cemetery","Moonlit","Ghoul","Wolfsbane"],["Howlers","Horrors","Graveborn","Nightstalkers","Deadwalkers","Wolves","Ghouls","Revenants","Cryptkeepers","Moonfangs"]],
norse:[["Frostfjord","Ice Bay","Raven Coast","Storm Hall","Frozen Sea","Wolf Rock","Longship","Thunder Fjord","White Peak","Winter"],["Berserkers","Raiders","Ravens","Wolfpack","Longships","Shieldbreakers","Stormborn","Iceaxes","Warriors","Reavers"]],
nurgle:[["Rotfen","Plague Marsh","Fester","Blight","Pox","Mouldering","Flyblown","Green Rot","Pestilent","Filth"],["Plaguebearers","Rotters","Blightlords","Poxwalkers","Festerers","Maggots","Infected","Stench","Contagion","Mould"]],
ogre:[["Big Rock","Bone Heap","Meat Pit","Thunder Belly","Boulder","Iron Pot","Gut","Club Hill","Heavy","Stomp"],["Bonecrushers","Gutbusters","Clubbers","Big Boys","Stompers","Bruisers","Mawlers","Boulderbacks","Meatheads","Wallbreakers"]],
oldworld:[["Free Cities","Old Road","Grand Alliance","Crossroads","Three Crowns","Border Princes","United Provinces","Old World","Merchant League","Northern Pact"],["Alliance","United","All-Stars","Companions","Federation","Coalition","Wanderers","Veterans","Legion","Union"]],
orc:[["Badlands","Ironjaw","Goretoof","Skull Pass","Red Axe","Black Rock","War Camp","Muddy","Bone Yard","Da Big"],["Bashers","Stompers","Boyz","Bonebreakers","Wreckers","Skullcrushers","Blockers","Maulers","Bruisers","Krumpers"]],
undead:[["Graveyard","Black Crypt","Duskmoor","Dead Man's","Cold Grave","Moon Crypt","Bone Yard","Nightfall","Tombstone","Mourning"],["Grinders","Dead","Revenants","Cryptkeepers","Boneguard","Wraiths","Shamblers","Graveborn","Nightwalkers","Skulls"]],
skaven:[["Under-City","Warp Tunnel","Black Sewer","Gnawhole","Rotpipe","Deep Warren","Scurry","Warpstone","Ratway","Chitter"],["Scurry","Gnawers","Quickclaws","Sneaks","Vermin","Tunnelers","Warp-Runners","Plague Rats","Skitterers","Clawpack"]],
snotling:[["Mushroom Patch","Muck Heap","Tiny","Snot Bog","Scrap Pile","Fungus","Little","Stink Pit","Wobbly","Bog"],["Mob","Runts","Pests","Gits","Midgets","Pumpers","Nuisances","Sneaks","Wreckers","Muckers"]],
tomb:[["Sunken Tomb","Golden Pyramid","Black Sand","Dune","Ancient","Scarab","Dead King's","Burning Sun","Desert","Obsidian Tomb"],["Guardians","Dynasty","Scorpions","Pharaohs","Anointed","Legion","Charioteers","Bone Kings","Immortals","Sentries"]],
underworld:[["Warp-Tunnel","Under-City","Broken Sewer","Deep Pit","Crooked Tunnel","Warpstone","Lower Levels","Rat-Gob","Black Pipe","Subterranean"],["Misfits","Denizens","Creepers","Sneaks","Mutants","Scoundrels","Tunnelers","Warpers","Outcasts","Raiders"]],
vampire:[["Midnight Court","Crimson Castle","Black Rose","Nightfall","Blood Moon","Raven Court","Dark Manor","Moonlit","Scarlet","Nocturne"],["Bloodlords","Counts","Nightwalkers","Fangs","Nobles","Revenants","Bats","Dreadcourt","Immortals","Drainers"]],
woodelf:[["Greenwood","Moonwood","Wild Grove","Silverleaf","Ancient Forest","Starbough","Deepwood","Autumn Glade","Emerald","Whispering"],["Wardancers","Wildcats","Stags","Dryads","Swiftblades","Rangers","Leafrunners","Hawks","Moonrunners","Thorns"]],
slann:[["Star Temple","Celestial Pool","Frog Star","Jade Temple","Ancient Star","Moon Pool","Sky Temple","Sacred Pond","Golden Star","Astral"],["Leapers","Starjumpers","Pogo Priests","Frogs","Skyhoppers","Temple Guard","Prophets","Jumpers","Seers","Comets"]]
};
function teamNameCat(t){
  if(t==="Amazon")return"amazon";if(t==="Black Orc")return"blackorc";if(t==="Bretonnian")return"breton";
  if(t==="Chaos Dwarf")return"chaosdwarf";if(t==="Chaos Renegade")return"renegade";if(t==="Chaos Chosen")return"chaos";
  if(t==="Dark Elf")return"darkelf";if(t==="Dwarf")return"dwarf";if(t==="Elven Union"||t==="High Elf")return"elf";
  if(t==="Gnome")return"gnome";if(t==="Goblin")return"goblin";if(t==="Halfling")return"halfling";
  if(t==="Human")return"human";if(t==="Imperial Nobility")return"imperial";if(t==="Khorne")return"khorne";
  if(t==="Lizardmen")return"lizard";if(t==="Necromantic Horror")return"necromantic";if(t==="Norse")return"norse";
  if(t==="Nurgle")return"nurgle";if(t==="Ogre")return"ogre";if(t==="Old World Alliance")return"oldworld";
  if(t==="Orc")return"orc";if(t==="Shambling Undead")return"undead";if(t==="Skaven")return"skaven";
  if(t==="Snotling")return"snotling";if(t==="Tomb Kings")return"tomb";if(t==="Underworld Denizens")return"underworld";
  if(t==="Vampire")return"vampire";if(t==="Wood Elf")return"woodelf";if(t==="Slann")return"slann";return"human"
}
function randomTeamName(){
  const a=TN[teamNameCat(state.team)]||TN.human,old=(el.teamName.value||"").trim().toLowerCase();
  let n="";
  for(let i=0;i<30;i++){n=a[0][Math.random()*a[0].length|0]+" "+a[1][Math.random()*a[1].length|0];if(n.toLowerCase()!==old)break}
  el.teamName.value=n
}

const $=id=>document.getElementById(id),el={team:$("bbTeam"),teamName:$("bbTeamName"),coachName:$("bbCoachName"),budget:$("bbBudget"),pill:$("bbTeamPill"),meta:$("bbMeta"),rule:$("bbRule"),rows:$("bbPlayerRows"),rosterRows:$("bbRosterRows"),count:$("bbPlayerCount"),cost:$("bbTeamCost"),remaining:$("bbRemaining"),rrText:$("bbRerollText"),rrMinus:$("bbRerollMinus"),rrPlus:$("bbRerollPlus"),rerolls:$("bbRerolls"),apo:$("bbApo"),apoText:$("bbApoText"),coachMinus:$("bbCoachMinus"),coachPlus:$("bbCoachPlus"),coaches:$("bbCoaches"),cheerMinus:$("bbCheerMinus"),cheerPlus:$("bbCheerPlus"),cheer:$("bbCheer"),fansMinus:$("bbFansMinus"),fansPlus:$("bbFansPlus"),fans:$("bbFans"),status:$("bbStatus"),reset:$("bbReset"),save:$("bbSave"),load:$("bbLoad"),print:$("bbPrint"),file:$("bbTeamFile"),teamNameRandom:$("bbTeamNameRandom")};
function money(v){const s=v<0?"−":"";return s+new Intl.NumberFormat("en-GB").format(Math.abs(v))}function team(){return TEAMS[state.team]}function pos(id){return team().players.find(p=>p.id===id)}function q(id){return state.roster.filter(r=>r.positionId===id).length}function countPlayers(){return state.roster.length}function playersCost(){return state.roster.reduce((s,r)=>s+(pos(r.positionId)?.cost||0),0)}function totalCost(){return playersCost()+state.rerolls*team().rerollCost+(state.apothecary?team().apoCost:0)+state.coaches*team().coachCost+state.cheerleaders*team().cheerCost+state.fans*FAN_COST}function budget(){const n=Number(el.budget.value);return Number.isFinite(n)&&n>=0?n:0}function groupCount(g){return state.roster.filter(r=>pos(r.positionId)?.group===g).length}function canAdd(p){if(q(p.id)>=p.max||countPlayers()>=team().maxPlayers)return false;if(p.group&&team().specialGroup&&p.group===team().specialGroup.id&&groupCount(p.group)>=team().specialGroup.max)return false;return true}function insignificantCount(){return state.roster.filter(r=>(pos(r.positionId)?.skills||"").includes("Insignificant")).length}
const SKILLREF={"Always Hungry":"Before a Throw Team-mate attempt, roll a D6. On a 1 the thrower may try to eat the team-mate, risking a fumbled throw or the team-mate being removed.","Animal Savagery":"When activated, roll a D6; add +2 for a Block or Blitz. On 4+ act normally. On 1–3, knock down an adjacent standing team-mate if possible; otherwise become Distracted.","Animosity (Goblin)":"Before a Pass or Hand-off to the specified Goblin keyword, roll a D6. On a 1 the player refuses and their activation ends.","Animosity (all)":"Before a Pass or Hand-off to any team-mate, roll a D6. On a 1 the player refuses and their activation ends.","Arm Bar":"If an opponent falls while Dodgeing, Jumping or Leaping out of this player's Tackle Zone, add +1 to either the Armour or Injury roll. A resulting Casualty counts as caused by this player.","Ball & Chain":"The player can only make the Ball & Chain Special Action, moving randomly with the Throw-in Template and automatically blocking standing players entered. Special rules apply if they fall over or leave the pitch.","Block":"On a Both Down block result, this player may choose not to be Knocked Down.","Bloodlust (2+)":"When activated, make the Bloodlust test, with +1 for Block/Blitz. If failed, the vampire must feed on an adjacent Thrall as required or cause a Turnover, become Distracted and drop the ball.","Bloodlust (3+)":"When activated, make the Bloodlust test, with +1 for Block/Blitz. If failed, the vampire must feed on an adjacent Thrall as required or cause a Turnover, become Distracted and drop the ball.","Bombardier":"May declare a Throw Bomb Special Action. The bomb is thrown similarly to a pass; when it explodes it can Knock Down players in or near the blast square.","Bone Head":"When activated, roll a D6. On 2+ act normally; on a 1 the player becomes Distracted.","Brawler":"When this player declares a Block Action, they may re-roll one Both Down result.","Break Tackle":"Once per Turn when Dodgeing, gain an Agility-test bonus based on Strength: +1 at ST3 or less, +2 at ST4, or +3 at ST5+.","Breathe Fire":"May use a Breathe Fire Special Action against a marked standing opponent. The roll can leave the target Prone or Knocked Down; a 1 Knocks Down the fire-breather.","Catch":"May re-roll a failed Agility Test when attempting to Catch the ball.","Chainsaw":"May make a Chainsaw Attack Special Action with +3 to the target's Armour roll; a 1 causes kick-back. The chainsaw can also aid fouls and makes its wielder more vulnerable when down.","Claws":"When this player Knocks Down an opponent during a Block Action, a natural Armour roll of 8+ breaks armour regardless of the opponent's Armour Value.","Cloud Burster":"Passes made by this player cannot be Intercepted.","Dauntless":"When blocking a stronger opponent, roll D6 + this player's ST. If the result beats the opponent's unmodified ST, this player's ST becomes equal to theirs for that Block.","Decay":"Apply +1 to Casualty rolls made against this player.","Defensive":"During the opponent's Turns, opponents Marked by this player cannot use Guard or Put the Boot In.","Dirty Player":"When Fouling, add +1 to either the Armour roll or Injury roll, chosen after rolling.","Disturbing Presence":"Opponents within 3 squares suffer -1 per Disturbing Presence player on relevant Passing, Throw Team-mate, bomb, Interception and Catch tests.","Diving Catch":"May try to Catch a Pass, Throw-in or Kick-off landing in an adjacent Tackle Zone square. Also gains +1 to Catch an accurate pass when standing in its target square.","Diving Tackle":"After an opponent tests to Dodge, Jump or Leap away from this player's Tackle Zone, this player may become Prone to apply -2 to that Agility Test.","Dodge":"Once per Turn, may re-roll one Dodge Agility Test. Also changes how a Stumble block result affects this player unless the blocker has Tackle.","Drunkard":"Apply -1 whenever this player tests to Rush.","Dump-off":"When targeted by an opponent's Block or a directly targeting Special Action, this player may make an immediate Quick Pass before that action is resolved; that pass cannot itself cause a Turnover.","Eye Gouge":"An opponent Pushed Back by this player cannot provide Offensive or Defensive Assists until after that opponent is next activated.","Fend":"When this player is Pushed Back by a Block Action, the opponent normally cannot Follow-up.","Foul Appearance":"An opponent trying to Block or directly target this player must first roll 2+. On a 1 the action is cancelled and that opponent's activation ends.","Frenzy":"If this player Pushes a target during a Block, they must Follow-up if able and, if the target remains standing, must make a second Block against the same target.","Fumblerooski":"During a Move Action while carrying the ball, this player may place the ball on the ground in a square they move out of without causing a Turnover.","Give and Go":"After completing a Quick Pass or Hand-off without causing a Turnover, this player may continue moving with any movement remaining.","Grab":"On a Push, choose any unoccupied square adjacent to the target as the push square. The target cannot use Sidestep. Grab and Frenzy are incompatible.","Guard":"May provide Offensive and Defensive Assists on Block Actions even while Marked.","Hail Mary Pass":"May target any square on the pitch, treating the throw as a Long Bomb; an Accurate result becomes Inaccurate and the pass cannot be Intercepted.","Hatred (Troll)":"When blocking a Troll, this player may re-roll one Player Down result.","Hit and Run":"After this player resolves a Block or Stab and remains Standing, they may move one free square ignoring Tackle Zones, ending the move without Marking or being Marked by an opponent.","Horns":"When this player performs the Block portion of a Blitz Action, increase their Strength by 1 for that Block.","Hypnotic Gaze":"May use Hypnotic Gaze against an adjacent standing opponent; on success the target becomes Distracted, losing its Tackle Zone and ability to use Active skills until it is next activated.","Insignificant":"When drafting a team, players with Insignificant may not outnumber players without it.","Iron Hard Skin":"Armour rolls against this player cannot be modified, and Claws cannot be used against them.","Juggernaut":"During a Blitz, may treat Both Down as Pushed Back. Opponents cannot use Fend, Stand Firm or Wrestle against that Blitz Block.","Jump Up":"May stand from Prone for free. A Prone player may also attempt an Agility Test to stand and make a Block Action.","Kick Team-mate":"May declare a Kick Team-mate Special Action, broadly like Throw Team-mate but separate from the team's normal throw; a fumbled kick can Injure the kicked player.","Leap":"During movement, may Leap over one adjacent square. It works like Jumping but reduces the negative modifier by 1, to a minimum of -1.","Loner (3+)":"Before using a Team Re-roll for this player, roll 3+. If failed, the re-roll is lost and the original result stands.","Loner (4+)":"Before using a Team Re-roll for this player, roll 4+. If failed, the re-roll is lost and the original result stands.","Mighty Blow":"When this player Knocks Down an opponent during a Block Action, add +1 to either the Armour roll or Injury roll, chosen after rolling.","My Ball":"While holding the ball, this player cannot willingly give it up by Pass, Hand-off or similar friendly effects.","Nerves of Steel":"Ignore modifiers for being Marked when Catching the ball or making a Passing Ability Test.","No Ball":"This player can never possess the ball and automatically fails Catch or Pick-up attempts; they also cannot Intercept.","On the Ball":"May move up to 3 squares when an opponent declares a Pass, before the pass roll. On a receiving kick-off, one eligible player with this skill may also move up to 3 squares after deviation.","Pass":"May re-roll a failed Passing Ability Test when performing a Pass Action.","Pick-me-up":"At the end of each opponent Turn, Prone team-mates within 3 squares of a standing player with this trait may stand on a 5+.","Plague Ridden":"Once per game, a qualifying opponent killed by this player's Block may generate a new Lineman in Reserves, subject to the trait's restrictions.","Pogo":"May Pogo over one adjacent square during movement, using Jump rules but ignoring the usual negative Jump modifiers.","Prehensile Tail":"An opponent Dodgeing, Jumping or Leaping away from this player's Tackle Zone suffers an additional -1 to the Agility Test.","Pro":"During this player's activation, attempt a 3+ to re-roll one eligible die. If Pro is attempted, that die cannot then be re-rolled from another source.","Projectile Vomit":"May target an adjacent standing opponent with a Special Action. On 2+ make an unmodified Armour roll against the target; on a 1 the vomiter risks the Armour roll instead.","Punt":"May move and then Punt the ball using the Throw-in Template for direction and distance. A ball resting on the ground does not itself cause a Turnover, but opponent possession or the crowd does.","Really Stupid":"When activated, roll 4+, gaining +2 if an eligible standing team-mate is adjacent. On failure the player becomes Distracted.","Regeneration":"When this player suffers a Casualty, roll a D6 before the Casualty roll. On 4+ ignore the Casualty and place the player in Reserves.","Right Stuff":"This player may be thrown by a team-mate with Throw Team-mate, even while Prone.","Safe Pair of Hands":"If this ball-carrier would become Prone, they may place the ball in an adjacent empty square instead of letting it Bounce.","Safe Pass":"A natural 1 on this player's Passing Ability Test does not Fumble; the player keeps the ball, their activation ends, and no Turnover is caused.","Secret Weapon":"At the end of a Drive in which this player took part, they are Sent-off.","Shadowing":"When an opponent Dodges out of this player's Tackle Zone, roll a D6; on 4+ this player moves into the vacated square. Uses per Turn are limited by MA.","Sidestep":"When Pushed Back, this player's coach may choose any adjacent unoccupied square for the push instead of the opposing coach.","Sprint":"May attempt one additional Rush during a Move Action.","Stab":"May make a Stab Special Action against an adjacent standing opponent, making an unmodified Armour roll instead of a normal Block.","Stand Firm":"When this player would be Pushed Back during a Block Action, they may choose to remain in their square.","Steady Footing":"Whenever this player would be Knocked Down or Fall Over, roll a D6. On a 6 they remain standing; if during their activation, they continue and no Turnover is caused.","Strip Ball":"When this player Pushes a ball-carrier during a Block, the opponent drops the ball in the square they are pushed into and it Bounces.","Strong Arm":"Gain +1 to the Passing Ability Test when performing a Throw Team-mate Action.","Stunty":"Ignores negative Dodge modifiers for being Marked, suffers -1 to Intercept, and uses the Stunty Injury Table.","Sure Feet":"Once per Turn, may re-roll one D6 when attempting to Rush.","Sure Hands":"May re-roll a failed Pick-up attempt (except Secure the Ball) and is protected from Strip Ball.","Swoop":"When thrown by Throw Team-mate, may use controlled template movement instead of normal Scatter and may re-roll the landing Agility Test.","Tackle":"Opponents leaving this player's Tackle Zone cannot use Dodge; when this player Blocks, the target does not benefit from Dodge against a Stumble result.","Take Root":"When activated while standing, roll 2+. On a 1 the player becomes Rooted and cannot move, Follow-up, be pushed, or leave the square until the condition ends.","Taunt":"When this player is Pushed Back by an opponent's Block, this player's coach may force that opponent to Follow-up.","Tentacles":"When an opponent tries to Dodge, Jump or Leap away, roll D6 + this player's ST - opponent ST. On 6+ (or natural 6) the opponent stays and their activation ends.","Thick Skull":"Makes Knocked Out Injury results less likely: normally only a 9 causes KO and an 8 becomes Stunned; Stunty players use the adjusted thresholds in the rule.","Throw Team-mate":"May declare a Throw Team-mate Action and throw an eligible team-mate with Right Stuff.","Timmm-ber!":"If this MA2-or-less player stands up, add +1 to the stand-up roll for each adjacent open standing team-mate; a natural 1 still fails.","Titchy":"Gain +1 to Dodge Agility Tests, but this player's Tackle Zone does not impose the usual -1 on opponents Dodgeing into it.","Trickster":"When directly targeted by a Block or eligible Special Action, this player may relocate to another empty square adjacent to the attacker before the action is resolved.","Unchannelled Fury":"When activated, roll 4+, gaining +2 for Block or Blitz. On 1–3 the player's activation immediately ends.","Unsteady":"This player may not declare Secure the Ball Actions.","Very Long Legs":"Gain +1 to Leap/Jump Agility Tests and +2 to Intercept tests; also ignore Cloud Burster.","Wrestle":"On a Both Down result involving this player, they may choose to place both players Prone instead of applying the normal Both Down result."};
function splitSkillList(v){let a=[],x="",d=0;for(const c of String(v||"")){if(c==="(")d++;else if(c===")")d=Math.max(0,d-1);if(c===","&&d===0){if(x.trim())a.push(x.trim());x=""}else x+=c}if(x.trim())a.push(x.trim());return a}
function rosterSkillRefs(){const m=new Map;state.roster.forEach(r=>{const p=pos(r.positionId);splitSkillList(p.skills).forEach(raw=>{const key=raw.replace(/\*$/,"").trim();if(!key)return;let e=m.get(key);if(!e){e={display:raw,key:key,positions:new Set};m.set(key,e)}e.positions.add(p.position)})});return [...m.values()].sort((a,b)=>a.key.localeCompare(b.key))}
function safeFileName(v){return String(v||state.team||"blood-bowl-team").trim().replace(/[^\w\- ]+/g,"").replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,70)||"blood-bowl-team"}
function saveTeam(){

  const rosterForSave = state.roster.map((r, i) => {
    const p = pos(r.positionId);

    return {
      // Team Creator data
      uid: r.uid,
      positionId: r.positionId,
      name: String(r.name || ""),

      // League-import snapshot
      number: i + 1,
      position: p ? p.position : "",
      ma: p ? p.ma : "",
      st: p ? p.st : "",
      ag: p ? p.ag : "",
      pa: p ? p.pa : "",
      av: p ? p.av : "",
      skills: p ? p.skills : "",
      primary: p ? p.primary : "",
      secondary: p ? p.secondary : "",
      cost: p ? Number(p.cost) || 0 : 0
    };
  });

  const stateForSave = {
    ...state,
    roster: rosterForSave
  };

  const d = {
    app: "Rumble Train Blood Bowl Team Builder",

    // Save-file format
    version: "5.19",
    schemaVersion: 2,

    savedAt: new Date().toISOString(),

    teamName: el.teamName.value,
    coachName: el.coachName.value,
    budget: el.budget.value,

    // Useful Commissioner validation values
    teamCost: totalCost(),
    treasuryRemaining: budget() - totalCost(),
    playerCount: countPlayers(),

    state: stateForSave
  };

  const u="https://manbotgaming-star.github.io/rumbletrain-blood-bowl/team-builder/save-team.html?v=4.7#"+encodeURIComponent(JSON.stringify(d));

  const w = window.open(u, "_blank");

  if (!w) {
    alert(
      "Your browser blocked the save window. " +
      "Please allow pop-ups for rumbletrain.com and try again."
    );
  }
}
function applyLoadedTeam(d){
  if(!d||!d.state||!TEAMS[d.state.team])throw new Error("This is not a valid Rumble Train team file.");
  const t=TEAMS[d.state.team],valid=new Set(t.players.map(p=>p.id)),raw=Array.isArray(d.state.roster)?d.state.roster:[];
  state={
    team:d.state.team,
    roster:raw.filter(r=>r&&valid.has(r.positionId)).slice(0,t.maxPlayers).map((r,i)=>({uid:i+1,positionId:r.positionId,name:String(r.name||"").slice(0,80)})),
    rerolls:Math.max(0,Math.min(REROLL_MAX,Number(d.state.rerolls)||0)),
    apothecary:!!d.state.apothecary&&t.apothecary,
    coaches:Math.max(0,Math.min(t.coachMax,Number(d.state.coaches)||0)),
    cheerleaders:Math.max(0,Math.min(t.cheerMax,Number(d.state.cheerleaders)||0)),
    fans:Math.max(0,Math.min(FAN_MAX,Number(d.state.fans)||0))
  };
  uid=state.roster.length+1;el.team.value=state.team;el.teamName.value=String(d.teamName||"").slice(0,60);el.coachName.value=String(d.coachName||"").slice(0,60);
  const b=Number(d.budget);el.budget.value=Number.isFinite(b)&&b>=0?b:1000000;buildRows();renderTeamInfo();buildRoster();update()
}
function loadTeam(){el.file.value="";el.file.click()}
function loadTeamFile(file){
  if(!file)return;
  const r=new FileReader();
  r.onload=()=>{try{applyLoadedTeam(JSON.parse(r.result));alert("Team file loaded.")}catch(e){alert(e.message||"Unable to load this team file.")}};
  r.onerror=()=>alert("Unable to read this team file.");r.readAsText(file)
}
function printTeam(){
 const t=team(),w=open("","_blank"),
 rows=state.roster.map((r,i)=>{const p=pos(r.positionId);return `<tr><td>${i+1}</td><td>${esc(r.name)||"—"}</td><td class="boldcol">${esc(p.position)}</td><td>${esc(p.ma)}</td><td>${esc(p.st)}</td><td>${esc(p.ag)}</td><td>${esc(p.pa)}</td><td>${esc(p.av)}</td><td class="boldcol">${esc(p.skills)||"—"}</td><td class="spp">&nbsp;</td><td class="inj">&nbsp;</td><td>${money(p.cost)}</td></tr>`}).join(""),
 refs=rosterSkillRefs(),
 refRows=refs.length?refs.map(x=>`<tr><td class="skillname">${esc(x.display)}</td><td class="usedby">${esc([...x.positions].join(", "))}</td><td>${esc(SKILLREF[x.key]||"Refer to the current Blood Bowl Third Season rules for the full effect of this ability.")}</td></tr>`).join(""):`<tr><td colspan="3">No starting Skills or Traits are present on this roster.</td></tr>`,
 usedPositionIds=new Set(state.roster.map(r=>r.positionId)),
 advRows=t.players.filter(p=>usedPositionIds.has(p.id)).map(p=>`<tr><td class="advPos">${esc(p.position)}</td><td>${esc(p.primary||"—")}</td><td>${esc(p.secondary||"—")}</td></tr>`).join(""),
 statsRows=Array.from({length:20},(_,i)=>{const r=state.roster[i],p=r?pos(r.positionId):null;return `<tr><td>${i+1}</td><td class="statName">${r?(esc(r.name)||""):""}</td><td class="statPos">${p?esc(p.position):""}</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`}).join("");
 w.document.write(`<title>${esc(el.teamName.value||t.name)} Roster</title>
 <style>
 @import url('https://fonts.googleapis.com/css2?family=Graduate&display=swap');
 @page{size:A4 landscape;margin:8mm}
 *{box-sizing:border-box}
 body{font:7pt 'Graduate',Impact,'Arial Black',sans-serif;margin:0;color:#153e52}
 h1,h2,.display{font-family:'Graduate',Impact,'Arial Black',sans-serif;letter-spacing:.02em}
 h1{margin:0 0 3px;font-size:17pt}
 h2{margin:0 0 5px;font-size:15pt}
 p{margin:3px 0}
 table{width:94%;margin-left:auto;margin-right:auto;border-collapse:collapse;margin-top:6px;font-family:inherit}
 th,td{border:1px solid #999;padding:2px 3px;text-align:left;vertical-align:top;font-weight:400}
 th{background:#153e52;color:white;font-weight:700}
 .spp{height:18px}.inj{height:18px}
 .summary{display:flex;gap:5px;margin:5px auto 3px;width:94%}
 .summaryBox{border:1px solid #9fb0b8;border-radius:5px;padding:3px 6px;min-width:110px;background:#f6f8f9}
 .summaryBox b{display:block;font-size:5.8pt;text-transform:uppercase;letter-spacing:.04em;color:#60747e}
 .summaryBox strong{display:block;font-size:8.5pt;margin-top:1px}
 .extrasTitle{font-size:10.5pt;margin:7px 3% 3px}
 .extrasRow{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin:2px auto 0;width:94%}
 .extraCompact{border:1px solid #153e52;border-radius:4px;padding:3px 4px;background:#f8fafb;min-height:31px;text-align:center}
 .extraCompact .sectionHead{font-size:5.4pt;letter-spacing:.01em;text-transform:uppercase;color:#526b77;line-height:1.05}
 .extraCompact .value{font-size:9.5pt;font-weight:700;line-height:1.05;margin-top:2px}
 .printPage{width:100%}.printPage:not(:last-child){page-break-after:always;break-after:page}.refpage{page-break-before:auto;break-before:auto}
 .ref{font-size:7pt}
 .ref .intro{font-size:6.5pt;margin-bottom:5px}
 .ref table{font-size:6.6pt;margin-top:5px;line-height:1.18}
 .ref th,.ref td{padding:3px 4px}
 .ref th{font-size:6.5pt}
 .ref th:nth-child(1){width:18%}.ref th:nth-child(2){width:25%}
 .skillname{font-size:6.6pt;white-space:nowrap;color:#153e52;font-weight:700}.boldcol,.usedby{font-weight:700}.rosterTable{table-layout:fixed;font-size:6.7pt}
 .rosterTable th,.rosterTable td{overflow-wrap:anywhere;word-break:normal}
 .rosterTable .c-num{width:3%}
 .rosterTable .c-name{width:16%}
 .rosterTable .c-pos{width:15%}
 .rosterTable .c-stat{width:3.6%}
 .rosterTable .c-skills{width:24%}
 .rosterTable .c-spp{width:4%}
 .rosterTable .c-injury{width:8%}
 .rosterTable .c-cost{width:8%}
 .rosterTable th:nth-child(4),.rosterTable th:nth-child(5),.rosterTable th:nth-child(6),.rosterTable th:nth-child(7),.rosterTable th:nth-child(8),
 .rosterTable td:nth-child(4),.rosterTable td:nth-child(5),.rosterTable td:nth-child(6),.rosterTable td:nth-child(7),.rosterTable td:nth-child(8),
 .rosterTable th:nth-child(10),.rosterTable td:nth-child(10),.rosterTable th:nth-child(12),.rosterTable td:nth-child(12){text-align:center}
 .rosterTable td:nth-child(12),.rosterTable th:nth-child(12){white-space:nowrap}
.rosterTable td:nth-child(2){font-size:6.6pt;font-weight:400;letter-spacing:0}

 .advTitle{font-size:9.5pt;margin:8px 3% 3px}
 .advTable{width:58%;margin:3px 3% 0;font-size:6.2pt;table-layout:fixed}
 .advTable th,.advTable td{padding:3px 4px}
 .advTable th:nth-child(1){width:62%}
 .advTable th:nth-child(2),.advTable th:nth-child(3){width:19%;text-align:center}
 .advTable td:nth-child(2),.advTable td:nth-child(3){text-align:center;font-weight:700}
 .advPos{font-weight:700}
 .accessLegend{margin:4px 3% 0;font-size:5.4pt;color:#555;line-height:1.3}
 .foot{margin-top:6px;font-size:5.8pt;color:#555;line-height:1.25}
 .statspage{page-break-before:auto;break-before:auto}
 .statsTopRow{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;width:100%;margin:0 0 5px;padding:0}
 .statsTitle{flex:1;min-width:260px;margin:0;padding:0}
 .statsFields{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;width:54%;margin:0 3% 0 0}
 .statsField{border:1px solid #153e52;border-radius:4px;padding:4px 5px;background:#f8fafb;min-height:31px;text-align:center}
 .statsField .sectionHead{font-size:5.4pt;letter-spacing:.01em;text-transform:uppercase;color:#526b77;line-height:1.05}
 .statsField .writeLine{display:block;height:11px;border-bottom:1px solid #7f9199;margin:4px 7px 0}
 .statsTable{table-layout:fixed;width:96%;margin:5px auto 0;font-size:6pt}
 .statsTable th,.statsTable td{height:19px;padding:2px 3px}
 .statsTable .sc-num{width:3%}
 .statsTable .sc-name{width:17%}
 .statsTable .sc-pos{width:15%}
 .statsTable .sc-mini{width:5.9%}
 .statsTable th:nth-child(n+4),.statsTable td:nth-child(n+4){text-align:center}
 .statsTable .statName{font-size:5.9pt;font-weight:400}
 .statsTable .statPos{font-weight:700}
 .statsTable th{font-size:5.5pt;line-height:1.05;white-space:normal}
 .statsLegend{width:96%;margin:6px auto 0;font-size:5.2pt;color:#555;line-height:1.35}
 @media screen{.printPage{margin-bottom:28px;border-bottom:1px dashed #b7c4ca;padding-bottom:18px}.printPage:last-child{border-bottom:0}}@media print{button{display:none}.printPage{page-break-after:always;break-after:page}.printPage:last-child{page-break-after:auto;break-after:auto}}
 </style>
 <section class="printPage rosterpage">
 <h1>${esc(el.teamName.value||t.name)}</h1>
 <p><b>Team:</b> ${esc(t.name)} &nbsp; <b>Coach:</b> ${esc(el.coachName.value)||"—"}</p>
 <div class="summary">
   <div class="summaryBox"><b>Players</b><strong>${countPlayers()}</strong></div>
   <div class="summaryBox"><b>Team Cost</b><strong>${money(totalCost())}</strong></div>
   <div class="summaryBox"><b>Treasury</b><strong>${money(budget()-totalCost())}</strong></div>
 </div>
 <table class="rosterTable">
 <colgroup>
   <col class="c-num"><col class="c-name"><col class="c-pos">
   <col class="c-stat"><col class="c-stat"><col class="c-stat"><col class="c-stat"><col class="c-stat">
   <col class="c-skills"><col class="c-spp"><col class="c-injury"><col class="c-cost">
 </colgroup>
 <tr><th>#</th><th>Name</th><th>Position</th><th>MA</th><th>ST</th><th>AG</th><th>PA</th><th>AV</th><th>Skills / Traits</th><th>SPP</th><th>Injury</th><th>Cost</th></tr>${rows}</table>
 <div class="extrasTitle display">Team Extras</div>
 <div class="extrasRow">
   <div class="extraCompact"><div class="sectionHead">Team Re-rolls</div><div class="value">${state.rerolls}</div></div>
   <div class="extraCompact"><div class="sectionHead">Apothecary</div><div class="value">${state.apothecary?"YES":"NO"}</div></div>
   <div class="extraCompact"><div class="sectionHead">Assistant Coaches</div><div class="value">${state.coaches}</div></div>
   <div class="extraCompact"><div class="sectionHead">Cheerleaders</div><div class="value">${state.cheerleaders}</div></div>
   <div class="extraCompact"><div class="sectionHead">Dedicated Fans</div><div class="value">${state.fans}</div></div>
 </div>
 </section>
 <section class="printPage refpage ref">
 <h2>Skills &amp; Traits Reference</h2>
 <p class="intro"><b>${esc(el.teamName.value||t.name)}</b> — only Skills and Traits used by players on this roster are listed.</p>
 <table><tr><th>Skill / Trait</th><th>Used By</th><th>Quick Explanation</th></tr>${refRows}</table>

 <div class="advTitle display">Position Advancement Reference</div>
 <table class="advTable">
   <tr><th>Position</th><th>Primary</th><th>Secondary</th></tr>
   ${advRows}
 </table>
 <p class="accessLegend"><b>G</b> General &nbsp; • &nbsp; <b>A</b> Agility &nbsp; • &nbsp; <b>S</b> Strength &nbsp; • &nbsp; <b>P</b> Passing &nbsp; • &nbsp; <b>D</b> Devious &nbsp; • &nbsp; <b>M</b> Mutation</p>

 <p class="foot">Quick-reference summaries for Blood Bowl Third Season play. An asterisk (*) in the roster indicates a mandatory ability. For unusual interactions and complete wording, consult the current official rules.</p>
 </section>

 <section class="printPage statspage">
   <div class="statsTopRow">
     <div class="statsTitle">
       <h2>Player Game Stats Tracker</h2>
       <p><b>${esc(el.teamName.value||t.name)}</b> — ${esc(t.name)}</p>
     </div>

     <div class="statsFields">
       <div class="statsField"><div class="sectionHead">Game</div><span class="writeLine"></span></div>
       <div class="statsField"><div class="sectionHead">Opponent</div><span class="writeLine"></span></div>
       <div class="statsField"><div class="sectionHead">Date</div><span class="writeLine"></span></div>
     </div>
   </div>

   <table class="statsTable">
     <colgroup>
       <col class="sc-num"><col class="sc-name"><col class="sc-pos">
       <col class="sc-mini"><col class="sc-mini"><col class="sc-mini"><col class="sc-mini">
       <col class="sc-mini"><col class="sc-mini"><col class="sc-mini"><col class="sc-mini">
       <col class="sc-mini"><col class="sc-mini"><col class="sc-mini">
     </colgroup>
     <tr>
       <th>#</th><th>Player Name</th><th>Position</th>
       <th>Pass Att</th><th>COMP</th><th>CATCH</th><th>TTM</th><th>LAND</th>
       <th>INT</th><th>TD</th><th>CAS</th><th>KO</th><th>FOUL</th><th>MVP</th>
     </tr>
     ${statsRows}
   </table>

   <div class="statsLegend">
     <b>Pass Att</b> = Pass attempts &nbsp; • &nbsp;
     <b>COMP</b> = Successful completions &nbsp; • &nbsp;
     <b>CATCH</b> = Passes caught &nbsp; • &nbsp;
     <b>TTM</b> = Successful Throw Team-mate completions &nbsp; • &nbsp;
     <b>LAND</b> = Successful landings after being thrown &nbsp; • &nbsp;
     <b>INT</b> = Interceptions &nbsp; • &nbsp;
     <b>TD</b> = Touchdowns &nbsp; • &nbsp;
     <b>CAS</b> = SPP-earning casualties &nbsp; • &nbsp;
     <b>KO</b> = Opponents knocked out &nbsp; • &nbsp;
     <b>FOUL</b> = Fouls made &nbsp; • &nbsp;
     <b>MVP</b> = 0 or 1
   </div>
 </section>`);
 w.document.close();
 const doPrint=()=>setTimeout(()=>w.print(),120);
 if(w.document.fonts&&w.document.fonts.ready)w.document.fonts.ready.then(doPrint).catch(()=>setTimeout(()=>w.print(),700));
 else setTimeout(()=>w.print(),700)
}function populateTeams(){el.team.innerHTML=Object.keys(TEAMS).map(n=>`<option value="${esc(n)}">${esc(TEAMS[n].name||n)}</option>`).join("");el.team.value=state.team}
function buildRows(){el.rows.innerHTML=team().players.map(p=>`<tr><td><div class="qty"><button type="button" data-a="minus" data-id="${p.id}">−</button><span class="num" id="qty-${p.id}">${q(p.id)}</span><button type="button" data-a="plus" data-id="${p.id}">+</button></div></td><td class="pos">${esc(p.position)}</td><td class="center">0–${p.max}</td><td>${money(p.cost)}</td><td class="center">${esc(p.ma)}</td><td class="center">${esc(p.st)}</td><td class="center">${esc(p.ag)}</td><td class="center">${esc(p.pa)}</td><td class="center">${esc(p.av)}</td><td class="skills">${esc(p.skills)||"—"}</td><td class="center access">${esc(p.primary)||"—"}</td><td class="center access">${esc(p.secondary)||"—"}</td></tr>`).join("");el.rows.querySelectorAll("button[data-a]").forEach(b=>b.onclick=()=>changePlayer(b.dataset.id,b.dataset.a==="plus"?1:-1))}
function changePlayer(id,d){const p=pos(id);if(!p)return;if(d>0){if(!canAdd(p))return;state.roster.push({uid:uid++,positionId:id,name:""})}else{for(let i=state.roster.length-1;i>=0;i--){if(state.roster[i].positionId===id){state.roster.splice(i,1);break}}}renderAll()}
function buildRoster(){if(!state.roster.length){el.rosterRows.innerHTML='<tr><td colspan="11" class="empty">Choose players above and they will appear here individually.</td></tr>';return}el.rosterRows.innerHTML=state.roster.map((r,i)=>{const p=pos(r.positionId);return `<tr><td class="center"><strong>${i+1}</strong></td><td><div class="namecell"><input class="nameinput" data-uid="${r.uid}" value="${esc(r.name)}" placeholder="Player name"><button class="mini" data-rand="${r.uid}" type="button" title="Random team-themed name">🎲</button></div></td><td class="pos">${esc(p.position)}</td><td class="center">${esc(p.ma)}</td><td class="center">${esc(p.st)}</td><td class="center">${esc(p.ag)}</td><td class="center">${esc(p.pa)}</td><td class="center">${esc(p.av)}</td><td class="skills">${esc(p.skills)||"—"}</td><td>${money(p.cost)}</td><td><button class="mini remove" data-remove="${r.uid}" type="button" title="Remove player">×</button></td></tr>`}).join("");el.rosterRows.querySelectorAll("input[data-uid]").forEach(inp=>inp.oninput=()=>{const r=state.roster.find(x=>x.uid===Number(inp.dataset.uid));if(r)r.name=inp.value});el.rosterRows.querySelectorAll("button[data-rand]").forEach(b=>b.onclick=()=>{const r=state.roster.find(x=>x.uid===Number(b.dataset.rand));if(r){r.name=randomName(pos(r.positionId),r.uid);buildRoster()}});el.rosterRows.querySelectorAll("button[data-remove]").forEach(b=>b.onclick=()=>{state.roster=state.roster.filter(r=>r.uid!==Number(b.dataset.remove));renderAll()})}
function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function renderTeamInfo(){const t=team();$("bbCoachText").textContent=`0–${t.coachMax} • ${money(t.coachCost)} each`;$("bbCheerText").textContent=`0–${t.cheerMax} • ${money(t.cheerCost)} each`;el.pill.textContent=t.name;el.rrText.textContent=`0–${REROLL_MAX} • ${money(t.rerollCost)} each`;el.meta.innerHTML=`<span><strong>Re-rolls:</strong> ${money(t.rerollCost)} each</span><span><strong>Apothecary:</strong> ${t.apothecary?"Yes":"No"}</span><span><strong>Roster:</strong> ${t.minPlayers}–${t.maxPlayers} players</span>`;if(t.note){el.rule.style.display="block";el.rule.textContent=t.note}else{el.rule.style.display="none";el.rule.textContent=""}el.apo.disabled=!t.apothecary;if(!t.apothecary)state.apothecary=false;el.apoText.textContent=t.apothecary?`${money(team().apoCost)} • Available`:"Not available to this team"}
function updateButtons(){team().players.forEach(p=>{const minus=el.rows.querySelector(`button[data-a="minus"][data-id="${p.id}"]`),plus=el.rows.querySelector(`button[data-a="plus"][data-id="${p.id}"]`),n=$("qty-"+p.id);if(n)n.textContent=q(p.id);if(minus)minus.disabled=q(p.id)<=0;if(plus)plus.disabled=!canAdd(p)});el.rrMinus.disabled=state.rerolls<=0;el.rrPlus.disabled=state.rerolls>=REROLL_MAX;el.coachMinus.disabled=state.coaches<=0;el.coachPlus.disabled=state.coaches>=team().coachMax;el.cheerMinus.disabled=state.cheerleaders<=0;el.cheerPlus.disabled=state.cheerleaders>=team().cheerMax;el.fansMinus.disabled=state.fans<=0;el.fansPlus.disabled=state.fans>=FAN_MAX}
function updateStatus(){const c=countPlayers(),spent=totalCost(),rem=budget()-spent,ins=insignificantCount(),non=c-ins;el.status.className="status";if(spent>budget()){el.status.classList.add("bad");el.status.textContent="Over budget by "+money(Math.abs(rem))+". Remove players or team extras.";return}if(c<team().minPlayers){const need=team().minPlayers-c;el.status.classList.add("warn");el.status.textContent="Add "+need+" more player"+(need===1?"":"s")+" to reach the "+team().minPlayers+"-player minimum.";return}if(ins>non){el.status.classList.add("bad");el.status.textContent="Roster composition warning: players with the Insignificant trait may not outnumber players without it.";return}el.status.classList.add("ok");el.status.textContent="Starting roster is within budget with "+c+" players and "+money(rem)+" remaining."}
function update(){const c=countPlayers(),spent=totalCost(),rem=budget()-spent;el.count.textContent=c+" / "+team().maxPlayers;el.cost.textContent=money(spent);el.remaining.textContent=money(rem);el.remaining.style.color=rem<0?"#8a2424":"";el.rerolls.textContent=state.rerolls;el.apo.checked=state.apothecary;el.coaches.textContent=state.coaches;el.cheer.textContent=state.cheerleaders;el.fans.textContent=state.fans;updateButtons();updateStatus()}
function renderAll(){buildRoster();updateButtons();updateStatus();update()}
function resetRoster(resetBudget=false){state.roster=[];state.rerolls=0;state.apothecary=false;state.coaches=0;state.cheerleaders=0;state.fans=0;if(resetBudget)el.budget.value=1000000;buildRows();buildRoster();renderTeamInfo();update()}
function step(key,delta,max){state[key]=Math.max(0,Math.min(max,state[key]+delta));update()}
el.team.addEventListener("change",()=>{state.team=el.team.value;resetRoster(false)});el.rrMinus.onclick=()=>step("rerolls",-1,REROLL_MAX);el.rrPlus.onclick=()=>step("rerolls",1,REROLL_MAX);el.apo.onchange=()=>{state.apothecary=team().apothecary&&el.apo.checked;update()};el.coachMinus.onclick=()=>step("coaches",-1,team().coachMax);el.coachPlus.onclick=()=>step("coaches",1,team().coachMax);el.cheerMinus.onclick=()=>step("cheerleaders",-1,team().cheerMax);el.cheerPlus.onclick=()=>step("cheerleaders",1,team().cheerMax);el.fansMinus.onclick=()=>step("fans",-1,FAN_MAX);el.fansPlus.onclick=()=>step("fans",1,FAN_MAX);el.budget.oninput=update;el.reset.onclick=()=>resetRoster(true);el.teamNameRandom.onclick=randomTeamName;el.save.onclick=saveTeam;el.load.onclick=loadTeam;el.file.onchange=()=>loadTeamFile(el.file.files&&el.file.files[0]);el.print.onclick=printTeam;
populateTeams();buildRows();renderTeamInfo();buildRoster();update();
})();
  } catch(error) {
    console.error("RumbleTrain Firebase Team Builder:",error);
    mount.textContent="Unable to load Blood Bowl reference data: "+(error.message||error)+". Please refresh to retry.";
  }
  })();
})();
