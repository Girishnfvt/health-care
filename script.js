/* ═══════════════════════════════════════════════
   DATA: SUPPLEMENT CONDITIONS — Nov 2026 Catalogue
   Only products from Vestige Nov 2026 Catalogue
   ═══════════════════════════════════════════════ */
var COND = [
  {id:'diabetes',cat:'metabolic',icon:'fa-droplet',
    en:{n:'Diabetes',d:'Blood sugar management support.'},
    ta:{n:'நீரிழிவு',d:'இரத்த சர்க்கரை மேலாண்மை ஆதரவு.'},
    p:[
      {name:'Ayusante Gluco Health',s:'v',dose:'2-0-2',m:2,a:0,e:2,n:0,notes:'Two capsules twice daily — for Madhumeh.'},
      {name:'Noni',s:'v',dose:'1-1-1',m:1,a:1,e:1,n:0,notes:'1-2 capsules twice a day.'},
      {name:'Spirulina',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'1-2 capsules twice a day.'},
      {name:'Aloe Vera',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'1-2 capsules twice a day.'},
      {name:'Veslim Capsules',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'On empty stomach.'}
    ]},
  {id:'thyroid',cat:'metabolic',icon:'fa-shield-virus',
    en:{n:'Thyroid',d:'Thyroid function support with nutrition.'},
    ta:{n:'தைராய்டு',d:'ஊட்டச்சத்துடன் தைராய்டு ஆதரவு.'},
    p:[
      {name:'Spirulina',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Before meals.'},
      {name:'Amla',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Before meals.'},
      {name:'Folic & Iron Plus',s:'v',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'Before meals — better absorbed empty stomach.'},
      {name:'Calcium',s:'v',dose:'0-0-0-1',m:0,a:0,e:0,n:1,notes:'After dinner.'},
      {name:'Ayusante Vital Complex',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'After meals — general wellness tonic.'}
    ]},
  {id:'bp',cat:'cardio',icon:'fa-heart-pulse',
    en:{n:'Blood Pressure',d:'Cardiovascular support.'},
    ta:{n:'இரத்த அழுத்தம்',d:'இதய நாள ஆதரவு.'},
    p:[
      {name:'Ayusante Procard',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'1-2 capsules twice daily.'},
      {name:'Coenzyme Q10',s:'v',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'One capsule daily after food.'},
      {name:'L-Arginine',s:'v',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'One sachet in water — empty stomach.'},
      {name:'Flax Oil',s:'v',dose:'0-1-0',m:0,a:1,e:0,n:0,notes:'One capsule thrice a day after meals.'},
      {name:'Krill Oil',s:'v',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'1-2 softgels daily with food.'},
      {name:'Ganoderma',s:'v',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'One capsule thrice daily — empty stomach.'}
    ]},
  {id:'cholesterol',cat:'cardio',icon:'fa-vial',
    en:{n:'Cholesterol',d:'Lipid profile support.'},
    ta:{n:'கொலஸ்ட்ரால்',d:'லிபிட் சுயவிவர ஆதரவு.'},
    p:[
      {name:'Ayusante Procard',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Helps manage lipid profile.'},
      {name:'Flax Oil',s:'v',dose:'0-1-0',m:0,a:1,e:0,n:0,notes:'After meals.'},
      {name:'Krill Oil',s:'v',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'After meals — reduces bad cholesterol.'},
      {name:'Noni',s:'v',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Empty stomach.'},
      {name:'Ganoderma',s:'v',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Empty stomach.'},
      {name:'Veslim Capsules',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Enhances metabolism.'}
    ]},
  {id:'joint',cat:'bones',icon:'fa-bone',
    en:{n:'Joint Pain / Arthritis',d:'Bone and joint support. 4-6 weeks for results.'},
    ta:{n:'மூட்டு வலி / கீல்வாதம்',d:'எலும்பு மற்றும் மூட்டு ஆதரவு.'},
    p:[
      {name:'Glucosamine',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Two tablets twice daily after meals.'},
      {name:'Calcium',s:'v',dose:'0-0-0-1',m:0,a:0,e:0,n:1,notes:'Two tablets per day after meals.'},
      {name:'Flax Oil',s:'d',dose:'0-1-0',m:0,a:1,e:0,n:0,notes:'After meals.'},
      {name:'Noni',s:'d',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Empty stomach.'},
      {name:'Veg-Collagen',s:'v',dose:'0-1-0',m:0,a:1,e:0,n:0,notes:'2 servings a day — supports joint comfort.'}
    ]},
  {id:'immunity',cat:'wellness',icon:'fa-shield-halved',
    en:{n:'Immunity',d:'General immune system support.'},
    ta:{n:'நோய் எதிர்ப்பு சக்தி',d:'பொதுவான நோய் எதிர்ப்பு ஆதரவு.'},
    p:[
      {name:'Colostrum',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Two capsules twice daily — empty stomach.'},
      {name:'Noni',s:'v',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Empty stomach.'},
      {name:'Spirulina',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Twice daily.'},
      {name:'Amla',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Natural Vitamin C.'},
      {name:'Health Drops Panch Tulsi Ark',s:'v',dose:'0-1-0',m:0,a:1,e:0,n:0,notes:'1-2 drops in water.'},
      {name:'Curcumin Plus',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Anti-inflammatory.'}
    ]},
  {id:'energy',cat:'wellness',icon:'fa-bolt',
    en:{n:'Energy & Vitality',d:'Combats fatigue.'},
    ta:{n:'ஆற்றல் மற்றும் வலிமை',d:'சோர்வை எதிர்க்கும் ஆதரவு.'},
    p:[
      {name:'Spirulina',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Before meals.'},
      {name:'Coenzyme Q10',s:'v',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'After food.'},
      {name:'Folic & Iron Plus',s:'v',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'Before meals.'},
      {name:'Noni',s:'d',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Empty stomach.'},
      {name:'L-Arginine',s:'v',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Empty stomach.'},
      {name:'Ayusante Vital Complex',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'After meals — tackles fatigue.'}
    ]},
  {id:'skin',cat:'beauty',icon:'fa-spa',
    en:{n:'Skin & Beauty',d:'Inner nourishment for skin.'},
    ta:{n:'தோல் மற்றும் அழகு',d:'தோலுக்கு உள் ஊட்டம்.'},
    p:[
      {name:'Neem',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'1-2 capsules daily — blood purifier.'},
      {name:'Aloe Vera',s:'v',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'Before meals.'},
      {name:'Sea Buckthorn',s:'v',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'After meals — Omega-7.'},
      {name:'Hair, Skin & Nail',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Two capsules a day.'},
      {name:'Collagen',s:'v',dose:'0-1-0',m:0,a:1,e:0,n:0,notes:'2 servings a day.'},
      {name:'Ayusante Toxclean',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Blood purifier — healthy skin.'}
    ]},
  {id:'digestive',cat:'wellness',icon:'fa-toilet',
    en:{n:'Digestive Health',d:'Gut and digestive support.'},
    ta:{n:'செரிமான ஆரோக்கியம்',d:'குடல் மற்றும் செரிமான ஆதரவு.'},
    p:[
      {name:'Aloe Vera',s:'v',dose:'0-1-0',m:0,a:1,e:0,n:0,notes:'Before meals.'},
      {name:'Spirulina',s:'d',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Before meals.'},
      {name:'Veslim Fibre Tablets',s:'v',dose:'0-1-1',m:0,a:1,e:1,n:0,notes:'1-2 tablets three times with meals.'},
      {name:'Fibre',s:'v',dose:'0-1-0',m:0,a:1,e:0,n:0,notes:'2 servings a day.'},
      {name:'Ayusante Toxclean',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Regulates digestion & colon.'}
    ]},
  {id:'liver',cat:'wellness',icon:'fa-lungs',
    en:{n:'Liver Health',d:'Hepatic support.'},
    ta:{n:'கல்லீரல் ஆரோக்கியம்',d:'கல்லீரல் ஆதரவு.'},
    p:[
      {name:'Ayusante Liverhealth',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'One capsule thrice daily — hepatoprotective.'},
      {name:'Ayusante Toxclean',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Flushes out toxins.'},
      {name:'Amla',s:'d',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Strengthens liver.'},
      {name:'Noni',s:'d',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Empty stomach.'},
      {name:'Curcumin Plus',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Anti-inflammatory — flushes toxins.'}
    ]},
  {id:'respiratory',cat:'wellness',icon:'fa-wind',
    en:{n:'Respiratory Health',d:'Lung and airway support.'},
    ta:{n:'சுவாச ஆரோக்கியம்',d:'நுரையீரல் ஆதரவு.'},
    p:[
      {name:'Ayusante Respocare',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'One capsule thrice daily — cough & cold.'},
      {name:'Amla',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Before meals.'},
      {name:'Noni',s:'d',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Empty stomach.'},
      {name:'Colostrum',s:'v',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Empty stomach.'},
      {name:'Health Drops Panch Tulsi Ark',s:'v',dose:'0-1-0',m:0,a:1,e:0,n:0,notes:'1-2 drops in warm water.'}
    ]},
  {id:'weight',cat:'metabolic',icon:'fa-weight-scale',
    en:{n:'Weight Management',d:'Metabolism and appetite support.'},
    ta:{n:'எடை மேலாண்மை',d:'வளர்சிதை மாற்ற ஆதரவு.'},
    p:[
      {name:'Veslim Capsules',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'On empty stomach.'},
      {name:'Spirulina',s:'d',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Before meals.'},
      {name:'Veslim Shake',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'2 servings daily — meal replacement.'},
      {name:'Veslim Tea',s:'v',dose:'0-1-0',m:0,a:1,e:0,n:0,notes:'1 tsp in hot water — low calorie.'},
      {name:'Veslim Cell-U-Lean',s:'v',dose:'0-1-1',m:0,a:1,e:1,n:0,notes:'One tablet three times with meals.'},
      {name:'Veslim Energy Drink Mix',s:'v',dose:'0-1-0',m:0,a:1,e:0,n:0,notes:'1 g in 160 ml water.'}
    ]},
  {id:'memory',cat:'wellness',icon:'fa-brain',
    en:{n:'Memory & Focus',d:'Cognitive support.'},
    ta:{n:'நினைவாற்றல்',d:'அறிவாற்றல் ஆதரவு.'},
    p:[
      {name:'Krill Oil',s:'v',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'Omega-3 for brain — after meals.'},
      {name:'Spirulina',s:'d',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Before breakfast.'},
      {name:'Ganoderma',s:'d',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Empty stomach.'},
      {name:'Ayusante Vital Complex',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'After meals — improves macular pigmentation & visual function.'},
      {name:'L-Arginine',s:'v',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Empty stomach — supports circulation to brain.'}
    ]},
  {id:'hair',cat:'beauty',icon:'fa-scissors',
    en:{n:'Hair Health',d:'Hair fall and thinning support.'},
    ta:{n:'முடி ஆரோக்கியம்',d:'முடி உதிர்வுக்கான ஆதரவு.'},
    p:[
      {name:'Absorvit Biotin Spray',s:'v',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'One spray under tongue daily.'},
      {name:'Folic & Iron Plus',s:'d',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'Before meals.'},
      {name:'Sea Buckthorn',s:'v',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'After meals.'},
      {name:'Spirulina',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Before meals.'},
      {name:'Collagen',s:'v',dose:'0-1-0',m:0,a:1,e:0,n:0,notes:'2 servings a day.'},
      {name:'Hair, Skin & Nail',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Two capsules a day.'}
    ]},
  {id:'eye',cat:'wellness',icon:'fa-eye',
    en:{n:'Eye Health',d:'Vision support.'},
    ta:{n:'கண் ஆரோக்கியம்',d:'பார்வை ஆதரவு.'},
    p:[
      {name:'Eye Support',s:'v',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Two capsules daily with meal — Lutein & Bilberry.'},
      {name:'Krill Oil',s:'v',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'After meals.'},
      {name:'Amla',s:'d',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Before meals.'},
      {name:'Sea Buckthorn',s:'v',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'After meals.'},
      {name:'Ayusante Vital Complex',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Improves macular pigmentation.'}
    ]},
  {id:'women',cat:'wellness',icon:'fa-venus',
    en:{n:"Women's Health",d:'Hormonal balance, iron, bone density.'},
    ta:{n:'மகளிர் ஆரோக்கியம்',d:'இயக்குநீர் சமநிலை, இரும்பு, எலும்பு ஆதரவு.'},
    p:[
      {name:'Folic & Iron Plus',s:'v',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'Before meals.'},
      {name:'Calcium',s:'v',dose:'0-0-0-1',m:0,a:0,e:0,n:1,notes:'After dinner.'},
      {name:'Spirulina',s:'d',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Before meals.'},
      {name:'Shatavari Max',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'One capsule thrice daily — hormonal balance.'},
      {name:'Amla',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Before meals.'}
    ]},
  {id:'men',cat:'wellness',icon:'fa-mars',
    en:{n:"Men's Health",d:'Stamina, prostate, vitality.'},
    ta:{n:'ஆண்கள் ஆரோக்கியம்',d:'ஆற்றல், முன்னிலை சுரப்பி ஆதரவு.'},
    p:[
      {name:'L-Arginine',s:'v',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Empty stomach.'},
      {name:'Ayusante Prostate Care',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'1-2 capsules twice a day — prostate support.'},
      {name:'Coenzyme Q10',s:'d',dose:'0-0-1',m:0,a:0,e:1,n:0,notes:'After meals.'},
      {name:'Spirulina',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'Before meals.'},
      {name:'Energy Booster',s:'v',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'For men only — with lukewarm milk.'},
      {name:'Ayusante Vital Complex',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'After meals — strength & vigour.'}
    ]},
  {id:'sleep',cat:'wellness',icon:'fa-moon',
    en:{n:'Sleep & Stress',d:'Relaxation and sleep quality.'},
    ta:{n:'தூக்கம் & மன அழுத்தம்',d:'தளர்வு மற்றும் தூக்க ஆதரவு.'},
    p:[
      {name:'Absorvit Melatonin Spray',s:'v',dose:'0-0-0-1',m:0,a:0,e:0,n:1,notes:'One spray before bed — under tongue.'},
      {name:'Ganoderma',s:'d',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Empty stomach — adaptogen.'},
      {name:'Noni',s:'v',dose:'1-0-0',m:1,a:0,e:0,n:0,notes:'Empty stomach.'},
      {name:'Ayusante Vital Complex',s:'v',dose:'1-0-1',m:1,a:0,e:1,n:0,notes:'After meals — tackles fatigue.'},
      {name:'Health Drops Panch Tulsi Ark',s:'v',dose:'0-1-0',m:0,a:1,e:0,n:0,notes:'Calming — 1-2 drops in warm water.'}
    ]}
];

var CATS = [
  {id:'metabolic',icon:'fa-fire-flame-curved',en:'Metabolic',ta:'வளர்சிதை மாற்றம்'},
  {id:'cardio',icon:'fa-heart',en:'Cardiovascular',ta:'இதய நாளம்'},
  {id:'bones',icon:'fa-bone',en:'Bones & Joints',ta:'எலும்புகள்'},
  {id:'wellness',icon:'fa-leaf',en:'General Wellness',ta:'பொது ஆரோக்கியம்'},
  {id:'beauty',icon:'fa-spa',en:'Skin & Hair',ta:'தோல் & முடி'}
];

var REFS = [
  {icon:'fa-leaf',en:'Ayusante Range',ta:'ஆயுசாந்தே',de:'Gluco Health, Liverhealth, Procard, Respocare, Toxclean, Vital Complex.',dt:'குளூக்கோ, லிவர், ப்ரோகார்டு, ரெஸ்போ, டாக்ஸ்கிளீன், வைட்டல்.'},
  {icon:'fa-dna',en:'Protein & Amino',ta:'புரதம் & அமினோ',de:'L-Arginine, Colostrum, Spirulina, Protein Powder.',dt:'எல்-அர்ஜினின், கொலோஸ்ட்ரம், ஸ்பிருலினா, புரதம்.'},
  {icon:'fa-droplet',en:'Oils & Omegas',ta:'எண்ணெய்கள் & ஓமேகா',de:'Flax Oil, Krill Oil, Sea Buckthorn — after meals.',dt:'ஃப்ளாக்ஸ், க்ரில் ஆயில் — உணவுக்குப் பிறகு.'},
  {icon:'fa-seedling',en:'Herbal Singles',ta:'மூலிகைகள்',de:'Noni, Ganoderma, Amla, Neem, Aloe Vera, Curcumin Plus.',dt:'நோனி, கனோடெர்மா, அம்லா, நீம், அலோ வேரா.'},
  {icon:'fa-pills',en:'Vitamins & Minerals',ta:'வைட்டமின்கள்',de:'Folic & Iron Plus, Calcium, Veg-Calcium, Coenzyme Q10, Hair Skin & Nail.',dt:'ஃபோலிக் & இரும்பு, கால்சியம், கோ-என்சைம் Q10.'},
  {icon:'fa-mug-hot',en:'Veslim Range',ta:'வெஸ்லிம்',de:'Veslim Capsules, Shake, Tea, Cell-U-Lean, Energy Drink.',dt:'வெஸ்லிம் கேப்சூல்கள், ஷேக், டீ.'},
  {icon:'fa-spray-can',en:'Sublingual Sprays',ta:'ஸ்ப்ரேகள்',de:'Absorvit B12 / C / D / Biotin / Melatonin Sprays.',dt:'அப்ஸார்விட் பி12 / சி / டி / பயோட்டின் / மெலடோனின்.'}
];

var FG = [
  {id:1,emo:'🤧',en:'Common cold / URI',ta:'பொதுவான சளி / மேல் சுவாசப் பாதை தொற்று',
    g:'Guava, orange, mosambi, amla, papaya, kiwi, apple, pomegranate, banana, carrot, tomato, spinach, pumpkin, broccoli, beans, idli, rice, dal, soup, egg',
    y:'Very spicy foods if throat is irritated, heavy meals, very oily foods',
    r:'Alcohol; foods that clearly worsen your symptoms'},
  {id:2,emo:'🤒',en:'Influenza / Flu',ta:'ஃப்ளூ / இன்ஃப்ளூயென்ஸா',
    g:'Banana, apple, orange, guava, papaya, pomegranate, rice, idli, pongal, khichdi, dal, carrot, pumpkin, bottle gourd, spinach, soup, eggs, water',
    y:'Fried foods, very spicy foods, heavy meals, excess sugar',
    r:'Alcohol; foods you cannot tolerate while sick'},
  {id:3,emo:'🤢',en:'Gastroenteritis / Diarrhea',ta:'வயிற்றுப்போக்கு / குடல் அழற்சி',
    g:'Water, ORS, rice, banana, boiled potato, toast, crackers, cooked carrot, plain rice porridge, broth, plain chicken',
    y:'Milk/curd if they worsen diarrhea; tea/coffee; fruit juice; fatty foods',
    r:'Fried foods, fast food, very sugary drinks, large amounts of fruit juice if they worsen diarrhea'},
  {id:4,emo:'🦷',en:'Dental Caries',ta:'பல் சொத்தை',
    g:'Cucumber, carrot, broccoli, guava, apple, pear, plain milk, plain curd, eggs, nuts, balanced meals',
    y:'Bread, rice, crackers, dried fruits; fruit juice',
    r:'Candy, chocolate, sweets, soft drinks, sugary tea/coffee, cakes, sticky sweets, frequent sugary snacks'},
  {id:5,emo:'❤️',en:'Cardiovascular Disease / BP',ta:'இதய நோய் / இரத்த அழுத்தம்',
    g:'Spinach, drumstick leaves, broccoli, beans, cabbage, cauliflower, carrot, tomato, cucumber, gourds, apple, guava, orange, papaya, berries, oats, brown rice, whole wheat, ragi, dal, chickpeas, green gram, nuts, seeds, fish',
    y:'White rice, potatoes, coconut, cheese, full-fat dairy, lean red meat — portion matters',
    r:'Processed meat, excess salt, chips, salted snacks, deep-fried foods, sugary drinks, excess saturated-fat foods'},
  {id:6,emo:'🩸',en:'Type 2 Diabetes',ta:'வகை 2 நீரிழிவு',
    g:'Broccoli, cauliflower, cabbage, spinach, beans, cucumber, tomato, brinjal, okra, bottle gourd, ridge gourd, bitter gourd, apple, guava, orange, pear, papaya, kiwi, berries, dal, chickpeas, lentils, oats, brown rice, millet, eggs, fish, tofu, nuts',
    y:'Mango, banana, grapes, jackfruit, chikoo, custard apple, potatoes, sweet potato, corn, white rice, whole-grain portions, milk',
    r:'Sugary drinks, sweets, added sugar, regular soda, sweetened tea/coffee, fruit drinks, highly processed snacks'},
  {id:7,emo:'🧠',en:'Anxiety / Depression',ta:'பதட்டம் / மனச்சோர்வு',
    g:'Vegetables, whole fruits, oats, brown rice, whole wheat, dal, beans, chickpeas, lentils, nuts, seeds, eggs, fish, curd, milk, avocado',
    y:'Coffee, tea, chocolate, energy drinks, very sugary foods — especially if they worsen anxiety/sleep',
    r:'Excess alcohol; energy drinks if they trigger symptoms'},
  {id:8,emo:'🌬️',en:'Allergies / Asthma',ta:'ஒவ்வாமை / ஆஸ்துமா',
    g:'Fruits and vegetables you tolerate, spinach, broccoli, carrot, tomato, cucumber, beans, dal, whole grains, eggs/fish if tolerated, nuts/seeds if not allergic',
    y:'Any suspected trigger until assessed; very processed foods',
    r:'Only confirmed food allergens. Do not automatically avoid milk, eggs, nuts, wheat, etc.'},
  {id:9,emo:'🎗️',en:'Cancer',ta:'புற்றுநோய்',
    g:'Broccoli, cauliflower, cabbage, spinach, carrot, tomato, pumpkin, beans, capsicum, beetroot, guava, papaya, orange, apple, pomegranate, berries, whole grains, oats, brown rice, dal, lentils, chickpeas, nuts, seeds, fish, lean protein',
    y:'Red meat, grilled/barbecued meat, processed meat, highly processed foods, sugary foods',
    r:'Alcohol; processed meats should be strongly limited/avoided; avoid heavily charred meats'},
  {id:10,emo:'🧴',en:'Skin / Nutritional Deficiency',ta:'தோல் / ஊட்டச்சத்து குறைபாடு',
    g:'Spinach, drumstick leaves, carrot, pumpkin, sweet potato, guava, amla, orange, papaya, lentils, beans, chickpeas, sesame, pumpkin seeds, nuts, eggs, milk, curd, fish/meat if eaten',
    y:'Highly restrictive diets; excessive processed food',
    r:'No specific food is listed as prohibited by the Vestige guide'},
  {id:11,emo:'💅',en:'Nail / Nutritional Deficiency',ta:'நகம் / ஊட்டச்சத்து குறைபாடு',
    g:'Lentils, dal, chickpeas, beans, spinach, drumstick leaves, sesame, eggs, milk, curd, fish, chicken, nuts, seeds, whole grains',
    y:'Highly processed foods; restrictive diets',
    r:'No specific food prohibition in the guide'},
  {id:12,emo:'💇',en:'Hair / Nutritional Deficiency',ta:'முடி / ஊட்டச்சத்து குறைபாடு',
    g:'Eggs, dal, lentils, chickpeas, beans, nuts, almonds, walnuts, pumpkin seeds, sesame, flaxseed, fish, whole grains, spinach, broccoli, milk, curd',
    y:'Crash diets; excessive processed foods',
    r:'No specific food prohibition in the guide'},
  {id:13,emo:'👁️',en:'Eye / Nutritional Deficiency',ta:'கண் / ஊட்டச்சத்து குறைபாடு',
    g:'Carrot, pumpkin, sweet potato, spinach, drumstick leaves, papaya, mango, orange, guava, eggs, milk, curd, fish',
    y:'Excessively processed foods; restrictive diets',
    r:'No specific food prohibition in the guide'},
  {id:14,emo:'👄',en:'Mouth Problems / Deficiency',ta:'வாய் பிரச்சனைகள் / குறைபாடு',
    g:'Amla, guava, orange, lemon, papaya, tomato, capsicum, spinach, broccoli, cabbage, dal, beans, eggs',
    y:'Lemon/citrus, tomato, very spicy foods if mouth ulcers/soreness are present',
    r:'Very hot, highly spicy or irritating foods when painful'},
  {id:15,emo:'🦋',en:'Enlarged Thyroid / Iodine Issue',ta:'விரிந்த தைராய்டு / அயோடின் பிரச்சனை',
    g:'Iodized salt in appropriate amounts, milk, curd, eggs, fish/seafood',
    y:'Seaweed/kelp because iodine can be extremely high; soy/cruciferous foods may need individualized advice',
    r:'Do not take high-dose iodine/kelp supplements without medical advice'},
  {id:16,emo:'⚖️',en:'Hormonal Imbalance / Deficiency',ta:'இயக்குநீர் சமநிலை இழப்பு',
    g:'Spinach, leafy greens, beans, chickpeas, lentils, pumpkin seeds, sesame, almonds, cashews, whole grains, eggs, fish, vegetables, fruits',
    y:'Excess caffeine, highly processed foods, excess added sugar',
    r:'No universal food prohibition'},
  {id:17,emo:'🦴',en:'Rickets / Osteoporosis / Joint Pain',ta:'எலும்புருக்கு / எலும்புப்புரை / மூட்டு வலி',
    g:'Milk, curd, ragi, sesame, spinach, drumstick leaves, tofu, beans, almonds, cashews, pumpkin seeds, fish, eggs, fortified foods',
    y:'Excess salty processed foods, excess soft drinks, alcohol',
    r:'Excess alcohol; highly processed high-salt diet'}
];

/* Vestige Prime Products — Nov 2026 Catalogue (11 products) */
var PRIME = [
  {tag:'capsule',en:'Combiotics',ta:'காம்பியோடிக்ஸ்',
    se:'Multi-Vitamin, Multi-Mineral with Probiotics — Capsule-in-Capsule technology',st:'ப்ரோபயோடிக்ஸுடன் மல்டி-வைட்டமின் — கேப்சூல்-இன்-கேப்சூல் தொழில்நுட்பம்',
    de:'One capsule a day after meal',dt:'உணவுக்குப் பிறகு ஒரு நாளைக்கு ஒரு கேப்சூல்',
    be:['Fulfils essential nutritional requirements','Supports healthy digestive system','Optimum cognitive health','Improves overall health'],
    bt:['அத்தியாவசிய ஊட்டச்சத்து தேவைகளை பூர்த்தி செய்கிறது','ஆரோக்கியமான செரிமான அமைப்பை ஆதரிக்கும்','சிறந்த அறிவாற்றல் ஆரோக்கியம்','ஒட்டுமொத்த ஆரோக்கியத்தை மேம்படுத்தும்']},
  {tag:'capsule',en:'Krill Oil',ta:'க்ரில் ஆயில்',
    se:'Phospholipid Omega-3 with Astaxanthin — MSO extraction',st:'அஸ்டாக்ஸாந்தினுடன் பாஸ்போலிபிட் ஓமேகா-3',
    de:'1-2 softgels daily with food',dt:'உணவுடன் தினமும் 1-2 சாஃப்ட்ஜெல்',
    be:['Keeps heart healthy','Reduces harmful triglycerides','Reduces bad cholesterol','Improves Omega-3 levels'],
    bt:['இதயத்தை ஆரோக்கியமாக வைக்கும்','தீங்கு விளைவிக்கும் ட்ரைகிளிசரைட்களைக் குறைக்கும்','கெட்ட கொலஸ்ட்ராலைக் குறைக்கும்','ஓமேகா-3 அளவை மேம்படுத்தும்']},
  {tag:'capsule',en:'Sea Buckthorn',ta:'சீ பக்தார்ன்',
    se:'Hippophae Rhamnoides — richest source of Omega-7',st:'ஒமேகா-7 கொழுப்பு அமிலங்களின் சிறந்த ஆதாரம்',
    de:'One capsule twice a day after meals',dt:'உணவுக்குப் பிறகு ஒரு நாளைக்கு இரண்டு கேப்சூல்',
    be:['High energy levels','Builds stamina','Improves immune system','Reduces wrinkles & premature ageing','Relieves GERD / heartburn'],
    bt:['அதிக ஆற்றல் மட்டங்கள்','சகிப்புத்தன்மையை கட்டியெழுப்பும்','நோய் எதிர்ப்பு அமைப்பை மேம்படுத்தும்','சுருக்கங்கள் & முன்கூட்டிய முதுமையைக் குறைக்கும்','GERD / இதய எரிச்சலைத் தணிக்கும்']},
  {tag:'gummy',en:'Multi Vita+Min Gummies',ta:'மல்டி வைட்டா+மின் கம்மீஸ்',
    se:'10 essential Vitamins & Minerals — Gluten free, no added sugar',st:'10 அத்தியாவசிய வைட்டமின்கள் — குளூட்டன் இலவசம்',
    de:'Adults: 2 gummies/day. Kids (5+): 1 gummy/day',dt:'பெரியவர்: 2 கம்மி/நாள். குழந்தைகள் (5+): 1 கம்மி/நாள்',
    be:['Boosts immunity, metabolism & energy','B12, Mg, Zn, Vit C, D, A, E, Folate, Iodine','Natural flavours & colours','No bad taste after eating'],
    bt:['நோய் எதிர்ப்பு சக்தி, வளர்சிதை மாற்றம் & ஆற்றலை மேம்படுத்தும்','பி12, மெக்னீசியம், ஜிங்க், வைட்டமின் சி, டி, ஏ, இ, ஃபோலேட், அயோடின்','இயல்பான சுவை மற்றும் நிறங்கள்','சாப்பிட்ட பிறகு மோசமான சுவை இல்லை']},
  {tag:'spray',en:'Absorvit B12 Spray',ta:'அப்ஸார்விட் பி12 ஸ்ப்ரே',
    se:'Sublingual spray — up to 90% faster absorption',st:'கீழ்நாக்கு ஸ்ப்ரே — 90% வேகமான உறிஞ்சுதல்',
    de:'One spray shot (0.2ml) per day under tongue',dt:'ஒரு நாளைக்கு ஒரு ஸ்ப்ரே நாக்கின் கீழே',
    be:['Converts food into cellular energy','Maintains healthy energy levels','Supports nerve health','Supports red blood cell formation'],
    bt:['உணவை செல் ஆற்றலாக மாற்றும்','ஆரோக்கியமான ஆற்றல் மட்டங்களைப் பராமரிக்கும்','நரம்பு ஆரோக்கியத்தை ஆதரிக்கும்','சிவப்பு இரத்த அணுக்கள் உருவாவதற்கு உதவும்']},
  {tag:'spray',en:'Absorvit Vitamin C Spray',ta:'அப்ஸார்விட் வைட்டமின் சி ஸ்ப்ரே',
    se:'Sublingual antioxidant spray — faster absorption',st:'கீழ்நாக்கு ஆக்ஸிஜனேற்றி ஸ்ப்ரே',
    de:'Three spray shots (0.6ml) per day under tongue',dt:'ஒரு நாளைக்கு மூன்று ஸ்ப்ரே நாக்கின் கீழே',
    be:['Antioxidant — prevents cell damage','Maintains immunity','Healthy skin, blood vessels, bones & cartilage'],
    bt:['ஆக்ஸிஜனேற்றி — செல் சேதத்தைத் தடுக்கும்','நோய் எதிர்ப்பு சக்தியைப் பராமரிக்கும்','ஆரோக்கியமான தோல், இரத்த நாளங்கள், எலும்புகள் & குருத்தெலும்பு']},
  {tag:'spray',en:'Absorvit Vitamin D Spray',ta:'அப்ஸார்விட் வைட்டமின் டி ஸ்ப்ரே',
    se:'Sublingual spray for bone health & immune function',st:'எலும்பு ஆரோக்கியம் & நோய் எதிர்ப்புக்கான ஸ்ப்ரே',
    de:'One spray shot (0.2ml) per day under tongue',dt:'ஒரு நாளைக்கு ஒரு ஸ்ப்ரே நாக்கின் கீழே',
    be:['Supports immune function','Absorption & regulation of calcium and phosphorus','Maintains good bone health','Anti-inflammatory properties'],
    bt:['நோய் எதிர்ப்பு செயல்பாட்டை ஆதரிக்கும்','கால்சியம் & பாஸ்பரஸ் உறிஞ்சுதல் மற்றும் ஒழுங்குமுறை',
    'நல்ல எலும்பு ஆரோக்கியத்தைப் பராமரிக்கும்','அழற்சி எதிர்ப்புப் பண்புகள்']},
  {tag:'spray',en:'Absorvit Biotin Spray',ta:'அப்ஸார்விட் பயோட்டின் ஸ்ப்ரே',
    se:'Sublingual spray — promotes hair growth & radiant skin',st:'கீழ்நாக்கு ஸ்ப்ரே — முடி வளர்ச்சி & ஒளிரும் தோலுக்கு',
    de:'One spray shot (0.2ml) per day under tongue',dt:'ஒரு நாளைக்கு ஒரு ஸ்ப்ரே நாக்கின் கீழே',
    be:['Improves hair growth','Controls brittle hair','Supports radiant skin','Increases keratin production'],
    bt:['முடி வளர்ச்சியை மேம்படுத்தும்','உடையக்கூடிய முடியைக் கட்டுப்படுத்தும்','ஒளிரும் தோலை ஆதரிக்கும்','கெராட்டின் புரத உற்பத்தியை அதிகரிக்கும்']},
  {tag:'spray',en:'Absorvit Melatonin Spray',ta:'அப்ஸார்விட் மெலடோனின் ஸ்ப்ரே',
    se:'Non-addictive sublingual spray — induces natural sleep',st:'பழக்கப்படாதது கீழ்நாக்கு ஸ்ப்ரே — இயல்பான தூக்கத்தை தூண்டும்',
    de:'One spray shot before bed',dt:'தூங்குவதற்கு முன் ஒரு ஸ்ப்ரே',
    be:['Induces uninterrupted sleep','Improves sleep quality','Helps overcome jetlag','Non-addictive — wake up refreshed'],
    bt:['தொடர்ச்சியான தூக்கத்தைத் தூண்டும்','தூக்கத் தரத்தை மேம்படுத்தும்','ஜெட்லேக்கை சமாளிக்க உதவும்','புத்துணர்வுடன் எழும்']},
  {tag:'ayur',en:'Energy Booster',ta:'எனர்ஜி பூஸ்டர்',
    se:'Ashwagandha + Sarpagandha + Terminalia blend — for men only',st:'அஷ்வகந்தா + சர்பகந்தா கலவை — ஆண்களுக்கு மட்டும்',
    de:'One capsule per day with lukewarm milk or water',dt:'சூடான பால் அல்லது தண்ணீருடன் ஒரு நாளைக்கு ஒரு கேப்சூல்',
    be:['Reduces stress & anxiety','Reduces serum cortisol','Boosts testosterone','Boosts energy & stamina','Improves cognitive functions'],
    bt:['மன அழுத்தம் & பதட்டத்தைக் குறைக்கும்','சீரம் கார்டிசால் அளவைக் குறைக்கும்','டெஸ்டோஸ்டிரோனை அதிகரிக்கும்','ஆற்றல் & சகிப்புத்தன்மையை அதிகரிக்கும்','அறிவாற்றல் செயல்பாடுகளை மேம்படுத்தும்']},
  {tag:'drops',en:'Concentrated Mineral Drops',ta:'செறிவூட்டப்பட்ட தாது துளிகள்',
    se:'84 trace minerals from Great Salt Lake, Utah',st:'யூட்டாவின் பெரிய உப்பு ஏரியிலிருந்து 84 தாதுக்கள்',
    de:'7 drops (0.45ml) in 1 litre water, three times a day',dt:'1 லிட்டர் தண்ணீரில் 7 துளிகள், ஒரு நாளைக்கு மூன்று முறை',
    be:['Healthy cellular nourishment','Boosts metabolism','Keeps skin healthy','Detoxification','Smooths muscle functioning','Strengthens immune system'],
    bt:['ஆரோக்கியமான செல் ஊட்டம்','வளர்சிதை மாற்றத்தை அதிகரிக்கும்','தோலை ஆரோக்கியமாக வைக்கும்','நச்சுநீக்கம்','தசை செயல்பாட்டை மென்மையாக்கும்','நோய் எதிர்ப்பு அமைப்பை வலுப்படுத்தும்']}
];

/* ═══ BEAUTY PRODUCTS — SF9 + Mistral + Vellino (Nov 2026 Catalogue)
   No prices. Detailed how-to-use instructions (EN + TA) from PDF. ═══ */
var BEAUTY = [
  /* ---- SKIN FORMULA 9 (Premium Skincare) ---- */
  {cat:'sf9',icon:'fa-droplet',en:'Intense Hydration Cream',ta:'இன்டென்ஸ் ஹைட்ரேஷன் கிரீம்',
    se:'Rich hydrating cream with deep conditioning agents — 50 g',st:'ஆழமான கண்டிஷனிங் மூலப்பொருட்களுடன் ஹைட்ரேஷன் கிரீம் — 50 g',
    use_en:'Apply over thoroughly cleansed skin using gentle circular strokes. Use whenever the skin needs to revamp to a state of suppleness.',
    use_ta:'முழுவதுமாக சுத்தம் செய்த தோலில் மென்மையான வட்ட அசைவுகளுடன் தடவவும். தோலுக்கு மென்மை தேவைப்படும்போது பயன்படுத்தவும்.',
    be:['Instantly recharges the skin with moisture','Improves skin texture and nourishes the skin','Provides longer hydration'],
    bt:['தோலுக்கு உடனடியாக ஈரப்பதம் அளிக்கும்','தோல் அமைப்பை மேம்படுத்தி ஊட்டம் அளிக்கும்','நீண்ட நேர ஈரப்பதம்']},
  {cat:'sf9',icon:'fa-sun',en:'Brightening Treatment',ta:'பிரைட்டனிங் ட்ரீட்மென்ட்',
    se:'Multi-action radiance cream with Stem Cell Blend — 50 g',st:'ஸ்டெம் செல் கலவையுடன் மல்டி-ஆக்ஷன் கிரீம் — 50 g',
    use_en:'Apply over thoroughly cleansed skin in upward circular motions. Allow to fully absorb for a few minutes, then use a suitable day or night cream. For best results, apply twice daily. Suitable for all skin types.',
    use_ta:'முழுவதுமாக சுத்தம் செய்த தோலில் மேல்நோக்கி வட்ட அசைவுகளுடன் தடவவும். சில நிமிடங்கள் முழுமையாக உறிஞ்சப்பட அனுமதிக்கவும், பிறகு ஏற்ற கிரீம் பயன்படுத்தவும். சிறந்த பலனுக்காக தினமும் இருமுறை தடவவும். எல்லா தோல் வகைக்கும் ஏற்றது.',
    be:['Instantly brightens the complexion','Evens out skin tone remarkably','Provides optimum conditioning','Improves skin clarity, tone & firmness'],
    bt:['உடனடியாக தோல் நிறத்தை ஒளிரச் செய்யும்','தோல் நிறத்தை சீராக்கும்','சிறந்த கண்டிஷனிங் அளிக்கும்','தோல் தெளிவு, நிறம் & உறுதியை மேம்படுத்தும்']},
  {cat:'sf9',icon:'fa-wand-magic-sparkles',en:'Youth Elixir',ta:'யூத் எலிக்ஸர்',
    se:'Gold dust + botanical actives for youthful skin — 25 ml',st:'தங்கம் & தாவர ஆக்டிவ்களுடன் இளமை சீரம் — 25 ml',
    use_en:'Apply over thoroughly cleansed face and neck in upward circular motions. Allow it to fully absorb for a few minutes, then use a suitable day or night cream. For best results, apply twice daily.',
    use_ta:'முழுவதுமாக சுத்தம் செய்த முகம் மற்றும் கழுத்தில் மேல்நோக்கி வட்ட அசைவுகளுடன் தடவவும். சில நிமிடங்கள் முழுமையாக உறிஞ்ச அனுமதிக்கவும், பிறகு ஏற்ற கிரீம் பயன்படுத்தவும். சிறந்த பலனுக்காக தினமும் இருமுறை தடவவும்.',
    be:['Reduces appearance of wrinkles & fine lines','Boosts skin elasticity & suppleness','Stimulates collagen synthesis','Improves skin elasticity & firmness'],
    bt:['சுருக்கங்கள் & நுண்கோடுகளைக் குறைக்கும்','தோல் நெகிழ்வுத்தன்மையை அதிகரிக்கும்','கொலாஜன் தொகுப்பைத் தூண்டும்','தோல் உறுதியை மேம்படுத்தும்']},
  {cat:'sf9',icon:'fa-circle-dot',en:'Blemish Gel',ta:'ப்ளெமிஷ் ஜெல்',
    se:'Tea tree oil, eucalyptus oil & salicylic acid gel — 15 ml',st:'டீ ட்ரீ ஆயில், யூகலிப்டஸ் & சாலிசிலிக் ஆசிட் — 15 ml',
    use_en:'After thoroughly cleansing the face and neck, apply precisely on affected areas using the applicator directly. Let it dry for a few seconds, then follow with makeup or sunscreen. For best results, use twice daily on affected areas. Clean the applicator mouth after every use. Avoid direct sun exposure after application.',
    use_ta:'முகம் மற்றும் கழுத்தை முழுவதுமாக சுத்தம் செய்த பிறகு, பாதிக்கப்பட்ட இடங்களில் அப்ளிக்கேட்டரை நேரடியாகப் பயன்படுத்தி தடவவும். சில நொடிகள் உலர விடவும், பிறகு மேக்அப் அல்லது சன்ஸ்கிரீன் பயன்படுத்தவும். சிறந்த பலனுக்காக பாதிக்கப்பட்ட இடங்களில் தினமும் இருமுறை பயன்படுத்தவும். ஒவ்வொரு பயன்பாட்டிற்கும் பிறகு அப்ளிக்கேட்டர் வாயை சுத்தம் செய்யவும். தடவிய பிறகு நேரடி சூரிய ஒளி படுவதை தவிர்க்கவும்.',
    be:['Targets imperfections','Light-weight fast absorbing non-comedogenic','Reduces appearance of acne, blemishes & marks'],
    bt:['குறைபாடுகளை நோக்கி செயல்படும்','இலகுவான வேக உறிஞ்சுதல்','முகப்பரு, பருக்கள் & தழும்புகளைக் குறைக்கும்']},
  {cat:'sf9',icon:'fa-eye',en:'Under Eye Serum',ta:'அண்டர் ஐ சீரம்',
    se:'Concentrated formula for under-eye rejuvenation — 15 ml',st:'கண் அடிப்பகுதி புதுப்பித்தலுக்கான சீரம் — 15 ml',
    use_en:'Apply a small amount on cleansed skin around the under eyes, outer corners and eyelids, using gentle strokes. Smooth-in until thoroughly absorbed. Use before going to bed to boost nightly repair. For best results, use twice daily. Suitable for all skin types.',
    use_ta:'கண்களின் அடிப்பகுதி, வெளிப்புற மூலைகள் மற்றும் கண் இமைகளைச் சுற்றியுள்ள சுத்தம் செய்த தோலில் சிறிதளவு தடவி, மென்மையான அழுத்தத்துடன் முழுமையாக உறிஞ்சப்படும் வரை தடவவும். இரவு பழுது பார்க்கும் செயல்பாட்டை அதிகரிக்க தூங்குவதற்கு முன் பயன்படுத்தவும். சிறந்த பலனுக்காக தினமும் இருமுறை பயன்படுத்தவும். எல்லா தோல் வகைக்கும் ஏற்றது.',
    be:["Soothes visible fine lines & crow's feet",'Increases skin water content','Improves skin tone & firmness'],
    bt:['நுண்கோடுகள் & காக்கா பாதைகளை ஆற்றும்','தோல் ஈரப்பதத்தை அதிகரிக்கும்','தோல் நிறம் & உறுதியை மேம்படுத்தும்']},
  {cat:'sf9',icon:'fa-mask',en:'Glow Sheet Mask — Intense Hydration',ta:'க்ளோ ஷீட் மாஸ்க் — ஹைட்ரேஷன்',
    se:'Oat extracts + sodium hyaluronate sheet mask — 30 g',st:'ஓட்ஸ் சாறு + சோடியம் ஹையலூரோனேட் — 30 g',
    use_en:'Unfold the mask. Apply on cleansed face. Adjust the mask to the contours of your face. Leave it on for 15 minutes. Remove mask. Gently massage in any excess serum, or use a cotton pad to remove.',
    use_ta:'மாஸ்க்கை விரிக்கவும். சுத்தம் செய்த முகத்தில் தடவவும். உங்கள் முகத்தின் அமைப்பிற்கு மாஸ்க்கை சரிசெய்யவும். 15 நிமிடங்கள் விடவும். மாஸ்க்கை அகற்றவும். மீதமுள்ள சீரத்தை மென்மையாக மஸாஜ் செய்யவும் அல்லது பருத்தி பட்டையால் அகற்றவும்.',
    be:['Instantly moisturises skin','Makes skin soft and supple','Refreshes and rejuvenates skin'],
    bt:['உடனடியாக தோலுக்கு ஈரப்பதம் அளிக்கும்','தோலை மென்மையாக்கும்','தோலை புத்துணர்வுடன் ஆற்றும்']},
  {cat:'sf9',icon:'fa-lemon',en:'Glow Sheet Mask — Vitamin C',ta:'க்ளோ ஷீட் மாஸ்க் — வைட்டமின் சி',
    se:'Papaya + lemon extracts + niacinamide — 30 g',st:'பப்பாளி + எலுமிச்சை சாறு + நியாசினமைடு — 30 g',
    use_en:'Unfold the mask. Apply on cleansed face. Adjust the mask to the contours of your face. Leave it on for 15 minutes. Remove mask. Gently massage in any excess serum, or use a cotton pad to remove.',
    use_ta:'மாஸ்க்கை விரிக்கவும். சுத்தம் செய்த முகத்தில் தடவவும். உங்கள் முகத்தின் அமைப்பிற்கு மாஸ்க்கை சரிசெய்யவும். 15 நிமிடங்கள் விடவும். மாஸ்க்கை அகற்றவும். மீதமுள்ள சீரத்தை மென்மையாக மஸாஜ் செய்யவும் அல்லது பருத்தி பட்டையால் அகற்றவும்.',
    be:['Enriched with Vitamin C and niacinamide','Anti-blemish and toning properties','Refreshes and rejuvenates skin'],
    bt:['வைட்டமின் சி & நியாசினமைடு நிறைந்தது','பரு & டோனிங் பண்புகள்','தோலை புத்துணர்வுடன் ஆற்றும்']},
  {cat:'sf9',icon:'fa-leaf',en:'Glow Sheet Mask — Vitamin E',ta:'க்ளோ ஷீட் மாஸ்க் — வைட்டமின் இ',
    se:'Bisabolol + rapeseed extracts for anti-ageing — 30 g',st:'பிசாபோலோல் + ரேப்சீட் சாறு — 30 g',
    use_en:'Unfold the mask. Apply on cleansed face. Adjust the mask to the contours of your face. Leave it on for 15 minutes. Remove mask. Gently massage in any excess serum, or use a cotton pad to remove.',
    use_ta:'மாஸ்க்கை விரிக்கவும். சுத்தம் செய்த முகத்தில் தடவவும். உங்கள் முகத்தின் அமைப்பிற்கு மாஸ்க்கை சரிசெய்யவும். 15 நிமிடங்கள் விடவும். மாஸ்க்கை அகற்றவும். மீதமுள்ள சீரத்தை மென்மையாக மஸாஜ் செய்யவும் அல்லது பருத்தி பட்டையால் அகற்றவும்.',
    be:['Anti-ageing and anti-wrinkle','Refreshes skin, makes it feel younger','Hydrates and nourishes skin'],
    bt:['முதுமை & சுருக்க எதிர்ப்பு','தோலை இளமையாக உணரச் செய்யும்','ஈரப்பதம் & ஊட்டம் அளிக்கும்']},
  {cat:'sf9',icon:'fa-paint-roller',en:'Pro-Prep & Prime',ta:'ப்ரோ-ப்ரெப் & ப்ரைம்',
    se:'7 essential oils primer for long-lasting makeup — 30 ml',st:'7 எண்ணெய்களுடன் மேக்அப் ப்ரைமர் — 30 ml',
    use_en:'On a cleansed face, dab a little amount of Pro-Prep & Prime. Blend well to smoothen your face for a perfect canvas to apply makeup.',
    use_ta:'சுத்தம் செய்த முகத்தில், சிறிதளவு ப்ரோ-ப்ரெப் & ப்ரைம் தடவவும். மேக்அப் தடவுவதற்கு சரியான அடிப்படைக்கு முகத்தை மென்மையாக்க நன்றாக கலக்கவும்.',
    be:['Enriched with 7 essential natural oils','Gives perfect canvas for makeup','Minimises pores & moisturises','Makes makeup application smoother'],
    bt:['7 இயற்கை எண்ணெய்கள் நிறைந்தது','மேக்அப்புக்கு சரியான அடிப்படை','சுருண்ட துளைகளை மறைக்கும்','மேக்அப் செய்வதை எளிதாக்கும்']},
  {cat:'sf9',icon:'fa-spray-can-sparkles',en:'Radiant Glow Face Mist',ta:'ரேடியன்ட் க்ளோ ஃபேஸ் மிஸ்ட்',
    se:'Damascus Rose extract face mist — 50 ml',st:'டமாஸ்கஸ் ரோஸ் சாறு ஃபேஸ் மிஸ்ட் — 50 ml',
    use_en:"Spray this face mist on bare skin or over makeup or as desired. For best results, hold the bottle at arm's length and lightly spray it over your face. Let it settle and then dab with a tissue.",
    use_ta:'இந்த ஃபேஸ் மிஸ்ட்டை வெற்று தோலில் அல்லது மேக்அப் மீது அல்லது விரும்பியபடி தெளிக்கவும். சிறந்த பலனுக்காக, பாட்டிலை கை நீளத்தில் பிடித்து முகத்தின் மீது மென்மையாக தெளிக்கவும். அமையட்டும், பிறகு டிஷ்யூவால் தட்டவும்.',
    be:['Instantly refreshes and hydrates skin','Gives skin a healthy and radiant glow','Makes skin soft and supple'],
    bt:['உடனடியாக தோலுக்கு புத்துணர்வு அளிக்கும்','ஆரோக்கியமான ஒளிரும் தோல்','தோலை மென்மையாக்கும்']},
  {cat:'sf9',icon:'fa-vial',en:'Skin Perfecting Vitamin C Serum',ta:'ஸ்கின் பெர்ஃபெக்டிங் வைட்டமின் சி சீரம்',
    se:'Kakadu plum, papaya & lemon serum — 50 ml',st:'கக்கடு ப்ளம், பப்பாளி & எலுமிச்சை சீரம் — 50 ml',
    use_en:'Apply a small amount on cleansed face and neck. Wait for a few minutes for the serum to get fully absorbed into the skin.',
    use_ta:'சுத்தம் செய்த முகம் மற்றும் கழுத்தில் சிறிதளவு தடவவும். சீரம் தோலில் முழுமையாக உறிஞ்சப்பட சில நிமிடங்கள் காத்திருக்கவும்.',
    be:['Helps regenerate and replenish skin cells','Gentle and calming','Moisturises and heals skin from within'],
    bt:['தோல் செல்களை புதுப்பிக்க உதவும்','மென்மையான & ஆற்றும்','தோலுக்கு ஈரப்பதம் & ஆற்றுதல்']},
  {cat:'sf9',icon:'fa-droplet',en:'Deep Cleansing Oil',ta:'டீப் க்ளென்சிங் ஆயில்',
    se:'Soap-free water-soluble cleansing oil — 25 ml',st:'சோப்பு இல்லாத நீரில் கரையும் ஆயில் — 25 ml',
    use_en:'Pump a small amount on the hands and massage using gentle strokes on dry skin. Wet your hands with a few drops of water and massage your face and neck again. The oil will turn into a smooth lotion. Rinse your face with plain water and pat dry. Avoid contact with eyes; in case of eye contact, immediately splash cold water and rinse your eyes.',
    use_ta:'கைகளில் சிறிதளவு எடுத்து உலர் தோலில் மென்மையான அழுத்தத்துடன் மஸாஜ் செய்யவும். சில துளி தண்ணீருடன் கைகளை ஈரப்படுத்தி முகம் மற்றும் கழுத்தை மீண்டும் மஸாஜ் செய்யவும். எண்ணெய் மென்மையான லோஷனாக மாறும். சாதாரண தண்ணீரால் முகத்தை கழுவி, பாட்டு உலர்த்தவும். கண்களில் படுவதை தவிர்க்கவும்; கண்களில் பட்டால் உடனே குளிர் தண்ணீர் தெளித்து கழுவவும்.',
    be:['Deeply cleanses the skin','Perfect cleanser for dry & sensitive skin','Flushes away dirt & grime'],
    bt:['தோலை ஆழமாக சுத்தம் செய்யும்','உலர் & உணர்வுள்ள தோலுக்கு ஏற்றது','அழுக்கை நீக்கும்']},
  {cat:'sf9',icon:'fa-sun',en:'Hydrating Sunscreen Serum SPF 50',ta:'ஹைட்ரேட்டிங் சன்ஸ்கிரீன் SPF 50',
    se:'SPF 50 PA+++ with Hyaluronic Acid & Bengkoang Root — 50 ml',st:'Hyaluronic Acid & Bengkoang வேருடன் SPF 50 PA+++ — 50 ml',
    use_en:'Shake the bottle well before every use. Apply on clean skin 15 minutes before sun exposure. Reapply after 2 hours and immediately after swimming or sweating. Can be applied as a primer under makeup.',
    use_ta:'ஒவ்வொரு பயன்பாட்டிற்கும் முன் பாட்டிலை நன்றாக குலுக்கவும். சூரிய ஒளி படுவதற்கு 15 நிமிடங்கள் முன்பு சுத்தமான தோலில் தடவவும். 2 மணி நேரம் கழித்து மற்றும் நீச்சல் அல்லது வியர்வைக்குப் பிறகு உடனே மீண்டும் தடவவும். மேக்அப்புக்கு கீழ் ப்ரைமராக தடவலாம்.',
    be:['Broad spectrum UVA & UVB protection','Hydration infused — keeps skin moisturised','Lightweight, no white cast','Non-greasy, fast-absorbing'],
    bt:['UVA & UVB பாதுகாப்பு','ஈரப்பதம் நிறைந்தது','இலகுவான, வெள்ளை தடயம் இல்லை','வேகமாக உறிஞ்சும்']},

  /* ---- MISTRAL OF MILAN (Colour Cosmetics) ---- */
  {cat:'mom',icon:'fa-lipstick',en:'Glow Riot Lipstick',ta:'க்ளோ ரயட் லிப்ஸ்டிக்',
    se:'Creamy bullet lipstick — intense colour payoff with radiant glow. 8 shades — 3.6 g',st:'கிரீமி புல்லட் லிப்ஸ்டிக் — 8 நிறங்கள் — 3.6 g',
    use_en:'Apply directly to lips starting from the centre and moving outward. Build colour as desired. Reapply throughout the day for fresh, velvety finish.',
    use_ta:'உதட்டின் மையத்திலிருந்து வெளிப்புறமாக நேரடியாக தடவவும். தேவையான நிறத்தை அடுக்கவும். புதிய வெல்வெட் முடிவுக்கு தினமும் மீண்டும் தடவவும்.',
    be:['Intense colour payoff','Radiant glow finish','Nourishing fruit oils + Vitamin E + Hyaluronic Acid','Shea butter for comfort'],
    bt:['தீவிர நிற வெளிப்பாடு','ஒளிரும் முடிவு','பழம் எண்ணெய்கள் + வைட்டமின் இ','ஷியா பட்டர் ஆறுதல்']},
  {cat:'mom',icon:'fa-lipstick',en:'Long Wear Liquid Lipstick',ta:'லாங் வேர் லிக்விட் லிப்ஸ்டிக்',
    se:'Velvet matte finish, ultra long-lasting. 7 shades — 6 ml',st:'வெல்வெட் மேட் முடிவு, நீண்ட நேரம். 7 நிறங்கள் — 6 ml',
    use_en:'Apply from the centre of lips outward in one even stroke. Allow 30 seconds to set. Avoid pressing lips together until fully dry for transfer-proof wear.',
    use_ta:'உதட்டின் மையத்திலிருந்து வெளிப்புறமாக ஒரே சீரான அழுத்தத்தில் தடவவும். 30 நொடிகள் அமையட்டும். முழுமையாக உலரும் வரை உதடுகளை ஒன்றாக அழுத்த வேண்டாம்.',
    be:['Feather-light kiss-proof texture','Velvety matte finish','Super intense colour','Stays all day long'],
    bt:['இறகு இலகுவான கிஸ்-ப்ரூஃப்','வெல்வெட் மேட் முடிவு','தீவிர நிறம்','நாள் முழுவதும் நீடிக்கும்']},
  {cat:'mom',icon:'fa-pen',en:'Edge Lip Liner',ta:'எட்ஜ் லிப் லைனர்',
    se:'High-precision creamy lip liner — Castor Oil + Vitamin E. 3 shades — 0.35 g',st:'துல்லியமான கிரீமி லிப் லைனர் — 3 நிறங்கள் — 0.35 g',
    use_en:'Outline lips starting from the cupid bow, then line the lower lip. Fill in for longer lipstick wear. Pair with matching lipstick shade.',
    use_ta:'கியூபிட் வில் வடிவத்திலிருந்து தொடங்கி உதடுகளை வரையவும், பிறகு கீழ் உதட்டை வரையவும். லிப்ஸ்டிக் நீடித்த நேரத்திற்கு நிரப்பவும். ஏற்ற நிற லிப்ஸ்டிக்குடன் இணைக்கவும்.',
    be:['High-precision lip definition','Creamy easy-glide formula','Long-lasting & non-transfer','Smudge-proof'],
    bt:['துல்லியமான வரையறை','கிரீமி எளிதான சறுக்கு','நீண்ட நேரம் & ஸ்டெய்-ப்ரூஃப்','ஸ்டெயின் எதிர்ப்பு']},
  {cat:'mom',icon:'fa-pen',en:'True Define Eyeliner Pencil',ta:'ட்ரூ டிஃபைன் ஐலைனர் பென்சில்',
    se:'Ultra-creamy eyeliner — water-resistant, long-lasting. 3 shades — 0.35 g',st:'அல்ட்ரா-கிரீமி ஐலைனர் — 3 நிறங்கள் — 0.35 g',
    use_en:'Glide across upper lash line and waterline in a single stroke. Smudge quickly for a smoky look, or let set for defined line. Sharpen as needed.',
    use_ta:'மேல் லேஷ் லைன் மற்றும் வாட்டர்லைனில் ஒரே அழுத்தத்தில் சறுக்கவும். ஸ்மோக்கி லுக்கிற்கு விரைவாக மங்கச் செய்யவும், அல்லது வரையறைக்கு அமையட்டும். தேவையானால் கூர்மைப்படுத்தவும்.',
    be:['Ultra-long lasting','Creamy texture','Water-resistant','Super intense colour'],
    bt:['அல்ட்ரா-லாங் லாஸ்டிங்','கிரீமி தன்மை','வாட்டர்-ரெசிஸ்டென்ட்','சூப்பர் இன்டென்ஸ் கலர்']},
  {cat:'mom',icon:'fa-palette',en:'Eyes Say It All 4-in-1 Eyeshadow Palette',ta:'ஐஸ் சே இட் ஆல் 4-in-1 பேலட்',
    se:'4-colour palette — matte, shimmer, glitter. Vitamin E enriched, vegan. 3 palettes — 4 g',st:'4-நிற பேலட் — 3 வகை — 4 g',
    use_en:'Apply lighter shade across lid as base. Add medium shade to crease. Use shimmer on centre of lid. Apply glitter with wet brush for intensity. Blend well.',
    use_ta:'லைட்டர் நிறத்தை அடிப்படையாக லிட் முழுவதும் தடவவும். மீடியம் நிறத்தை க்ரீஸில் தடவவும். ஷிம்மரை லிட் மையத்தில் தடவவும். க்ளிட்டரை ஈரமான பிரஷ்ஷால் தீவிரமாக தடவவும். நன்றாக கலக்கவும்.',
    be:['Vitamin E enriched, vegan formula','Mattes, shimmers & glitters','Velvety smooth finish','Long-lasting all-day wear'],
    bt:['வைட்டமின் இ, வேகன்','மேட், ஷிம்மர் & க்ளிட்டர்','வெல்வெட் முடிவு','நாள் முழுவதும் நீடிக்கும்']},
  {cat:'mom',icon:'fa-pen',en:'True Define Eyebrow Definer Pencil',ta:'ட்ரூ டிஃபைன் எய்ப்ரோ பென்சில்',
    se:'Precise eyebrow pencil — natural-looking finish. 2 shades — 0.25 g',st:'துல்லியமான எய்ப்ரோ பென்சில் — 2 நிறங்கள் — 0.25 g',
    use_en:'Shape brows with short upward strokes following natural direction. Fill sparse areas with light strokes. Blend with spoolie brush for natural finish.',
    use_ta:'இயற்கையான திசையில் சிறிய மேல்நோக்கி அழுத்தங்களால் புருவத்தை வடிவமைக்கவும். குறைந்த இடங்களை லேசான அழுத்தங்களால் நிரப்பவும். ஸ்பூலி பிரஷ்ஷால் இயற்கையான முடிவுக்கு கலக்கவும்.',
    be:['Precise definition','Natural-looking finish','Easy to use','Buildable coverage'],
    bt:['துல்லியமான வரையறை','இயற்கையான முடிவு','பயன்படுத்த எளிதானது','அடுக்கக்கூடிய கவரேஜ்']},
  {cat:'mom',icon:'fa-fill-drip',en:'Pro Perfect Foundation',ta:'ப்ரோ பெர்ஃபெக்ட் ஃபவுண்டேஷன்',
    se:'Serum liquid foundation with SPF 15 — papaya + Vitamin E. 3 shades — 30 ml',st:'SPF 15 சீரம் ஃபவுண்டேஷன் — 3 நிறங்கள் — 30 ml',
    use_en:'Dot foundation on forehead, cheeks, nose and chin. Blend outward using a flat brush or fingertips. Build coverage in thin layers. Set with loose powder.',
    use_ta:'நெற்றி, கன்னம், மூக்கு மற்றும் ஆபகத்தில் ஃபவுண்டேஷன் புள்ளியிடவும். ஃப்ளாட் பிரஷ் அல்லது விரல்களால் வெளிப்புறமாக கலக்கவும். மெல்லிய அடுக்குகளில் கவரேஜ் அதிகரிக்கவும். லூஸ் பவுடருடன் அமைக்கவும்.',
    be:['Serum liquid-based with SPF 15','Long-wear formula','Natural papaya extracts','Vitamin E for hydration'],
    bt:['SPF 15 சீரம் அடிப்படை','லாங்-வேர் ஃபார்முலா','இயற்கை பப்பாளி சாறு','வைட்டமின் இ ஈரப்பதம்']},
  {cat:'mom',icon:'fa-powder',en:'Makeup Pro Fix Loose Powder',ta:'மேக்அப் ப்ரோ ஃபிக்ஸ் லூஸ் பவுடர்',
    se:'Pearly finish loose powder — shine control. 4 shades — 9 g',st:'பெர்லி முடிவு லூஸ் பவுடர் — 4 நிறங்கள் — 9 g',
    use_en:'Dip a fluffy brush into powder, tap off excess. Press onto T-zone and shine-prone areas. Sweep lightly across entire face to set makeup.',
    use_ta:'ஃபவுஃபி பிரஷ்ஷை பவுடரில் மூழ்கவும், அதிகத்தை தட்டி நீக்கவும். T-ஜோன் மற்றும் பளபளப்பு இடங்களில் அழுத்தவும். முகம் முழுவதும் லேசாக துடைக்கவும்.',
    be:['Pearly perfect radiance','Feathery feel','Skin perfection matte finish','Shine control formula'],
    bt:['பெர்லி ரேடியன்ஸ்','ஃபெதரி ஃபீல்','ஸ்கின் மேட் முடிவு','ஷைன் கண்ட்ரோல்']},
  {cat:'mom',icon:'fa-fill-drip',en:'3-in-1 Face Palette',ta:'3-in-1 ஃபேஸ் பேலட்',
    se:'Bronzer + Highlighter + Blusher — multi-dimensional glow. 2 palettes — 12 g',st:'ப்ரான்சர் + ஹைலைட்டர் + ப்ளஷர் — 2 பேலட்கள் — 12 g',
    use_en:'Apply bronzer to hollows of cheeks and hairline. Sweep highlighter on cheekbones, brow bone and cupid bow. Apply blush to apples of cheeks. Blend well for seamless finish.',
    use_ta:'ப்ரான்சரை கன்னத்தின் குழிவு மற்றும் ஹேர்லைனில் தடவவும். ஹைலைட்டரை கன்ன எலும்பு, புருவ எலும்பு மற்றும் கியூபிட் வில்லில் தடவவும். ப்ளஷரை கன்ன ஆப்பிள்களில் தடவவும். சீரான முடிவுக்கு நன்றாக கலக்கவும்.',
    be:['Bronzer, Highlighter & Blusher','Highly pigmented','Shimmery-matte look','Multi-dimensional glow'],
    bt:['ப்ரான்சர், ஹைலைட்டர் & ப்ளஷர்','அதிக பிக்மென்ட்','ஷிம்மரி-மேட்','மல்டி-டைமென்ஷனல்']},
  {cat:'mom',icon:'fa-brush',en:'All-Seasons Nail Lacquer',ta:'ஆல்-சீசன்ஸ் நெயில் லாக்கர்',
    se:'Long-wear, chip-resistant nail polish with UV protection. 10 shades — 9 ml',st:'லாங்-வேர், சிப்-ரெசிஸ்டென்ட் நெயில் பாலிஷ் — 10 நிறங்கள் — 9 ml',
    use_en:'Apply base coat first. Apply two thin coats of nail lacquer, allowing each to dry. Finish with top coat for extended wear. Reapply top coat every 2-3 days.',
    use_ta:'முதலில் பேஸ் கோட் தடவவும். இரண்டு மெல்லிய கோட் நெயில் லாக்கர் தடவவும், ஒவ்வொன்றையும் உலர விடவும். நீட்டித்த அணிவதற்கு டாப் கோட் தடவவும். 2-3 நாட்களுக்கு ஒருமுறை டாப் கோட் மீண்டும் தடவவும்.',
    be:['Long wear, chip resistant','Quick-drying','UV protection','Breathable nourishing formula'],
    bt:['லாங் வேர், சிப் ரெசிஸ்டென்ட்','க்விக்-ட்ரையிங்','UV பாதுகாப்பு','ப்ரீதபிள் ஃபார்முலா']},
  {cat:'mom',icon:'fa-brush',en:'Dip n Clean Nail Polish Remover',ta:'டிப் என் க்ளீன் நெயில் பாலிஷ் ரிமூவர்',
    se:'Acetone-free nail polish remover with Vitamin E — 30 ml',st:'அசிடோன் இல்லாத நெயில் ரிமூவர் — 30 ml',
    use_en:'Dip each finger into the sponge one at a time and twist for easy and quick nail paint removal. No cotton balls needed.',
    use_ta:'ஒவ்வொரு விரலையும் ஸ்பாஞ்சில் ஒரு நேரத்தில் மூழ்கவைத்து, எளிதான மற்றும் விரைவான நெயில் பாலிஷ் அகற்றுவதற்கு திருப்பவும். பருத்தி பந்துகள் தேவையில்லை.',
    be:['Instant nail polish remover','Enriched with Vitamin E','Portable acetone-free formula','Nourishes nails'],
    bt:['உடனடி ரிமூவர்','வைட்டமின் இ நிறைந்தது','போர்ட்டபிள்','நெயில்களை ஊட்டமளிக்கும்']},

  /* ---- VELLINO (Makeup Essentials) ---- */
  {cat:'vel',icon:'fa-lipstick',en:"Pink 'n' Pout & Lip Care Balm",ta:'பிங்க் அன் பவுட் & லிப் கேர் பாம்',
    se:'Hydrating lip tint + lip care balm — Vitamin A & E. 2 flavours — 3.6 g',st:'ஹைட்ரேட்டிங் லிப் டின்ட் + பாம் — 2 ஃப்ளேவர்கள் — 3.6 g',
    use_en:'Apply lip balm to clean, dry lips for hydration. Layer Pink \'n\' Pout tint on top for a hint of glossy colour. Reapply throughout the day as needed.',
    use_ta:'ஈரப்பதத்திற்கு சுத்தமான உலர் உதடுகளில் லிப் பாம் தடவவும். பிங்க் \'அன்\' பவுட் டின்ட்டை மேல் அடுக்கவும். தேவையானபடி தினமும் மீண்டும் தடவவும்.',
    be:['Hydrating lip tint','Nourishing lip care balm','Vitamin A & E enriched','Relieves dry cracked lips'],
    bt:['ஹைட்ரேட்டிங் லிப் டின்ட்','ஊட்டமளிக்கும் பாம்','வைட்டமின் ஏ & இ','உலர் உதடுகளை ஆற்றும்']},
  {cat:'vel',icon:'fa-lipstick',en:'Long Stay Liquid Lipstick',ta:'லாங் ஸ்டே லிக்விட் லிப்ஸ்டிக்',
    se:'Lightweight liquid lipstick — lasts up to 6 hours. 13 shades — 5.5 ml',st:'லைட்வெயிட் லிக்விட் லிப்ஸ்டிக் — 13 நிறங்கள் — 5.5 ml',
    use_en:'Apply a single coat from centre of lips outward. Allow to dry for 30 seconds. Apply second coat only if deeper colour is desired. Avoid oily food to extend wear.',
    use_ta:'உதட்டின் மையத்திலிருந்து வெளிப்புறமாக ஒரே கோட் தடவவும். 30 நொடிகள் உலர விடவும். ஆழமான நிறம் தேவைப்பட்டால் மட்டும் இரண்டாவது கோட் தடவவும். அணிவதை நீட்டிக்க எண்ணெய் உணவை தவிர்க்கவும்.',
    be:['Lightweight highly pigmented','Quick-drying smudge-proof','Water-resistant','Vitamin E infused'],
    bt:['லைட்வெயிட் பிக்மென்ட்','க்விக்-ட்ரை ஸ்மட்ஜ்-ப்ரூஃப்','வாட்டர்-ரெசிஸ்டென்ட்','வைட்டமின் இ']},
  {cat:'vel',icon:'fa-fill-drip',en:'Easy Glow Face Tint',ta:'ஈஸி க்ளோ ஃபேஸ் டின்ட்',
    se:'SPF 20 face tint with Vitamin E & moisturising complex. 2 shades — 28 ml',st:'SPF 20 ஃபேஸ் டின்ட் — 2 நிறங்கள் — 28 ml',
    use_en:'Pump a small amount on fingertips. Apply on cleansed face in upward strokes, blending along jawline and hairline. Build coverage as needed. Wear alone or under makeup.',
    use_ta:'விரல்களில் சிறிதளவு எடுக்கவும். சுத்தம் செய்த முகத்தில் மேல்நோக்கி தடவவும், ஜா லைன் மற்றும் ஹேர்லைனில் கலக்கவும். தேவையான கவரேஜ் அடுக்கவும். தனியாக அல்லது மேக்அப்புக்கு கீழ் அணியலாம்.',
    be:['SPF 20 daily protection','Vitamin E + moisturising complex','Silky second-skin finish','Anti-ageing antioxidant'],
    bt:['SPF 20 பாதுகாப்பு','வைட்டமின் இ + மாயிஸ்சரைசர்','சில்கி செகண்ட்-ஸ்கின்','ஆன்டி-ஏஜிங்']},
  {cat:'vel',icon:'fa-circle',en:'Blush You Blush Stick',ta:'ப்ளஷ் யு ப்ளஷ் ஸ்டிக்',
    se:'Skincare-infused blush stick — Hyaluronic Acid + Peptides + Vitamin E. 6.5 g',st:'ஹையலூரானிக் ஆசிட் + பெப்டைடு — 6.5 g',
    use_en:'Swipe directly on apples of cheeks. Blend quickly with fingertips in circular motions toward temples. Build colour gradually for desired intensity.',
    use_ta:'கன்ன ஆப்பிள்களில் நேரடியாக தடவவும். விரல்களால் வட்ட அசைவுகளில் டெம்பிள்களை நோக்கி விரைவாக கலக்கவும். விரும்பிய தீவிரத்திற்கு நிறத்தை படிப்படியாக அடுக்கவும்.',
    be:['Hyaluronic Acid hydration','Peptides complex for firmer skin','Vitamin E protection','Buildable long-lasting colour'],
    bt:['ஹையலூரானிக் ஆசிட்','பெப்டைடு காம்ப்ளெக்ஸ்','வைட்டமின் இ பாதுகாப்பு','லாங்-லாஸ்டிங் கலர்']},
  {cat:'vel',icon:'fa-pen',en:'Show Some Drama Eyeliner',ta:'ஷோ சம் ட்ராமா ஐலைனர்',
    se:'Water-based gel eyeliner — water-resistant, smudge-proof. Black — 4.5 ml',st:'வாட்டர்-பேஸ்டு ஜெல் ஐலைனர் — பிளாக் — 4.5 ml',
    use_en:'Draw a thin line from inner to outer corner of upper lash line. For winged look, extend slightly upward at outer corner. Allow 30 seconds to set.',
    use_ta:'மேல் லேஷ் லைனின் உள் மூலையிலிருந்து வெளிப்புற மூலை வரை மெல்லிய கோடு வரையவும். விங் லுக்கிற்கு வெளிப்புற மூலையில் சற்று மேல்நோக்கி நீட்டவும். 30 நொடிகள் அமையட்டும்.',
    be:['Water-based gel formulation','Water-resistant','Smudge-proof','Bold black colour'],
    bt:['வாட்டர்-பேஸ்டு ஜெல்','வாட்டர்-ரெசிஸ்டென்ட்','ஸ்மட்ஜ்-ப்ரூஃப்','போல்ட் பிளாக்']},
  {cat:'vel',icon:'fa-brush',en:'Starlit Nail Lacquer Kit',ta:'ஸ்டார்லிட் நெயில் லாக்கர் கிட்',
    se:'3-shade nail lacquer kit — high-pigment, quick-dry, glossy. 4 kits — 15 ml',st:'3-நிற நெயில் லாக்கர் கிட் — 4 கிட்கள் — 15 ml',
    use_en:'Apply base coat. Apply first colour in thin coat, allow to dry. Apply second coat. Mix shades for custom looks. Finish with top coat for glossy mirror finish.',
    use_ta:'பேஸ் கோட் தடவவும். முதல் நிறத்தை மெல்லிய கோட் தடவவும், உலர விடவும். இரண்டாவது கோட் தடவவும். தனிப்பயன் லுக்கிற்கு நிறங்களை கலக்கவும். க்ளோஸி முடிவுக்கு டாப் கோட் தடவவும்.',
    be:['Intensely high-pigmented','Quick-dry formula','Mirror-like glossy finish','Chip-resistant long wear'],
    bt:['ஹை-பிக்மென்ட்','க்விக்-ட்ரை','மிரர்-லைக் க்ளோஸி','சிப்-ரெசிஸ்டென்ட்']}
];

var DEFIC = [
  {region:'Skin',regionTa:'தோல்',icon:'fa-hand',syms:[
    {en:'Pallor skin',ta:'வெளிர்த்த தோல்',defs:['Iron','Vitamin B12','Protein']},
    {en:'Dermatitis',ta:'தோல் அழற்சி',defs:['Iron','Folic acid','Vitamin B12','Biotin','B-Complex','Vitamin A','Zinc','Vitamin K','Vitamin C']},
    {en:'Bruising',ta:'கரும்படுகள்',defs:['Vitamin K','Vitamin C']}
  ]},
  {region:'Nails',regionTa:'நகங்கள்',icon:'fa-hand-point-up',syms:[
    {en:'Pallor, spoon shape, curved ends, excessive dryness',ta:'வெளிர்ப்பு, கரண்டி வடிவம், வளைந்த முனைகள்',defs:['Iron','Vitamin B12','Protein','Biotin','B-Complex','Vitamin A','Zinc']}
  ]},
  {region:'Head / Hair',regionTa:'தலை / முடி',icon:'fa-head-side',syms:[
    {en:'Dull hair, alopecia, grey hair, flaky/dry scalp',ta:'மங்கலான முடி, முடி உதிர்வு, சாம்பல் முடி',defs:['Protein','Biotin','Copper','Essential fatty acids']}
  ]},
  {region:'Eyes',regionTa:'கண்கள்',icon:'fa-eye',syms:[
    {en:'Poor vision, dryness, itching, inflammation',ta:'பார்வை குறைவு, உலர்வு, கரிசல், அழற்சி',defs:['Vitamin A','Niacin','Riboflavin']}
  ]},
  {region:'Mouth',regionTa:'வாய்',icon:'fa-lips',syms:[
    {en:'Angular cheilitis, cracked lips',ta:'வாய் மூலை வீக்கம், இதழ்களில் வெடிப்பு',defs:['B-Complex Vitamins']},
    {en:'Bleeding gums, poor dentition',ta:'இரத்தம் வடியும் ஈறுகள், பல் பலவீனம்',defs:['Vitamin C']}
  ]},
  {region:'Neck / Chest',regionTa:'கழுத்து / மார்பு',icon:'fa-lungs',syms:[
    {en:'Distended neck veins, enlarged thyroid',ta:'விரிந்த கழுத்து நரம்புகள், விரிந்த தைராய்டு',defs:['Fluid overload','Iodine']}
  ]},
  {region:'Hormonal',regionTa:'இயக்குநீர்',icon:'fa-venus-mars',syms:[
    {en:'Irritability, irregular cycles, skin problems',ta:'எரிச்சல், ஒழுங்கற்ற மாதவிடாய், தோல் பிரச்சனைகள்',defs:['Magnesium','Manganese','Zinc']}
  ]},
  {region:'Lower Extremities',regionTa:'கீழ் உறுப்புகள்',icon:'fa-bone',syms:[
    {en:'Rickets, osteoporosis, joint & muscle pain',ta:'எலும்புருக்கு, எலும்புப்புரை, மூட்டு வலி',defs:['Vitamin D','Calcium','Magnesium']}
  ]}
];

/* ═══════════════════════════════════════════════════════════════
   SAFETY & CAUTIONS DATA (from Nov 2026 catalogue + general guidance)
   ═══════════════════════════════════════════════════════════════ */

/* A. Who Should Avoid — explicit contraindications in the catalogue */
var SF_AVOID = [
  {prod:'Noni',cat:'health',
    w_en:'People with chronic renal insufficiency.',
    w_ta:'நாள்பட்ட சிறுநீரக செயலிழப்பு (chronic renal insufficiency) உள்ளவர்கள்.',
    r_en:'Noni is rich in potassium, hence "contraindicated" in kidney disease.',
    r_ta:'Noni-ல் பொட்டாசியம் அதிகம், அதனால் சிறுநீரக நோயாளிகளுக்கு "contraindicated" என்று உள்ளது.'},
  {prod:'Invigo Nutritional Protein Powder',cat:'health',
    w_en:'People with liver or kidney disease. Children only above 7 years.',
    w_ta:'கல்லீரல் அல்லது சிறுநீரக நோய் உள்ளவர்கள் தவிர்க்கவும். குழந்தைகள் 7 வயதுக்கு மேல் மட்டும்.',
    r_en:'Concentrated protein load stresses developing kidneys; can worsen liver/kidney conditions.',
    r_ta:'செறிவூட்டப்பட்ட புரதச் சுமை வளரும் சிறுநீரகத்திற்கு சுமை; கல்லீரல்/சிறுநீரக நிலையை மோசமாக்கலாம்.'},
  {prod:'Veg-Calcium',cat:'health',
    w_en:'People with hypercalcemia (high blood calcium).',
    w_ta:'இரத்தத்தில் கால்சியம் அதிகம் (hypercalcemia) உள்ளவர்கள்.',
    r_en:'Catalogue warning — avoid if suffering from hypercalcemia.',
    r_ta:'கேட்டலாக் எச்சரிக்கை — hypercalcemia உள்ளவர்கள் தவிர்க்கவும்.'},
  {prod:'Veslim Shake, Cell-U-Lean, Cell Power',cat:'health',
    w_en:'Pregnant, lactating women, adolescents, and elderly should not use. Only on physician or dietician advice.',
    w_ta:'கர்ப்பிணி, பாலூட்டும் தாய்மார், வளரிளம் பருவத்தினர் (adolescents), முதியவர்கள் பயன்படுத்தக் கூடாது. மருத்துவர் அல்லது dietician சொன்னால் மட்டுமே பயன்படுத்தலாம்.',
    r_en:'Weight-management actives can reduce nutrients needed for growth, pregnancy, and recovery.',
    r_ta:'எடை குறைப்பு பொருட்கள் வளர்ச்சி, கர்ப்பம், மற்றும் மீட்சிக்குத் தேவையான சத்துக்களைக் குறைக்கலாம்.'},
  {prod:'Veslim Personalised Protein Powder',cat:'health',
    w_en:'Not recommended for pregnant and lactating women.',
    w_ta:'கர்ப்பிணி மற்றும் பாலூட்டும் தாய்மார்களுக்கு பரிந்துரைக்கப்படவில்லை.',
    r_en:'Protein concentrates are not calibrated for pregnancy needs.',
    r_ta:'புரத செறிவூட்டல்கள் கர்ப்ப தேவைக்கு ஏற்றவாறு வரையறுக்கப்படவில்லை.'},
  {prod:'Energy Booster (Prime)',cat:'prime',
    w_en:'"Only for Men" — adults only. Not for women, children, or anyone under 18.',
    w_ta:'"Only for Men" — பெரியவர்களுக்கு மட்டும். பெண்கள், குழந்தைகள், 18 வயதுக்கு உட்பட்டவர்களுக்கு கூடாது.',
    r_en:'Contains Ashwagandha + Sarpagandha + Terminalia that boost testosterone; contraindicated for women and minors.',
    r_ta:'அஷ்வகந்தா + சர்பகந்தா + Terminalia உள்ளது — டெஸ்டோஸ்டிரோனை அதிகரிக்கும்; பெண்கள் மற்றும் சிறாருக்கு தடை.'},
  {prod:'Concentrated Mineral Drops (CMD)',cat:'prime',
    w_en:'Do not take in metal vessels. Do not mix with milk, tea, coffee, or any dairy products.',
    w_ta:'உலோகப் பாத்திரத்தில் எடுக்கக் கூடாது. பால், தேநீர், காபி போன்றவற்றுடன் சேர்க்கக் கூடாது.',
    r_en:'Trace minerals react with metal/dairy, reducing absorption. Large amounts at once may have a laxative effect.',
    r_ta:'தாதுக்கள் உலோகம்/பாலுடன் வினைபுரிந்து உறிஞ்சுதலைக் குறைக்கும். ஒரே நேரத்தில் அதிகம் எடுத்தால் வயிற்றுப்போக்கு வரலாம்.'},
  {prod:'Spirulina (iron-containing)',cat:'health',
    w_en:'Keep away from children under 6. Accidental overdose can be fatal.',
    w_ta:'6 வயதுக்கு உட்பட்ட குழந்தைகளுக்கு எட்டாத இடத்தில் வைக்கவும். தவறுதலாக அதிகம் சாப்பிட்டால் உயிருக்கு ஆபத்து.',
    r_en:'Iron is the leading cause of fatal poisoning in children under 6. Catalogue explicitly warns.',
    r_ta:'இரும்பு 6 வயதுக்கு உட்பட்ட குழந்தைகளுக்கு உயிருக்கு ஆபத்தான நச்சு. கேட்டலாக் தெளிவாக எச்சரிக்கிறது.'}
];

/* B. Use Only After Doctor's Advice */
var SF_CONSULT = [
  {group:'Pregnant / Lactating Women',groupTa:'கர்ப்பிணி / பாலூட்டும் தாய்மார்கள்',
    products_en:'Combiotics, Sea Buckthorn, Krill Oil, CMD, Multi Vita+Min Gummies, all Absorvit Sprays (B12, Vitamin C, Vitamin D, Melatonin, Biotin); Flax Oil, Health Drops Panch Tulsi Ark, Veslim Capsules, Veslim Tea, Glucosamine, Veg-Glucosamine, Stevia, Cranberry, Fibre, Protein Powder, L-Arginine; Folic & Iron Plus — only with doctor advice during and after pregnancy.',
    products_ta:'Combiotics, Sea Buckthorn, Krill Oil, CMD, Multi Vita+Min Gummies, அனைத்து Absorvit sprays (B12, C, D, Melatonin, Biotin); Flax Oil, Panch Tulsi Ark, Veslim Capsules, Veslim Tea, Glucosamine, Veg-Glucosamine, Stevia, Cranberry, Fibre, Protein Powder, L-Arginine; Folic & Iron Plus — கர்ப்ப காலத்திலும் அதற்குப் பிறகும் மருத்துவர் ஆலோசனையுடன் மட்டுமே.'},
  {group:'People on Medication / With Disease',groupTa:'ஏதேனும் நோய் உள்ளவர்கள் / மருந்து சாப்பிடுபவர்கள்',
    products_en:'Sea Buckthorn, Krill Oil, Veslim Capsules, Veslim Tea, Glucosamine, Coenzyme Q10, Stevia, Cranberry, Flax Oil — consult doctor if you take any medication.',
    products_ta:'Sea Buckthorn, Krill Oil, Veslim Capsules, Veslim Tea, Glucosamine, CoQ10, Stevia, Cranberry, Flax Oil — மருந்து சாப்பிடுபவர்கள் மருத்துவரிடம் கேட்க வேண்டும்.'},
  {group:'Collagen & Veg-Collagen',groupTa:'Collagen & Veg-Collagen',
    products_en:'Anyone with any medical condition should consult a physician before consuming.',
    products_ta:'எந்த நோய் இருந்தாலும் மருத்துவரிடம் கேட்கவும்.'},
  {group:'Absorvit Sprays (all)',groupTa:'Absorvit sprays (அனைத்தும்)',
    products_en:'Children, infants, and anyone with a medical condition need healthcare professional advice before use.',
    products_ta:'குழந்தைகள், கைக்குழந்தைகளுக்கும் மருத்துவ ஆலோசனை தேவை.'},
  {group:'KidoShake',groupTa:'KidoShake',
    products_en:'Anyone with a medical condition should consult a doctor. This is NOT a substitute for a varied diet.',
    products_ta:'நோய் உள்ளவர்கள் மருத்துவரிடம் கேட்கவும். இது சாதாரண உணவுக்கு மாற்று அல்ல.'},
  {group:'Ayurvedic Formulations',groupTa:'ஆயுர்வேத formulations',
    products_en:'Gluco Health, Procard, Liverhealth, Kidneyhealth, Prostate Care, Toxclean, Respocare, Vital Complex — best taken with physician or Ayurvedic expert advice.',
    products_ta:'Gluco Health, Procard, Liverhealth, Kidneyhealth, Prostate Care, Toxclean, Respocare, Vital Complex — மருத்துவர் அல்லது ஆயுர்வேத நிபுணர் ஆலோசனையுடன் எடுப்பது நல்லது.'}
];

/* C. General catalogue notes (paragraphs) */
var SF_GENERAL = [
  {h_en:'Not Medicines',h_ta:'மருந்துகள் அல்ல',
    b_en:'These products are NOT medicines that cure disease. The catalogue states "Not for medicinal use." They are health supplements / nutraceuticals / ayurvedic proprietary medicines for nutritional support.',
    b_ta:'இவை நோயைக் குணப்படுத்தும் மருந்துகள் அல்ல. "Not for medicinal use" என்று கேட்டலாகில் உள்ளது. இவை ஊட்டச்சத்து ஆதரவுக்கான health supplements / nutraceuticals / ayurvedic proprietary medicines.'},
  {h_en:'Do Not Stop Existing Medicines',h_ta:'ஏற்கனவே சாப்பிடும் மருந்துகளை நிறுத்த வேண்டாம்',
    b_en:'Do not stop the medicines you already take (sugar, BP, heart, etc.). Consult your health practitioner before using these products and do not stop the intake of any medicines.',
    b_ta:'நீங்கள் ஏற்கனவே சாப்பிடும் மருந்துகளை (சர்க்கரை, BP, இதயம் போன்றவை) நிறுத்தக் கூடாது. மருத்துவ ஆலோசனையுடன் மட்டுமே பயன்படுத்தவும்.'},
  {h_en:'Ayurvedic Formulations',h_ta:'ஆயுர்வேத formulations',
    b_en:'Gluco Health, Procard, Liverhealth, Kidneyhealth, Prostate Care, Toxclean, Respocare, Vital Complex — best taken with physician or Ayurvedic expert advice, especially if you already take allopathic medicines.',
    b_ta:'Gluco Health, Procard, Liverhealth, Kidneyhealth, Prostate Care, Toxclean, Respocare, Vital Complex — மருத்துவர் அல்லது ஆயுர்வேத நிபுணர் ஆலோசனையுடன் எடுப்பது நல்லது, குறிப்பாக ஏற்கனவே ஆங்கில மருந்து சாப்பிடுபவர்கள்.'}
];

/* D. Why age limits — product + catalogue rule + reason */
var SF_AGE = [
  {prod:'Invigo Nutritional Protein Powder',cat:'health',rule_en:'Adults and children above 7 years only.',rule_ta:'7 வயதுக்கு மேல் மட்டும்.',
    why_en:'Concentrated protein load (milk + whey + DHA + vitamins) is too high per kg for a small child. Developing kidneys must excrete excess protein — linked to the "avoid in liver/kidney disease" warning. A glass of protein milk can crowd out normal food (rice, dal, vegetables). Milk/whey allergy is common in young children. The "2 servings daily" dose is calibrated only for 7+ years.',
    why_ta:'செறிவூட்டப்பட்ட புரதம் (பால் + whey + DHA + வைட்டமின்கள்) சிறிய குழந்தையின் ஒரு kg எடைக்கு அதிகமானது. வளரும் சிறுநீரகம் அதிகப் புரதத்தை வெளியேற்ற வேண்டும் — "கல்லீரல்/சிறுநீரக நோய் உள்ளவர்கள் தவிர்க்கவும்" என்ற எச்சரிக்கையுடன் தொடர்புடையது. ஒரு glass புரதப் பால் சாதாரண உணவை (சோறு, பருப்பு, காய்கறி) குறைக்கலாம். பால்/whey ஒவ்வாமை சிறு குழந்தைகளில் பொதுவானது. "2 servings daily" அளவு 7 வயதுக்கு மேல் மட்டுமே வரையறுக்கப்பட்டது.'},
  {prod:'Multi Vita+Min Gummies',cat:'prime',rule_en:'Adults: 2 gummies/day. Kids (5+): 1 gummy/day.',rule_ta:'பெரியவர்: 2 கம்மி/நாள். குழந்தைகள் (5+): 1 கம்மி/நாள்.',
    why_en:'Young children cannot chew and swallow a gummy safely — choking hazard. Vitamin doses are also calibrated for a 5+ child body weight; younger children would get too much Vitamin A/D per kg.',
    why_ta:'சிறிய குழந்தைகளுக்கு கம்மியை நன்றாக மென்று விழுங்கத் தெரியாது — தொண்டையில் சிக்கும் அபாயம். வைட்டமின் அளவும் 5+ குழந்தையின் எடைக்கு ஏற்றது; சிறிய குழந்தைகளுக்கு ஒரு kg வைட்டமின் A/D அதிகமாகும்.'},
  {prod:'Spirulina (iron-containing)',cat:'health',rule_en:'Fatal poisoning risk in children under 6 if accidentally overdosed.',rule_ta:'6 வயதுக்கு உட்பட்ட குழந்தைகளுக்கு தவறுதலாக அதிகம் கொடுத்தால் உயிருக்கு ஆபத்து.',
    why_en:'Iron is the leading cause of fatal poisoning in children under 6. Catalogue explicitly warns: accidental overdose of iron-containing products is a leading cause of fatal poisoning in children under 6 years.',
    why_ta:'இரும்பு 6 வயதுக்கு உட்பட்ட குழந்தைகளுக்கு உயிருக்கு ஆபத்தான நச்சு. கேட்டலாக் தெளிவாக எச்சரிக்கிறது: 6 வயதுக்கு உட்பட்ட குழந்தைகளுக்கு இரும்பு உள்ள பொருட்களை தவறுதலாக அதிகம் கொடுப்பது உயிருக்கு ஆபத்தான நச்சு.'},
  {prod:'Folic & Iron Plus',cat:'health',rule_en:'13 years and above only.',rule_ta:'13 வயது மற்றும் அதற்கு மேல் மட்டும்.',
    why_en:'Iron and zinc doses are calibrated for adults/teens. Younger children would get too much iron per kg — same poisoning risk as Spirulina.',
    why_ta:'இரும்பு மற்றும் zinc அளவு பெரியவர்கள்/வளரிளம் பருவத்தினருக்கு ஏற்றது. சிறிய குழந்தைகளுக்கு ஒரு kg இரும்பு அதிகமாகும் — Spirulina போன்ற நச்சு ஆபத்து.'},
  {prod:'Veslim range (Shake, Cell-U-Lean, Cell Power)',cat:'health',rule_en:'Adolescents should not use.',rule_ta:'வளரிளம் பருவத்தினர் பயன்படுத்தக் கூடாது.',
    why_en:'Weight-management actives reduce appetite and calories — nutrients needed for growth, bone density, and hormonal maturation during adolescence can fall short. Growing bodies are not suited to weight-loss products.',
    why_ta:'எடை குறைப்பு பொருட்கள் பசியையும் கலோரியையும் குறைக்கும் — வளரிளம் பருவத்தில் வளர்ச்சி, எலும்பு அடர்த்தி, இயக்குநீர் முதிர்ச்சிக்குத் தேவையான சத்துக்கள் குறையலாம். வளரும் உடலுக்கு எடை குறைப்பு பொருட்கள் ஏற்றதல்ல.'},
  {prod:'Absorvit Sprays (all)',cat:'prime',rule_en:'Children, infants — needs healthcare professional advice.',rule_ta:'குழந்தைகள், கைக்குழந்தைகளுக்கு மருத்துவ ஆலோசனை தேவை.',
    why_en:'Fat-soluble vitamins (A, D) build up in the body — excess can be toxic in small children. Sublingual spray dosing for a 5 kg infant is not on the label; only a doctor can decide a safe dose.',
    why_ta:'கொழுப்பில் கரையும் வைட்டமின்கள் (A, D) உடலில் தேங்கும் — அதிகமானால் சிறு குழந்தைகளுக்குத் தீங்கு. 5 kg குழந்தைக்கான sublingual ஸ்ப்ரே அளவு லேபிளில் இல்லை; பாதுகாப்பான அளவை மருத்துவர் மட்டுமே தீர்மானிக்க முடியும்.'},
  {prod:'Health Drops Panch Tulsi Ark',cat:'health',rule_en:'Infants — needs doctor advice.',rule_ta:'கைக்குழந்தைகளுக்கு மருத்துவரிடம் கேட்க வேண்டும்.',
    why_en:'Herbal concentrate; dosing is not clearly defined for infants. Even 1-2 drops in a baby may be a high dose per kg.',
    why_ta:'மூலிகை செறிவூட்டல்; கைக்குழந்தைகளுக்கான அளவு தெளிவாக வரையறுக்கப்படவில்லை. ஒரு குழந்தைக்கு 1-2 துளிகூட ஒரு kg அதிக அளவாகும்.'},
  {prod:'KidoShake',cat:'health',rule_en:'No explicit age limit in catalogue; check pack label. Anyone with a medical condition must consult a doctor.',rule_ta:'கேட்டலாகில் வயது வரம்பு இல்லை; பேக் லேபிளில் பாருங்கள். நோய் உள்ளவர்கள் மருத்துவரிடம் கேட்கவும்.',
    why_en:'Catalogue does not state an age range. The label says "not to be used as a substitute for a varied diet" — meaning it complements food, not replaces it.',
    why_ta:'கேட்டலாகில் வயது வரம்பு இல்லை. லேபிள் "சாதாரண உணவுக்கு மாற்று அல்ல" என்கிறது — உணவை மாற்றாமல் கூடுதல் ஊட்டமாக அளிக்கவும்.'}
];

/* General notes for age section + buyer guide (compiled) */
var SF_AGE_NOTE_EN = "<b>What happens if you give below the age limit?</b> It is not that something dangerous happens instantly — but possible problems include: stomach upset or allergy; reduced appetite for normal food; unnecessary extra protein load on kidneys; and overdose of fat-soluble vitamins in small children. Always follow the label.";
var SF_AGE_NOTE_TA = "<b>வயது வரம்புக்கு கீழே கொடுத்தால் என்ன ஆகும்?</b> உடனே ஏதோ ஆபத்து என்று சொல்ல முடியாது. சாத்தியமான பிரச்சனைகள்: வயிற்றுப் பிரச்சனை அல்லது ஒவ்வாமை; சாப்பாடு குறைவது; சிறுநீரகத்தில் தேவையில்லாத கூடுதல் புரதச் சுமை; சிறு குழந்தைகளுக்கு கொழுப்பில் கரையும் வைட்டமின் அதிகமாவது. எப்போதும் லேபிளைப் பின்பற்றவும்.";

var SF_BUYER = [
  {h_en:'Follow Label Age & Dose',h_ta:'லேபிளில் உள்ள வயதையும் அளவையும் மீறாதீர்கள்',
    b_en:'Never exceed the age or dose printed on the pack. The label is the final authority.',
    b_ta:'பேக்கில் அச்சிடப்பட்ட வயது அல்லது அளவை ஒருபோதும் மீறாதீர்கள். லேபிளே இறுதி அதிகாரம்.'},
  {h_en:'Ask Doctor for Children',h_ta:'குழந்தைக்கு மருத்துவரிடம் கேட்கவும்',
    b_en:'If your child has allergy, kidney/liver issues, or is on regular medication, ask a pediatrician before giving any supplement.',
    b_ta:'குழந்தைக்கு ஒவ்வாமை, சிறுநீரக/கல்லீரல் பிரச்சனை, அல்லது தொடர்ந்து மருந்து இருந்தால் குழந்தை மருத்துவரிடம் கேட்டுவிட்டுக் கொடுங்கள்.'},
  {h_en:'Supplement Is Not Food Replacement',h_ta:'Supplement உணவுக்கு மாற்று அல்ல',
    b_en:'Supplements complement food — they do not replace a balanced meal. Real food is the foundation of nutrition.',
    b_ta:'Supplement உணவுக்கு கூடுதலானது — சமச்சீர் உணவை மாற்றாது. இயல்பான உணவே ஊட்டச்சத்தின் அடிப்படை.'},
  {h_en:'Keep Iron-Containing Products Away from Children',h_ta:'இரும்புச் சத்து உள்ள பொருட்களை குழந்தைகளுக்கு எட்டாத இடத்தில் வையுங்கள்',
    b_en:'Spirulina, Folic & Iron Plus, and any iron-containing product must be stored where children cannot reach. Iron overdose is a leading cause of fatal poisoning in under-6 children.',
    b_ta:'Spirulina, Folic & Iron Plus மற்றும் இரும்பு உள்ள அனைத்துப் பொருட்களையும் குழந்தைகள் எட்டாத இடத்தில் வையுங்கள். இரும்பு அதிகம் 6 வயதுக்கு உட்பட்ட குழந்தைகளுக்கு உயிருக்கு ஆபத்தான நச்சு.'},
  {h_en:'Blood Thinners & Sugar Medicines',h_ta:'இரத்தம் மெலிதாக்கும் & சர்க்கரை மருந்துகள்',
    b_en:'If you take blood thinners (warfarin, aspirin), ask before Krill Oil, Flax Oil, Curcumin. If you take sugar medicines, Gluco Health or Neem may lower sugar further — your doctor may need to adjust the dose.',
    b_ta:'இரத்தம் மெலிதாக்கும் மருந்து (warfarin, aspirin) சாப்பிடுபவர்கள் Krill Oil, Flax Oil, Curcumin எடுக்கும் முன் கேளுங்கள். சர்க்கரை மருந்து சாப்பிடுபவர்கள் Gluco Health அல்லது Neem எடுத்தால் சர்க்கரை இன்னும் குறையலாம் — மருத்துவர் அளவை சரிசெய்யலாம்.'},
  {h_en:'Before Surgery',h_ta:'அறுவை சிகிச்சைக்கு முன்',
    b_en:'Tell your surgeon about any herbal supplements you take — stop them 1-2 weeks before elective surgery as directed.',
    b_ta:'நீங்கள் எடுக்கும் மூலிகை supplements பற்றி அறுவை மருத்துவரிடம் சொல்லுங்கள் — அறுவைக்கு 1-2 வாரம் முன் அவர்கள் சொல்லும்படி நிறுத்தவும்.'},
  {h_en:'Check Pack Label & Customer Care',h_ta:'பேக் லேபிள் & கஸ்டமர் கேர்',
    b_en:'For products or warnings not in the catalogue, read the pack label and call Vestige Customer Care 1800 102 3424.',
    b_ta:'கேட்டலாகில் இல்லாத பொருட்கள் மற்றும் முழுமையான எச்சரிக்கைகளுக்கு, பேக்கில் உள்ள லேபிளையும் Vestige customer care (1800 102 3424) எண்ணையும் பார்க்கவும்.'}
];

/* ═══════════════════════════════════════════
   STATE
   ═══════════════════════════════════════════ */
var lang = 'en';
var aCond = null;
var aCat = null;
var curTab = 1;
var aBtCat = 'all';
var currentUser = '';
var CREDS = {pass: 'vestige123'};

/* ═══════════════════════════════════════════
   LOGIN PARTICLES
   ═══════════════════════════════════════════ */
(function() {
  var c = document.getElementById('lparts');
  if (!c) return;
  for (var i = 0; i < 25; i++) {
    var p = document.createElement('div');
    p.className = 'lp';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (6 + Math.random() * 10) + 's';
    p.style.animationDelay = Math.random() * 8 + 's';
    var s = 2 + Math.random() * 2;
    p.style.width = s + 'px';
    p.style.height = s + 'px';
    c.appendChild(p);
  }
})();

/* ═══════════════════════════════════════════
   LOGIN / LOGOUT
   ═════════════════════════════════════════ */
function togP() {
  var inp = document.getElementById('lP');
  var ico = document.getElementById('tIco');
  if (!inp || !ico) return;
  if (inp.type === 'password') {
    inp.type = 'text';
    ico.className = 'fas fa-eye-slash';
  } else {
    inp.type = 'password';
    ico.className = 'fas fa-eye';
  }
}

function doLogin(e) {
  e.preventDefault();
  var u = document.getElementById('lU');
  var p = document.getElementById('lP');
  var er = document.getElementById('lcerr');
  var et = document.getElementById('lcerrT');
  if (!u || !p || !er || !et) return false;
  var uv = u.value.trim();
  var pv = p.value;
  if (!uv) {
    et.textContent = lang === 'en' ? 'Please enter your name' : 'தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்';
    er.classList.add('show');
    return false;
  }
  if (pv === CREDS.pass) {
    er.classList.remove('show');
    currentUser = uv;
    document.getElementById('hdrU').textContent = uv;
    updateWelcomeHeader();
    document.getElementById('loginOv').classList.add('hid');
    document.getElementById('ahdr').classList.add('show');
    document.getElementById('bnav').classList.add('show');
    return false;
  }
  et.textContent = lang === 'en' ? 'Incorrect password' : 'தவறான கடவுச்சொல்';
  er.classList.add('show');
  return false;
}

function updateWelcomeHeader() {
  var wEl = document.getElementById('hdrW');
  if (!wEl) return;
  wEl.textContent = (lang === 'en' ? 'Welcome, ' : 'வரவேற்கிறோம், ') + (currentUser || '');
}

function doOut() {
  document.getElementById('loginOv').classList.remove('hid');
  document.getElementById('ahdr').classList.remove('show');
  document.getElementById('bnav').classList.remove('show');
  var lp = document.getElementById('lP');
  if (lp) lp.value = '';
  var er = document.getElementById('lcerr');
  if (er) er.classList.remove('show');
}

/* ═══════════════════════════════════════════
   TOAST
   ═════════════════════════════════════════ */
function toast(msg) {
  var t = document.getElementById('toast');
  if (!t) return;
  document.getElementById('toT').textContent = msg;
  t.classList.add('show');
  setTimeout(function() { t.classList.remove('show'); }, 2800);
}

/* ═══════════════════════════════════════════
   TAB SWITCHING
   ═════════════════════════════════════════ */
function swTab(n) {
  curTab = n;
  var tabs = document.querySelectorAll('.tc');
  var btns = document.querySelectorAll('.bnav-b');
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.toggle('act', i === n - 1);
    if (btns[i]) btns[i].classList.toggle('act', i === n - 1);
  }
  window.scrollTo({top: 0, behavior: 'smooth'});
}

/* ═══════════════════════════════════════════
   LANGUAGE SWITCHING
   ═════════════════════════════════════════ */
function setL(l) {
  lang = l;
  var t = document.getElementById('ltog');
  if (!t) return;
  t.classList.toggle('ta', l === 'ta');
  var btns = t.querySelectorAll('button');
  btns[0].classList.toggle('act', l === 'en');
  btns[1].classList.toggle('act', l === 'ta');
  document.body.classList.toggle('tamil', l === 'ta');

  var T = {
    eyT:  {en:'Vestige Supplement Quick Reference', ta:'வெஸ்டிஜ் ஊட்டச்சத்து விரைவு குறிப்பு'},
    suT:  {en:"Look up a condition, see what's suggested, and how it's timed. Share via WhatsApp.", ta:'ஒரு நிலையைத் தேடுங்கள், பரிந்துரைகளையும் நேரங்களையும் காணுங்கள். WhatsApp வழியாக பகிரவும்.'},
    atT:  {en:"Dr. Makarand & Aditee Desai's guide + Vestige Catalogue November 2026", ta:'டாக்டர் மகரந்த் & அதிதி தேசாய் வழிகாட்டி + வெஸ்டிஜ் நவம்பர் 2026'},
    bD:   {en:'Desai Chart', ta:'தேசாய் அட்டவணை'},
    bV:   {en:'Vestige Nov 2026', ta:'வெஸ்டிஜ் நவம்பர் 2026'},
    ttT:  {en:'When to Take Supplements', ta:'ஊட்டச்சத்து எப்போது எடுப்பது'},
    t1l:  {en:'1st Set — Empty Stomach', ta:'1வது — வெறும் வயிற்றில்'},
    t1w:  {en:'Right after waking up, before food', ta:'எழுந்தவுடன், உணவுக்கு முன்'},
    t2l:  {en:'2nd Set — Before Meals', ta:'2வது — உணவுக்கு முன்'},
    t2w:  {en:'30 min to 1 hour before food', ta:'உணவுக்கு 30 நிமிடம் முதல் 1 மணி நேரம் முன்'},
    t3l:  {en:'3rd Set — After Meals', ta:'3வது — உணவுக்குப் பிறகு'},
    t3w:  {en:'30 min to 1 hour after food', ta:'உணவுக்குப் பிறகு 30 நிமிடம் முதல் 1 மணி நேரம்'},
    cTi:  {en:'Browse by Category', ta:'வகைப்படி உலாவு'},
    rTi:  {en:'Quick Reference', ta:'விரைவு குறிப்பு'},
    ftT:  {en:'Dosage: Morning — Afternoon — Evening — Night. Timing from Vestige Catalogue (Nov 2026). Admin: NFVT Team.', ta:'அளவு: காலை — மதியம் — மாலை — இரவு. நேரம்: வெஸ்டிஜ் கேட்டலாக் (நவம்பர் 2026). நிர்வாகம்: NFVT குழு.'},
    bn1:  {en:'Supplements', ta:'ஊட்டச்சத்துகள்'},
    bn2:  {en:'Food Guide', ta:'உணவு வழிகாட்டி'},
    bn3:  {en:'Prime', ta:'பிரைம்'},
    bn4:  {en:'Deficiency', ta:'குறைபாடு'},
    bn5:  {en:'Beauty', ta:'அழகு'},
    fgTi: {en:'\uD83E\uDD57 17-Condition Food Guide', ta:'\uD83E\uDD57 17-நிலை உணவு வழிகாட்டி'},
    fgSu: {en:'Tap a condition to see which foods to choose, limit, or avoid.', ta:'எந்த உணவுகளைத் தேர்வு செய்யலாம், கட்டுப்படுத்தலாம், தவிர்க்கலாம் எனக் காண ஒரு நிலையைத் தட்டவும்.'},
    prTi: {en:'Vestige Prime Products', ta:'வெஸ்டிஜ் பிரைம் தயாரிப்புகள்'},
    prSu: {en:'Premium healthcare — optimum nutrition and wellness.', ta:'பிரீமியம் சுகாதாரம் — உகந்த ஊட்டச்சத்து மற்றும் ஆரோக்கியம்.'},
    dfTi: {en:'Nutritional Deficiency Symptoms', ta:'ஊட்டச்சத்து குறைபாடு அறிகுறிகள்'},
    dfSu: {en:'Body region \u2192 Symptoms \u2192 Possible deficiency.', ta:'உடல் பகுதி → அறிகுறிகள் → சாத்தியமான குறைபாடு.'},
    btTi: {en:'Beauty & Skincare Guide', ta:'அழகு & ஸ்கின்கேர் வழிகாட்டி'},
    btSu: {en:'Skin Formula 9, Mistral of Milan & Vellino — with detailed how-to-use instructions.', ta:'ஸ்கின் ஃபார்முலா 9, மிஸ்ட்ரால் & வெல்லினோ — விரிவான பயன்பாட்டு வழிமுறைகளுடன்.'},
    sfTi: {en:'Safety & Cautions', ta:'பாதுகாப்பு & எச்சரிக்கைகள்'},
    sfSu: {en:'Who should avoid each product, who needs a doctor\'s advice, and why age limits exist.', ta:'எந்தப் பொருட்களை யார் தவிர்க்க வேண்டும், யாருக்கு மருத்துவர் ஆலோசனை தேவை, மற்றும் வயது வரம்புக்கான காரணங்கள்.'},
    sfAh: {en:'A. Who Should Avoid', ta:'A. யார் தவிர்க்க வேண்டும்'},
    sfBh: {en:"B. Use Only After Doctor's Advice", ta:'B. மருத்துவரிடம் கேட்ட பிறகே பயன்படுத்தவும்'},
    sfCh: {en:'C. General Catalogue Notes', ta:'C. எல்லா supplements-க்கும் பொதுவான குறிப்பு'},
    sfDh: {en:'D. Why Age Limits?', ta:'D. வயது வரம்புக்கான காரணங்கள்'},
    sfEh: {en:"E. Buyer's Quick Guide", ta:'E. வாங்குபவர்களுக்கு எளிய வழிகாட்டி'},
    bn6: {en:'Safety', ta:'பாதுகாப்பு'}
  };

  for (var id in T) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = T[id][l];
  }

  var tiT = l === 'en'
    ? 'The Wellness <span class="fw">Cabinet</span>'
    : 'ஆரோக்கிய <span class="fw">அலமாரி</span>';
  document.getElementById('tiT').innerHTML = tiT;

  var timingData = [
    ['t1p', ['L-Arginine','Colostrum','Noni','Ganoderma','Veslim Capsules']],
    ['t2p', ['Spirulina','Aloe Vera','Amla','Folic & Iron Plus']],
    ['t3p', ['Calcium','Glucosamine','Coenzyme Q10','Flax Oil','Krill Oil','Neem','Sea Buckthorn','Ayusante Range']]
  ];
  for (var i = 0; i < timingData.length; i++) {
    var el2 = document.getElementById(timingData[i][0]);
    if (el2) {
      el2.innerHTML = timingData[i][1].map(function(item) {
        return '<span>' + item + '</span>';
      }).join('');
    }
  }

  renderCats();
  renderRail();
  renderRef();
  renderFG();
  renderPrime();
  renderDef();
  renderBeauty();
  renderBtFilter();
  renderSafety();
  if (aCond) renderPanel(aCond);
  updateWelcomeHeader();
}

/* ═══════════════════════════════════════════
   CATEGORIES
   ═════════════════════════════════════════ */
function renderCats() {
  var gr = document.getElementById('cGr');
  if (!gr) return;
  gr.innerHTML = CATS.map(function(c) {
    return '<div class="cchip ' + (aCat === c.id ? 'act' : '') + '" onclick="fCat(\'' + c.id + '\')">' +
      '<i class="fas ' + c.icon + '"></i><span>' + c[lang] + '</span></div>';
  }).join('');
}

function fCat(id) {
  aCat = aCat === id ? null : id;
  renderCats();
  renderRail();
  if (!aCat) {
    aCond = null;
    renderPanel(null);
  } else {
    var f = null;
    for (var i = 0; i < COND.length; i++) {
      if (COND[i].cat === id) { f = COND[i]; break; }
    }
    if (f) { aCond = f.id; renderPanel(f.id); }
  }
}

/* ═══════════════════════════════════════════
   RAIL
   ═════════════════════════════════════════ */
function renderRail() {
  var r = document.getElementById('rail');
  var q = document.getElementById('sIn');
  var qv = q ? q.value.trim().toLowerCase() : '';
  var fl = [];
  for (var ci = 0; ci < COND.length; ci++) {
    var c = COND[ci];
    if (aCat && c.cat !== aCat) continue;
    var match = true;
    if (qv) {
      var nm = c[lang].n.toLowerCase();
      var pd = '';
      for (var pi = 0; pi < c.p.length; pi++) {
        pd += c.p[pi].name.toLowerCase() + ' ';
      }
      if (nm.indexOf(qv) === -1 && pd.indexOf(qv) === -1) match = false;
    }
    if (match) fl.push(c);
  }

  document.getElementById('rCnt').textContent = qv ? fl.length + ' result' + (fl.length !== 1 ? 's' : '') : '';

  if (!fl.length && (qv || aCat)) {
    r.innerHTML = '<div style="padding:16px;color:var(--fgd);font-size:12px;text-align:center">No matches</div>';
    return;
  }

  var html = '';
  for (var fi = 0; fi < fl.length; fi++) {
    var c = fl[fi];
    html += '<button class="rbtn ' + (aCond === c.id ? 'act' : '') + '" onclick="selC(\'' + c.id + '\')">' +
      '<i class="fas ' + c.icon + '"></i><span>' + c[lang].n + '</span></button>';
  }
  r.innerHTML = html;
}

/* ═══════════════════════════════════════════
   PANEL
   ═════════════════════════════════════════ */
function selC(id) {
  aCond = id;
  renderRail();
  renderPanel(id);
  if (window.innerWidth <= 859) {
    var pn = document.getElementById('pnel');
    if (pn) pn.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
}

function renderPanel(id) {
  var p = document.getElementById('pnel');
  if (!id) {
    p.innerHTML = '<div class="pem"><i class="fas fa-hand-pointer"></i><p>' +
      (lang === 'en' ? 'Select a condition to view details' : 'விவரங்களைக் காண ஒரு நிலையைத் தேர்ந்தெடுக்கவும்') + '</p></div>';
    return;
  }
  var c = null;
  for (var xi = 0; xi < COND.length; xi++) {
    if (COND[xi].id === id) { c = COND[xi]; break; }
  }
  if (!c) return;
  var d = c[lang];

  var tl = lang === 'en'
    ? [{k:'m',l:'Morning',i:'fa-sun'},{k:'a',l:'Afternoon',i:'fa-cloud-sun'},{k:'e',l:'Evening',i:'fa-cloud-moon'},{k:'n',l:'Night',i:'fa-moon'}]
    : [{k:'m',l:'காலை',i:'fa-sun'},
      {k:'a',l:'மதியம்',i:'fa-cloud-sun'},
      {k:'e',l:'மாலை',i:'fa-cloud-moon'},
      {k:'n',l:'இரவு',i:'fa-moon'}];
  var dL = lang === 'en' ? 'Dosage' : 'அளவு';
  var sL = lang === 'en' ? 'Share via WhatsApp' : 'WhatsApp வழியாகப் பகிரவும்';

  var wa = '*' + d.n + '*\n' + d.d + '\n\n';
  for (var pi = 0; pi < c.p.length; pi++) {
    var x = c.p[pi];
    wa += '\uD83D\uDD39 *' + x.name + '* (' + (x.s === 'd' ? 'Desai' : 'Vestige') + ')\n';
    wa += '   ' + dL + ': ' + x.dose + '\n';
    if (x.notes) wa += '   ' + x.notes + '\n';
  }
  wa += '\n\u2014 NFVT Team | Vestige Health Guide (Nov 2026)';
  if (currentUser) {
    wa += '\n' + (lang === 'en' ? 'Shared by: ' : 'பகிர்ந்தவர்: ') + currentUser;
  }

  var h = '<h2 class="ph">' + d.n + '</h2><p class="pd">' + d.d + '</p>';
  h += '<div class="pst">' + (lang === 'en' ? 'Recommended Supplements' : 'பரிந்துரைக்கப்பட்ட ஊட்டச்சத்துகள்') + '</div>';

  for (var pi2 = 0; pi2 < c.p.length; pi2++) {
    var x = c.p[pi2];
    h += '<div class="ppc">';
    h += '<div class="ppn">' + x.name + ' <span class="bdg ' + (x.s === 'd' ? 'bdg-d' : 'bdg-v') + '">' + (x.s === 'd' ? 'Desai' : 'Vestige') + '</span></div>';
    h += '<div class="ppdos"><strong>' + dL + ':</strong> ' + x.dose + '</div>';
    h += '<div class="ptr">';
    for (var ti = 0; ti < tl.length; ti++) {
      var t = tl[ti];
      var hd = x[t.k] > 0;
      h += '<span class="ptp ' + (hd ? 'hd' : '') + '"><i class="fas ' + t.i + '"></i> ' + t.l + (hd ? ' \u00D7' + x[t.k] : '') + '</span>';
    }
    h += '</div>';
    if (x.notes) {
      h += '<div class="ppn2"><i class="fas fa-info-circle" style="margin-right:3px;opacity:.5"></i>' + x.notes + '</div>';
    }
    h += '</div>';
  }

  h += '<a class="wab" href="https://api.whatsapp.com/send?text=' + encodeURIComponent(wa) + '" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> ' + sL + '</a>';

  p.style.animation = 'none';
  p.offsetHeight;
  p.style.animation = 'pnI .35s cubic-bezier(.16,1,.3,1) both';
  p.innerHTML = h;
}

/* ═══════════════════════════════════════════
   REFERENCE CARDS
   ═══════════════════════════════════════════ */
function renderRef() {
  var gr = document.getElementById('rGr');
  if (!gr) return;
  var html = '';
  for (var ri = 0; ri < REFS.length; ri++) {
    var r = REFS[ri];
    html += '<div class="rcard"><div class="rci"><i class="fas ' + r.icon + '"></i></div>' +
      '<h4>' + r[lang] + '</h4><p>' + (lang === 'en' ? r.de : r.dt) + '</p></div>';
  }
  gr.innerHTML = html;
}

/* ═══════════════════════════════════════════
   FOOD GUIDE
   ═══════════════════════════════════════════ */
function renderFG() {
  var fgIn = document.getElementById('fgSIn');
  var q = fgIn ? fgIn.value.trim().toLowerCase() : '';
  var fl = [];
  for (var fi = 0; fi < FG.length; fi++) {
    var f = FG[fi];
    if (!q) { fl.push(f); continue; }
    var nm = (f.en + ' ' + f.ta).toLowerCase();
    var all = (f.g + ' ' + f.y + ' ' + f.r).toLowerCase();
    if (nm.indexOf(q) === -1 && all.indexOf(q) === -1) continue;
    fl.push(f);
  }

  var gL = lang === 'en' ? '\uD83D\uDFE2 Generally choose' : '\uD83D\uDFE2 பொதுவாகத் தேர்ந்தெடுக்கவும்';
  var yL = lang === 'en' ? '\uD83D\uDFE1 Limit / be careful' : '\uD83D\uDFE1 கட்டுப்படுத்தவும் / எச்சரிக்கை';
  var rL = lang === 'en' ? '\uD83D\uDD34 Avoid / strongly limit' : '\uD83D\uDD34 தவிர்க்கவும் / கடுமையாகக் கட்டுப்படுத்தவும்';
  var list = document.getElementById('fgList');
  if (!list) return;

  if (!fl.length && q) {
    list.innerHTML = '<div class="pem" style="padding:30px"><i class="fas fa-search"></i><p>No matching conditions</p></div>';
  } else {
    var html = '';
    for (var fi2 = 0; fi2 < fl.length; fi2++) {
      var f = fl[fi2];
      var greenTags = '';
      var yellowTags = '';
      var redTags = '';
      var gt = f.g.split(',');
      for (var gi = 0; gi < gt.length; gi++) {
        greenTags += '<span class="fgt g">' + gt[gi].trim() + '</span>';
      }
      if (f.y) {
        var yt = f.y.split(',');
        for (var yi = 0; yi < yt.length; yi++) {
          yellowTags += '<span class="fgt y">' + yt[yi].trim() + '</span>';
        }
      }
      var rt = f.r.split(',');
      for (var ri2 = 0; ri2 < rt.length; ri2++) {
        redTags += '<span class="fgt r">' + rt[ri2].trim() + '</span>';
      }

      html += '<div class="fgc" id="fg' + f.id + '">' +
        '<div class="fghd" onclick="togFG(' + f.id + ')">' +
        '<span class="femo">' + f.emo + '</span>' +
        '<div class="finfo"><div class="fnm">' + f[lang] + '</div><div class="fnum">#' + f.id + '</div></div>' +
        '<i class="fas fa-chevron-down fchev"></i></div>' +
        '<div class="fgbd">' +
        '<div class="fgrow"><div class="fgrl g">' + gL + '</div><div class="fgtags">' + greenTags + '</div></div>' +
        (yellowTags ? '<div class="fgrow"><div class="fgrl y">' + yL + '</div><div class="fgtags">' + yellowTags + '</div></div>' : '') +
        '<div class="fgrow"><div class="fgrl r">' + rL + '</div><div class="fgtags">' + redTags + '</div></div>' +
        '</div></div>';
    }
    list.innerHTML = html;
  }

  var notes = lang === 'en'
    ? '<b>Important Notes:</b> For gastroenteritis, a very restrictive diet isn\'t generally required (NIDDK). For heart disease, AHA emphasizes vegetables, fruits, whole grains, less sodium. For diabetes, fruit doesn\'t have to be completely avoided (ADA) — carbohydrate portions matter. For dental cavities, the key problem is frequent sugar exposure (NIDCR). For asthma, avoid only confirmed allergens (NHLBI). For cancer, this is not a treatment diet — NCI notes associations between processed meat and certain cancers.'
    : '<b>முக்கிய குறிப்புகள்:</b> வயிற்றுப்போக்குக்கு (gastroenteritis) பொதுவாக மிகக் கட்டுப்பாடான உணவு தேவையில்லை (NIDDK). இதய நோய்க்கு, காய்கறிகள், பழங்கள், முழு தானியங்கள், குறைந்த உப்பு ஆகியவற்றை AHA வலியுறுத்துகிறது. நீரிழிவுக்கு, பழங்களை முற்றிலும் தவிர்க்க வேண்டியதில்லை (ADA) — கார்போஹைட்ரேட் அளவு தான் முக்கியம். பல் சொத்தைக்கு, அடிக்கடி சர்க்கரை உட்கொள்வதே முக்கியப் பிரச்சனை (NIDCR). ஆஸ்துமாவுக்கு, உறுதிசெய்யப்பட்ட ஒவ்வாமை காரணிகளை மட்டும் தவிர்க்கவும் (NHLBI). புற்றுநோய்க்கு, இது ஒரு சிகிச்சை உணவு முறை அல்ல — பதப்படுத்தப்பட்ட இறைச்சிக்கும் சில புற்றுநோய்களுக்கும் இடையிலான தொடர்பை NCI குறிப்பிடுகிறது.';
  document.getElementById('fgNotes').innerHTML = notes;
}

function togFG(id) {
  var el = document.getElementById('fg' + id);
  if (el) el.classList.toggle('open');
}

function clrFG() {
  var inp = document.getElementById('fgSIn');
  if (inp) inp.value = '';
  var btn = document.getElementById('fgCB');
  if (btn) btn.classList.remove('show');
  renderFG();
}

/* ══════════════════════════════════════════
   VESTIGE PRIME
   ══════════════════════════════════════════ */
function renderPrime() {
  var gr = document.getElementById('prGr');
  if (!gr) return;
  var tagL = {
    spray: lang === 'en' ? 'Subli-Spray' : 'சப்லி-ஸ்ப்ரே',
    capsule: lang === 'en' ? 'Capsule' : 'கேப்சூல்',
    gummy: lang === 'en' ? 'Gummy' : 'கம்மி',
    drops: lang === 'en' ? 'Drops' : 'துளிகள்',
    ayur: lang === 'en' ? 'Ayurvedic' : 'ஆயுர்வேது'
  };

  var html = '';
  for (var i = 0; i < PRIME.length; i++) {
    var p = PRIME[i];
    var nm = lang === 'en' ? p.en : p.ta;
    var sub = lang === 'en' ? p.se : p.st;
    var dose = lang === 'en' ? p.de : p.dt;
    var benefits = lang === 'en' ? p.be : p.bt;

    html += '<div class="prcard">' +
      '<span class="prtag ' + p.tag + '">' + tagL[p.tag] + '</span>' +
      '<div class="prnm">' + nm + '</div>' +
      '<div class="prsub">' + sub + '</div>' +
      '<div class="prdose"><i class="fas fa-clock"></i> ' + dose + '</div>' +
      '<div class="prbl">' + benefits.map(function(b) { return '<li>' + b + '</li>'; }).join('') + '</div>' +
      '</div>';
  }
  gr.innerHTML = html;
}

/* ═════════════════════════════════════════
   BEAUTY (SKIN FORMULA 9)
   ════════════════════════════════════════ */
function renderBtFilter() {
  var f = document.getElementById('btFilter');
  if (!f) return;
  var cats = [
    {id:'all',en:'All',ta:'அனைத்தும்',i:'fa-layer-group'},
    {id:'sf9',en:'Skin Formula 9',ta:'ஸ்கின் ஃபார்முலா 9',i:'fa-flask'},
    {id:'mom',en:'Mistral of Milan',ta:'மிஸ்ட்ரால் ஆஃப் மிலன்',i:'fa-palette'},
    {id:'vel',en:'Vellino',ta:'வெல்லினோ',i:'fa-star'}
  ];
  var html = '';
  for (var i = 0; i < cats.length; i++) {
    var c = cats[i];
    var lbl = lang === 'en' ? c.en : c.ta;
    html += '<div class="btfchip ' + (aBtCat === c.id ? 'act' : '') + '" onclick="fBtCat(\'' + c.id + '\')">' +
      '<i class="fas ' + c.i + '"></i><span>' + lbl + '</span></div>';
  }
  f.innerHTML = html;
}

function fBtCat(id) {
  aBtCat = id;
  renderBtFilter();
  renderBeauty();
}

function renderBeauty() {
  var gr = document.getElementById('btGr');
  if (!gr) return;
  var btSIn = document.getElementById('btSIn');
  var q = btSIn ? btSIn.value.trim().toLowerCase() : '';
  var useL = lang === 'en' ? 'How to Use' : 'பயன்படுத்தும் முறை';
  var html = '';
  var count = 0;
  for (var i = 0; i < BEAUTY.length; i++) {
    var b = BEAUTY[i];
    if (aBtCat !== 'all' && b.cat !== aBtCat) continue;
    var nm = lang === 'en' ? b.en : b.ta;
    var sub = lang === 'en' ? b.se : b.st;
    if (q) {
      var blob = (nm + ' ' + sub + ' ' + (b.use_en || '') + ' ' + (b.be ? b.be.join(' ') : '')).toLowerCase();
      if (blob.indexOf(q) === -1) continue;
    }
    var useTxt = lang === 'en' ? b.use_en : b.use_ta;
    var benefits = lang === 'en' ? b.be : b.bt;
    var tagL = {sf9:'SF9',mom:'MOM',vel:'Vellino'}[b.cat] || '';
    count++;
    html += '<div class="btcard">' +
      '<span class="bttag ' + b.cat + '">' + tagL + '</span>' +
      '<div class="bticon"><i class="fas ' + b.icon + '"></i></div>' +
      '<div class="btnm">' + nm + '</div>' +
      '<div class="btsub">' + sub + '</div>' +
      '<div class="btuse">' +
        '<div class="btuse-h"><i class="fas fa-info-circle"></i> ' + useL + '</div>' +
        '<div class="btuse-t">' + useTxt + '</div>' +
      '</div>' +
      '<div class="btbl">' + benefits.map(function(bb) { return '<li>' + bb + '</li>'; }).join('') + '</div>' +
      '</div>';
  }
  if (!count) {
    html = '<div class="pem" style="padding:30px"><i class="fas fa-search"></i><p>' +
      (lang === 'en' ? 'No matching beauty products' : 'பொருந்தும் அழகு பொருட்கள் இல்லை') + '</p></div>';
  }
  gr.innerHTML = html;
}

function clrBT() {
  var inp = document.getElementById('btSIn');
  if (inp) inp.value = '';
  var btn = document.getElementById('btCB');
  if (btn) btn.classList.remove('show');
  renderBeauty();
}

/* ═════════════════════════════════════════
   SAFETY & CAUTIONS (Tab 6)
   ════════════════════════════════════════ */
function renderSafety() {
  var catL = {
    prime: lang === 'en' ? 'Prime' : 'பிரைம்',
    health: lang === 'en' ? 'Health Care' : 'ஆரோக்கியம்',
    ayur: lang === 'en' ? 'Ayurvedic' : 'ஆயுர்வேது'
  };
  var avoidL = lang === 'en' ? 'Who should avoid' : 'யார் தவிர்க்க வேண்டும்';
  var whyL = lang === 'en' ? 'Reason' : 'காரணம்';
  var prodL = lang === 'en' ? 'Products' : 'பொருட்கள்';
  var ruleL = lang === 'en' ? 'Catalogue rule' : 'கேட்டலாக் விதி';
  var whyAgeL = lang === 'en' ? 'Why this age limit?' : 'ஏன் இந்த வயது வரம்பு?';

  /* A. Who Should Avoid */
  var a = document.getElementById('sfAvoid');
  if (a) {
    var h = '';
    for (var i = 0; i < SF_AVOID.length; i++) {
      var s = SF_AVOID[i];
      var nm = s.prod;
      var wl = lang === 'en' ? s.w_en : s.w_ta;
      var rl = lang === 'en' ? s.r_en : s.r_ta;
      var cl = s.cat || 'health';
      h += '<div class="sfcard">' +
        '<div class="sfc-prod">' + nm + ' <span class="sfc-cat ' + cl + '">' + (catL[cl] || '') + '</span></div>' +
        '<div class="sfc-w"><b>' + avoidL + ':</b> ' + wl + '</div>' +
        '<div class="sfc-wt"><b>' + whyL + ':</b> ' + rl + '</div>' +
        '</div>';
    }
    a.innerHTML = h;
  }

  /* B. Use After Doctor's Advice */
  var b = document.getElementById('sfConsult');
  if (b) {
    var hb = '';
    for (var j = 0; j < SF_CONSULT.length; j++) {
      var c = SF_CONSULT[j];
      var gnm = lang === 'en' ? c.group : c.groupTa;
      var plist = lang === 'en' ? c.products_en : c.products_ta;
      hb += '<div class="sfcard consult">' +
        '<div class="sfc-prod">' + gnm + '</div>' +
        '<div class="sfc-wt"><b>' + prodL + ':</b> ' + plist + '</div>' +
        '</div>';
    }
    b.innerHTML = hb;
  }

  /* C. General Catalogue Notes */
  var gc = document.getElementById('sfGeneral');
  if (gc) {
    var hg = '';
    for (var k = 0; k < SF_GENERAL.length; k++) {
      var g = SF_GENERAL[k];
      var gh = lang === 'en' ? g.h_en : g.h_ta;
      var gb = lang === 'en' ? g.b_en : g.b_ta;
      hg += '<div class="sfnote-h"><i class="fas fa-exclamation-triangle"></i> ' + gh + '</div>' +
        '<p style="margin-bottom:12px">' + gb + '</p>';
    }
    gc.innerHTML = hg;
  }

  /* D. Why Age Limits */
  var d = document.getElementById('sfAge');
  if (d) {
    var hd = '';
    for (var m = 0; m < SF_AGE.length; m++) {
      var ag = SF_AGE[m];
      var anm = ag.prod;
      var arule = lang === 'en' ? ag.rule_en : ag.rule_ta;
      var awhy = lang === 'en' ? ag.why_en : ag.why_ta;
      var acl = ag.cat || 'health';
      hd += '<div class="sfcard age">' +
        '<div class="sfc-prod">' + anm + ' <span class="sfc-cat ' + acl + '">' + (catL[acl] || '') + '</span></div>' +
        '<div class="sfc-w"><b>' + ruleL + ':</b> ' + arule + '</div>' +
        '<div class="sfc-wt"><b>' + whyAgeL + ':</b> ' + awhy + '</div>' +
        '</div>';
    }
    d.innerHTML = hd;
  }
  var ageNote = document.getElementById('sfAgeNote');
  if (ageNote) {
    ageNote.innerHTML = '<div class="sfnote-h"><i class="fas fa-info-circle"></i> ' +
      (lang === 'en' ? 'If given below the age limit' : 'வயது வரம்புக்கு கீழ் கொடுத்தால்') +
      '</div>' + (lang === 'en' ? SF_AGE_NOTE_EN : SF_AGE_NOTE_TA);
  }

  /* E. Buyer's Quick Guide */
  var e = document.getElementById('sfBuyer');
  if (e) {
    var he = '';
    for (var n = 0; n < SF_BUYER.length; n++) {
      var bp = SF_BUYER[n];
      var bh = lang === 'en' ? bp.h_en : bp.h_ta;
      var bb = lang === 'en' ? bp.b_en : bp.b_ta;
      he += '<div class="sfnote-h"><i class="fas fa-check-circle"></i> ' + bh + '</div>' +
        '<p style="margin-bottom:10px">' + bb + '</p>';
    }
    e.innerHTML = he;
  }
}

/* ═════════════════════════════════════════
   DEFICIENCY TABLE
   ════════════════════════════════════════ */
function renderDef() {
  var gr = document.getElementById('dGr');
  if (!gr) return;
  var html = '';
  for (var di = 0; di < DEFIC.length; di++) {
    var d = DEFIC[di];
    var regionName = lang === 'en' ? d.region : d.regionTa;
    var symsHtml = '';
    for (var si = 0; si < d.syms.length; si++) {
      var s = d.syms[si];
      var symName = lang === 'en' ? s.en : s.ta;
      var defsHtml = '';
      for (var di2 = 0; di2 < s.defs.length; di2++) {
        defsHtml += '<span>' + s.defs[di2] + '</span> ';
      }
      symsHtml += '<div class="dsym"><div class="dsym-nm">' + symName + '</div><div class="dsym-def">' + defsHtml + '</div></div>';
    }

    html += '<div class="dcard">' +
      '<div class="dcard-hd"><div class="dcard-icon"><i class="fas ' + d.icon + '"></i></div>' +
      '<div class="dcard-region">' + regionName + '</div></div>' +
      '<div class="dcard-sym">' + symsHtml + '</div></div>';
  }
  gr.innerHTML = html;
}

/* ═══════════════════════════════════════════
   SEARCH (SUPPLEMENTS TAB)
   ═════════════════════════════════════════ */
var sIn = document.getElementById('sIn');
var cBtn = document.getElementById('cBtn');

if (sIn) {
  sIn.addEventListener('input', function() {
    var v = this.value.trim();
    if (cBtn) cBtn.classList.toggle('show', v.length > 0);
    renderRail();
    if (v) {
      var q = v.toLowerCase();
      var m = null;
      for (var mi = 0; mi < COND.length; mi++) {
        var c = COND[mi];
        if (aCat && c.cat !== aCat) continue;
        var nm = c[lang].n.toLowerCase();
        var pd = '';
        for (var pi = 0; pi < c.p.length; pi++) { pd += c.p[pi].name.toLowerCase() + ' '; }
        if (nm.indexOf(q) !== -1 || pd.indexOf(q) !== -1) { m = c; break; }
      }
      if (m && m.id !== aCond) {
        aCond = m.id;
        renderPanel(m.id);
      }
    }
  });
}

function clrS() {
  if (sIn) sIn.value = '';
  if (cBtn) cBtn.classList.remove('show');
  var rc = document.getElementById('rCnt');
  if (rc) rc.textContent = '';
  renderRail();
}

/* ═══════════════════════════════════════════
   SEARCH (FOOD GUIDE TAB)
   ═════════════════════════════════════════ */
var fgSIn = document.getElementById('fgSIn');
if (fgSIn) {
  fgSIn.addEventListener('input', function() {
    var btn = document.getElementById('fgCB');
    if (btn) btn.classList.toggle('show', this.value.trim().length > 0);
    renderFG();
  });
}

/* ═══════════════════════════════════════════
   SEARCH (BEAUTY TAB)
   ═════════════════════════════════════════ */
var btSIn = document.getElementById('btSIn');
if (btSIn) {
  btSIn.addEventListener('input', function() {
    var btn = document.getElementById('btCB');
    if (btn) btn.classList.toggle('show', this.value.trim().length > 0);
    renderBeauty();
  });
}

/* ═══════════════════════════════════════════
   FLIP WORD ANIMATION
   ═════════════════════════════════════════ */
var fw = {
  en: ['Cabinet', 'Companion', 'Encyclopedia', 'Pharmacy', 'Guide', 'Atlas'],
  ta: ['அலமாரி', 'தோழன்', 'கலைக்களஞ்சியம்', 'மருந்தகம்', 'வழிகாட்டி', 'அட்லஸ்']
};
var fi = 0;
setInterval(function() {
  fi = (fi + 1) % fw[lang].length;
  var el = document.querySelector('.fw');
  if (!el) return;
  el.style.transition = '.25s ease';
  el.style.opacity = '0';
  el.style.transform = 'translateY(-6px)';
  setTimeout(function() {
    el.textContent = fw[lang][fi];
    el.style.transform = 'translateY(6px)';
    setTimeout(function() {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 25);
  }, 250);
}, 3200);

/* ═══════════════════════════════════════════
   INIT
   ═════════════════════════════════════════ */
setL('en');
