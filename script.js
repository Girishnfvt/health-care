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

/* Skin Formula 9 — Premium Skincare (Beauty Catalogue Nov 2026) */
var BEAUTY = [
  {icon:'fa-droplet',en:'Intense Hydration Cream',ta:'இன்டென்ஸ் ஹைட்ரேஷன் கிரீம்',
    se:'Rich hydrating formula with deep conditioning agents',st:'ஆழமான கண்டிஷனிங் மூலப்பொருட்களுடன் கூடிய ஹைட்ரேஷன்',
    price:'₹1,960 · 50 g',pp:'₹39.20/g',
    be:['Instantly recharges the skin with moisture','Improves skin texture and nourishes the skin','Provides longer hydration'],
    bt:['தோலுக்கு உடனடியாக ஈரப்பதம் அளிக்கும்','தோல் அமைப்பை மேம்படுத்தி ஊட்டம் அளிக்கும்','நீண்ட நேர ஈரப்பதம்']},
  {icon:'fa-sun',en:'Brightening Treatment',ta:'பிரைட்டனிங் ட்ரீட்மென்ட்',
    se:'Multi-action radiance cream with Stem Cell Blend',st:'ஸ்டெம் செல் கலவையுடன் மல்டி-ஆக்ஷன் கிரீம்',
    price:'₹3,619 · 50 g',pp:'₹72.38/g',
    be:['Instantly brightens the complexion','Evens out skin tone remarkably','Provides optimum conditioning','Improves skin clarity, tone & firmness'],
    bt:['உடனடியாக தோல் நிறத்தை ஒளிரச் செய்யும்','தோல் நிறத்தை சீராக்கும்','சிறந்த கண்டிஷனிங் அளிக்கும்','தோல் தெளிவு, நிறம் & உறுதியை மேம்படுத்தும்']},
  {icon:'fa-wand-magic-sparkles',en:'Youth Elixir',ta:'யூத் எலிக்ஸர்',
    se:'Gold dust + botanical actives for youthful skin',st:'தங்கம் & தாவர ஆக்டிவ்களுடன் இளமை சீரம்',
    price:'₹2,555 · 25 ml',pp:'₹102.20/ml',
    be:['Reduces appearance of wrinkles & fine lines','Boosts skin elasticity & suppleness','Stimulates collagen synthesis','Improves skin elasticity & firmness'],
    bt:['சுருக்கங்கள் & நுண்கோடுகளைக் குறைக்கும்','தோல் நெகிழ்வுத்தன்மையை அதிகரிக்கும்','கொலாஜன் தொகுப்பைத் தூண்டும்','தோல் உறுதியை மேம்படுத்தும்']},
  {icon:'fa-circle-dot',en:'Blemish Gel',ta:'ப்ளெமிஷ் ஜெல்',
    se:'Tea tree oil, eucalyptus oil, salicylic acid gel',st:'டீ ட்ரீ ஆயில், யூகலிப்டஸ், சாலிசிலிக் ஆசிட்',
    price:'₹1,584 · 15 ml',pp:'₹105.60/ml',
    be:['Targets imperfections','Light-weight fast absorbing non-comedogenic','Reduces appearance of acne, blemishes & marks'],
    bt:['குறைபாடுகளை நோக்கி செயல்படும்','இலகுவான வேக உறிஞ்சுதல்','முகப்பரு, பருக்கள் & தழும்புகளைக் குறைக்கும்']},
  {icon:'fa-eye',en:'Under Eye Serum',ta:'அண்டர் ஐ சீரம்',
    se:'Concentrated formula for under-eye rejuvenation',st:'கண் அடிப்பகுதி புதுப்பித்தலுக்கான சீரம்',
    price:'₹1,714 · 15 ml',pp:'₹114.27/ml',
    be:['Soothes visible fine lines & crow\'s feet','Increases skin water content','Improves skin tone & firmness'],
    bt:['நுண்கோடுகள் & காக்கா பாதைகளை ஆற்றும்','தோல் ஈரப்பதத்தை அதிகரிக்கும்','தோல் நிறம் & உறுதியை மேம்படுத்தும்']},
  {icon:'fa-mask',en:'Glow Sheet Mask Intense Hydration',ta:'க்ளோ ஷீட் மாஸ்க் ஹைட்ரேஷன்',
    se:'Oat extracts + sodium hyaluronate sheet mask',st:'ஓட்ஸ் சாறு + சோடியம் ஹையலூரோனேட்',
    price:'₹445 · 30 g',pp:'₹14.83/g',
    be:['Instantly moisturises skin','Makes skin soft and supple','Refreshes and rejuvenates skin'],
    bt:['உடனடியாக தோலுக்கு ஈரப்பதம் அளிக்கும்','தோலை மென்மையாக்கும்','தோலை புத்துணர்வுடன் ஆற்றும்']},
  {icon:'fa-lemon',en:'Glow Sheet Mask Vitamin C',ta:'க்ளோ ஷீட் மாஸ்க் வைட்டமின் சி',
    se:'Papaya + lemon juice extracts + niacinamide',st:'பப்பாளி + எலுமிச்சை சாறு + நியாசினமைடு',
    price:'₹445 · 30 g',pp:'₹14.83/g',
    be:['Enriched with Vitamin C and niacinamide','Anti-blemish and toning properties','Refreshes and rejuvenates skin'],
    bt:['வைட்டமின் சி & நியாசினமைடு நிறைந்தது','பரு & டோனிங் பண்புகள்','தோலை புத்துணர்வுடன் ஆற்றும்']},
  {icon:'fa-leaf',en:'Glow Sheet Mask Vitamin E',ta:'க்ளோ ஷீட் மாஸ்க் வைட்டமின் இ',
    se:'Bisabolol + rapeseed extracts for anti-ageing',st:'பிசாபோலோல் + ரேப்சீட் சாறு',
    price:'₹445 · 30 g',pp:'₹14.83/g',
    be:['Anti-ageing and anti-wrinkle','Refreshes skin, makes it feel younger','Hydrates and nourishes skin'],
    bt:['முதுமை & சுருக்க எதிர்ப்பு','தோலை இளமையாக உணரச் செய்யும்','ஈரப்பதம் & ஊட்டம் அளிக்கும்']},
  {icon:'fa-paint-roller',en:'Pro-Prep & Prime',ta:'ப்ரோ-ப்ரெப் & ப்ரைம்',
    se:'Multi-oil primer for long-lasting makeup',st:'மல்டி-ஆயில் ப்ரைமர்',
    price:'₹1,102 · 30 ml',pp:'₹36.73/ml',
    be:['Enriched with 7 essential natural oils','Gives perfect canvas for makeup','Minimises pores & moisturises','Makes makeup application smoother'],
    bt:['7 இயற்கை எண்ணெய்கள் நிறைந்தது','மேக்அப்புக்கு சரியான அடிப்படை','சுருண்ட துளைகளை மறைக்கும்','மேக்அப் செய்வதை எளிதாக்கும்']},
  {icon:'fa-spray-can-sparkles',en:'Radiant Glow Face Mist',ta:'ரேடியன்ட் க்ளோ ஃபேஸ் மிஸ்ட்',
    se:'Damascus Rose extract face mist',st:'டமாஸ்கஸ் ரோஸ் சாறு ஃபேஸ் மிஸ்ட்',
    price:'₹819 · 50 ml',pp:'₹16.38/ml',
    be:['Instantly refreshes and hydrates skin','Gives skin a healthy and radiant glow','Makes skin soft and supple'],
    bt:['உடனடியாக தோலுக்கு புத்துணர்வு அளிக்கும்','ஆரோக்கியமான ஒளிரும் தோல்','தோலை மென்மையாக்கும்']},
  {icon:'fa-vial',en:'Skin Perfecting Vitamin C Serum',ta:'ஸ்கின் பெர்ஃபெக்டிங் வைட்டமின் சி சீரம்',
    se:'Kakadu plum, papaya & lemon serum',st:'கக்கடு ப்ளம், பப்பாளி & எலுமிச்சை',
    price:'₹1,667 · 50 ml',pp:'₹33.34/ml',
    be:['Helps regenerate and replenish skin cells','Gentle and calming','Moisturises and heals skin from within'],
    bt:['தோல் செல்களை புதுப்பிக்க உதவும்','மென்மையான & ஆற்றும்','தோலுக்கு ஈரப்பதம் & ஆற்றுதல்']},
  {icon:'fa-droplet',en:'Deep Cleansing Oil',ta:'டீப் க்ளென்சிங் ஆயில்',
    se:'Soap-free water-soluble cleansing oil',st:'சோப்பு இல்லாத நீரில் கரையும் ஆயில்',
    price:'₹2,048 · 25 ml',pp:'₹81.92/ml',
    be:['Deeply cleanses the skin','Perfect cleanser for dry & sensitive skin','Flushes away dirt & grime'],
    bt:['தோலை ஆழமாக சுத்தம் செய்யும்','உலர் & உணர்வுள்ள தோலுக்கு ஏற்றது','அழுக்கை நீக்கும்']},
  {tag:'',icon:'fa-sun',en:'Hydrating Sunscreen Serum SPF 50',ta:'ஹைட்ரேட்டிங் சன்ஸ்கிரீன் SPF 50',
    se:'SPF 50 PA+++ with Hyaluronic Acid & Bengkoang Root',st:'Hyaluronic Acid & Bengkoang வேருடன் SPF 50 PA+++',
    price:'₹1,650 · 50 ml',pp:'₹33.00/ml',
    be:['Broad spectrum UVA & UVB protection','Hydration infused — keeps skin moisturised','Lightweight, no white cast','Non-greasy, fast-absorbing'],
    bt:['UVA & UVB பாதுகாப்பு','ஈரப்பதம் நிறைந்தது','இலகுவான, வெள்ளை தடயம் இல்லை','வேகமாக உறிஞ்சும்']}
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

/* ═══════════════════════════════════════════
   STATE
   ═══════════════════════════════════════════ */
var lang = 'en';
var aCond = null;
var aCat = null;
var curTab = 1;
var CREDS = {user: 'nfvt', pass: 'nfvt'};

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
  u = u.value.trim();
  p = p.value;
  if (u === CREDS.user && p === CREDS.pass) {
    er.classList.remove('show');
    document.getElementById('hdrU').textContent = u;
    document.getElementById('loginOv').classList.add('hid');
    document.getElementById('ahdr').classList.add('show');
    document.getElementById('bnav').classList.add('show');
    toast('Welcome, ' + u + '!');
    return false;
  }
  et.textContent = u !== CREDS.user ? 'Username not found' : 'Incorrect password';
  er.classList.add('show');
  return false;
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
    btTi: {en:'Skin Formula 9 — Premium Skincare', ta:'ஸ்கின் ஃபார்முலா 9 — பிரீமியம் ஸ்கின்கேர்'},
    btSu: {en:'Advanced skincare range from Vestige — for radiant, flawless complexion.', ta:'வெஸ்டிஜ் மேம்பட்ட ஸ்கின்கேர் — ஒளிரும், குறைபாடற்ற தோலுக்கு.'},
    lcredT: {en:'Demo login: <b>nfvt</b> / <b>nfvt</b>', ta:'டெமோ உள்நுழைவு: <b>nfvt</b> / <b>nfvt</b>'}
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
  if (aCond) renderPanel(aCond);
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
function renderBeauty() {
  var gr = document.getElementById('btGr');
  if (!gr) return;
  var html = '';
  for (var i = 0; i < BEAUTY.length; i++) {
    var b = BEAUTY[i];
    var nm = lang === 'en' ? b.en : b.ta;
    var sub = lang === 'en' ? b.se : b.st;
    var price = b.price;
    var benefits = lang === 'en' ? b.be : b.bt;

    html += '<div class="btcard">' +
      '<div class="bticon"><i class="fas ' + b.icon + '"></i></div>' +
      '<div class="btnm">' + nm + '</div>' +
      '<div class="btsub">' + sub + '</div>' +
      '<div class="btprice"><i class="fas fa-tag"></i> ' + price + '</div>' +
      '<div class="btbl">' + benefits.map(function(bb) { return '<li>' + bb + '</li>'; }).join('') + '</div>' +
      '</div>';
  }
  gr.innerHTML = html;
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
