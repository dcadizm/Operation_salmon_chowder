// Operation SALMON CHOWDER — project data, transcribed from Operation_Salmon_Chowder.pdf
window.OSC = {
  roles: {
    EFFO: { title: "Executive Fish & Flavor Officer", color: "#e0653a",
      resp: "Owns salmon preparation, mandatory tasting, salinity governance and final flavor acceptance. Exclusive authority over salt deployment." },
    CPO:  { title: "Chief Potato Officer", color: "#c9a227",
      resp: "Owns potato processing, dimensional standardization, tenderness certification and chowder consistency." },
    BOM:  { title: "Bacon Operations Manager", color: "#b03a48",
      resp: "Owns bacon processing, fat management and cooking infrastructure. Prevents unauthorized bacon consumption." },
    DBI:  { title: "Director of Bread Infrastructure", color: "#a9743f",
      resp: "Owns edible container engineering, moisture resistance, structural integrity and customer delivery infrastructure." },
    SCIM: { title: "Senior Chowder Integration Manager", color: "#3a7ca5",
      resp: "Owns ingredient integration, liquid management, sequencing and production coordination. Explicitly prohibited from just managing." }
  },
  phases: [
    { n: 1, name: "Mobilization", window: "0–5 min", milestone: "Ingredients assessed" },
    { n: 2, name: "Component development", window: "5–15 min", milestone: "Ingredients prepared" },
    { n: 3, name: "Systems integration", window: "15–35 min", milestone: "Chowder base cooked" },
    { n: 4, name: "Production readiness", window: "35–45 min", milestone: "Chowder and bowls ready" },
    { n: 5, name: "General availability", window: "45–55 min", milestone: "Customers served" }
  ],
  // id, phase, owner, minutes (estimate), deps, title, instructions, done
  tasks: [
    ["F01",1,"EFFO",3,[],"Establish Baseline Salinity Index (BSI)","Open and taste smoked salmon. Classify as Low, Medium or High. Inform the entire team.","BSI published."],
    ["P01",1,"CPO",5,[],"Potato asset discovery","Wash and peel all five potatoes.","All potatoes peeled."],
    ["B01",1,"BOM",5,[],"Bacon decomposition","Dice six bacon slices into small pieces.","Bacon ready for frying."],
    ["D01",1,"DBI",3,[],"Bread infrastructure assessment","Inspect all six bread bowls. Identify cutting boundaries and preheat oven to 350°F.","Bowls inspected; oven preheating."],
    ["I01",1,"SCIM",5,[],"Aromatic component preparation","Peel and dice onion. Peel garlic.","Onion diced; garlic peeled."],

    ["F02",2,"EFFO",5,["F01"],"Salmon decomposition","Remove remaining skin and bones, if any. Break salmon into bite-sized chunks.","Salmon ready for integration."],
    ["F03",2,"EFFO",3,["F02"],"Garnish development","Wash, dry and chop parsley. Refrigerate salmon until needed.","Garnish ready; salmon secured."],
    ["P02",2,"CPO",5,["P01"],"Potato standardization","Dice potatoes into approximately ½-inch cubes.","Potatoes uniformly diced."],
    ["P03",2,"CPO",2,["P02"],"Potato readiness certification","Inspect dimensions and deliver potatoes to SCIM.","Potatoes approved."],
    ["B02",2,"BOM",9,["B01"],"Bacon thermal processing","Fry over medium heat until crispy (8–10 min). Remove bacon; retain fat in the pot.","Crispy bacon and retained fat."],
    ["D02",2,"DBI",10,["D01"],"Edible container engineering","Cut tops off bowls and hollow interiors, leaving at least ½-inch walls and bottoms. Retain lids.","Six structurally sound bowls."],
    ["I02",2,"SCIM",5,["I01"],"Garlic and liquid provisioning","Mince garlic. Measure six cups stock and 1½ cups cream.","Liquids and garlic ready."],
    ["I03",2,"SCIM",5,["I02","B02"],"Aromatic integration","Sauté onion in bacon fat until translucent. Add garlic during final 30–60 seconds.","Aromatics softened without burning."],

    ["I04",3,"SCIM",7,["I03","P03"],"Core system integration","Add potatoes and stock. Bring to a boil, then reduce to a simmer (5–8 min).","Base simmering."],
    ["F04",3,"EFFO",2,["F01","I04"],"Secondary salinity assessment","Taste broth. Account for salt in salmon and bacon. Do not add salt prematurely.","Salt strategy communicated."],
    ["F05",3,"EFFO",5,["F03"],"Fish workstream decommissioning","Clean fish prep equipment. Stage parsley and pepper.","Fish work area restored."],
    ["P04",3,"CPO",15,["I04"],"Potato thermal monitoring","Test simmering potatoes periodically with a fork; certify when tender.","Potatoes fully cooked."],
    ["B03",3,"BOM",2,["B02"],"Bacon inventory management","Drain cooked bacon and stage for reintegration.","Bacon inventory secured."],
    ["B04",3,"BOM",5,["B03"],"Infrastructure maintenance","Clean unused cooking equipment and support pot monitoring.","Cooking area organized."],
    ["D03",3,"DBI",10,["D02"],"Moisture resistance deployment","Brush bowl interiors with melted butter. Bake at 350°F for approximately 10 minutes.","Interiors lightly toasted."],
    ["D04",3,"DBI",3,["D03"],"Structural integrity testing","Inspect for holes or cracks. Stage bowls on individual plates.","Six bowls certified."],
    ["I05",3,"SCIM",13,["I04"],"Controlled simmering","Maintain gentle simmer (10–15 min). Coordinate tenderness checks with CPO.","Simmer complete; potatoes certified."],

    ["P05",4,"CPO",3,["P04","I05"],"Chowder consistency engineering","Use immersion blender to blend potato and stock base until smooth, following the original recipe.","Base blended."],
    ["P06",4,"CPO",3,["P05"],"Equipment decommissioning","Clean blender and potato prep equipment.","Equipment cleaned."],
    ["I06",4,"SCIM",3,["P05"],"Cream integration","Stir heavy whipping cream into blended base. Maintain gentle heat.","Cream fully incorporated."],
    ["F06",4,"EFFO",4,["I06","F02"],"Salmon deployment","Add smoked salmon and gently warm through (3–5 min). Avoid vigorous boiling.","Salmon warmed through."],
    ["B05",4,"BOM",2,["I06","B03"],"Bacon reintegration","Return crispy bacon to chowder. Reserve some for topping only if approved.","Bacon incorporated."],
    ["F07",4,"EFFO",2,["F06","B05"],"Final flavor acceptance","Taste finished chowder. Adjust salt and pepper as needed.","Final flavor approved."],
    ["B06",4,"BOM",1,["F07"],"Thermal infrastructure shutdown","Turn off burner after final approval.","Burner off."],
    ["D05",4,"DBI",3,["D04"],"Customer deployment infrastructure","Arrange bowls, lids, spoons, napkins and serving plates.","Serving station ready."],
    ["D06",4,"DBI",3,["D05"],"Bread byproduct management","Arrange removed bread for dipping. Prevent consumption of structural components.","Bread scraps ready."],
    ["I07",4,"SCIM",1,["F07","B06","D05"],"Production release approval","Confirm ingredients, flavor and serving infrastructure are ready.","Release authorized."],

    ["P07",5,"CPO",3,["I07"],"Portion allocation","Ladle chowder evenly into bread bowls.","All portions filled."],
    ["F08",5,"EFFO",2,["P07"],"Final presentation","Garnish individual portions with parsley.","All portions garnished."],
    ["B07",5,"BOM",5,["I07"],"Production site restoration","Clean cooking area and secure remaining ingredients.","Cooking area restored."],
    ["D07",5,"DBI",2,["F08","D06"],"Customer delivery","Distribute filled bread bowls and lids.","All customers served."],
    ["I08",5,"SCIM",1,["D07"],"Launch coordination","Verify every customer receives a portion. Authorize consumption.","Chowder generally available."]
  ].map(a => ({ id:a[0], phase:a[1], owner:a[2], minutes:a[3], deps:a[4], title:a[5], instructions:a[6], done:a[7] })),

  support: [
    ["S01","Wash used knives and cutting boards",3],
    ["S02","Clean preparation surfaces",3],
    ["S03","Put away unused ingredients",2],
    ["S04","Prepare dinner table",5],
    ["S05","Manage beverages",3],
    ["S06","Collect and dispose of packaging",2],
    ["S07","Wash measuring cups and utensils",3],
    ["S08","Assist bread bowl preparation",5],
    ["S09","Assist another overloaded workstream",null],
    ["S10","Empty and organize kitchen sink",3],
    ["S11","Document execution with photographs",2]
  ].map(a => ({ id:a[0], title:a[1], minutes:a[2] })),

  risks: [
    ["Unauthorized celery introduction","Catastrophic","Enforce ingredient change control."],
    ["Salmon consumed during testing","Critical","Establish sampling budget."],
    ["Excessive salinity","High","Mandatory BSI and final tasting."],
    ["Bacon inventory mysteriously decreasing","High","BOM maintains inventory oversight."],
    ["Bread bowl leakage","High","Maintain wall thickness and toast interiors."],
    ["Undercooked potatoes","High","CPO certifies fork tenderness."],
    ["Overcooked salmon","Medium","Add during final 3–5 minutes."],
    ["Resource idleness","High","Reassign to support tasks."],
    ["Excessive project management","Critical","SCIM must perform physical work."],
    ["Premature consumption","Medium","Coordinate simultaneous release."],
    ["Scope creep","High","This is chowder, not a seven-course dinner."]
  ].map((a,i) => ({ id:"R"+String(i+1).padStart(2,"0"), name:a[0], severity:a[1], mitigation:a[2] })),

  bom: [
    ["Smoked salmon","2 lb","EFFO"],["Bacon","6 slices","BOM"],["Yukon Gold potatoes","5 medium","CPO"],
    ["Onion","1 large","SCIM"],["Garlic","4 cloves","SCIM"],["Chicken stock","6 cups","SCIM"],
    ["Heavy whipping cream","1½ cups","SCIM"],["Parsley","To taste","EFFO"],["Black pepper","To taste","EFFO"],
    ["Salt","Pending salinity assessment","EFFO"],["Sourdough bread bowls","6","DBI"],["Butter","For bowl interiors","DBI"]
  ],

  // Release criteria: label -> task that satisfies it (null = manual / derived)
  release: [
    ["Potatoes fully cooked","P04"],
    ["Chowder consistency approved","P05"],
    ["Salmon warmed through","F06"],
    ["Salinity approved by EFFO","F07"],
    ["Bacon integrated","B05"],
    ["Bread bowls structurally certified","D04"],
    ["All customers served","D07"],
    ["Kitchen restored","B07"],
    ["No celery introduced",null]
  ],

  notifications: {
    join: "Human resource successfully provisioned.",
    role: "Congratulations. Your compensation remains unchanged.",
    start: "Operation SALMON CHOWDER is officially underway.",
    unlocked: "Your opportunity to contribute has arrived.",
    blocked: "Dependency failure. Blame has not yet been assigned.",
    utilization: "Utilization breach detected. Locate a sponge.",
    overdue: "Schedule variance detected. Management is concerned.",
    tasting: "Mandatory inventory consumption authorized.",
    highBsi: "SALT DEPLOYMENT FREEZE IN EFFECT.",
    bacon: "Bacon inventory available. Surveillance recommended.",
    potatoes: "Potato infrastructure is production-ready.",
    bowls: "Edible infrastructure has passed structural validation.",
    support: "Unexpected demonstration of initiative.",
    scope: "Scope creep detected. Convene the stakeholders.",
    integrated: "Release candidate successfully deployed to pot.",
    approved: "Quality assurance has authorized consumption.",
    served: "CHOWDER IS GENERALLY AVAILABLE.",
    complete: "No further meetings required."
  }
};

// Per-task detail: exact inputs/amounts, required sizes/specs, and when to start.
// Amounts/sizes are from the bill of materials + task instructions in the source PDF.
window.OSC.taskDetails = {
  F01:{inputs:"Smoked salmon, 2 lb (whole piece, before chunking)",spec:"Taste a small piece; classify LOW / MEDIUM / HIGH",timing:"At kickoff, before anything else — the whole salt strategy depends on it."},
  P01:{inputs:"5 medium Yukon Gold potatoes",spec:"Wash + peel all 5; no size change yet",timing:"At kickoff, in parallel with everyone."},
  B01:{inputs:"6 bacon slices",spec:"Dice into small pieces (~½-inch)",timing:"At kickoff, in parallel. Don't dawdle — your fat gates the SCIM's onion."},
  D01:{inputs:"6 sourdough bread bowls",spec:"Inspect each; plan cut line; preheat oven to 350°F",timing:"At kickoff — oven needs the head start."},
  I01:{inputs:"1 large onion, 4 garlic cloves",spec:"Onion: peel + dice. Garlic: peel only (mince in I02)",timing:"At kickoff, in parallel."},

  F02:{inputs:"2 lb smoked salmon (tasted in F01)",spec:"Remove skin/bones; bite-sized chunks (~1 inch). Don't shred it fine",timing:"Right after F01. Then it waits in the fridge — it only warms at the very end."},
  F03:{inputs:"Parsley, to taste (a small bunch)",spec:"Wash, dry, chop. Salmon back in fridge, covered",timing:"Right after F02, then you're free — claim a support task."},
  P02:{inputs:"5 peeled potatoes (from P01)",spec:"Dice to ~½-inch cubes, as uniform as you can — uneven cubes cook unevenly",timing:"Right after P01. This is on the critical path to the simmer."},
  P03:{inputs:"Diced potatoes (~½-inch cubes)",spec:"Spot-check cube size; hand the bowl to SCIM",timing:"Immediately after P02 — SCIM can't start the base without them."},
  B02:{inputs:"6 slices diced bacon, large pot",spec:"Medium heat, 8–10 min, until crispy. Bacon out, ALL fat stays in the pot",timing:"Start as soon as B01 is done — longest Phase-2 task, and I03 is blocked on your fat."},
  D02:{inputs:"6 bread bowls",spec:"Cut tops off, hollow out leaving ≥½-inch walls AND bottom. Keep the lids",timing:"Start right after D01 — 10 min of work, do it during the bacon fry."},
  I02:{inputs:"4 peeled garlic cloves, chicken stock, heavy cream",spec:"Mince garlic. Measure exactly 6 cups stock + 1½ cups cream",timing:"After I01, while bacon fries. Have liquids measured before you need them."},
  I03:{inputs:"Diced onion (1 large), minced garlic (4 cloves), bacon fat in pot",spec:"Onion in fat until translucent (~5 min); garlic only in the final 30–60 seconds so it doesn't burn",timing:"The second B02 finishes — not before (no fat), not later (fat cools, schedule slips)."},

  I04:{inputs:"Diced potatoes (5), 6 cups chicken stock",spec:"Into the pot with aromatics; bring to a boil, then drop to a gentle simmer",timing:"Immediately after I03 + P03. This starts the 10–15 min simmer clock."},
  F04:{inputs:"Simmering broth (taste), your F01 BSI result",spec:"Judge salt remembering salmon + bacon are still to come. Add NO salt yet",timing:"As soon as the base is simmering (I04 done). Quick task."},
  F05:{inputs:"Fish prep board/knife, parsley, black pepper",spec:"Clean fish area; stage parsley + pepper where you'll garnish",timing:"Any time during the simmer — you're idle until F06, use it."},
  P04:{inputs:"Simmering potatoes, a fork",spec:"Fork-test every few minutes; tender = fork slides in with no resistance. ~15 min total",timing:"Runs during the whole simmer. Your certification gates blending — don't guess, test."},
  B03:{inputs:"Crispy bacon from B02, paper towel / plate",spec:"Drain well; stage near the pot for reintegration",timing:"Right after B02, takes 2 min. Then support tasks until B05."},
  B04:{inputs:"Used pans/boards/utensils",spec:"Clean everything not in use; keep an eye on the pot",timing:"During the simmer — this is utilization-policy work."},
  D03:{inputs:"6 hollowed bowls, melted butter, oven at 350°F",spec:"Brush interiors with butter; bake ~10 min until lightly toasted (moisture barrier)",timing:"Start during the simmer so bowls are warm/toasted near serving — roughly when potatoes are halfway tender."},
  D04:{inputs:"6 toasted bowls, 6 plates",spec:"Inspect each for holes/cracks (leak = structural failure); stage on plates",timing:"Right after D03 comes out of the oven."},
  I05:{inputs:"Pot of chowder base at a gentle simmer",spec:"10–15 min gentle simmer — bubbles lazy, not a rolling boil. Coordinate fork tests with CPO",timing:"Starts with I04; ends when CPO certifies tenderness (P04)."},

  P05:{inputs:"Tender potatoes + stock in pot, immersion blender",spec:"Blend until smooth, per the original recipe. Careful: hot liquid, keep blender submerged",timing:"Only after P04 + I05 — blending undercooked potato = gluey. Then move fast, cream is next."},
  P06:{inputs:"Immersion blender, potato prep gear",spec:"Wash and put away",timing:"Right after P05 while SCIM does cream."},
  I06:{inputs:"1½ cups heavy whipping cream, blended base",spec:"Stir in fully; keep heat gentle — do not boil after cream",timing:"Immediately after P05. This unlocks salmon + bacon, so no gap."},
  F06:{inputs:"2 lb smoked salmon chunks (from fridge)",spec:"Fold in gently, warm through 3–5 min. NO vigorous boiling — it's already cooked",timing:"Right after cream (I06). This is the last cooking step — timing it late is what keeps salmon tender."},
  B05:{inputs:"Drained crispy bacon (6 slices' worth)",spec:"Stir back in; reserve a little for topping only if EFFO approves",timing:"Same moment as F06 — do them in parallel."},
  F07:{inputs:"Finished chowder (taste), salt, black pepper",spec:"Final salt call using your BSI: HIGH = probably none. Pepper to taste",timing:"Only after salmon + bacon are in (F06 + B05). Nobody salts before this. Ever."},
  B06:{inputs:"The burner",spec:"Off",timing:"The second F07 approves. 1 minute, no debate."},
  D05:{inputs:"6 certified bowls on plates, 6 lids, spoons, napkins",spec:"Full serving station laid out before release",timing:"During final integration — must be ready before I07 release."},
  D06:{inputs:"Hollowed-out bread + lids",spec:"Arrange for dipping; guard structural components from snackers",timing:"Right after D05, while chowder finishes."},
  I07:{inputs:"Finished chowder + serving station + EFFO approval",spec:"Verbal go/no-go: flavor approved, burner off, bowls staged",timing:"Gate task — fires the moment F07 + B06 + D05 are all done. Then serving starts immediately."},

  P07:{inputs:"Chowder pot, 6 bread bowls, ladle",spec:"Ladle evenly — equal portions, leave a little headroom below the rim",timing:"Immediately after release (I07). Chowder waits for no one."},
  F08:{inputs:"Chopped parsley",spec:"Sprinkle over each filled bowl",timing:"Right after portioning (P07), bowl by bowl if needed."},
  B07:{inputs:"Cooking area, remaining ingredients",spec:"Clean + secure everything; sink under control",timing:"Starts at release, runs while others serve — kitchen restored is a release criterion."},
  D07:{inputs:"6 filled, garnished bowls + lids",spec:"Deliver to each customer; lids on or beside",timing:"As soon as garnished (F08) — serve hot, all portions together."},
  I08:{inputs:"All customers, all portions",spec:"Verify everyone has one; authorize consumption",timing:"Final gate after D07. Then: retrospective over dinner, no written action items."}
};
