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
