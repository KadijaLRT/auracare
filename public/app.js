const ALL_STORES = ["Walmart", "Target", "Ulta Beauty", "CVS", "Walgreens", "Sally Beauty", "Amazon"];

 const PROFILE_OPTIONS = {
 ageRange: ["Under 20", "20s", "30s", "40s", "50+"],
 skinTone: ["Deep / Rich Melanin", "Medium-Deep / Brown", "Olive / Tan", "Fair / Light", "Prone to Hyperpigmentation / Dark Marks"],
 envFactors: ["Overnight / Shift Work", "Daytime Schedule", "Dry Indoor Heat / AC (HVAC)", "Hard Tap Water", "High Outdoor Pollution / Smoke", "Frequent Sun / UV Exposure"],
 hairTexture: ["Fine Strands", "Medium Strands", "Coarse Strands", "Straight (Type 1)", "Wavy (Type 2)", "Curly (Type 3)", "Coily / Kinky (Type 4)"],
 hairChemical: ["Relaxed", "Colored / Dyed", "Bleached / Lightened / Highlighted", "Natural / Virgin (No Chemicals)", "Texturized / Permed", "Keratin / Smoothing Treated", "Frequent Heat Styling"],
 hairIssues: ["Temple / Edge Breakage", "Dry / Brittle Ends", "Line-of-Demarcation Shedding", "Brassiness / Color Fade", "Dry / Flaky Scalp", "Oily Scalp / Product Buildup", "Thinning / Excess Shedding"],
 washFreq: ["2–3x Per Week", "Weekly (Every 7 Days)", "Biweekly (Every 14 Days)", "Every 3–4 Weeks"],
 hairGoals: ["Stop Breakage & Rebuild Bonds", "Moisture & Elasticity", "Edge / Temple Regrowth", "Color Protection & Shine", "Frizz Control & Curl Hold", "Scalp Health"],
 protectiveStyles: ["None (Hair Out)", "Lace Front / Glueless Wigs", "Braids / Cornrows Under Wig", "Box Braids / Knotless Braids", "Sew-In Weave / Crochet", "Twists / Faux Locs"],
 stylingTools: ["None / Air Dry", "Curling Iron / Curling Wand", "Hot Rollers", "Foam / Sponge Rollers", "Flexi Rods", "Velcro Rollers", "Magnetic Wet-Set Rollers", "Satin / Heatless Curling Rod"],
 faceType: ["Dry", "Oily", "Combination", "Normal", "Sensitive / Reactive"],
 faceConcerns: ["Dark Spots / Hyperpigmentation", "Acne / Hormonal Breakouts", "Dehydration / Tightness", "Dullness / Uneven Texture", "Redness / Barrier Damage", "Fine Lines / Anti-Aging", "Large Pores / Excess Shine"],
 faceRoutinePref: ["Minimal (2–3 Steps: Cleanse, Moisturize, SPF)", "Moderate (4–5 Steps + Targeted Serum)", "Full Multi-Step Routine"],
 bodyConcerns: ["Dry / Ashy Skin", "Rough Elbows, Knees & Heels", "Chafing / Sweat & Friction Zones", "Body Bumps / Keratosis Pilaris (KP)", "Ingrown Hairs / Razor Bumps", "Body Dark Marks / Uneven Tone", "Back / Chest Breakouts", "Sensitive / Eczema-Prone"],
 bodyCleansePref: ["Moisturizing Bar Soap", "Creamy / Hydrating Body Wash", "Exfoliating Body Scrub", "Shower Oil", "Antibacterial / Deodorant Bar"],
 bodyMoisturePref: ["Lightweight Body Lotion", "Rich Body Cream", "Whipped Body Butter", "Body Oil (Damp Skin Seal)", "Homemade / DIY Body Powder", "Dusting / Talc-Free Body Powder", "Lotion + Butter/Oil + Body Powder Layering", "Deodorant (Aluminum-Free / Clinical / Stick)", "Perfume / Scents (Eau de Parfum / Body Mist / Fragrance Oils)", "Fragrance-Free Only", "Scent Layering / Warm / Gourmand Scents"],
 scentFamilies: ["Gourmand", "Vanilla / Amber", "Warm & Spicy", "Woody", "Musky", "Floral", "Fruity", "Fresh / Citrus", "Clean / Soapy", "Aquatic", "Green / Herbal", "Powdery", "Sweet / Creamy"],
 scentNotes: ["Vanilla", "Caramel", "Praline", "Coconut", "Cocoa / Chocolate", "Amber", "Sandalwood", "Oud", "White Musk", "Patchouli", "Rose", "Jasmine", "Orange Blossom", "Berries", "Pear", "Citrus", "Lavender", "Tonka Bean", "Peach", "Apple"],
 scentOccasions: ["Everyday / Signature", "Work / School", "Date Night", "Evening / Going Out", "Special Occasions", "Warm Weather", "Cold Weather", "Body Mist / Layering"] ,
 maxPrice: ["Under $15", "Under $20", "Under $30", "Under $45", "Under $60"],
 proPrefs: ["Hair Salon (Bond Repair / Gloss / Trim)", "Hair Salon (Tension-Free Braids / Silk Press)", "Dermatologist (Scalp / Hairline Evaluation)", "Dermatologist (Dark Spots / Acne / KP Rx)", "Esthetician (Hydrating / Barrier Facials)", "Esthetician (Mandelic/Lactic Peels or Body Care)", "At-Home Care Only Right Now"]
 };

 const HAIR_PROTECTIVE_MODES = [
 "Relaxed Hair (Out / Styled)",
 "Natural / Unrelaxed Hair Out",
 "Wearing a Wig (Unit On)",
 "Wig Prep / Braids Underneath",
 "Braid Extensions Installed",
 "Braid Takedown / Recovery"
 ];

 const STYLING_REFERENCE_GUIDE = [
 { title: "Relaxed Hair (Out / Styled)", note: "Focus on bond repair + protein-moisture balance, protect the line of demarcation where new growth meets relaxed strands, moisturize with water-based leave-in before sealing ends/temples with light oil, and keep direct heat low." },
 { title: "Wearing a Wig (Unit On & Hair Underneath)", note: "Cleanse scalp between cornrows with diluted micellar/witch hazel or no-rinse scalp foam, lightly mist braids underneath, seal edges without heavy glue/gel buildup, and wear a satin wig grip or melt band instead of tight elastic." },
 { title: "Braid Extensions (Box Braids, Knotless, Cornrows)", note: "Use a nozzle-tip diluted shampoo or no-rinse scalp cleanser to prevent buildup at the base, hydrate roots with lightweight leave-in spray + light oil, and avoid heavy creams that cause white buildup." },
 { title: "Curling Iron / Wand & Hot Rollers (Direct Heat)", note: "Always apply a silicone or polymer thermal heat protectant before heat, keep temperature moderate for relaxed/colored/fine hair, and let curls cool completely before finger-combing." },
 { title: "Foam / Sponge Rollers, Flexi Rods & Magnetic Wet Sets", note: "Use a lightweight setting mousse/foam or setting lotion on damp or misted hair, wrap ends with end papers (especially on foam/sponge rollers to prevent snagging), and ensure 100% dry before unrolling." },
 { title: "Velcro Rollers & Satin Heatless Rods", note: "Velcro rollers work best on dry or 90% blown-dry hair with heat protectant and root-lift spray (roll away from fragile temples). Satin heatless rods work best on slightly misted hair with a drop of lightweight smoothing serum." },
 { title: "Body Layering with Homemade Body Powder", note: "1) Cleanse with gentle bar soap/body wash -> 2) Apply lotion on damp skin -> 3) Seal dry spots with body butter or body oil -> 4) Dust homemade body powder with a puff on friction/sweat zones or over sticky lotion/oil for a silky finish." }
 ];

 const TRIGGER_FACTORS = [
 { label: "Temple / edge breakage", domain: "hair", note: "Fine temple hairs snap easily from tension, dryness, or chemical overlap; keep styles loose and seal damp hair." },
 { label: "Wig band / cap friction on edges", domain: "hair", note: "Wig combs, tight bands, or adhesive can thin the hairline; use a velvet/silicone grip and alcohol-free remover." },
 { label: "Braid extension tension / buildup", domain: "hair", note: "Heavy extensions pull follicles and trap product at the base; use lightweight sprays and scalp cleansers." },
 { label: "Heat styling dryness / curl drop", domain: "hair", note: "Curling irons and hot rollers need thermal protection and humidity-shielding hold so curls last without scorching." },
 { label: "Hard water / mineral buildup", domain: "hair", note: "Minerals can dull/discolor hair and block moisture; chelating/clarifying washes + conditioning help." },
 { label: "Protein vs. moisture imbalance", domain: "hair", note: "Too much protein can make hair brittle; too much moisture without structure can make hair limp." },
 { label: "Shift work / sleep or circadian changes", domain: "skin", note: "Irregular sleep and indoor HVAC air affect skin hydration, puffiness, and barrier recovery." },
 { label: "Hormonal or stress shifts", domain: "skin", note: "Hormones and stress can trigger breakouts, oil changes, shedding, or hyperpigmentation." },
 { label: "Barrier irritation / over-exfoliation", domain: "skin", note: "Overusing actives or harsh cleansers causes stinging, dryness, and rebound spots." },
 { label: "Body dryness / harsh soap stripping", domain: "body", note: "Drying soaps and hot water strip body lipids; apply lotion on damp skin and seal with butter/oil." },
 { label: "Body chafing / sweat / friction zones", domain: "body", note: "Use breathable barrier moisture plus talc-free or homemade body powder on high-friction areas." },
 { label: "Body bumps / KP / ingrown hairs", domain: "body", note: "Keratin plugs or shaving/waxing friction can cause bumps or dark marks; gentle exfoliation + moisture helps." }
 ];

 const PRO_CATEGORIES = [
 {
 provider: "Salon",
 focus: "Bond building, pH-balancing/color glossing, steam hydration, roller/heat styling with thermal protection, low-tension braid/wig installs, and dusting/trims.",
 prep: "Bring a list of current chemical/color history, recent relaxer/color dates, and your active Stash items so stylists avoid conflicting actives or high heat on fragile ends.",
 escalate: "Ask for a strand test before chemical or high-heat services, and pause tight installs if you feel ongoing scalp soreness or temple pull."
 },
 {
 provider: "Dermatologist",
 focus: "Board-certified medical evaluation for scalp/hairline thinning or shedding, persistent acne, eczema/dermatitis, or stubborn hyperpigmentation.",
 prep: "Note how long symptoms have lasted, what triggers or products seem to flare them, and any prescription or OTC actives you currently use.",
 escalate: "Prioritize a dermatologist visit for sudden/patchy hair loss, painful or oozing scalp/skin lesions, rapid dark mark changes, or severe irritation."
 },
 {
 provider: "Esthetician",
 focus: "Barrier-first facials, gentle chemical/enzyme resurfacing, LED light therapy, and targeted body treatments tailored to melanin-rich skin.",
 prep: "Share recent retinoid, exfoliating acid, or waxing dates (typically pause strong actives/waxing beforehand as advised) and list any known sensitivity triggers.",
 escalate: "Avoid aggressive peels or harsh physical scrubbing when your barrier feels stinging, raw, or inflamed."
 }
 ];

 const STASH_CATEGORIES = [
 // Hair (A-Z)
 "Bond Repair", "Clarifying / Chelating Shampoo", "Conditioner", "Deep Conditioner", "Edge Control / Wax", "Hair Dye", "Hair Gel", "Hair Oil / Sealant", "Hair Relaxer", "Heat Protectant", "Leave-In / Mist", "Moisturizer", "Oil Sheen", "Protein Treatment", "Setting Mousse / Foam / Lotion", "Shampoo", "Wig / Braid Scalp Care", "Wig / Lace Adhesive & Melt",
 // Face (A-Z)
 "Face Cleanser", "Face Moisturizer", "Face Treatment", "Sunscreen",
 // Body (A-Z)
 "Body Butter", "Body Lotion / Cream", "Body Oil", "Body Powder / Dusting Powder", "Body Scrub / Exfoliant", "Body Wash / Bar Soap", "Deodorant", "Perfume / Scents",
 "Unclassified / Needs Review",
 "Other"
 ];


    const PRODUCT_FUNCTION_SPECS = [
      // HAIR FUNCTIONS
      { role: "hair_chelating_cleanse", domain: "hair", category: "Clarifying / Chelating Shampoo", label: "Chelating / Clarifying Scalp Cleanser", fnSummary: "Removes hard-water minerals (calcium/magnesium) and heavy styling buildup to reset hair/scalp pH.", regex: /\b(chelating|clarifying|detox shampoo|hard water|apple cider|malibu c)\b/i, exclude: /\b(no|zero|without|free of)\s+(residue\s+(or\s+)?)?build[- ]?up\b|conditioner(?!.*shampoo)|leave[- ]?in|oil|gel|mousse/i },
      { role: "hair_cleanse", domain: "hair", category: "Shampoo", label: "Gentle Scalp & Hair Cleanser (Shampoo)", fnSummary: "Cleanses scalp sebum and debris without stripping moisture from textured or chemically treated strands.", regex: /\b(shampoo|co[- ]?wash|cleansing cream|scalp wash|micellar scalp)\b/i, exclude: /conditioner(?!.*shampoo)|leave[- ]?in|oil|gel|mousse|dye|relaxer/i },
      { role: "hair_bond_protein", domain: "hair", category: "Bond Repair", label: "Disulfide Bond Builder / Protein Strengthener", fnSummary: "Rebuilds weakened disulfide/hydrogen bonds and reinforces fragile cuticles along relaxed, colored, or high-manipulation zones.", regex: /\b(bond|olaplex|k18|aphogee|protein|keratin|restructurizer|amino|strengthening treatment|epres)\b/i, exclude: /shampoo|conditioner|dye|relaxer|gel|edge/i },
      { role: "hair_deep_condition", domain: "hair", category: "Deep Conditioner", label: "Deep Conditioning & Slip Masque", fnSummary: "Penetrates the hair shaft with humectants and fatty alcohols to restore elasticity, softness, and detangling slip.", regex: /\b(deep condition|masque|hair mask|intensive moisture|steam mask|treatment mask)\b/i, exclude: /shampoo|leave[- ]?in|gel|edge|dye|relaxer/i },
      { role: "hair_condition", domain: "hair", category: "Conditioner", label: "Rinse-Out Moisture & Detangling Conditioner", fnSummary: "Smooths the cuticle, lowers wet combing friction, and restores pH balance after shampooing.", regex: /\b(conditioner|detangler|knot on my watch|slip)\b/i, exclude: /shampoo|leave[- ]?in|deep condition|gel|edge|dye|relaxer/i },
      { role: "hair_heat_protect", domain: "hair", category: "Heat Protectant", label: "Thermal Heat Protectant", fnSummary: "Shields hair strands from thermal heat damage during blow-drying, flat ironing, or curling — not a protein treatment or moisture balancer.", regex: /\b(heat protect|thermal|blowout|silk press|flat iron|press|shield|beyond the zone|chi 44|tresemm[eé].*heat|kenra.*blow)\b/i, exclude: /shampoo|conditioner|dye|relaxer|protein|bond|leave[- ]?in|moisturizer/i },
      { role: "hair_leave_in", domain: "hair", category: "Leave-In / Mist", label: "Water-Based Leave-In Hydration / Mist", fnSummary: "Delivers lightweight water-based humectants and slip to keep strands and under-wig/braid hair hydrated between wash days.", regex: /\b(leave[- ]?in|hydrating mist|braid spray|refresher spray|daily moisturizer|hair milk|moisture milk)\b/i, exclude: /shampoo|conditioner(?!.*leave)|gel|edge|dye|relaxer/i },
      { role: "hair_seal_oil", domain: "hair", category: "Hair Oil / Sealant", label: "Lipid Sealant / Scalp & End Oil", fnSummary: "Seals moisture into damp ends and temples and reduces mechanical friction without replacing water-based hydration.", regex: /\b(hair oil|scalp oil|rosemary.*oil|castor|jojoba|argan|almond oil|serum|gloss|sealant|oil sheen)\b/i, exclude: /shampoo|conditioner|body oil|cleansing oil|makeup/i },
      { role: "hair_styler", domain: "hair", category: "Setting Mousse / Foam / Lotion", label: "Roller-Set / Curl Definition & Hold Styler", fnSummary: "Provides flexible polymer hold and frizz resistance for roller sets, twist-outs, braid-outs, or edge smoothing.", regex: /\b(mousse|setting foam|setting lotion|wrap lotion|curl defining|custard|gel|edge control|wax|pomade|lotta\s*body|nairobi|eco style|mielle.*mousse)\b/i, exclude: /shampoo|conditioner|body wash|shower gel/i },
      { role: "hair_wig_adhesive", domain: "hair", category: "Wig / Lace Adhesive & Melt", label: "Wig / Lace Bonding & Melt Adhesive", fnSummary: "Adhesive or lace-melting spray used to bond or melt wig lace onto the hairline/skin; not a scalp or hair treatment.", regex: /\b(lace melt|melt spray|wig glue|lace glue|wig bond|bonding glue|ghost bond|got2b.*glued|freeze spray.*lace)\b/i, exclude: /dye|relaxer|shampoo|conditioner/i },
      { role: "hair_wig_braid_care", domain: "hair", category: "Wig / Braid Scalp Care", label: "Wig & Braid Scalp / Hair Care", fnSummary: "Lightweight scalp care, braid/wig hair hydration, and low-buildup maintenance for installed wigs, weaves, or braids.", regex: /\b(wig|braid|cornrow|weave|crochet|lace tint|braid spray|scalp soothe|no[- ]?rinse scalp|scalp mist)\b/i, exclude: /dye|relaxer|lace melt|melt spray|wig glue|lace glue|wig bond|bonding glue/i },

      // FACE / SKIN FUNCTIONS
      { role: "skin_cleanse", domain: "skin", category: "Face Cleanser", label: "pH-Balanced Facial Cleanser", fnSummary: "Removes sunscreen, excess sebum, and surface debris while keeping the facial stratum corneum barrier intact.", regex: /\b(face cleanser|facial cleanser|face wash|cleansing balm|micellar|foaming cleanser|hydrating cleanser|makeup melting)\b/i, exclude: /body wash|shampoo|moisturizer|sunscreen|spf|serum/i },
      { role: "skin_treatment", domain: "skin", category: "Face Treatment", label: "Targeted Facial Active / Serum", fnSummary: "Targets hyperpigmentation, acne, or dehydration using concentrated actives (requires proper AM/PM spacing).", regex: /\b(face treatment|facial serum|serum|azelaic|niacinamide|alpha arbutin|tranexamic|vitamin c|ascorbic|retinol|tretinoin|retin-a|adapalene|salicylic|glycolic|lactic|mandelic|benzoyl peroxide|hyaluronic|centella|toner|essence)\b/i, exclude: /shampoo|conditioner|body wash|body lotion|sunscreen|spf/i },
      { role: "skin_moisturize", domain: "skin", category: "Face Moisturizer", label: "Facial Barrier Moisturizer", fnSummary: "Replenishes ceramides, humectants, and emollients to prevent transepidermal water loss on facial skin.", regex: /\b(face moisturizer|facial moisturizer|face cream|gel[- ]?cream|water cream|barrier cream|night cream|daily moisturizing lotion.*face|cerave.*pm|cerave.*moisturizing cream)\b/i, exclude: /shampoo|conditioner|body wash|body lotion|sunscreen|spf/i },
      { role: "skin_spf", domain: "skin", category: "Sunscreen", label: "Broad-Spectrum Facial Sunscreen (SPF 30+)", fnSummary: "Blocks UVA/UVB rays to protect the skin barrier and prevent UV-triggered darkening of hyperpigmentation.", regex: /\b(sunscreen|sunblock|spf\s*\d+|uv\s*shield|black girl sunscreen|invisible shield|eltamd|supergoop)\b/i, exclude: /shampoo|conditioner|body wash/i },

      // BODY FUNCTIONS
      { role: "body_cleanse", domain: "body", category: "Body Wash / Bar Soap", label: "Body Cleanser / Moisturizing Bar", fnSummary: "Cleanses body sweat and buildup without harsh alkaline lipid stripping.", regex: /\b(body wash|shower gel|bar soap|cleansing bar|body cleanser|dove.*bar|oatmeal soap|castile)\b/i, exclude: /shampoo|face wash|facial|body lotion|body butter|body oil|powder|deodorant|perfume/i },
      { role: "body_exfoliate_treat", domain: "body", category: "Body Scrub / Exfoliant", label: "Body Exfoliant / KP & Ingrown Treatment", fnSummary: "Loosens keratin plugs (KP), ingrown hairs, and rough texture using gentle chemical (AHA/BHA/urea) or physical exfoliation.", regex: /\b(body scrub|exfoliat|kp bump|amlactin|lactic.*body|salicylic.*body|glycolic.*body|urea.*body|ingrown|tend skin|tree hut)\b/i, exclude: /shampoo|facial|face/i },
      { role: "body_moisturize", domain: "body", category: "Body Lotion / Cream", label: "Damp-Skin Body Hydrator (Lotion / Cream)", fnSummary: "Binds water into the body stratum corneum right after showering to prevent dryness and ashiness.", regex: /\b(body lotion|body cream|body milk|moisturizing lotion|eucerin|lubriderm|vaseline.*lotion|jergens|aveeno.*lotion)\b/i, exclude: /shampoo|face|facial|body wash|shower gel|powder|deodorant|perfume/i },
      { role: "body_seal_oil_butter", domain: "body", category: "Body Oil", label: "Occlusive Body Oil / Whipped Butter Seal", fnSummary: "Seals moisture over elbows, knees, heels, and dry areas to prevent transepidermal water loss.", regex: /\b(body oil|body butter|shea butter|cocoa butter|mango butter|whipped butter|palmer'?s.*oil|bio-oil|neutrogena.*body oil)\b/i, exclude: /hair oil|shampoo|face|facial|body wash|powder/i },
      { role: "body_powder", domain: "body", category: "Body Powder / Dusting Powder", label: "Breathable Friction & Moisture Dusting Powder", fnSummary: "Absorbs excess sweat and reduces skin-on-skin chafing in high-friction zones after moisturizer dries.", regex: /\b(body powder|dusting powder|talc[- ]?free powder|arrowroot|cornstarch.*powder|chafing powder)\b/i, exclude: /face powder|setting powder|shampoo/i },
      { role: "body_deodorant", domain: "body", category: "Deodorant", label: "Underarm Odor & Sweat Control", fnSummary: "Neutralizes underarm odor bacteria or manages perspiration on clean, dry skin.", regex: /\b(deodorant|antiperspirant|lum[eē]|native|secret|degree|dove.*deodorant)\b/i, exclude: /perfume|body mist|shampoo|lotion/i },
      { role: "body_fragrance", domain: "body", category: "Perfume / Scents", label: "Personal Fragrance / Scent Layering", fnSummary: "Adds personal scent projection on pulse points or clothing (never applied to irritated or broken skin).", regex: /\b(perfume|eau de parfum|eau de toilette|edp|edt|cologne|body mist|fragrance mist|fragrance oil|attar|rollerball|parfum)\b/i, exclude: /shampoo|conditioner|body wash|deodorant/i }
    ];

    function classifyProductIdentity(item) {
      if (!item || typeof item !== "object") {
        return { domain: "unclassified", category: "Unclassified / Needs Review", verifiedRole: "unverified_role", productFunction: "Unknown product — review domain and category before assigning to any routine.", roleVerified: false };
      }
      const rawDomain = String(item.domain || "").toLowerCase().trim();
      const rawCat = String(item.category || "").trim();
      const corpus = `${rawCat} ${item.brand || ""} ${item.name || ""} ${item.fullIngredients || ""} ${item.notes || ""}`.trim();

      const nameOnlyText = `${item.name || ""} ${item.brand || ""}`.trim();
      const nameOrIngText = `${item.name || ""} ${item.brand || ""} ${item.fullIngredients || ""} ${item.notes || ""}`.trim();
      if (/\b(lace melt|melt spray|wig glue|lace glue|wig bond|bonding glue)\b/i.test(nameOnlyText) && !/shampoo|conditioner|dye|relaxer/i.test(nameOnlyText)) {
        const meltSpec = PRODUCT_FUNCTION_SPECS.find(s => s.role === "hair_wig_adhesive");
        if (meltSpec) {
          return {
            domain: meltSpec.domain,
            category: meltSpec.category,
            verifiedRole: meltSpec.role,
            productFunction: `${meltSpec.label}: ${meltSpec.fnSummary}`,
            roleVerified: true
          };
        }
      }
      const byTextFirst = PRODUCT_FUNCTION_SPECS.find(s => {
        if (["hair", "skin", "body"].includes(rawDomain) && s.domain !== rawDomain) return false;
        if (s.exclude && s.exclude.test(nameOrIngText)) return false;
        return s.regex.test(nameOrIngText);
      });
      if (byTextFirst) {
        return {
          domain: byTextFirst.domain,
          category: byTextFirst.category,
          verifiedRole: byTextFirst.role,
          productFunction: `${byTextFirst.label}: ${byTextFirst.fnSummary}`,
          roleVerified: true
        };
      }

      if (["hair", "skin", "body"].includes(rawDomain) && rawCat && !/^(other|unclassified)/i.test(rawCat)) {
        const byCat = PRODUCT_FUNCTION_SPECS.find(s => s.domain === rawDomain && s.category.toLowerCase() === rawCat.toLowerCase());
        if (byCat) {
          return {
            domain: rawDomain,
            category: byCat.category,
            verifiedRole: byCat.role,
            productFunction: `${byCat.label}: ${byCat.fnSummary}`,
            roleVerified: true
          };
        }
      }

      const candidates = ["hair", "skin", "body"].includes(rawDomain)
        ? PRODUCT_FUNCTION_SPECS.filter(s => s.domain === rawDomain)
        : PRODUCT_FUNCTION_SPECS;

      for (const spec of candidates) {
        if (spec.exclude && spec.exclude.test(corpus)) continue;
        if (spec.regex.test(corpus)) {
          return {
            domain: spec.domain,
            category: spec.category,
            verifiedRole: spec.role,
            productFunction: `${spec.label}: ${spec.fnSummary}`,
            roleVerified: true
          };
        }
      }

      if (["hair", "skin", "body"].includes(rawDomain) && rawCat && !/^(other|unclassified)/i.test(rawCat)) {
        return {
          domain: rawDomain,
          category: rawCat,
          verifiedRole: `${rawDomain}_custom_${rawCat.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`,
          productFunction: `${rawCat} (${rawDomain === "skin" ? "Face" : rawDomain}): User-classified product role.`,
          roleVerified: true
        };
      }

      return {
        domain: ["hair", "skin", "body"].includes(rawDomain) ? rawDomain : "unclassified",
        category: rawCat && !/^other$/i.test(rawCat) ? rawCat : "Unclassified / Needs Review",
        verifiedRole: "unverified_role",
        productFunction: "Function unverified — scan back label, run Lookup, or select a specific category before routine use.",
        roleVerified: false
      };
    }


    function applyProductClassification(item) {
      if (!item || typeof item !== "object") return item;
      const cls = classifyProductIdentity(item);
      return {
        ...item,
        domain: cls.domain,
        category: cls.category,
        verifiedRole: cls.verifiedRole,
        productFunction: cls.productFunction,
        roleVerified: cls.roleVerified
      };
    }

 function createBlankState() {
 return {
 lowEnergyMode: false,
 currentStep: 1,
 activeRoutineSubTab: "hair",
 activeStashSubTab: "all",
 currentHairState: "Relaxed Hair (Out / Styled)",
 selectedStylingMethod: "None / Air Dry / Protective Set",
 profile: {
 ageRange: "", skinTone: [], city: "", lat: null, lon: null, envFactors: [], sensitivities: "",
 hairTexture: [], hairChemical: [], hairColorDetail: "", hairIssues: [], washFreq: "",
 hairGoals: [], protectiveStyles: [], stylingTools: [], customOilNotes: "",
 faceType: "", faceConcerns: [], faceRoutinePref: "",
 bodyConcerns: [], bodyCleansePref: [], bodyMoisturePref: [], customBodyPowderNotes: "",
 scentFamilies: [], scentNotes: [], scentOccasions: [], scentIntensity: "", scentBudget: 30, scentLikes: "", scentAvoid: "", scentDerived: null, scentInventoryFingerprint: "",
 proPrefs: []
 },
 shoppingPrefs: { maxPrice: 30, stores: [], extraStores: "" },
 activeTriggers: [],
 inventory: [],
 weather: { tempF: null, humidity: null, uv: null, aqi: null },
 lastCheckIn: null,
 lastAIRoutine: null,
 shopRecommendations: []
 };
 }

 function normalizeState(raw) {
 const base = createBlankState();
 if (!raw || typeof raw !== "object") return base;
 const mergedProfile = { ...base.profile, ...(raw.profile && typeof raw.profile === "object" ? raw.profile : {}) };
 ["skinTone", "envFactors", "hairTexture", "hairChemical", "hairIssues", "hairGoals", "protectiveStyles", "stylingTools", "faceConcerns", "bodyConcerns", "bodyCleansePref", "bodyMoisturePref", "scentFamilies", "scentNotes", "scentOccasions", "proPrefs"].forEach(arrKey => {
 if (!Array.isArray(mergedProfile[arrKey])) mergedProfile[arrKey] = [];
 });
 const mergedShop = { ...base.shoppingPrefs, ...(raw.shoppingPrefs && typeof raw.shoppingPrefs === "object" ? raw.shoppingPrefs : {}) };
 if (!Array.isArray(mergedShop.stores)) mergedShop.stores = [];
 mergedShop.maxPrice = Number(mergedShop.maxPrice) || 30;
 mergedProfile.scentBudget = Math.max(1, Number(mergedProfile.scentBudget) || 30);
 return {
 ...base, ...raw,
 currentStep: Number(raw.currentStep) || 1,
 currentHairState: raw.currentHairState || base.currentHairState,
 selectedStylingMethod: raw.selectedStylingMethod || base.selectedStylingMethod,
 profile: mergedProfile,
 shoppingPrefs: mergedShop,
 activeTriggers: Array.isArray(raw.activeTriggers) ? raw.activeTriggers : [],
 inventory: Array.isArray(raw.inventory) ? raw.inventory.map(item => { const cls = classifyProductIdentity(item); const hasExplicitCat = Boolean(item?.category && !/^(other|unclassified \/ needs review)$/i.test(String(item.category).trim())); const hasExplicitDom = Boolean(["hair", "skin", "body"].includes(String(item?.domain || "").trim())); const stRaw = String(item?.stockStatus || "in_stock").toLowerCase(); const stockStatus = ["in_stock", "low", "empty"].includes(stRaw) ? stRaw : "in_stock"; return { ...item, stockStatus, domain: hasExplicitDom ? item.domain : cls.domain, category: hasExplicitCat ? item.category : cls.category, verifiedRole: cls.verifiedRole, productFunction: cls.productFunction, roleVerified: cls.roleVerified, entryMethods: Array.isArray(item.entryMethods) ? item.entryMethods : (item.entryMethod ? [item.entryMethod] : []) }; }) : [],
 weather: { ...base.weather, ...(raw.weather && typeof raw.weather === "object" ? raw.weather : {}) },
 shopRecommendations: Array.isArray(raw.shopRecommendations) ? raw.shopRecommendations : []
 };
 }

 const STORAGE_KEY = "auracare_state_persistent";
 const LEGACY_KEYS = [
 "auracare_blank_state_v213",
 "auracare_blank_state_v212",
 "auracare_blank_state_v210",
 "auracare_blank_state_v29",
 "auracare_blank_state_v28",
 "auracare_blank_state_v27",
 "auracare_blank_state_v26",
 "auracare_blank_state_v25",
 "auracare_blank_state_v24"
 ];

 function hasMeaningfulSavedData(st) {
 if (!st || typeof st !== "object") return false;
 const p = st.profile || {};
 const hasProfile = Boolean(
 p.ageRange || p.city || p.sensitivities || p.hairColorDetail || p.washFreq ||
 p.customOilNotes || p.faceType || p.faceRoutinePref || p.customBodyPowderNotes ||
 (Array.isArray(p.skinTone) && p.skinTone.length) ||
 (Array.isArray(p.envFactors) && p.envFactors.length) ||
 (Array.isArray(p.hairTexture) && p.hairTexture.length) ||
 (Array.isArray(p.hairChemical) && p.hairChemical.length) ||
 (Array.isArray(p.hairIssues) && p.hairIssues.length) ||
 (Array.isArray(p.hairGoals) && p.hairGoals.length) ||
 (Array.isArray(p.protectiveStyles) && p.protectiveStyles.length) ||
 (Array.isArray(p.stylingTools) && p.stylingTools.length) ||
 (Array.isArray(p.faceConcerns) && p.faceConcerns.length) ||
 (Array.isArray(p.bodyConcerns) && p.bodyConcerns.length) ||
 (Array.isArray(p.bodyCleansePref) && p.bodyCleansePref.length) ||
 (Array.isArray(p.bodyMoisturePref) && p.bodyMoisturePref.length) ||
 (Array.isArray(p.scentFamilies) && p.scentFamilies.length) ||
 (Array.isArray(p.scentNotes) && p.scentNotes.length) ||
 (Array.isArray(p.scentOccasions) && p.scentOccasions.length) ||
 Boolean(p.scentIntensity || p.scentLikes || p.scentAvoid || (p.scentDerived && p.scentDerived.fragranceCount > 0)) ||
 (Array.isArray(p.proPrefs) && p.proPrefs.length)
 );
 const hasInv = Array.isArray(st.inventory) && st.inventory.length > 0;
 const hasCheckIn = Boolean(st.lastCheckIn);
 const hasRoutine = Boolean(st.lastAIRoutine);
 const hasShop = Array.isArray(st.shopRecommendations) && st.shopRecommendations.length > 0;
 return hasProfile || hasInv || hasCheckIn || hasRoutine || hasShop;
 }

 function loadInitialState() {
 const allKeys = [STORAGE_KEY, ...LEGACY_KEYS];
 for (const k of allKeys) {
 try {
 const raw = localStorage.getItem(k);
 if (raw) {
 const parsed = normalizeState(JSON.parse(raw));
 if (hasMeaningfulSavedData(parsed) || k === STORAGE_KEY) {
 return parsed;
 }
 }
 } catch (_) {}
 }
 try {
 if (window.name) {
 const parsedWin = normalizeState(JSON.parse(window.name));
 if (hasMeaningfulSavedData(parsedWin)) return parsedWin;
 }
 } catch (_) {}
 return createBlankState();
 }

 let state = loadInitialState();
 let pendingCheckinImage = null;
 let currentStashFilter = "all";
 let editingStashId = null;
 let updatingStashId = null;

 function saveState() {
 state = normalizeState(state);
 const serialized = JSON.stringify(state);
 try {
 localStorage.setItem(STORAGE_KEY, serialized);
 } catch (_) {}
 try {
 window.name = serialized;
 } catch (_) {}
 }

 function wipeAllToBlank() {
 if (!confirm("Wipe all profile selections, owned products, and saved results back to completely blank?")) return;
 try {
 [STORAGE_KEY, ...LEGACY_KEYS].forEach(k => localStorage.removeItem(k));
 } catch (_) {}
 try { window.name = ""; } catch (_) {}
 state = createBlankState();
 pendingCheckinImage = null;
 if (typeof clientApiCache !== "undefined") clientApiCache.clear();
 const ci = document.getElementById("checkinInput"); if (ci) ci.value = "";
 clearCheckinPhoto();
 ["checkinSavedBanner", "scanStatusMsg", "shopStatusMsg", "aiStatusMsg"].forEach(id => {
   const el = document.getElementById(id);
   if (el) el.classList.add("hidden");
 });
 document.getElementById("aiResultContainer").innerHTML = "";
 document.getElementById("shopResultsList").innerHTML = "";
 init();
 }

 
    function filterProGuideSections(section) {
      const val = section || "all";
      document.querySelectorAll("#profile-subview-prostyle [data-pro-section]").forEach((el) => {
        const sec = el.getAttribute("data-pro-section");
        el.classList.toggle("hidden", val !== "all" && sec !== val);
      });
    }

    function setProfileSubTab(sub) {
      const target = sub === "prostyle" ? "prostyle" : "builder";
      const bView = document.getElementById("profile-subview-builder");
      const pView = document.getElementById("profile-subview-prostyle");
      const bBtn = document.getElementById("subtab-builder");
      const pBtn = document.getElementById("subtab-prostyle");
      const pms = document.getElementById("profileModeSelect");
      if (pms) pms.value = target;
      if (bView && pView) {
        bView.classList.toggle("hidden", target !== "builder");
        pView.classList.toggle("hidden", target !== "prostyle");
      }
      if (bBtn && pBtn) {
        bBtn.className = target === "builder"
          ? "py-1.5 rounded-xl bg-[#12100E] text-white"
          : "py-1.5 rounded-xl bg-[#FAF6F0] border border-[#DCD4C8] text-[#594E47]";
        pBtn.className = target === "prostyle"
          ? "py-1.5 rounded-xl bg-[#12100E] text-white"
          : "py-1.5 rounded-xl bg-[#FAF6F0] border border-[#DCD4C8] text-[#594E47]";
      }
      if (target === "prostyle" && typeof filterProGuideSections === "function") {
        const pgSel = document.getElementById("proGuideFilterSelect");
        if (pgSel) pgSel.value = "all";
        filterProGuideSections("all");
      }
    }

 function switchTab(tab) {
 try { persistTextFields(); } catch (_) {}
 if (tab === "checkin" && typeof populateCheckinDropdowns === "function") populateCheckinDropdowns();
 if (tab === "routines") {
   const resBox = document.getElementById("aiResultContainer");
   if (resBox && !resBox.innerHTML.trim()) {
     const rds = document.getElementById("routineDomainSelect"); if (rds) rds.value = state.activeRoutineSubTab;
      renderAIRoutine(state.lastAIRoutine || buildConcernRoutinePlan());
   }
 }
 ["checkin", "routines", "stash", "shop", "profile"].forEach(t => {
 const el = document.getElementById(`tab-${t}`);
 if (el) el.classList.toggle("hidden", t !== tab);
 const nav = document.getElementById(`nav-${t}`);
 if (nav) {
 if (t === tab) {
 nav.classList.add("nav-active");
 nav.classList.remove("text-[#9E9389]", "text-[#726862]");
 } else {
 nav.classList.remove("nav-active");
 nav.classList.add("text-[#9E9389]");
 }
 }
 });
 if (typeof window !== "undefined" && window.scrollTo) window.scrollTo({ top: 0, behavior: "smooth" });
 }

 function toggleEnergyMode() {
 state.lowEnergyMode = !state.lowEnergyMode;
 saveState();
 renderEnergyButton();
 if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
 }

 function renderEnergyButton() {
 const btn = document.getElementById("energyToggleBtn");
 document.getElementById("energyIcon").textContent = state.lowEnergyMode ? "🌱" : "🔋";
 document.getElementById("energyLabel").textContent = state.lowEnergyMode ? "Short" : "Full";
 btn.classList.toggle("bg-emerald-50", state.lowEnergyMode);
 }

 function toggleSingleOption(field, value) {
 persistTextFields();
 state.profile[field] = state.profile[field] === value ? "" : value;
 saveState();
 renderAllProfileChips();
 renderProfileSummary();
 }

 function toggleMultiOption(field, value) {
 persistTextFields();
 if (!Array.isArray(state.profile[field])) state.profile[field] = [];
 const idx = state.profile[field].indexOf(value);
 if (idx >= 0) state.profile[field].splice(idx, 1);
 else state.profile[field].push(value);
 saveState();
 renderAllProfileChips();
 renderProfileSummary();
 }

 function updateScentField(field, value) {
   if (field === "scentBudget") state.profile.scentBudget = Math.max(1, Number(value) || 30);
   else state.profile[field] = value;
   saveState();
   renderScentProfileSummary();
 }
 function renderScentProfileSummary() {
   const box = document.getElementById("scentProfileSummary");
   if (!box) return;
   const p = state.profile || {};
   const families = p.scentFamilies || [], notes = p.scentNotes || [], occasions = p.scentOccasions || [];
   const parts = [];
   if (families.length) parts.push(`Your selections: ${families.join(" + ")}`);
   if (notes.length) parts.push(`Notes you selected: ${notes.join(", ")}`);
   if (p.scentIntensity) parts.push(p.scentIntensity);
   if (occasions.length) parts.push(`Wear: ${occasions.join(", ")}`);
   if (p.scentLikes) parts.push(`Likes: ${p.scentLikes}`);
   if (p.scentAvoid) parts.push(`Avoid: ${p.scentAvoid}`);
   const derived = p.scentDerived && typeof p.scentDerived === "object" ? p.scentDerived : null;
   const derivedParts = derived ? [...(derived.families || []), ...(derived.notes || []).map(n => `Note: ${n}`)] : [];
   const derivedHtml = derived && Number(derived.fragranceCount) > 0
     ? `<div class="mt-2 pt-2 border-t border-[#E2DBD0]"><strong class="block text-[10px] uppercase tracking-wide text-[#8E5D14] mb-1">Learned from ${Number(derived.fragranceCount)} fragrance${Number(derived.fragranceCount) === 1 ? "" : "s"} in My Stash</strong>${derivedParts.length ? derivedParts.map(x => escapeAttr(x)).join(" · ") : "Not enough reliable scent-note information yet. Add product details or use Lookup."}<div class="mt-1 text-[10px] text-[#726862]">${escapeAttr(derived.summary || "Based on identifiable fragrance details. Uncertain matches are not treated as preferences.")}</div></div>`
     : `<div class="mt-2 pt-2 border-t border-[#E2DBD0] text-[10px] text-[#726862]">Add items under Body → Perfume / Scents in My Stash. AuraCare will infer scent patterns from identifiable fragrances; it won't treat unknown notes as facts.</div>`;
   box.innerHTML = `<strong class="block text-[10px] uppercase tracking-wide text-[#8E5D14] mb-1">Your evolving scent profile</strong>${parts.length ? parts.map(x => escapeAttr(x)).join(" · ") : "No manual scent preferences selected yet."}${derivedHtml}<div class="mt-2 font-semibold">Fragrance budget: up to $${Number(p.scentBudget || 30)} per item</div>`;
 }

 function selectPriceOption(label) {
 persistTextFields();
 const num = Number(label.replace(/[^0-9]/g, "")) || 30;
 state.shoppingPrefs.maxPrice = num;
 saveState();
 renderAllProfileChips();
 updateBudgetSetting(num);
 renderProfileSummary();
 }

 function renderChipGroup(containerId, options, currentVal, isMulti, onClickFnName, fieldName) {
 const box = document.getElementById(containerId);
 if (!box) return;
 box.innerHTML = options.map(opt => {
 const active = isMulti ? Array.isArray(currentVal) && currentVal.includes(opt) : currentVal === opt;
 return `<button type="button" onclick="${onClickFnName}('${fieldName}', '${opt.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}')" class="text-[11px] px-2.5 py-1.5 rounded-full border font-semibold transition ${active ? "bg-[#12100E] text-white border-[#12100E]" : "bg-white text-[#594E47] border-[#DCD4C8]"}">${active ? "✓ " : "+ "}${opt}</button>`;
 }).join("");
 }

 function renderAllProfileChips() {
 const p = state.profile;
 renderChipGroup("chips_ageRange", PROFILE_OPTIONS.ageRange, p.ageRange, false, "toggleSingleOption", "ageRange");
 renderChipGroup("chips_skinTone", PROFILE_OPTIONS.skinTone, p.skinTone, true, "toggleMultiOption", "skinTone");
 renderChipGroup("chips_envFactors", PROFILE_OPTIONS.envFactors, p.envFactors, true, "toggleMultiOption", "envFactors");
 renderChipGroup("chips_hairTexture", PROFILE_OPTIONS.hairTexture, p.hairTexture, true, "toggleMultiOption", "hairTexture");
 renderChipGroup("chips_hairChemical", PROFILE_OPTIONS.hairChemical, p.hairChemical, true, "toggleMultiOption", "hairChemical");
 renderChipGroup("chips_hairIssues", PROFILE_OPTIONS.hairIssues, p.hairIssues, true, "toggleMultiOption", "hairIssues");
 renderChipGroup("chips_washFreq", PROFILE_OPTIONS.washFreq, p.washFreq, false, "toggleSingleOption", "washFreq");
 renderChipGroup("chips_hairGoals", PROFILE_OPTIONS.hairGoals, p.hairGoals, true, "toggleMultiOption", "hairGoals");
 renderChipGroup("chips_protectiveStyles", PROFILE_OPTIONS.protectiveStyles, p.protectiveStyles, true, "toggleMultiOption", "protectiveStyles");
 renderChipGroup("chips_stylingTools", PROFILE_OPTIONS.stylingTools, p.stylingTools, true, "toggleMultiOption", "stylingTools");
 renderChipGroup("chips_faceType", PROFILE_OPTIONS.faceType, p.faceType, false, "toggleSingleOption", "faceType");
 renderChipGroup("chips_faceConcerns", PROFILE_OPTIONS.faceConcerns, p.faceConcerns, true, "toggleMultiOption", "faceConcerns");
 renderChipGroup("chips_faceRoutinePref", PROFILE_OPTIONS.faceRoutinePref, p.faceRoutinePref, false, "toggleSingleOption", "faceRoutinePref");
 renderChipGroup("chips_bodyConcerns", PROFILE_OPTIONS.bodyConcerns, p.bodyConcerns, true, "toggleMultiOption", "bodyConcerns");
 renderChipGroup("chips_bodyCleansePref", PROFILE_OPTIONS.bodyCleansePref, p.bodyCleansePref, true, "toggleMultiOption", "bodyCleansePref");
 renderChipGroup("chips_bodyMoisturePref", PROFILE_OPTIONS.bodyMoisturePref, p.bodyMoisturePref, true, "toggleMultiOption", "bodyMoisturePref");
 renderChipGroup("chips_scentFamilies", PROFILE_OPTIONS.scentFamilies, p.scentFamilies, true, "toggleMultiOption", "scentFamilies");
 renderChipGroup("chips_scentNotes", PROFILE_OPTIONS.scentNotes, p.scentNotes, true, "toggleMultiOption", "scentNotes");
 renderChipGroup("chips_scentOccasions", PROFILE_OPTIONS.scentOccasions, p.scentOccasions, true, "toggleMultiOption", "scentOccasions");
 renderScentProfileSummary();

 const storeBox = document.getElementById("chips_stores");
 storeBox.innerHTML = ALL_STORES.map(store => {
 const active = (state.shoppingPrefs.stores || []).includes(store);
 return `<button type="button" onclick="toggleStorePref('${encodeURIComponent(store)}')" class="text-[11px] px-2.5 py-1.5 rounded-full border font-semibold transition ${active ? "bg-[#12100E] text-white border-[#12100E]" : "bg-white text-[#594E47] border-[#DCD4C8]"}">${active ? "✓ " : "+ "}${store}</button>`;
 }).join("");

 renderChipGroup("chips_proPrefs", PROFILE_OPTIONS.proPrefs, p.proPrefs, true, "toggleMultiOption", "proPrefs");
 }

 
    function populateCheckinDropdowns() {
      const hSel = document.getElementById("hairStateSelect");
      if (hSel && typeof HAIR_PROTECTIVE_MODES !== "undefined") {
        hSel.innerHTML = HAIR_PROTECTIVE_MODES.map(m => `<option value="${escapeAttr(m)}">${escapeAttr(m)}</option>`).join("");
        hSel.value = state.currentHairState || HAIR_PROTECTIVE_MODES[0] || "";
      }
      const tSel = document.getElementById("primaryTriggerSelect");
      if (tSel && typeof TRIGGER_FACTORS !== "undefined") {
        tSel.innerHTML = `<option value="">Select a symptom or trigger to toggle...</option>` +
          TRIGGER_FACTORS.map(t => `<option value="${escapeAttr(t.label)}">${escapeAttr(t.label)}</option>`).join("");
      }
    }

    function updateHairStateFromSelect(val) {
      if (!val) return;
      setHairState(encodeURIComponent(val));
    }

    function toggleTriggerFromSelect(val) {
      if (!val) return;
      toggleTrigger(encodeURIComponent(val));
      const tSel = document.getElementById("primaryTriggerSelect");
      if (tSel) tSel.value = "";
    }

    function setHairState(modeLabel) {
 try { modeLabel = decodeURIComponent(modeLabel); } catch (_) {}
 state.currentHairState = modeLabel;
 saveState();
 populateCheckinDropdowns();
      renderHairModeChips(); const hs = document.getElementById("hairStateSelect"); if (hs && state.currentHairState) hs.value = state.currentHairState;
  if (typeof renderTriggers === "function") renderTriggers();
 }

 function renderHairModeChips() {
 const box = document.getElementById("hairModeChipsBox");
 box.innerHTML = HAIR_PROTECTIVE_MODES.map(m => {
 const active = state.currentHairState === m;
 return `<button type="button" onclick="setHairState('${encodeURIComponent(m)}')" class="text-[11px] px-2.5 py-1 rounded-full border font-semibold ${active ? "bg-[#B87D24] text-white border-[#B87D24]" : "bg-white text-[#594E47] border-[#DCD4C8]"}">${active ? "✓ " : ""}${m}</button>`;
 }).join("");
 }

 function updateStylingMethod(val) {
 state.selectedStylingMethod = val;
 saveState();
  if (typeof renderTriggers === "function") renderTriggers();
 }

 function setBuilderStep(step) {
 persistTextFields();
 state.currentStep = step;
 saveState();
 const stepLabels = { 1: "1. Basics", 2: "2. Hair", 3: "3. Face", 4: "4. Body", 5: "5. Shop" };
 for (let i = 1; i <= 5; i++) {
 const stepPane = document.getElementById(`step-${i}`);
 if (stepPane) stepPane.classList.toggle("hidden", i !== step);
 const pill = document.getElementById(`stp-${i}`);
 if (pill) {
 if (stepLabels[i]) pill.textContent = stepLabels[i];
 pill.className = i === step
 ? "py-1.5 px-1 rounded-lg bg-[#D49B38] text-[#12100E] font-bold text-center truncate"
 : "py-1.5 px-1 rounded-lg bg-[#241F1B] border border-[#3A332D] text-[#E6DDD2] font-semibold text-center truncate";
 }
 }
 document.getElementById("stepNumLabel").textContent = step; const bss = document.getElementById("builderStepSelect"); if (bss) bss.value = String(step);
 document.getElementById("builderProgressBar").style.width = `${step * 20}%`;
 const builderTop = document.getElementById("profile-subview-builder");
 if (builderTop && builderTop.scrollIntoView && !builderTop.classList.contains("hidden")) {
   builderTop.scrollIntoView({ behavior: "smooth", block: "nearest" });
 }
 }

 function syncInputsFromState() {
 const p = state.profile;
 document.getElementById("q_city").value = p.city || "";
 document.getElementById("q_sensitivities").value = p.sensitivities || "";
 document.getElementById("q_hairColorDetail").value = p.hairColorDetail || "";
 document.getElementById("q_customOilNotes").value = p.customOilNotes || "";
 document.getElementById("q_customBodyPowderNotes").value = p.customBodyPowderNotes || "";
 document.getElementById("q_scentLikes").value = p.scentLikes || "";
 document.getElementById("q_scentAvoid").value = p.scentAvoid || "";
 document.getElementById("scentIntensitySelect").value = p.scentIntensity || "";
 document.getElementById("scentBudgetSelect").value = String(p.scentBudget || 30);
 document.getElementById("q_extraStores").value = state.shoppingPrefs.extraStores || "";
 document.getElementById("stylingMethodSelect").value = state.selectedStylingMethod || "None / Air Dry / Protective Set";
 }

 function persistTextFields() {
 const prevCity = state.profile.city || "";
 const nextCity = document.getElementById("q_city").value.trim();
 if (nextCity !== prevCity) {
 state.profile.lat = null;
 state.profile.lon = null;
 }
 state.profile.city = nextCity;
 state.profile.sensitivities = document.getElementById("q_sensitivities").value.trim();
 state.profile.hairColorDetail = document.getElementById("q_hairColorDetail").value.trim();
 state.profile.customOilNotes = document.getElementById("q_customOilNotes").value.trim();
 state.profile.customBodyPowderNotes = document.getElementById("q_customBodyPowderNotes").value.trim();
 state.profile.scentLikes = document.getElementById("q_scentLikes").value.trim();
 state.profile.scentAvoid = document.getElementById("q_scentAvoid").value.trim();
 state.shoppingPrefs.extraStores = document.getElementById("q_extraStores").value.trim();
  const ciEl = document.getElementById("checkinInput"); if (ciEl) state.draftCheckInNote = ciEl.value.trim();
 saveState();
 renderProfileSummary();
 }

 function saveProfileNow(goToCheckin) {
 persistTextFields();
 const banner = document.getElementById("profileSavedBanner");
 banner.classList.remove("hidden");
 setTimeout(() => {
 banner.classList.add("hidden");
 if (goToCheckin) switchTab("checkin");
 }, 600);
 }

 function getEffectiveStores() {
 const base = [...(state.shoppingPrefs.stores || [])];
 if (state.shoppingPrefs.extraStores) {
 state.shoppingPrefs.extraStores.split(",").map(s => s.trim()).filter(Boolean).forEach(s => {
 if (!base.includes(s)) base.push(s);
 });
 }
 return base;
 }

 async function completeProfileSetup() {
 persistTextFields();
 if (state.profile.city && (state.profile.lat === null || state.profile.lon === null)) {
 await geocodeCity(state.profile.city);
 } else if (state.profile.lat !== null && state.profile.lon !== null) {
 await fetchLocalClimate();
 }
 saveProfileNow(true);
 }

 function renderProfileSummary() {
 const p = state.profile;
 const storesList = getEffectiveStores();
 const entries = [
 ["Basics", [p.ageRange, ...(p.skinTone || []), p.city].filter(Boolean).join(" • ")],
 ["Environment", [...(p.envFactors || []), p.sensitivities].filter(Boolean).join(" • ")],
 ["Hair", [...(p.hairTexture || []), ...(p.hairChemical || []), p.hairColorDetail, p.washFreq && `Wash: ${p.washFreq}`].filter(Boolean).join(" • ")],
 ["Hair Concerns & Goals", [...(p.hairIssues || []), ...(p.hairGoals || [])].filter(Boolean).join(" • ")],
 ["Wigs, Braids & Styling", [...(p.protectiveStyles || []), ...(p.stylingTools || []), p.customOilNotes].filter(Boolean).join(" • ")],
 ["Face", [p.faceType, ...(p.faceConcerns || []), p.faceRoutinePref].filter(Boolean).join(" • ")],
 ["Body & Powder", [...(p.bodyConcerns || []), ...(p.bodyCleansePref || []), ...(p.bodyMoisturePref || []), p.customBodyPowderNotes].filter(Boolean).join(" • ")],
 ["Fragrance Profile", [...(p.scentFamilies || []), ...(p.scentNotes || []), p.scentIntensity, p.scentBudget && `Cap: $${p.scentBudget}`].filter(Boolean).join(" • ")],
 ["Shopping", `${storesList.length ? storesList.join(", ") : "Any store"} • price is flexible`],
 ["Pro Care", (p.proPrefs || []).join(" • ")]
 ].filter(([, v]) => v);

 const pill = document.getElementById("profileStatusPill");
 if (entries.length) {
 pill.textContent = "Profile Saved";
 pill.className = "text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900";
 document.getElementById("profileSummaryCard").classList.remove("hidden");
 document.getElementById("profileSummaryBody").innerHTML = entries.map(([k, v]) => `<div><strong>${escapeAttr(k)}:</strong> ${escapeAttr(v)}</div>`).join("");
 } else {
 pill.textContent = "Blank Profile";
 pill.className = "text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900";
 document.getElementById("profileSummaryCard").classList.add("hidden");
 }
 }

 const US_STATE_ABBR = { AL:"Alabama",AK:"Alaska",AZ:"Arizona",AR:"Arkansas",CA:"California",CO:"Colorado",CT:"Connecticut",DE:"Delaware",FL:"Florida",GA:"Georgia",HI:"Hawaii",ID:"Idaho",IL:"Illinois",IN:"Indiana",IA:"Iowa",KS:"Kansas",KY:"Kentucky",LA:"Louisiana",ME:"Maine",MD:"Maryland",MA:"Massachusetts",MI:"Michigan",MN:"Minnesota",MS:"Mississippi",MO:"Missouri",MT:"Montana",NE:"Nebraska",NV:"Nevada",NH:"New Hampshire",NJ:"New Jersey",NM:"New Mexico",NY:"New York",NC:"North Carolina",ND:"North Dakota",OH:"Ohio",OK:"Oklahoma",OR:"Oregon",PA:"Pennsylvania",RI:"Rhode Island",SC:"South Carolina",SD:"South Dakota",TN:"Tennessee",TX:"Texas",UT:"Utah",VT:"Vermont",VA:"Virginia",WA:"Washington",WV:"West Virginia",WI:"Wisconsin",WY:"Wyoming",DC:"District of Columbia" };
 async function geocodeCity(cityName) {
 try {
 const parts = String(cityName || "").split(",").map(s => s.trim()).filter(Boolean);
 const baseCity = parts[0] || String(cityName || "").trim();
 const regionHintRaw = (parts[1] || "").toUpperCase();
 const regionFull = US_STATE_ABBR[regionHintRaw] || (parts[1] || "");
 const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(baseCity)}&count=8&language=en&format=json`);
 const data = await res.json();
 const results = Array.isArray(data.results) ? data.results : [];
 const loc = (regionFull
   ? results.find(r => String(r.admin1 || "").toLowerCase() === regionFull.toLowerCase() || String(r.country_code || "").toLowerCase() === regionFull.toLowerCase())
   : null) || results[0];
 if (loc) {
 state.profile.lat = loc.latitude;
 state.profile.lon = loc.longitude;
 state.profile.city = [loc.name, loc.admin1, loc.country_code].filter(Boolean).join(", ");
 document.getElementById("q_city").value = state.profile.city;
 saveState();
 renderProfileSummary();
 await fetchLocalClimate();
 }
 } catch (e) {}
 }

 function useGPSForProfile() {
 persistTextFields();
 if (!navigator.geolocation) return alert("Geolocation not supported.");
 navigator.geolocation.getCurrentPosition(async (pos) => {
 state.profile.lat = pos.coords.latitude;
 state.profile.lon = pos.coords.longitude;
 state.profile.city = `${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)}`;
 document.getElementById("q_city").value = state.profile.city;
 saveState();
 renderProfileSummary();
 fetchLocalClimate();
 }, () => alert("Location permission denied."));
 }

 function describeWeatherCode(code) {
 const c = Number(code);
 if (c === 0) return "Clear";
 if (c === 1) return "Mainly Clear";
 if (c === 2) return "Partly Cloudy";
 if (c === 3) return "Overcast";
 if (c === 45 || c === 48) return "Fog";
 if (c >= 51 && c <= 57) return "Drizzle";
 if (c >= 61 && c <= 67) return "Rain";
 if (c >= 71 && c <= 77) return "Snow";
 if (c >= 80 && c <= 82) return "Rain Showers";
 if (c >= 85 && c <= 86) return "Snow Showers";
 if (c >= 95) return "Thunderstorm";
 return "Current Conditions";
 }

 function renderWeatherUI(wObj, labelCity) {
 if (!wObj || wObj.tempF == null) return;
 const condStr = wObj.condition || describeWeatherCode(wObj.weatherCode);
 const feelsStr = wObj.feelsLikeF != null ? `${wObj.feelsLikeF}°F` : "--";
 const dewStr = wObj.dewPointF != null ? `${wObj.dewPointF}°F` : "--";
 const humStr = wObj.humidity != null ? `${wObj.humidity}%` : "--";
 const uvStr = wObj.uv != null ? wObj.uv : "--";
 const aqiStr = wObj.aqi != null ? wObj.aqi : "--";

 document.getElementById("wTemp").textContent = `${wObj.tempF}°F`;
 document.getElementById("wHumidity").textContent = humStr;
 document.getElementById("wUV").textContent = uvStr;
 document.getElementById("wAQI").textContent = aqiStr;
 const condEl = document.getElementById("wCondition");
 if (condEl) condEl.textContent = condStr;
 const fdEl = document.getElementById("wFeelsDew");
 if (fdEl) fdEl.textContent = `Feels ${feelsStr} • Dew ${dewStr}`;
 if (labelCity) {
 document.getElementById("climateSummaryBar").textContent = `${labelCity} • ${wObj.tempF}°F ${condStr} • ${humStr} Hum • AQI ${aqiStr}`;
 }
 }

 async function fetchLocalClimate() {
 const { lat, lon, city } = state.profile;
 if (city) {
 document.getElementById("locationHeading").textContent = city;
 }
 if (state.weather && state.weather.tempF != null) {
 renderWeatherUI(state.weather, city);
 }
 if (!city && (lat === null || lon === null)) {
 document.getElementById("locationHeading").textContent = "No Location Set";
 document.getElementById("climateSummaryBar").textContent = "Set location in Profile Builder for weather & AQI";
 return;
 }
 if ((lat === null || lon === null) && city) {
 await geocodeCity(city);
 return;
 }
 const activeCity = state.profile.city || "Local Climate";
 document.getElementById("locationHeading").textContent = activeCity;
 try {
 const wUrl = `https://api.open-meteo.com/v1/forecast?latitude=${state.profile.lat}&longitude=${state.profile.lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,uv_index,weather_code&temperature_unit=fahrenheit`;
 const aUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${state.profile.lat}&longitude=${state.profile.lon}&current=us_aqi`;
 const [wRes, aRes] = await Promise.all([fetch(wUrl), fetch(aUrl)]);
 if (!wRes.ok) throw new Error(`Weather API error (${wRes.status})`);
 const wData = await wRes.json();
 const aData = aRes.ok ? await aRes.json().catch(() => ({})) : {};
 if (!wData.current || wData.current.temperature_2m == null) throw new Error("Missing current weather payload");

 const temp = Math.round(Number(wData.current.temperature_2m));
 const feels = Math.round(Number(wData.current.apparent_temperature ?? temp));
 const hum = Math.round(Number(wData.current.relative_humidity_2m ?? 0));
 const dew = Math.round(Number(wData.current.dew_point_2m ?? 0));
 const uv = Number(wData.current.uv_index ?? 0).toFixed(1);
 const weatherCode = wData.current.weather_code ?? 0;
 const condition = describeWeatherCode(weatherCode);
 const aqi = aData.current?.us_aqi != null ? Math.round(Number(aData.current.us_aqi)) : null;

 state.weather = { tempF: temp, feelsLikeF: feels, humidity: hum, dewPointF: dew, uv, weatherCode, condition, aqi };
 saveState();

 renderWeatherUI(state.weather, activeCity);
 document.getElementById("climateAdviceText").textContent =
 `${condition} at ${temp}°F (feels like ${feels}°F), dew point ${dew}°F, ${hum}% humidity, UV ${uv}, and US AQI ${aqi}. Low dew points increase moisture loss from hair, face, and body skin; higher humidity impacts curl hold and frizz.`;
 } catch (e) {
 document.getElementById("climateAdviceText").textContent = "Unable to load weather/AQI right now.";
 }
 }

    function setCheckinSubView(view) {
      if (view === "routines") {
        switchTab("routines");
      } else {
        switchTab("checkin");
      }
    }

    function saveCheckInSnapshot() {
      persistTextFields();
      const note = String(document.getElementById("checkinInput")?.value || "").trim();
      state.lastCheckIn = {
        savedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        hairState: state.currentHairState,
        stylingMethod: state.selectedStylingMethod,
        triggers: [...(state.activeTriggers || [])],
        note,
        photoAttached: Boolean(typeof pendingCheckinImage !== "undefined" && pendingCheckinImage)
      };
      state.draftCheckInNote = note;
      saveState();
      const banner = document.getElementById("checkinSavedBanner");
      const textEl = document.getElementById("checkinSavedText");
      if (banner && textEl) {
        const hLabel = state.lastCheckIn.hairState || "No hair state"; const sLabel = state.lastCheckIn.stylingMethod || "No styling method"; const trigSummary = state.lastCheckIn.triggers.length ? `${state.lastCheckIn.triggers.length} trigger(s)` : "no triggers"; const photoFlag = state.lastCheckIn.photoAttached ? " • photo attached" : ""; const noteFlag = state.lastCheckIn.note ? " • note saved" : ""; textEl.textContent = `Saved at ${state.lastCheckIn.savedAt}: ${hLabel} • ${sLabel} • ${trigSummary}${photoFlag}${noteFlag}.`;
        banner.classList.remove("hidden");
      }
      if (typeof renderTriggers === "function") renderTriggers();
    }

    function clearCheckinNote() {
      const el = document.getElementById("checkinInput");
      if (el) el.value = "";
      state.draftCheckInNote = "";
      if (state.lastCheckIn) state.lastCheckIn.note = "";
      saveState();
      const sb = document.getElementById("checkinSavedBanner"); if (sb) sb.classList.add("hidden");
      if (typeof renderTriggers === "function") renderTriggers();
    }


    function clearActiveTriggers() {
      state.activeTriggers = [];
      saveState();
      renderTriggers();
    }

 function toggleTrigger(label) {
 try { label = decodeURIComponent(label); } catch (_) {}
 const idx = state.activeTriggers.indexOf(label);
 if (idx >= 0) state.activeTriggers.splice(idx, 1);
 else state.activeTriggers.push(label);
 saveState();
 renderTriggers();
 }

 function renderTriggers() {
  const clrBtn = document.getElementById("clearTriggersBtn"); const cntEl = document.getElementById("activeTriggerCount"); const activeLen = Array.isArray(state.activeTriggers) ? state.activeTriggers.length : 0; if (cntEl) cntEl.textContent = String(activeLen); if (clrBtn) clrBtn.classList.toggle("hidden", activeLen === 0);
  const box = document.getElementById("triggerChipsBox");
  if (box) box.innerHTML = TRIGGER_FACTORS.map(t => {
 const active = state.activeTriggers.includes(t.label);
 return `<button type="button" onclick="toggleTrigger('${encodeURIComponent(t.label)}')" class="text-[11px] px-2.5 py-1 rounded-full border font-semibold ${active ? "bg-[#12100E] text-white border-[#12100E]" : "bg-white text-[#594E47] border-[#DCD4C8]"}">${active ? "✓ " : "+ "}${t.label}</button>`;
 }).join("");
 const chemBox = document.getElementById("hairChemistryBox"); if (chemBox) chemBox.innerHTML = BLACK_HAIR_CHEMISTRY_RULES.map(c => `<div class="p-3 rounded-xl bg-[#FAF6F0] border border-[#E2DBD0]"><div class="font-bold text-[#8E5D14]">${escapeAttr(c.title)}</div><div class="text-[#594E47] mt-0.5">${escapeAttr(c.note)}</div></div>`).join("");
 const sgBox = document.getElementById("stylingReferenceBox"); if (sgBox) sgBox.innerHTML = STYLING_REFERENCE_GUIDE.map(sg => `<div class="p-3 rounded-xl bg-[#FAF6F0] border border-[#E2DBD0]"><div class="font-bold text-[#12100E]">${escapeAttr(sg.title)}</div><div class="text-[#594E47] mt-0.5">${escapeAttr(sg.note)}</div></div>`).join("");
 const pgBox = document.getElementById("proGuidanceBox"); if (pgBox) pgBox.innerHTML = PRO_CATEGORIES.map(pc => `<div class="p-3 rounded-xl bg-[#FAF6F0] border border-[#E2DBD0] space-y-1.5"><div class="font-bold text-[#8E5D14]">${escapeAttr(pc.provider)}</div><div class="text-[#14110F] font-medium">${escapeAttr(pc.focus)}</div>${pc.prep ? `<div class="text-[11px] text-[#594E47]"><strong>Prep:</strong> ${escapeAttr(pc.prep)}</div>` : ""}${pc.escalate ? `<div class="text-[11px] text-[#8E5D14]"><strong>When to escalate:</strong> ${escapeAttr(pc.escalate)}</div>` : ""}</div>`).join("");
 const rcBox = document.getElementById("rootCauseCardsBox"); if (rcBox) rcBox.innerHTML = TRIGGER_FACTORS.map(t => {
 const active = state.activeTriggers.includes(t.label);
 return `<div class="p-3 rounded-xl bg-[#FAF6F0] border border-[#E2DBD0] flex items-start justify-between gap-2"><div><div class="text-xs font-bold">${escapeAttr(t.label)} <span class="text-[10px] uppercase text-[#726862]">(${escapeAttr(t.domain)})</span></div><div class="text-xs text-[#594E47] mt-0.5">${escapeAttr(t.note)}</div></div><button type="button" onclick="toggleTrigger('${encodeURIComponent(t.label)}')" class="text-[11px] font-semibold px-2.5 py-1.5 rounded-lg border shrink-0 ${active ? "bg-[#12100E] text-white" : "bg-white"}">${active ? "Active" : "Track"}</button></div>`;
 }).join("");
  const ciNoteEl = document.getElementById("checkinInput"); const ciClrBtn = document.getElementById("checkinNoteClearBtn"); const rawNote = String(ciNoteEl?.value || "").trim(); if (ciClrBtn) ciClrBtn.classList.toggle("hidden", !rawNote); const prevEl = document.getElementById("checkinLivePreview"); if (prevEl) { const activeArr = Array.isArray(state.activeTriggers) ? state.activeTriggers : []; const tCount = activeArr.length; const tLabel = tCount === 0 ? "0 triggers" : tCount <= 2 ? `${tCount} trigger(s): ${activeArr.join(", ")}` : `${tCount} triggers (${activeArr.slice(0, 2).join(", ")})`; const hVal = state.currentHairState || "Not set"; const sVal = String(state.selectedStylingMethod || "").trim() || "None / Air Dry / Protective Set"; const noteVal = rawNote || String(state.lastCheckIn?.note || "").trim(); const sTag = /iron|wand|hot rollers|heated/i.test(sVal) ? " [Heat]" : /roller|rod|curl/i.test(sVal) ? " [Set/Roller]" : " [Set/Air]"; const hasPhoto = typeof pendingCheckinImage !== "undefined" && Boolean(pendingCheckinImage); const photoStr = hasPhoto ? " • Photo attached" : ""; const noteStr = noteVal ? ` • Note: ${noteVal.slice(0, 36)}${noteVal.length > 36 ? "…" : " (full)"}` : ""; const photoBadge = state.lastCheckIn?.photoAttached && !hasPhoto ? " • Saved w/ photo" : ""; const savedStr = state.lastCheckIn?.savedAt ? ` • Saved ${state.lastCheckIn.savedAt}${photoBadge}` : ""; prevEl.textContent = `${hVal} • ${sVal}${sTag} • ${tLabel}${photoStr}${noteStr}${savedStr}`; }
 }

 function compressImageToDataURL(file, maxDim = 768) {
 return new Promise((resolve, reject) => {
 const reader = new FileReader();
 reader.onerror = () => reject(new Error("Could not read selected image file."));
 reader.onload = (e) => {
 const img = new Image();
 img.onerror = () => reject(new Error("Unsupported or unreadable image format."));
 img.onload = () => {
 const canvas = document.createElement("canvas");
 let { width, height } = img;
 if (width > height && width > maxDim) {
 height = Math.round((height * maxDim) / width);
 width = maxDim;
 } else if (height > maxDim) {
 width = Math.round((width * maxDim) / height);
 height = maxDim;
 }
 canvas.width = width;
 canvas.height = height;
 canvas.getContext("2d").drawImage(img, 0, 0, width, height);
 resolve(canvas.toDataURL("image/jpeg", 0.85));
 };
 img.src = e.target.result;
 };
 reader.readAsDataURL(file);
 });
 }

 async function handleCheckinPhoto(e) {
 const file = e.target.files?.[0];
 if (!file) return;
 try {
 pendingCheckinImage = await compressImageToDataURL(file, 640);
 document.getElementById("checkinPhotoPreview").src = pendingCheckinImage;
 document.getElementById("checkinPhotoPreviewBox").classList.remove("hidden");
 document.getElementById("clearPhotoBtn").classList.remove("hidden");
  if (typeof renderTriggers === "function") renderTriggers();
 } catch (err) {
 const status = document.getElementById("aiStatusMsg");
 if (status) {
 status.textContent = err.message || "Could not load that check-in photo.";
 status.classList.remove("hidden");
 }
 e.target.value = "";
 }
 }

 function clearCheckinPhoto() {
 pendingCheckinImage = null;
  if (state.lastCheckIn) state.lastCheckIn.photoAttached = false;
 document.getElementById("checkinPhotoInput").value = "";
 document.getElementById("checkinPhotoPreviewBox").classList.add("hidden");
 document.getElementById("clearPhotoBtn").classList.add("hidden");
  const sb = document.getElementById("checkinSavedBanner"); if (sb) sb.classList.add("hidden");
  if (typeof renderTriggers === "function") renderTriggers();
 }

 function compactProfileForApi(prof) {
 if (!prof || typeof prof !== "object") return {};
 const out = {};
 Object.entries(prof).forEach(([k, v]) => {
 if (k === "lat" || k === "lon") return;
 if (Array.isArray(v) && v.length > 0) out[k] = v;
 else if (typeof v === "string" && v.trim() !== "") out[k] = v.trim();
 else if (typeof v === "number" && Number.isFinite(v)) out[k] = v;
 else if (k === "scentDerived" && v && typeof v === "object") out[k] = v;
 });
 return out;
 }

 function compactInventoryForApi(inv) {
 if (!Array.isArray(inv) || !inv.length) return [];
 return inv.slice(0, 50).map(i => ({
 name: String(i.name || "").slice(0, 100),
 category: String(i.category || "").slice(0, 60),
 domain: String(i.domain || "").slice(0, 12),
 brand: String(i.brand || "").slice(0, 60),
 verifiedRole: String(i.verifiedRole || classifyProductIdentity(i).verifiedRole),
 productFunction: String(i.productFunction || classifyProductIdentity(i).productFunction).slice(0, 220),
 roleVerified: Boolean(i.roleVerified ?? classifyProductIdentity(i).roleVerified),
 fullIngredients: String(i.fullIngredients || "").slice(0, 400),
 ingredientsVerified: Boolean(i.ingredientsVerified),
 notes: String(i.notes || "").slice(0, 220),
 stockStatus: i.stockStatus || "in_stock",
 entryMethods: Array.isArray(i.entryMethods) ? i.entryMethods : (i.entryMethod ? [i.entryMethod] : [])
 }));
 }

 function getFragranceInventory() {
   return (state.inventory || []).filter(item => {
     const category = String(item.category || "").toLowerCase();
     const name = `${item.name || ""} ${item.brand || ""}`.toLowerCase();
     return category.includes("perfume") || category.includes("scents") || /\b(eau de parfum|eau de toilette|parfum|cologne|body mist|fragrance oil|perfume)\b/i.test(name);
   }).slice(0, 30).map(item => ({
     name: String(item.name || "").slice(0, 120),
     brand: String(item.brand || "").slice(0, 80),
     category: String(item.category || "Perfume / Scents").slice(0, 60),
     notes: String(item.notes || "").slice(0, 300)
   }));
 }

 let scentProfileRefreshInProgress = false;
 async function refreshScentProfileFromStash(force = false) {
   if (scentProfileRefreshInProgress) return;
   const fragrances = getFragranceInventory();
   const fingerprint = JSON.stringify(fragrances.map(x => [x.name, x.brand, x.notes]));
   if (!fragrances.length) {
     state.profile.scentDerived = null;
     state.profile.scentInventoryFingerprint = fingerprint;
     saveState();
     renderScentProfileSummary();
     return;
   }
   if (!force && fingerprint === (state.profile.scentInventoryFingerprint || "")) return;
   scentProfileRefreshInProgress = true;
   const summary = document.getElementById("scentProfileSummary");
   if (summary) summary.insertAdjacentHTML("beforeend", `<div id="scentProfileBuildStatus" class="mt-2 text-[10px] text-[#8E5D14]">Learning your scent preferences from My Stash…</div>`);
   try {
     const res = await fetch("/api/analyze", {
       method: "POST", headers: { "Content-Type": "application/json" },
       body: JSON.stringify({ mode: "scent_profile_from_stash", fragrances })
     });
     const data = await res.json().catch(() => ({}));
     if (!res.ok) throw new Error(data.error || `Profile analysis returned ${res.status}.`);
     const result = data.result || {};
     state.profile.scentDerived = {
       families: Array.isArray(result.families) ? result.families.slice(0, 8) : [],
       notes: Array.isArray(result.notes) ? result.notes.slice(0, 12) : [],
       summary: String(result.summary || "").slice(0, 400),
       fragranceCount: fragrances.length,
       analyzedAt: new Date().toISOString()
     };
     state.profile.scentInventoryFingerprint = fingerprint;
     saveState();
     renderScentProfileSummary();
   } catch (err) {
     const status = document.getElementById("scentProfileBuildStatus");
     if (status) status.textContent = `Couldn't refresh from Stash: ${err.message || "Try again when connected."}`;
   } finally {
     scentProfileRefreshInProgress = false;
     const latestFingerprint = JSON.stringify(getFragranceInventory().map(x => [x.name, x.brand, x.notes]));
     if (latestFingerprint !== fingerprint) void refreshScentProfileFromStash(true);
   }
 }

 const clientApiCache = new Map();

 function getCheckinContext() {
 const typedNote = document.getElementById("checkinInput")?.value?.trim() || "";
 const savedNote = state.lastCheckIn?.note || "";
 const liveTriggers = Array.isArray(state.activeTriggers) ? state.activeTriggers : [];
 const triggers = liveTriggers.length
   ? [...new Set(liveTriggers)]
   : (state.lastCheckIn ? [] : []);
 return {
    note: typedNote || String(state.draftCheckInNote || "").trim() || savedNote,
   triggers,
   hairState: state.currentHairState || state.lastCheckIn?.hairState || "",
   stylingMethod: state.selectedStylingMethod || state.lastCheckIn?.stylingMethod || ""
 };
 }

 async function generateAIRoutine() {
 persistTextFields();
 const btn = document.getElementById("generateRoutineBtn");
 const status = document.getElementById("aiStatusMsg");
 const checkinContext = getCheckinContext();
 const description = checkinContext.note;

 const payload = {
 mode: "routine",
 description: description.slice(0, 600),
 checkInNote: description.slice(0, 600),
 checkInTriggers: checkinContext.triggers.slice(0, 10),
 lastCheckIn: state.lastCheckIn || null,
 currentHairState: checkinContext.hairState,
 selectedStylingMethod: checkinContext.stylingMethod,
 activeTriggers: checkinContext.triggers.slice(0, 10),
 imageBase64: pendingCheckinImage,
 profile: compactProfileForApi(state.profile),
 weather: state.weather && state.weather.tempF != null ? {
 tempF: state.weather.tempF,
 humidity: state.weather.humidity,
 aqi: state.weather.aqi
 } : {},
 inventory: compactInventoryForApi(state.inventory),
 lowEnergyMode: state.lowEnergyMode,
 shoppingPrefs: {
 stores: getEffectiveStores().slice(0, 5)
 }
 };

 const cacheKey = JSON.stringify(payload);
 if (!pendingCheckinImage && clientApiCache.has(cacheKey)) {
 const cachedRes = clientApiCache.get(cacheKey);
 state.lastAIRoutine = cachedRes;
 saveState();
 renderAIRoutine(cachedRes);
 setCheckinSubView("routines");
 status.classList.add("hidden");
 return;
 }

 btn.disabled = true;
 btn.textContent = "Generating routines...";
 status.textContent = "Analyzing profile, hair state, stash & weather/AQI...";
 status.classList.remove("hidden");

 try {
 const resp = await fetch("/api/analyze", {
 method: "POST",
 headers: { "Content-Type": "application/json" },
 body: JSON.stringify(payload)
 });
 const data = await resp.json().catch(() => ({}));
 if (!resp.ok || !data.result) throw new Error(data.error || `HTTP ${resp.status} — missing routine result`);
 if (!pendingCheckinImage) clientApiCache.set(cacheKey, data.result);
 state.lastAIRoutine = data.result;
 saveState();
 renderAIRoutine(data.result);
 setCheckinSubView("routines");
 if (data.aiError) { status.textContent = `Using profile & stash routine plan (${data.aiError}).`; status.classList.remove("hidden"); } else { status.classList.add("hidden"); }
 } catch (err) {
 const fallbackRes = buildLocalCheckinFallback();
 state.lastAIRoutine = fallbackRes;
 saveState();
 renderAIRoutine(fallbackRes);
 setCheckinSubView("routines");
  status.textContent = `Live AI unavailable${err && err.message ? ` (${err.message})` : ""}—generated plan using your saved stash & profile.`;
 } finally {
 btn.disabled = false;
 btn.textContent = "✨ Build Routines";
 }
 }

 function pickStashItemsForDomain(domain) {
 const inv = Array.isArray(state.inventory) ? state.inventory : [];
 return inv.filter(item => {
 if (!item || !item.name) return false;
 if (item.stockStatus === "empty") return false;
 if (domain === "all") return true;
 return item.domain === domain;
 });
 }

    const BLACK_HAIR_CHEMISTRY_RULES = [
      {
        title: "Relaxer Chemistry (Lye Sodium Hydroxide vs. No-Lye Calcium/Guanidine Hydroxide)",
        note: "Relaxers permanently cleave disulfide bonds (lanthionization) and raise hair pH to 12–14. Always follow with an acidic neutralizing shampoo (with pH color indicator) to restore hair's natural 4.5–5.5 pH, then replenish hydrolyzed protein and moisture. Never overlap relaxer onto previously relaxed hair or apply close to bleaching/lightening."
      },
      {
        title: "Relaxed + Bleached / Honey-Blonde Dyed Hair (Dual-Process Care)",
        note: "Lightening oxidizes melanin and weakens disulfide bonds; combining relaxer + dye/bleach creates high porosity and fragile temple/line-of-demarcation zones. Alternate bond builders (bis-aminopropyl diglycol dimaleate, citric/maleic acid), mild hydrolyzed protein (keratin/silk amino acids), and rich emollient conditioners; avoid high-heat passes without silicone/polymer thermal shields."
      },
      {
        title: "Protein vs. Moisture Balance & Porosity Chemistry",
        note: "High-porosity or chemically processed strands absorb water fast and lose it fast—layer water-based leave-in (humectant/amino acids) -> creamy moisturizer -> light oil/butter sealant (LCO/LOC) to slow cuticle water loss. Low-porosity coily strands resist water due to tight cuticles—use warm water, steam, and lightweight humectants while avoiding heavy raw butters that sit on top and block hydration."
      },
      {
        title: "Chelating vs. Clarifying Surfactant Chemistry",
        note: "Hard water calcium/magnesium ions bind to negatively charged damaged cuticles, causing brassiness, dryness, and relaxer/color interference. Use a chelating shampoo (EDTA, phytic acid, sodium gluconate) monthly, and sulfate-free gentle surfactants (cocamidopropyl betaine, sodium cocoyl isethionate, decyl glucoside) for regular washes so sebum isn't stripped from naturally drier elliptical Type 4 shafts."
      },
      {
        title: "Sebum Transport, Scalp Microbiome & Protective Styles (Wigs & Braids)",
        note: "Tightly coiled hair's elliptical cross-section and twists slow natural scalp sebum from traveling down the hair shaft, making ends dry while product/sweat accumulates at the scalp under wigs or braids. Keep scalp pH balanced (4.5–5.5) with diluted micellar/salicylic or witch-hazel cleansers, avoid heavy petrolatum/mineral oil on scalp pores, and protect fragile vellus temple hairs with satin/velvet wig grips."
      },
      {
        title: "Humectants, Dew Point & Anti-Frizz Polymer Chemistry",
        note: "In very low dew points (<35°F), high-glycerin leave-ins can pull moisture out of the hair shaft; in very high humidity (>70%), simple humectants draw excess water and swell the cuticle (reversion/frizz). Match dew point with film-forming humectants (flaxseed, aloe, marshmallow root, polyquaterniums) and humidity-blocking silicones/light oils."
      }
    ];

    const BRAND_SYSTEM_SETS = [
      {
        brandKey: "olaplex",
        brandLabel: "Olaplex Bond System",
        domain: "hair",
        steps: [
          { role: "prep", regex: /olaplex.*no\.?\s*0\b/i, name: "Olaplex No. 0 Intensive Bond Building Hair Treatment", category: "Bond Repair", priceNum: 30, stores: ["Ulta Beauty", "Amazon", "Target"], why: "Primes hair before Olaplex No. 3 and No. 4 for deeper bond repair." },
          { role: "treat", regex: /olaplex.*no\.?\s*3\b/i, name: "Olaplex No. 3 Hair Perfector", category: "Bond Repair", priceNum: 28, stores: ["Ulta Beauty", "Amazon", "Target"], why: "Pre-shampoo bond treatment that pairs directly with Olaplex No. 4 & No. 5." },
          { role: "cleanse", regex: /olaplex.*no\.?\s*4[a-z]?\b/i, name: "Olaplex No. 4 Bond Maintenance Shampoo", category: "Shampoo", priceNum: 30, stores: ["Ulta Beauty", "Amazon", "Target"], why: "Bond-building shampoo in the Olaplex system." },
          { role: "condition", regex: /olaplex.*no\.?\s*(5[a-z]?|8)\b/i, name: "Olaplex No. 5 Bond Maintenance Conditioner", category: "Conditioner", priceNum: 30, stores: ["Ulta Beauty", "Amazon", "Target"], why: "Companion conditioner designed to follow Olaplex No. 4 Shampoo." },
          { role: "leavein", regex: /olaplex.*no\.?\s*(6|9|5l)\b/i, name: "Olaplex No. 6 Bond Smoother", category: "Leave-In / Mist", priceNum: 30, stores: ["Ulta Beauty", "Amazon", "Target"], why: "Leave-in smoothing cream that completes the Olaplex wash-and-style system." },
          { role: "seal", regex: /olaplex.*no\.?\s*7\b/i, name: "Olaplex No. 7 Bonding Oil", category: "Hair Oil / Sealant", priceNum: 30, stores: ["Ulta Beauty", "Amazon", "Target"], why: "Lightweight bonding oil for shine, heat protection, and sealing after No. 4 & No. 5." }
        ]
      },
      {
        brandKey: "aunt jackie",
        brandLabel: "Aunt Jackie's Moisture & Curl System",
        domain: "hair",
        steps: [
          { role: "cleanse", regex: /aunt jackie.*(coco wash|oh so clean|shampoo|cleanser)/i, name: "Aunt Jackie's Coco Wash Coconut Milk Conditioning Cleanser", category: "Shampoo", priceNum: 10, stores: ["Sally Beauty", "Target", "Walmart", "Ulta Beauty", "Amazon"], why: "Sulfate-free cleanser designed to pair with Aunt Jackie's conditioners and stylers." },
          { role: "condition", regex: /aunt jackie.*(in control|coco repair|fix my hair|conditioner|masque)/i, name: "Aunt Jackie's In Control Moisturizing & Softening Conditioner", category: "Conditioner", priceNum: 10, stores: ["Sally Beauty", "Target", "Walmart", "Ulta Beauty", "Amazon"], why: "Softening conditioner that detangles and prepares strands for Aunt Jackie's leave-ins." },
          { role: "leavein", regex: /aunt jackie.*(quench|knot on my watch|transform|leave-in)/i, name: "Aunt Jackie's Quench Moisture Intensive Leave-In Conditioner", category: "Leave-In / Mist", priceNum: 8, stores: ["Sally Beauty", "Target", "Walmart", "Ulta Beauty", "Amazon"], why: "Lightweight leave-in step before applying Aunt Jackie's Curl La La or gels." },
          { role: "style", regex: /aunt jackie.*(curl la la|don't shrink|curl boss|ice curls|custard|gel)/i, name: "Aunt Jackie's Curl La La Defining Curl Custard", category: "Moisturizer", priceNum: 10, stores: ["Sally Beauty", "Target", "Walmart", "Ulta Beauty", "Amazon"], why: "Defines curls and adds moisture in the Aunt Jackie's styling system." },
          { role: "seal", regex: /aunt jackie.*(elixir|butter creme|balance|oil|sealant)/i, name: "Aunt Jackie's Coconut Butter Creme Intensive Moisture Sealant", category: "Hair Oil / Sealant", priceNum: 11, stores: ["Sally Beauty", "Target", "Walmart", "Amazon"], why: "Seals in moisture after Aunt Jackie's leave-in and styler." }
        ]
      },
      {
        brandKey: "aphogee",
        brandLabel: "ApHogee Protein & Strengthening System",
        domain: "hair",
        steps: [
          { role: "cleanse", regex: /aphogee.*shampoo/i, name: "ApHogee Shampoo for Damaged Hair", category: "Shampoo", priceNum: 11, stores: ["Sally Beauty", "Amazon"], why: "Gently cleanses hair before ApHogee protein and keratin treatments." },
          { role: "treat", regex: /aphogee.*(keratin|two-step|2-step|protein|restructurizer)/i, name: "ApHogee Keratin & Green Tea Restructurizer", category: "Protein Treatment", priceNum: 13, stores: ["Sally Beauty", "Amazon"], why: "Rebuilds weak spots with keratin protein and green tea." },
          { role: "condition", regex: /aphogee.*balancing moisturizer/i, name: "ApHogee Balancing Moisturizer", category: "Conditioner", priceNum: 12, stores: ["Sally Beauty", "Amazon"], why: "Essential moisture companion after ApHogee protein treatments to keep hair soft." }
        ]
      },
      {
        brandKey: "mizani",
        brandLabel: "Mizani Moisture & Thermal System",
        domain: "hair",
        steps: [
          { role: "cleanse", regex: /mizani.*shampoo/i, name: "Mizani Moisture Fusion Moisture Rich Shampoo", category: "Shampoo", priceNum: 24, stores: ["Ulta Beauty", "Sally Beauty", "Amazon"], why: "Hydrating cleanser in the Mizani Moisture Fusion line." },
          { role: "condition", regex: /mizani.*(intense moisturizing|conditioner|mask)/i, name: "Mizani Moisture Fusion Intense Moisturizing Mask", category: "Deep Conditioner", priceNum: 28, stores: ["Ulta Beauty", "Sally Beauty", "Amazon"], why: "Companion moisture mask that pairs with Mizani Miracle Milk." },
          { role: "leavein", regex: /mizani.*miracle milk/i, name: "Mizani Miracle Milk Leave-In Conditioner", category: "Leave-In / Mist", priceNum: 22, stores: ["Ulta Beauty", "Sally Beauty", "Amazon"], why: "25-benefit leave-in conditioning milk and heat prep." },
          { role: "seal", regex: /mizani.*(nourishing oil|oil|thermactive)/i, name: "Mizani 25 Miracle Nourishing Oil", category: "Hair Oil / Sealant", priceNum: 28, stores: ["Ulta Beauty", "Sally Beauty", "Amazon"], why: "Lightweight oil blend that seals after Mizani Miracle Milk." }
        ]
      },
      {
        brandKey: "keracare",
        brandLabel: "KeraCare Hydrating & Thermal System",
        domain: "hair",
        steps: [
          { role: "cleanse", regex: /keracare.*(hydrating detangling|shampoo|cleanser)/i, name: "KeraCare Hydrating Detangling Shampoo", category: "Shampoo", priceNum: 15, stores: ["Sally Beauty", "Ulta Beauty", "Amazon"], why: "pH-balanced conditioning shampoo formulated for relaxed, color-treated, and coily hair." },
          { role: "condition", regex: /keracare.*(humecto|conditioner|masque)/i, name: "KeraCare Humecto Creme Conditioner", category: "Conditioner", priceNum: 18, stores: ["Sally Beauty", "Ulta Beauty", "Amazon"], why: "Humectant-rich creme conditioner that restores elasticity after cleansing or chemical services." },
          { role: "leavein", regex: /keracare.*(leave-in|setting lotion|foam|wrap)/i, name: "KeraCare Leave-In Conditioner", category: "Leave-In / Mist", priceNum: 15, stores: ["Sally Beauty", "Ulta Beauty", "Amazon"], why: "Detangles, balances porosity, and preps hair for roller sets or heat styling." },
          { role: "seal", regex: /keracare.*(oil sheen|essential oils|silken seal|gloss)/i, name: "KeraCare Oil Sheen with Humidity Block", category: "Oil Sheen", priceNum: 14, stores: ["Sally Beauty", "Ulta Beauty", "Amazon"], why: "Humidity-blocking shine spray that protects smooth or curled styles from reversion." }
        ]
      },
      {
        brandKey: "design essentials",
        brandLabel: "Design Essentials Almond & Avocado / Silk System",
        domain: "hair",
        steps: [
          { role: "cleanse", regex: /design essentials.*(shampoo|cleanser|oat protein)/i, name: "Design Essentials Almond & Avocado Moisturizing & Detangling Shampoo", category: "Shampoo", priceNum: 14, stores: ["Sally Beauty", "Ulta Beauty", "Target", "Amazon"], why: "Sulfate-free moisturizing shampoo that softens curls and relaxed strands." },
          { role: "condition", regex: /design essentials.*(conditioner|masque|express)/i, name: "Design Essentials Almond & Avocado Detangling Conditioner", category: "Conditioner", priceNum: 15, stores: ["Sally Beauty", "Ulta Beauty", "Target", "Amazon"], why: "Fast-penetrating conditioner that smooths cuticles and cuts detangling breakage." },
          { role: "leavein", regex: /design essentials.*(leave-in|milk|mousse|foam)/i, name: "Design Essentials Almond & Avocado Curl Enhancing Mousse", category: "Setting Mousse / Foam / Lotion", priceNum: 15, stores: ["Sally Beauty", "Ulta Beauty", "Target", "Amazon"], why: "Lightweight setting foam for roller sets, flexi rods, and frizz-free curl definition." },
          { role: "seal", regex: /design essentials.*(oil|silk|serum|sheen)/i, name: "Design Essentials Silk Essentials Thermal Strengthening Serum", category: "Heat Protectant", priceNum: 18, stores: ["Sally Beauty", "Ulta Beauty", "Amazon"], why: "Silicone-silk thermal shield that protects up to 450°F and seals shine." }
        ]
      },
      {
        brandKey: "camille rose",
        brandLabel: "Camille Rose Botanical Moisture System",
        domain: "hair",
        steps: [
          { role: "cleanse", regex: /camille rose.*(sweet ginger|cleansing|shampoo)/i, name: "Camille Rose Sweet Ginger Cleansing Rinse", category: "Shampoo", priceNum: 14, stores: ["Target", "Ulta Beauty", "Walmart", "Sally Beauty", "Amazon"], why: "Gentle botanical cleanser with castor and aniseed oils that cleanses without stripping coils." },
          { role: "condition", regex: /camille rose.*(algae renew|moroccan pear|conditioner|mask)/i, name: "Camille Rose Algae Renew Deep Conditioning Mask", category: "Deep Conditioner", priceNum: 20, stores: ["Target", "Ulta Beauty", "Walmart", "Sally Beauty", "Amazon"], why: "Blue-green algae and cocoa/mango butter mask that strengthens and softens dry Type 3/4 hair." },
          { role: "leavein", regex: /camille rose.*(curl love|honey hydrate|leave-in)/i, name: "Camille Rose Curl Love Moisture Milk", category: "Leave-In / Mist", priceNum: 15, stores: ["Target", "Ulta Beauty", "Walmart", "Sally Beauty", "Amazon"], why: "Rice milk and macadamia leave-in base for LCO/LOC moisture layering." },
          { role: "style", regex: /camille rose.*(curl maker|almond jai|gel|butter)/i, name: "Camille Rose Almond Jai Twisting Butter", category: "Moisturizer", priceNum: 17, stores: ["Target", "Ulta Beauty", "Walmart", "Sally Beauty", "Amazon"], why: "Almond milk and honey elongating butter for twists, braid-outs, and soft hold." }
        ]
      },
      {
        brandKey: "mielle",
        brandLabel: "Mielle Organics Rosemary & Babassu System",
        domain: "hair",
        steps: [
          { role: "cleanse", regex: /mielle.*(shampoo|cleanser)/i, name: "Mielle Rosemary Mint Strengthening Shampoo", category: "Shampoo", priceNum: 10, stores: ["Target", "Walmart", "Ulta Beauty", "CVS", "Walgreens", "Sally Beauty", "Amazon"], why: "Biotin-infused gentle cleanser that refreshes scalp and strands." },
          { role: "condition", regex: /mielle.*(masque|mask|conditioner)/i, name: "Mielle Rosemary Mint Strengthening Hair Masque", category: "Deep Conditioner", priceNum: 10, stores: ["Target", "Walmart", "Ulta Beauty", "CVS", "Walgreens", "Sally Beauty", "Amazon"], why: "Protein-moisture balanced masque for weak or breakage-prone hair." },
          { role: "leavein", regex: /mielle.*(leave-in|milk|mist)/i, name: "Mielle Pomegranate & Honey Leave-In Conditioner", category: "Leave-In / Mist", priceNum: 13, stores: ["Target", "Walmart", "Ulta Beauty", "CVS", "Walgreens", "Sally Beauty", "Amazon"], why: "Slip-rich botanical leave-in that hydrates Type 3/4 curls before styling." },
          { role: "seal", regex: /mielle.*(oil|scalp)/i, name: "Mielle Rosemary Mint Scalp & Hair Strengthening Oil", category: "Hair Oil / Sealant", priceNum: 10, stores: ["Target", "Walmart", "Ulta Beauty", "CVS", "Walgreens", "Sally Beauty", "Amazon"], why: "Nutrient-dense oil for temple/edge nourishment and sealing ends." }
        ]
      },
      {
        brandKey: "cerave",
        brandLabel: "CeraVe Ceramide Barrier System",
        domain: "skin",
        steps: [
          { role: "cleanse", regex: /cerave.*cleanser/i, name: "CeraVe Hydrating Facial Cleanser", category: "Face Cleanser", priceNum: 16, stores: ["Target", "Walmart", "CVS", "Walgreens", "Ulta Beauty", "Amazon"], why: "Gentle ceramide cleanser in the CeraVe daily routine." },
          { role: "moisturize", regex: /cerave.*(moisturizing cream|daily moisturizing lotion|pm facial)/i, name: "CeraVe Moisturizing Cream", category: "Face Moisturizer", priceNum: 19, stores: ["Target", "Walmart", "CVS", "Walgreens", "Ulta Beauty", "Amazon"], why: "Companion ceramide moisturizer to follow CeraVe Cleanser." },
          { role: "protect", regex: /cerave.*(am facial|sunscreen|spf)/i, name: "CeraVe AM Facial Moisturizing Lotion SPF 30", category: "Sunscreen", priceNum: 18, stores: ["Target", "Walmart", "CVS", "Walgreens", "Ulta Beauty", "Amazon"], why: "Daytime SPF step in the CeraVe system." }
        ]
      }
    ];

    function detectActiveBrandSystems(inventory) {
      const inv = Array.isArray(inventory) ? inventory : [];
      const active = [];
      BRAND_SYSTEM_SETS.forEach(sys => {
        const ownedInSet = [];
        const missingInSet = [];
        sys.steps.forEach(st => {
          const match = inv.find(i => i.stockStatus !== "empty" && i.domain === sys.domain && sys.brandKey && String(i.name || "").toLowerCase().includes(sys.brandKey) && st.regex.test(String(i.name || "")));
          if (match) ownedInSet.push({ role: st.role, item: match });
          else missingInSet.push(st);
        });
        if (ownedInSet.length > 0) {
          active.push({ system: sys, owned: ownedInSet, missing: missingInSet });
        }
      });
      return active;
    }

    function completeRecommendedBrandSets(recommendations) {
      const source = Array.isArray(recommendations) ? recommendations : [];
      const out = source.filter(Boolean).slice();
      const inv = Array.isArray(state.inventory) ? state.inventory : [];
      BRAND_SYSTEM_SETS.forEach(sys => {
        const triggered = out.some(rec => (!rec.domain || rec.domain === sys.domain) && sys.steps.some(step => step.regex.test(String(rec.name || ""))));
        if (!triggered) return;
        const matches = sys.steps.map(step => ({ step, owned: inv.find(item => item.stockStatus !== "empty" && item.domain === sys.domain && step.regex.test(String(item.name || ""))) || null }));
        const missing = matches.filter(x => !x.owned);
        const total = missing.reduce((sum, x) => sum + Number(x.step.priceNum || 0), 0);
        matches.forEach(({ step, owned }) => {
          const existing = out.find(rec => step.regex.test(String(rec.name || "")));
          if (existing) {
            existing.setId = sys.brandKey; existing.setName = sys.brandLabel;
            existing.setTotal = total; existing.setItemCount = missing.length;
            existing.owned = Boolean(owned);
            return;
          }
          const stores = step.stores || [];
          const preferred = getEffectiveStores();
          const store = preferred.find(x => stores.some(y => y.toLowerCase() === x.toLowerCase())) || stores[0] || "Any";
          out.push({
            name: owned ? owned.name : step.name, domain: sys.domain, category: step.category,
            price: owned ? "In stash" : `$${Number(step.priceNum).toFixed(2)}`,
            numericPrice: Number(step.priceNum), bestStore: store,
            alsoAt: stores.filter(x => x.toLowerCase() !== store.toLowerCase()).slice(0, 2).join(", "),
            whyItFits: step.why, setId: sys.brandKey, setName: sys.brandLabel,
            setTotal: total, setItemCount: missing.length, owned: Boolean(owned)
          });
        });
      });
      return out;
    }

    const CATALOG_CANDIDATES = [
      {
        name: "ORS Olive Oil Creamy Aloe Shampoo (Neutralizing & Chelating)",
        domain: "hair",
        category: "Clarifying / Chelating Shampoo",
        priceNum: 8,
        stores: ["Sally Beauty", "Walmart", "Target", "CVS", "Walgreens", "Amazon"],
        tags: ["chelating", "clarifying", "hard water", "mineral", "neutralizing", "relaxer", "buildup", "cleanse"],
        why: "Chelates hard-water calcium/magnesium buildup and restores natural 4.5–5.5 hair pH."
      },
      {
        name: "KeraCare Hydrating Detangling Shampoo",
        domain: "hair",
        category: "Shampoo",
        priceNum: 15,
        stores: ["Sally Beauty", "Ulta Beauty", "Amazon"],
        tags: ["shampoo", "cleanse", "relaxed", "color", "dye", "bleached", "detangle", "moisture"],
        why: "pH-balanced conditioning shampoo that cleanses chemically treated or coily hair without stripping."
      },
      {
        name: "ApHogee Keratin & Green Tea Restructurizer",
        domain: "hair",
        category: "Protein Treatment",
        priceNum: 13,
        stores: ["Sally Beauty", "Amazon"],
        tags: ["protein", "keratin", "breakage", "temple", "edge", "bleached", "dye", "relaxed", "treat"],
        why: "Spray-on hydrolyzed keratin + green tea antioxidants that reinforce weak, high-porosity ends and temples."
      },
      {
        name: "Design Essentials Silk Essentials Thermal Strengthening Serum",
        domain: "hair",
        category: "Heat Protectant",
        priceNum: 18,
        stores: ["Sally Beauty", "Ulta Beauty", "Amazon"],
        tags: ["heat", "curling", "roller", "silk press", "thermal", "protectant", "frizz", "humidity"],
        why: "Silicone-and-silk thermal barrier that protects relaxed or natural strands up to 450°F and blocks humidity."
      },
      {
        name: "The Doux Mousse Def Texture Foam",
        domain: "hair",
        category: "Setting Mousse / Foam / Lotion",
        priceNum: 15,
        stores: ["Target", "Walmart", "Ulta Beauty", "Sally Beauty", "CVS", "Amazon"],
        tags: ["mousse", "foam", "roller", "flexi", "rod", "wet set", "curl", "styling"],
        why: "One-step conditioning setting foam with silk amino acids for crunch-free roller sets, rods, and wash-and-gos."
      },
      {
        name: "Girl+Hair Under Hair Care Clear+ No-Rinse Scalp Cleanser",
        domain: "hair",
        category: "Wig / Braid Scalp & Edge Care",
        priceNum: 14,
        stores: ["Target", "Walmart", "Ulta Beauty", "Amazon"],
        tags: ["wig", "braid", "cornrow", "scalp", "buildup", "itch", "cleanse"],
        why: "Nozzle-tip micellar/tea-tree scalp cleanser made specifically for braids, weaves, and under-wig care."
      },
      {
        name: "Mielle Rosemary Mint Scalp & Hair Strengthening Oil",
        domain: "hair",
        category: "Hair Oil / Sealant",
        priceNum: 10,
        stores: ["Target", "Walmart", "Ulta Beauty", "CVS", "Walgreens", "Sally Beauty", "Amazon"],
        tags: ["oil", "seal", "temple", "edge", "scalp", "braid", "wig", "growth"],
        why: "Lightweight rosemary, mint, and biotin oil for massaging fragile temples/edges and sealing ends."
      },
      {
        name: "Olaplex No. 3 Hair Perfector",
        domain: "hair",
        category: "Bond Repair",
        priceNum: 28,
        stores: ["Ulta Beauty", "Amazon", "Target"],
        tags: ["bond", "repair", "breakage", "relaxed", "color", "dye", "bleached"],
        why: "Rebuilds broken hair bonds and strengthens chemically treated or color-processed strands."
      },
      {
        name: "Redken Acidic Bonding Concentrate Intensive Treatment",
        domain: "hair",
        category: "Bond Repair",
        priceNum: 24,
        stores: ["Ulta Beauty", "Amazon"],
        tags: ["bond", "repair", "breakage", "color", "dye", "bleached", "heat"],
        why: "Acidic bond-building treatment that reinforces weakened strands and reduces breakage."
      },
      {
        name: "Aunt Jackie's Knot On My Watch Instant Detangling Therapy",
        domain: "hair",
        category: "Leave-In / Mist",
        priceNum: 9,
        stores: ["Sally Beauty", "Target", "Walmart", "Ulta Beauty", "Amazon"],
        tags: ["leave-in", "mist", "moisture", "tangle", "breakage", "relaxed", "prep"],
        why: "Provides slip and hydration to detangle gently without snapping fragile or relaxed strands."
      },
      {
        name: "Mizani Miracle Milk Leave-In Conditioner",
        domain: "hair",
        category: "Leave-In / Mist",
        priceNum: 22,
        stores: ["Ulta Beauty", "Sally Beauty", "Amazon"],
        tags: ["leave-in", "moisture", "heat", "roller", "curling", "breakage", "prep"],
        why: "Lightweight leave-in conditioning milk that boosts moisture, slip, and styling prep."
      },
      {
        name: "SheaMoisture Raw Shea Butter Deep Treatment Masque",
        domain: "hair",
        category: "Deep Conditioner",
        priceNum: 15,
        stores: ["Target", "Walmart", "Ulta Beauty", "CVS", "Walgreens", "Amazon"],
        tags: ["deep conditioner", "conditioner", "moisture", "dry", "brittle", "breakage"],
        why: "Rich moisture masque that softens dry, brittle strands and improves elasticity."
      },
      {
        name: "ORS Olive Oil Sheen Spray",
        domain: "hair",
        category: "Oil Sheen",
        priceNum: 8,
        stores: ["Sally Beauty", "Walmart", "CVS", "Walgreens", "Amazon"],
        tags: ["oil sheen", "sheen", "shine", "dull", "roller", "curling", "wig", "braid", "sealing"],
        why: "Delivers lightweight shine and softness for roller sets, heat styles, or braids without heavy buildup."
      },
      {
        name: "KeraCare Oil Sheen with Humidity Block",
        domain: "hair",
        category: "Oil Sheen",
        priceNum: 14,
        stores: ["Sally Beauty", "Ulta Beauty", "Amazon"],
        tags: ["oil sheen", "sheen", "humidity", "frizz", "roller", "curling", "sealing"],
        why: "Light finishing mist with humidity block to keep styled hair smooth and glossy."
      },
      {
        name: "Ebin New York 24 Hour Edge Tamer",
        domain: "hair",
        category: "Edge Control / Wax",
        priceNum: 11,
        stores: ["Sally Beauty", "Amazon", "Walmart", "Target"],
        tags: ["edge", "temple", "wig", "braid", "sealing"],
        why: "Smooths edges and flyaways with firm hold without flaking."
      },
      {
        name: "Eco Style Olive Oil Styling Gel",
        domain: "hair",
        category: "Hair Gel",
        priceNum: 7,
        stores: ["Sally Beauty", "Walmart", "Target", "CVS", "Walgreens", "Amazon"],
        tags: ["hair gel", "gel", "sleek", "hold", "curl", "styling"],
        why: "Alcohol-free styling gel that provides clean hold and shine without crunch or flaking."
      },
      {
        name: "CeraVe Hydrating Facial Cleanser",
        domain: "skin",
        category: "Face Cleanser",
        priceNum: 16,
        stores: ["Target", "Walmart", "CVS", "Walgreens", "Ulta Beauty", "Amazon"],
        tags: ["face cleanser", "cleanser", "dry", "sensitive", "barrier", "prep"],
        why: "Gentle non-foaming ceramide cleanser that cleanses face skin without stripping moisture."
      },
      {
        name: "CeraVe Moisturizing Cream",
        domain: "skin",
        category: "Face Moisturizer",
        priceNum: 19,
        stores: ["Target", "Walmart", "CVS", "Walgreens", "Ulta Beauty", "Amazon"],
        tags: ["face moisturizer", "moisturizer", "dry", "barrier", "hyperpigmentation", "dark spots"],
        why: "Ceramide-rich cream that locks in facial hydration and supports barrier recovery."
      },
      {
        name: "Black Girl Sunscreen Broad Spectrum SPF 30",
        domain: "skin",
        category: "Sunscreen",
        priceNum: 16,
        stores: ["Target", "Ulta Beauty", "Walmart", "Amazon"],
        tags: ["sunscreen", "spf", "hyperpigmentation", "dark spots", "uv"],
        why: "Sheer sunscreen for melanin-rich skin that prevents UV darkening of marks and spots."
      },
      {
        name: "Dove Sensitive Skin Beauty Bar (4-Pack)",
        domain: "body",
        category: "Body Wash / Bar Soap",
        priceNum: 8,
        stores: ["Target", "Walmart", "CVS", "Walgreens", "Amazon"],
        tags: ["body wash", "bar soap", "soap", "dry", "sensitive", "prep"],
        why: "Mild cleansing bar with moisturizing cream that cleanses body skin without stripping."
      },
      {
        name: "AmLactin Daily Moisturizing Body Lotion",
        domain: "body",
        category: "Body Lotion / Cream",
        priceNum: 18,
        stores: ["Target", "Walmart", "CVS", "Walgreens", "Amazon"],
        tags: ["body lotion", "lotion", "rough", "kp", "bumps", "ingrown", "dry"],
        why: "Lactic acid lotion that gently exfoliates and smooths rough or bumpy body skin."
      },
      {
        name: "SheaMoisture Coconut & Hibiscus Body Lotion",
        domain: "body",
        category: "Body Lotion / Cream",
        priceNum: 13,
        stores: ["Target", "Walmart", "Ulta Beauty", "CVS", "Walgreens", "Amazon"],
        tags: ["body lotion", "lotion", "body butter", "moisture", "powder", "dry"],
        why: "Hydrating lotion that moisturizes body skin and layers cleanly under oils or powders."
      },
      {
        name: "Gold Bond Ultimate Comfort Body Powder (Talc-Free)",
        domain: "body",
        category: "Body Powder / Dusting Powder",
        priceNum: 9,
        stores: ["Target", "Walmart", "CVS", "Walgreens", "Amazon"],
        tags: ["body powder", "powder", "chafing", "sweat", "friction", "body"],
        why: "Absorbs excess moisture and reduces friction in sweat-prone or chafing areas."
      },
      {
        name: "Native Coconut & Vanilla Deodorant",
        domain: "body",
        category: "Deodorant",
        priceNum: 13,
        stores: ["Target", "Walmart", "Ulta Beauty", "CVS", "Walgreens", "Amazon"],
        tags: ["deodorant", "odor", "sweat", "underarm", "body", "scent"],
        why: "Smooth-gliding deodorant for everyday odor control without heavy residue."
      },
      {
        name: "Bath & Body Works Fine Fragrance Mist (choose a scent family)",
        domain: "body",
        category: "Perfume / Scents",
        priceNum: 18,
        stores: ["Bath & Body Works"],
        tags: ["perfume", "scent", "fragrance", "mist", "body"],
        why: "A body-mist option from one of the user's stated fragrance retailers; select the specific scent family to match their preferences and current availability."
      }
    ];

    function isCompatibleWithContext(candidate, inventory, profile, triggers) {
      const invText = JSON.stringify(inventory || []).toLowerCase();
      const profText = JSON.stringify({ profile, triggers }).toLowerCase();
      const catLower = String(candidate.category || "").toLowerCase();

      if (profText.includes("fragrance-free only") && (catLower.includes("oil sheen") || catLower.includes("edge control") || catLower.includes("hair gel"))) {
        return false;
      }
      if (catLower.includes("oil sheen") && invText.includes("sheen")) return false;
      if (catLower.includes("edge control") && invText.includes("edge")) return false;

      return true;
    }

    function pickRelevantCatalogItems({ domain, maxPrice, stores, inventory, triggers, profile, limit = 3 }) {
      const invNames = new Set((inventory || []).filter(i => i && i.stockStatus !== "empty").map(i => String(i.name || "").toLowerCase()));
      const invCats = new Set((inventory || []).map(i => String(i.category || "").toLowerCase()));
      const contextText = JSON.stringify({ profile, triggers, domain }).toLowerCase();
      const preferredStores = (stores || []).map(s => s.toLowerCase());

      let pool = CATALOG_CANDIDATES.filter(item => {
        if (domain && domain !== "all" && item.domain !== domain) return false;
        if (invNames.has(item.name.toLowerCase())) return false;
        return isCompatibleWithContext(item, inventory, profile, triggers);
      });

      if (!pool.length) {
        pool = CATALOG_CANDIDATES.filter(item => {
          if (domain && domain !== "all" && item.domain !== domain) return false;
          return !invNames.has(item.name.toLowerCase());
        });
      }

      const scored = pool
        .map(item => {
          let score = 0;
          if (!invCats.has(item.category.toLowerCase())) score += 4;
          if (preferredStores.length && item.stores.some(s => preferredStores.includes(s.toLowerCase()))) score += 3;
          item.tags.forEach(tag => {
            if (contextText.includes(tag)) score += 2;
          });
          return { item, score };
        })
        .sort((a, b) => b.score - a.score);

      return scored.slice(0, limit).map(({ item }) => {
        const matchedStore = (stores || []).find(s => item.stores.map(x => x.toLowerCase()).includes(s.toLowerCase()))
          || item.stores[0]
          || "Target";
        const otherStores = item.stores.filter(s => s.toLowerCase() !== matchedStore.toLowerCase()).slice(0, 2).join(", ");
        return {
          name: item.name,
          domain: item.domain,
          category: item.category,
          price: `$${item.priceNum.toFixed(2)}`,
          numericPrice: item.priceNum,
          bestStore: matchedStore,
          alsoAt: otherStores,
          store: matchedStore,
          estimatedPrice: `$${item.priceNum.toFixed(2)}`,
          whyItFits: `${item.why} Pairs cleanly with your routine without clashing.`,
          reason: `${item.why} Pairs cleanly with your routine without clashing.`
        };
      });
    }

    function findStashItemByKeyword(domain, keywordsRegex) {
      const inv = Array.isArray(state.inventory) ? state.inventory : [];
      return inv.find(i => {
        if (!i || !i.name) return false;
        if (i.stockStatus === "empty") return false;
        if (domain && domain !== "all" && i.domain !== domain) return false;
        return keywordsRegex.test(`${i.category || ""} ${i.name || ""}`);
      }) || null;
    }

    function resolveStepProduct({ domain, roleHint, keywordsRegex, fallbackCategory, maxPrice, stores, inventory, triggers, profile, additionsCollector }) {
      const owned = findStashItemByKeyword(domain, keywordsRegex);
      if (owned) {
        return {
          source: "stash",
          label: `${owned.name} (From Stash)`
        };
      }

      const activeSystems = detectActiveBrandSystems(inventory).filter(s => s.system.domain === domain);
      for (const act of activeSystems) {
        if (roleHint) {
          const missingRole = act.missing.find(m => m.role === roleHint);
          if (missingRole) {
            const st = (stores || []).find(s => missingRole.stores.map(x => x.toLowerCase()).includes(s.toLowerCase())) || missingRole.stores[0] || "Target";
            const priceStr = `$${missingRole.priceNum.toFixed(2)}`;
            if (additionsCollector && !additionsCollector.some(x => x.name === missingRole.name)) {
              additionsCollector.push({
                name: missingRole.name,
                domain,
                category: missingRole.category,
                price: priceStr,
                estimatedPrice: priceStr,
                bestStore: st,
                store: st,
                alsoAt: missingRole.stores.filter(s => s.toLowerCase() !== st.toLowerCase()).slice(0, 2).join(", "),
                whyItFits: missingRole.why,
                reason: `${missingRole.why} Completes your ${act.system.brandLabel}.`
              });
            }
            return {
              source: "store",
              label: `Not in your stash — Store Pick: ${missingRole.name} (${priceStr} at ${st})`
            };
          }
        }
      }
      const candidates = pickRelevantCatalogItems({
        domain,
        maxPrice,
        stores,
        inventory,
        triggers: [fallbackCategory, ...(triggers || [])],
        profile,
        limit: 1
      });
      const rec = candidates[0] || CATALOG_CANDIDATES.find(c => c.domain === domain) || CATALOG_CANDIDATES[0];
      const st = (stores || []).find(s => rec.stores && rec.stores.map(x => x.toLowerCase()).includes(s.toLowerCase()))
        || rec.bestStore
        || (rec.stores && rec.stores[0])
        || "Target";
      const priceStr = rec.price || `$${Number(rec.priceNum || 12).toFixed(2)}`;
      if (additionsCollector && !additionsCollector.some(x => x.name === rec.name)) {
        additionsCollector.push({
          name: rec.name,
          domain: rec.domain || domain,
          category: rec.category || fallbackCategory,
          price: priceStr,
          estimatedPrice: priceStr,
          bestStore: st,
          store: st,
          alsoAt: rec.alsoAt || "",
          whyItFits: rec.whyItFits || rec.why || `Recommended ${fallbackCategory} for ${domain} routine.`,
          reason: rec.reason || rec.why || `Recommended ${fallbackCategory} for ${domain} routine.`
        });
      }
      return {
        source: "store",
        label: `Not in your stash — Store Pick: ${rec.name} (${priceStr} at ${st})`
      };
    }

    function getMissingStashRecommendations() {
      const inv = Array.isArray(state.inventory) ? state.inventory : [];
      const maxP = Number(state.shoppingPrefs?.maxPrice) || 30;
      const stores = getEffectiveStores();
      const recs = [];

      // First, surface any products marked "empty" or "low" in My Stash so restocks are never missed
      inv.filter(item => item && item.name && (item.stockStatus === "empty" || item.stockStatus === "low")).forEach(item => {
        if (!recs.some(r => r.name.toLowerCase() === String(item.name).toLowerCase())) {
          const st = (stores && stores.length ? stores[0] : "Target");
          const isOut = item.stockStatus === "empty";
          recs.push({
            name: item.name,
            domain: item.domain || "hair",
            category: item.category || "Restock",
            price: "Restock",
            numericPrice: 0,
            bestStore: st,
            alsoAt: (stores || []).slice(1, 3).join(", "),
            store: st,
            estimatedPrice: "Restock",
            whyItFits: isOut
              ? `Marked Empty / Restock in My Stash — excluded from active routine steps until replaced.`
              : `Marked Low Stock in My Stash — restock soon before running out.`,
            reason: isOut ? "Out of stock in My Stash (needs restock)." : "Running low in My Stash."
          });
        }
      });

      // Prioritize completing any brand set already started in My Stash (e.g. Olaplex, Aunt Jackie's, ApHogee, Mizani, CeraVe)
      const activeSystems = detectActiveBrandSystems(inv);
      activeSystems.forEach(act => {
        // A started system is an explicit commitment: recommend EVERY missing step,
        // never truncate a set to fit the generic four-item recommendation limit.
        const missing = act.missing;
        if (!missing.length) return;
        const completeSetTotal = missing.reduce((sum, item) => sum + Number(item.priceNum || 0), 0);
        missing.forEach(m => {
          if (!recs.some(r => r.name === m.name)) {
            const st = (stores || []).find(s => m.stores.map(x => x.toLowerCase()).includes(s.toLowerCase())) || m.stores[0] || "Target";
            recs.push({
              name: m.name,
              domain: act.system.domain,
              category: m.category,
              price: `$${m.priceNum.toFixed(2)}`,
              numericPrice: m.priceNum,
              bestStore: st,
              alsoAt: m.stores.filter(s => s.toLowerCase() !== st.toLowerCase()).slice(0, 2).join(", "),
              store: st,
              estimatedPrice: `$${m.priceNum.toFixed(2)}`,
              setId: act.system.brandKey,
              setName: act.system.brandLabel,
              setTotal: completeSetTotal,
              setItemCount: missing.length,
              whyItFits: `${m.why} Part of the complete ${act.system.brandLabel} recommendation; all missing steps are shown together.`,
              reason: `${m.why} Completes your ${act.system.brandLabel}.`
            });
          }
        });
      });

      const nonSetSlots = Math.max(0, 4 - recs.length);
      if (nonSetSlots > 0) {
        const hairPicks = pickRelevantCatalogItems({ domain: "hair", maxPrice: maxP, stores, inventory: inv, triggers: state.activeTriggers, profile: state.profile, limit: Math.min(2, nonSetSlots) });
        const skinPicks = pickRelevantCatalogItems({ domain: "skin", maxPrice: maxP, stores, inventory: inv, triggers: state.activeTriggers, profile: state.profile, limit: 1 });
        const bodyPicks = pickRelevantCatalogItems({ domain: "body", maxPrice: maxP, stores, inventory: inv, triggers: state.activeTriggers, profile: state.profile, limit: 1 });
        [...hairPicks, ...skinPicks, ...bodyPicks].forEach(item => {
          if (item && recs.length < Math.max(4, nonSetSlots + activeSystems.reduce((n, a) => n + a.missing.length, 0)) && !recs.some(r => r.name === item.name)) recs.push(item);
        });
      }
      return recs;
    }

    function buildLocalCheckinFallback() {
      const plan = buildConcernRoutinePlan();
      const inv = Array.isArray(state.inventory) ? state.inventory : [];
      const maxP = Number(state.shoppingPrefs?.maxPrice) || 30;
      const stores = getEffectiveStores();
      const additions = [];

      const attachStepRecs = (steps, domain) => {
        if (!Array.isArray(steps) || !steps.length) return [];
        const picks = pickRelevantCatalogItems({
          domain,
          maxPrice: maxP,
          stores,
          inventory: inv,
          triggers: state.activeTriggers,
          profile: state.profile,
          limit: 2
        });
        picks.forEach(p => {
          if (!additions.some(x => x.name === p.name)) additions.push(p);
        });
        return steps;
      };

      const hairRoutine = attachStepRecs(plan.hairRoutine, "hair");
      const skinRoutine = attachStepRecs(plan.skinRoutine, "skin");
      const bodyRoutine = attachStepRecs(plan.bodyRoutine, "body");

      return {
        ...plan,
        _isFallback: true,
        climateImpact: state.profile.city
          ? `Using ${state.profile.city} conditions (${state.weather?.tempF ?? "--"}°F, ${state.weather?.humidity ?? "--"}% humidity, AQI ${state.weather?.aqi ?? "--"}) alongside your selected concerns and stash.`
          : plan.climateImpact,
        hairRoutine,
        skinRoutine,
        bodyRoutine,
        missingProducts: additions
      };
    }

    function setRoutineSubTab(sub) {
      const valid = ["hair", "skin", "body"].includes(sub) ? sub : "hair";
      state.activeRoutineSubTab = valid;
      saveState();
      const rdsSync = document.getElementById("routineDomainSelect");
      if (rdsSync) rdsSync.value = valid;
      ["hair", "skin", "body"].forEach(k => {
        const btn = document.getElementById(`rtab-${k}`);
        if (!btn) return;
        btn.className = k === valid
          ? "py-2 px-2 rounded-xl bg-[#D49B38] text-[#12100E] flex items-center justify-center gap-1"
          : "py-2 px-2 rounded-xl bg-[#241F1B] border border-[#3A332D] text-[#E6DDD2] flex items-center justify-center gap-1";
      });
      renderAIRoutine(state.lastAIRoutine || buildLocalCheckinFallback());
    }

    function evaluateIngredientCompatibility(domain, steps, inventory) {
      const inv = Array.isArray(inventory) ? inventory : [];
      const assignedItems = [];
      (steps || []).forEach(s => {
        const prodText = String(s && s.productUsed || "");
        if (!prodText || /not in your stash/i.test(prodText)) return;
        inv.forEach(item => {
          if (item && item.name && item.stockStatus !== "empty" && item.domain === domain && prodText.toLowerCase().includes(String(item.name).toLowerCase())) {
            if (!assignedItems.some(x => x.id === item.id)) assignedItems.push(item);
          }
        });
      });

      const warnings = [];
      const verifiedCount = assignedItems.filter(x => x.ingredientsVerified || (x.fullIngredients && x.fullIngredients.trim())).length;
      const unverifiedItems = assignedItems.filter(x => !(x.ingredientsVerified || (x.fullIngredients && x.fullIngredients.trim())));

      const combinedCorpus = assignedItems.map(x => `${x.name} ${x.category} ${x.fullIngredients || ""} ${x.notes || ""}`).join(" | ").toLowerCase();

      if (domain === "skin") {
        const hasRetinoid = /tretinoin|retinol|retin-a|adapalene|tazarotene|retinal/.test(combinedCorpus);
        const hasExfoliatingAcid = /glycolic|lactic|salicylic|mandelic|\baha\b|\bbha\b|azelaic/.test(combinedCorpus);
        const hasBenzoyl = /benzoyl peroxide/.test(combinedCorpus);
        const hasVitC = /ascorbic acid|vitamin c/.test(combinedCorpus);
        if (hasRetinoid && hasExfoliatingAcid) {
          warnings.push("Active conflict check: Retinoid and exfoliating acids (AHA/BHA) detected—use them on alternating nights rather than layering in the same PM session to prevent barrier irritation and post-inflammatory hyperpigmentation.");
        }
        if (hasRetinoid && hasBenzoyl) {
          warnings.push("Active conflict check: Retinoid and benzoyl peroxide detected—separate AM/PM or alternating nights so they do not over-dry or deactivate each other.");
        }
        if (hasBenzoyl && hasVitC) {
          warnings.push("Oxidation conflict check: Benzoyl peroxide can oxidize Vitamin C (L-ascorbic acid) and reduce its antioxidant benefit—keep them separated by time of day or alternate days.");
        }
        if (hasVitC && hasExfoliatingAcid) {
          warnings.push("Layering note: Keep Vitamin C in your AM routine (under SPF 30+) and exfoliating acids in your PM routine to minimize stinging on melanin-rich skin.");
        }
        if (hasRetinoid && /barrier|irritat|stinging|peeling|eczema|sensitive/.test(combinedCorpus)) {
          warnings.push("Barrier safety check: Pause retinoids or buffer over moisturizer while skin barrier irritation or stinging is active.");
        }
      } else if (domain === "hair") {
        const hasProtein = /hydrolyzed|keratin|protein|amino acid|aphogee/.test(combinedCorpus);
        const hasChelator = /edta|chelating|clarifying/.test(combinedCorpus);
        const hasRelaxerOrBleach = /relaxer|hydroxide|bleach|lightener/.test(combinedCorpus);
        if (hasRelaxerOrBleach) {
          warnings.push("Chemical service alert: Never overlap relaxer and bleach/lightener; separate chemical services and neutralize to pH 4.5–5.5 before conditioning.");
        }
        if (hasProtein && hasChelator) {
          warnings.push("Sequence note: Use chelating/clarifying cleanser first to remove mineral film, then follow with protein/bond repair and a rich moisturizing conditioner so strands stay pliable.");
        }
      } else if (domain === "body") {
        const hasBodyAcid = /lactic|glycolic|salicylic|amlactin|scrub|exfoliant/.test(combinedCorpus);
        if (hasBodyAcid) {
          warnings.push("Body active note: Apply exfoliating acids/scrubs only on intact skin (never freshly shaved or broken skin) and follow with bland moisturizer.");
        }
        if (hasBodyAcid && /benzoyl peroxide|retinoid|retinol|tretinoin|adapalene/.test(combinedCorpus)) {
          warnings.push("Body active stacking alert: Avoid layering exfoliating acids with retinoids or benzoyl peroxide on the same body zone in one session to prevent chemical irritation and hyperpigmentation.");
        }
      }

      if (assignedItems.length === 0) {
        return {
          status: "no-stash-assigned",
          summary: "No owned Stash products are assigned to this routine yet. Compatibility is shown for recommended step roles; verify full ingredient labels before combining new products.",
          warnings
        };
      }

      if (unverifiedItems.length > 0) {
        const names = unverifiedItems.map(x => x.name).join(", ");
        return {
          status: "unverified",
          summary: `Ingredient compatibility is unverified for ${names} because full ingredient lists have not been scanned or verified yet. Scan the back label or run Lookup in My Stash before layering strong actives.`,
          warnings
        };
      }

      return {
        status: "verified",
        summary: `Verified ingredient lists checked across ${verifiedCount} assigned Stash product(s). ${warnings.length ? "See spacing guidance below." : "No direct active conflicts detected when used in the listed step order."}`,
        warnings
      };
    }

    function buildConcernRoutinePlan() {
      const inv = Array.isArray(state.inventory) ? state.inventory : [];
      const p = state.profile || {};
      const hairConcerns = [...(p.hairIssues || []), ...(p.hairGoals || [])];
      const faceConcerns = [...(p.faceConcerns || [])];
      const bodyConcerns = [...(p.bodyConcerns || [])];
      const checkinContext = getCheckinContext();
      const triggerText = [...checkinContext.triggers, checkinContext.note].join(' ').toLowerCase();

      const hairSelected = hairConcerns.length > 0 || (p.hairChemical || []).length > 0 || /edge|temple|hair|scalp|braid|wig|breakage|heat|protein|thinning|shed|brittle|relax|color|dye|bleach/.test(triggerText);
      const faceSelected = faceConcerns.length > 0 || Boolean(p.faceType) || /skin|face|acne|break.?out|pimple|blemish|pigment|barrier|forehead|cheek|complexion|dark spot|dry patch|redness|dull/.test(triggerText);
      const bodySelected = bodyConcerns.length > 0 || (p.bodyCleansePref || []).length > 0 || (p.bodyMoisturePref || []).length > 0 || /body|chaf|friction|kp|ingrown|arms|legs|rough skin|body bump|ashy|elbow|knee|heel/.test(triggerText);

      // Strict domain + verified product-function matcher — only assigns a product when its identity & function are known and fit the step
      const findDomainProduct = (domain, categoryRegex, excludeRegex = null, allowedRoles = null) => {
        const domainItems = inv.filter(x => x && x.name && x.stockStatus !== 'empty' && String(x.domain || '').toLowerCase() === domain);
        if (!domainItems.length) return null;
        const hit = domainItems.find(x => {
          const cls = x.verifiedRole ? x : classifyProductIdentity(x);
          if (!cls.roleVerified || cls.verifiedRole === 'unverified_role' || cls.verifiedRole === 'hair_wig_adhesive') return false;
          if (/lace melt|melt spray|wig glue|lace glue|wig bond|bonding glue/i.test(`${x.name || ''} ${cls.category || ''}`)) return false;
          const cat = String(cls.category || x.category || '').trim();
          const full = `${cat} ${cls.productFunction || ''} ${x.name || ''}`;
          if (!cat || /other|unclassified/i.test(cat)) return false;
          if (excludeRegex && excludeRegex.test(full)) return false;
          const stepTitleLc = String(categoryRegex || "").toLowerCase();
          if (/moistur|barrier|hydrate|condition|soothe/i.test(stepTitleLc) && /benzoyl peroxide|salicylic|glycolic|lactic|retinol|tretinoin|adapalene/.test(full.toLowerCase())) return false;
          if (Array.isArray(allowedRoles) && allowedRoles.length && allowedRoles.includes(cls.verifiedRole)) return true;
          return categoryRegex.test(cat) || categoryRegex.test(full);
        });
        return hit ? `${hit.name} (From Stash)` : null;
      };

      const step = (title, detail, product, essential = true) => ({
        step: title,
        detail,
        productUsed: product || 'Not in your stash — see Store Pick below',
        essential
      });

      const hairText = [...hairConcerns, ...(p.hairChemical || []), ...(p.protectiveStyles || [])].join(', ').toLowerCase();
      const skinText = [...faceConcerns, p.faceType || '', p.faceRoutinePref || ''].join(', ').toLowerCase();
      const bodyText = [...bodyConcerns, ...(p.bodyCleansePref || []), ...(p.bodyMoisturePref || [])].join(', ').toLowerCase();

      // --- HAIR ROUTINE (strictly domain === 'hair') ---
      const hairRoutine = [];
      if (hairSelected) {
        const isRelaxedOrColored = /relax|color|dye|bleach|lighten/.test(hairText);
        const hasScalpBuildup = /scalp|flaky|buildup|hard water/.test(hairText + ' ' + triggerText);
        const hasBreakage = /breakage|brittle|demarcation|bond|shedding|thinning|temple|edge/.test(hairText + ' ' + triggerText);
        const profileHeatSignals = [...(p.stylingTools || []), ...(p.hairChemical || [])].join(' ');
        const usesHeat = (/heat|curling|wand|hot roller|velcro roller/i.test(String(checkinContext.stylingMethod) + ' ' + triggerText) && !/heatless/i.test(String(checkinContext.stylingMethod))) || /curling iron|curling wand|hot rollers|frequent heat styling/i.test(profileHeatSignals);
        const isProtective = /wig|braid|cornrow|weave|twist|loc/.test(String(checkinContext.hairState) + ' ' + hairText);

        const cleanseProd = hasScalpBuildup
          ? (findDomainProduct('hair', /clarifying|chelating|shampoo|wig.*scalp/i, /conditioner(?!.*shampoo)|dye|relaxer/i, ['hair_chelating_cleanse', 'hair_cleanse', 'hair_wig_braid_care']) || findDomainProduct('hair', /shampoo/i, /conditioner(?!.*shampoo)|dye|relaxer/i, ['hair_cleanse', 'hair_chelating_cleanse']))
          : findDomainProduct('hair', /shampoo|cleanser/i, /conditioner(?!.*shampoo)|dye|relaxer/i, ['hair_cleanse', 'hair_chelating_cleanse']);
        hairRoutine.push(step(
          hasScalpBuildup ? 'Wash Day Step 1: Chelating / Scalp Cleanse' : 'Wash Day Step 1: Gentle Sulfate-Free Cleanse',
          hasScalpBuildup
            ? 'Massage cleanser onto the scalp and roots to lift hard-water minerals and buildup, then rinse thoroughly with lukewarm water.'
            : 'Focus shampoo on the scalp and let suds rinse through the lengths so strands stay hydrated without friction.',
          cleanseProd,
          true
        ));

        if (hasBreakage || isRelaxedOrColored) {
          const bondOrProteinProd = findDomainProduct('hair', /bond repair|protein treatment/i, /dye|relaxer|heat protect|thermal/i, ['hair_bond_protein']);
          hairRoutine.push(step(
            'Wash Day Step 2: Bond Repair / Strengthening Treatment',
            'Apply bond builder or mild protein treatment evenly from mid-lengths to fragile temple/line-of-demarcation zones per label timing before deep conditioning.',
            bondOrProteinProd,
            true
          ));
        }

        const condProd = findDomainProduct('hair', /deep conditioner|conditioner/i, /shampoo|leave-in|dye|relaxer/i, ['hair_deep_condition', 'hair_condition']);
        hairRoutine.push(step(
          'Wash Day Step 3: Moisture & Slip Conditioning',
          'Coat strands with conditioner or deep conditioner, detangle gently from ends to roots in sections, and rinse cool-to-lukewarm to seal the cuticle.',
          condProd,
          true
        ));

        const leaveInProd = findDomainProduct('hair', /leave-in|mist|moisturizer/i, /shampoo|conditioner(?!.*leave)|dye|relaxer|heat protect|thermal/i, ['hair_leave_in']);
        hairRoutine.push(step(
          'Post-Wash Step 4: Leave-In Hydration & Edge/End Seal',
          isProtective
            ? 'Mist braids/under-wig hair lightly with water-based leave-in and apply a drop of lightweight oil to fragile temples without heavy buildup.'
            : 'Work a dime-sized amount of leave-in through damp hair, then seal ends and temples with a light oil or sealant.',
          leaveInProd || findDomainProduct('hair', /hair oil|sealant/i, /shampoo|conditioner|dye|relaxer/i, ['hair_seal_oil']),
          false
        ));

        if (usesHeat) {
          const heatProd = findDomainProduct('hair', /heat protectant/i, /dye|relaxer/i, ['hair_heat_protect']);
          hairRoutine.push(step(
            'Styling Step 5: Thermal Heat Protection',
            `Apply a dedicated heat protectant evenly to each section before using ${checkinContext.stylingMethod}. Never substitute raw oil or water-based leave-in for thermal protection.`,
            heatProd,
            true
          ));
        } else {
          const stylerProd = findDomainProduct('hair', /setting mousse|foam|lotion|hair gel|edge control|oil sheen/i, /dye|relaxer/i, ['hair_styler', 'hair_wig_braid_care']);
          hairRoutine.push(step(
            'Styling Step 5: Set & Finish',
            `Apply lightweight styler suited to ${checkinContext.stylingMethod} in clean sections and let set completely before separating.`,
            stylerProd,
            false
          ));
        }
      }

      // --- FACE SKIN ROUTINE (strictly domain === 'skin') ---
      // Distinct AM steps (Cleanse, Moisturize, Broad-Spectrum SPF 30+) + concern-specific PM treatment
      const skinRoutine = [];
      if (faceSelected) {
        const hasAcne = /acne|breakout|pore|shine|blemish/.test(skinText + ' ' + triggerText);
        const hasPigment = /dark spot|hyperpigmentation|uneven tone|dullness/.test(skinText + ' ' + triggerText);
        const hasDryBarrier = /dry|dehydrat|tight|redness|barrier|sensitive|reactive|eczema/.test(skinText + ' ' + triggerText);

        const faceCleanseProd = findDomainProduct('skin', /face cleanser|cleanser/i, /moisturizer|cream|lotion|sunscreen|spf|serum|treatment/i, ['skin_cleanse']);
        skinRoutine.push(step(
          'AM & PM Step 1: Gentle Barrier-Safe Cleanse',
          hasDryBarrier
            ? 'Wash for 30–45 seconds with a hydrating, non-stripping facial cleanser using lukewarm water; pat dry with a clean towel without rubbing.'
            : 'Cleanse morning and night with a pH-balanced facial cleanser to clear excess sebum, sweat, and pollution without over-drying.',
          faceCleanseProd,
          true
        ));

        const faceMoistProd = findDomainProduct('skin', /face moisturizer|moisturizer/i, /cleanser|wash|sunscreen|spf|serum|treatment/i, ['skin_moisturize']);
        skinRoutine.push(step(
          'AM Step 2: Barrier Moisturizer (Distinct from SPF)',
          hasDryBarrier
            ? 'Apply a rich ceramide or barrier-repair moisturizer onto slightly damp skin before sunscreen to lock in hydration.'
            : 'Smooth a lightweight, non-comedogenic facial moisturizer over face and neck before applying sunscreen.',
          faceMoistProd,
          true
        ));

        const spfProd = findDomainProduct('skin', /sunscreen|spf/i, /cleanser|wash|moisturizer|cream|serum|treatment/i, ['skin_spf']);
        skinRoutine.push(step(
          'AM Step 3: Broad-Spectrum SPF 30+ Protection',
          hasPigment
            ? 'Apply two finger-lengths of broad-spectrum SPF 30+ as your final AM step—essential on melanin-rich skin to stop UV light from darkening existing hyperpigmentation.'
            : 'Finish every morning routine with broad-spectrum SPF 30+ across face, hairline, and neck.',
          spfProd,
          true
        ));

        if (hasAcne || hasPigment || hasDryBarrier) {
          const faceTreatProd = findDomainProduct('skin', /face treatment|serum/i, /cleanser|wash|sunscreen|spf|moisturizer|cream/i, ['skin_treatment']);
          let treatDetail = 'PM: Apply 2–3 drops of a targeted treatment serum onto clean, dry skin, then follow with moisturizer.';
          if (hasPigment && hasAcne) {
            treatDetail = 'PM Treatment & Recovery: Apply one targeted active (such as azelaic acid or niacinamide) on clean skin, then seal with moisturizer. Do not stack multiple harsh acids or retinoids on the same night.';
          } else if (hasPigment) {
            treatDetail = 'PM Treatment & Recovery: Apply a melanin-safe brightening treatment (azelaic acid, alpha arbutin, tranexamic acid, or gentle retinoid) evenly to fade dark marks, then follow with barrier moisturizer.';
          } else if (hasAcne) {
            treatDetail = 'PM Treatment & Recovery: Apply a thin layer of acne treatment (salicylic acid, benzoyl peroxide, or adapalene/retinoid) on dry skin, then follow with moisturizer; alternate nights if dryness occurs.';
          } else if (hasDryBarrier) {
            treatDetail = 'PM Recovery: Press a hydrating barrier serum (hyaluronic acid, panthenol, or centella) onto damp skin, then seal with ceramide moisturizer.';
          }
          skinRoutine.push(step(
            'PM Step 4: Targeted Treatment & Barrier Recovery',
            treatDetail,
            faceTreatProd,
            false
          ));
        }
      }

      // --- BODY CARE ROUTINE (strictly domain === 'body') ---
      // Distinct treatment logic for KP, ingrowns/razor bumps, body acne, dark marks, dryness, and friction
      const bodyRoutine = [];
      if (bodySelected) {
        const hasKP = /keratosis pilaris|\bkp\b|body bumps/.test(bodyText + ' ' + triggerText);
        const hasIngrowns = /ingrown|razor bump/.test(bodyText + ' ' + triggerText);
        const hasBodyAcne = /back|chest breakout|body acne/.test(bodyText + ' ' + triggerText);
        const hasBodyDarkMarks = /body dark mark|uneven tone/.test(bodyText + ' ' + triggerText);
        const hasChafing = /chaf|sweat|friction/.test(bodyText + ' ' + triggerText);
        const hasDryRough = /dry|ashy|rough|elbow|knee|heel|eczema|butter|oil|layering/.test(bodyText + ' ' + triggerText);

        const bodyCleanseProd = hasBodyAcne
          ? (findDomainProduct('body', /body wash|bar soap|body scrub|exfoliant/i, /lotion|cream|butter|oil|powder|deodorant|perfume/i, ['body_cleanse', 'body_exfoliate_treat']) || findDomainProduct('body', /body wash|bar soap/i, /lotion|cream|butter|oil|powder|deodorant|perfume/i, ['body_cleanse']))
          : findDomainProduct('body', /body wash|bar soap/i, /lotion|cream|butter|oil|powder|deodorant|perfume/i, ['body_cleanse']);
        bodyRoutine.push(step(
          'Shower Step 1: Gentle pH-Balanced Body Cleanse',
          hasBodyAcne
            ? 'Cleanse back/chest and body with a non-stripping wash (or targeted salicylic/benzoyl wash on breakout zones, rinsing thoroughly) using lukewarm water.'
            : 'Cleanse with a hydrating body wash or moisturizing bar soap using warm (not scalding) water so skin lipids stay intact.',
          bodyCleanseProd,
          true
        ));

        if (hasKP || hasIngrowns || hasBodyAcne || hasBodyDarkMarks) {
          const targetedBodyProd = findDomainProduct('body', /body scrub|exfoliant|body lotion|cream/i, /wash|soap|powder|deodorant|perfume/i, ['body_exfoliate_treat']);
          let bodyTreatDetail = 'Apply targeted body treatment to affected areas on clean, dry skin per label directions.';
          if (hasKP) {
            bodyTreatDetail = 'For Keratosis Pilaris (KP): Apply a lactic acid, glycolic acid, or urea exfoliating body lotion/treatment onto dry bumpy arms/thighs 3–4x weekly—avoid harsh physical scrubbing that triggers dark marks.';
          } else if (hasIngrowns) {
            bodyTreatDetail = 'For Ingrown Hairs / Razor Bumps: Use a gentle salicylic (BHA) or glycolic/lactic treatment on intact skin 24+ hours after hair removal (never on freshly shaved or broken skin).';
          } else if (hasBodyAcne) {
            bodyTreatDetail = 'For Back / Chest Breakouts: Apply a leave-on salicylic acid or benzoyl peroxide body treatment on clean, dry breakout zones; let dry before dressing to avoid fabric bleaching.';
          } else if (hasBodyDarkMarks) {
            bodyTreatDetail = 'For Body Dark Marks / Uneven Tone: Use a gentle lactic/mandelic acid or niacinamide body lotion consistently and protect exposed areas with SPF 30+ outdoors.';
          }
          bodyRoutine.push(step(
            'Post-Shower Step 2: Targeted Body Concern Treatment',
            bodyTreatDetail,
            targetedBodyProd,
            true
          ));
        }

        const bodyMoistProd = findDomainProduct('body', /body lotion|cream|body butter/i, /wash|soap|scrub|powder|deodorant|perfume/i, ['body_moisturize']);
        bodyRoutine.push(step(
          'Post-Shower Step 3: Damp-Skin Body Moisturizer',
          'Within 3 minutes of patting dry, apply body lotion or cream onto slightly damp skin to trap water in the stratum corneum.',
          bodyMoistProd,
          true
        ));

        if (hasDryRough) {
          const bodySealProd = findDomainProduct('body', /body oil|body butter/i, /wash|soap|scrub|powder|deodorant|perfume/i, ['body_seal_oil_butter']);
          bodyRoutine.push(step(
            'Post-Shower Step 4: Body Oil / Butter Occlusive Seal',
            'Layer body oil or whipped body butter over elbows, knees, heels, and dry areas to prevent ashiness and transepidermal water loss.',
            bodySealProd,
            false
          ));
        }

        if (hasChafing || /powder/.test(bodyText)) {
          const bodyPowderProd = findDomainProduct('body', /body powder|dusting powder/i, /wash|soap|scrub|deodorant|perfume/i, ['body_powder']);
          bodyRoutine.push(step(
            'Finishing Step 5: Breathable Dusting Powder on Friction Zones',
            'Lightly dust talc-free or homemade body powder with a puff on inner thighs, underbust, and skin folds after moisturizer absorbs to prevent chafing.',
            bodyPowderProd,
            false
          ));
        }

        const deoProd = findDomainProduct('body', /deodorant/i, /wash|soap|scrub|lotion|cream|butter|oil|powder|perfume/i, ['body_deodorant']);
        const scentProd = findDomainProduct('body', /perfume|scents/i, /wash|soap|scrub|lotion|cream|butter|oil|powder|deodorant/i, ['body_fragrance']);
        if (deoProd || scentProd || /deodorant|perfume|scent/.test(bodyText)) {
          const combinedFresh = [
            deoProd ? `${deoProd} (From Stash)` : null,
            scentProd ? `${scentProd} (From Stash)` : null
          ].filter(Boolean).join(' + ');
          bodyRoutine.push(step(
            'Daily Freshness Step 6: Deodorant & Fragrance Layering',
            'Apply deodorant to clean, dry underarms, then layer perfume or body mist onto moisturized pulse points (wrists, neck, behind ears) for longer wear.',
            combinedFresh || 'Not in your stash — see Store Pick below',
            false
          ));
        }
      }

      return {
        climateImpact: 'Routine steps are tailored to your selected profile concerns, hair/styling state, and stash.',
        rootCauseInsights: [],
        hairAssessment: hairSelected ? `Hair & Scalp Focus: ${[...hairConcerns, ...(p.hairChemical || [])].join(', ') || checkinContext.hairState}.` : '',
        skinAssessment: faceSelected ? `Face Skin Focus: ${[p.faceType, ...faceConcerns].filter(Boolean).join(', ') || 'Daily barrier, hydration & SPF 30+ care'}.` : '',
        selectedConcerns: { hair: hairConcerns, face: faceConcerns, body: bodyConcerns },
        hairRoutine,
        skinRoutine,
        bodyRoutine,
        stylingGuide: {
          method: checkinContext.stylingMethod,
          prepAndProtection: 'Use a dedicated heat protectant before direct heat; keep tension low around the hairline.',
          recommendedProducts: [],
          techniqueAndTakedown: 'Work in sections, avoid painful tension, and remove styles gently.'
        },
        proTreatments: [],
        missingProducts: []
      };
    }

    function cleanFalseStashLackNote(text) {
      if (!text) return "";
      return String(text)
        .replace(/\s*\(?Stash lacks[^)\n]*\)?/gi, "")
        .replace(/\s*\(?Lacks [^)\n]* in stash\)?/gi, "")
        .trim();
    }

    function sanitizeRoutineStepAssignments(steps, domain, fallbackSteps) {
      const inv = Array.isArray(state.inventory) ? state.inventory : [];
      const baseList = Array.isArray(fallbackSteps) && fallbackSteps.length ? fallbackSteps : (Array.isArray(steps) ? steps : []);

      const isWrongDomainProduct = (prodName) => {
        if (!prodName) return false;
        const lower = String(prodName).toLowerCase();
        const stashMatch = inv.find(x => x && x.name && lower.includes(String(x.name).toLowerCase()));
        if (stashMatch && stashMatch.domain && stashMatch.domain !== domain) return true;
        if (domain === 'hair') {
          if (/\b(facial|face cleanser|face moisturizer|face treatment|tretinoin|retin-a|retinol|adapalene|sunscreen|spf|micellar|cleansing balm|body wash|bar soap|body lotion|body butter|body powder|deodorant|perfume|eau de parfum|cerave facial|la roche-posay|e\.l\.f\. skin)\b/i.test(lower)) {
            return true;
          }
        } else if (domain === 'skin') {
          if (/\b(shampoo|conditioner|hair oil|hair dye|hair gel|edge control|relaxer|mousse|oil sheen|bond repair|olaplex|aunt jackie|mielle|sheamoisture.*masque|body wash|bar soap|body butter|body powder|deodorant|perfume)\b/i.test(lower)) {
            return true;
          }
        } else if (domain === 'body') {
          if (/\b(shampoo|conditioner|hair dye|edge control|relaxer|oil sheen|olaplex|aunt jackie|face cleanser|face moisturizer|tretinoin|retin-a|facial)\b/i.test(lower)) {
            return true;
          }
        }
        return false;
      };

      const matchAiStepForFallback = (fb, idx) => {
        if (!Array.isArray(steps) || !steps.length) return null;
        const fbKey = `${fb.step || ''} ${fb.detail || ''}`.toLowerCase();
        const roleMatcher = domain === 'hair'
          ? (/cleanse|wash|chelating/.test(fbKey) ? /cleanse|wash|shampoo|chelating/i
            : /bond|protein/.test(fbKey) ? /bond|protein|strength/i
            : /condition/.test(fbKey) ? /condition|detangl/i
            : /heat|thermal/.test(fbKey) ? /heat|thermal/i
            : /leave-in|hydration/.test(fbKey) ? /leave-in|hydrat|seal/i
            : /set|finish|style/.test(fbKey) ? /set|finish|style|curl/i
            : null)
          : domain === 'skin'
            ? (/cleanse/.test(fbKey) ? /cleanse|wash/i
              : /spf|sunscreen/.test(fbKey) ? /spf|sunscreen/i
              : /treatment|serum|pm/.test(fbKey) ? /treatment|serum|active|pm/i
              : /moistur/.test(fbKey) ? /moistur|ceramide|barrier/i
              : null)
            : (/cleanse|shower/.test(fbKey) ? /cleanse|shower/i
              : /targeted|keratosis|ingrown|breakout|dark mark/.test(fbKey) ? /targeted|keratosis|ingrown|breakout|dark mark|treatment/i
              : /lotion|cream|moisturizer/.test(fbKey) ? /lotion|cream|moistur/i
              : /oil|butter|seal/.test(fbKey) ? /oil|butter|seal/i
              : /powder|friction/.test(fbKey) ? /powder|friction/i
              : /deodorant|fragrance/.test(fbKey) ? /deodorant|fragrance|fresh/i
              : null);
        if (roleMatcher) {
          const hit = steps.find(s => s && roleMatcher.test(`${s.step || ''} ${s.detail || ''}`));
          if (hit) return hit;
        }
        return steps[idx] || null;
      };

      return baseList.map((fb, idx) => {
        const aiStep = matchAiStepForFallback(fb, idx);
        const stepTitle = cleanFalseStashLackNote((aiStep && aiStep.step) || fb.step);
        const stepDetail = cleanFalseStashLackNote((aiStep && aiStep.detail) || fb.detail);
        const aiProd = cleanFalseStashLackNote((aiStep && aiStep.productUsed) || '');

        let chosenProd = fb.productUsed;
        if (aiProd && !/^none\b/i.test(aiProd) && !/not in (your )?stash/i.test(aiProd) && !isWrongDomainProduct(aiProd)) {
          const verifiedMatches = inv.filter(x => {
            if (!x || !x.name || x.stockStatus === 'empty' || x.domain !== domain) return false;
            const cls = x.verifiedRole ? x : classifyProductIdentity(x);
            if (!cls.roleVerified || cls.verifiedRole === 'unverified_role' || cls.verifiedRole === 'hair_wig_adhesive') return false;
            if (/lace melt|melt spray|wig glue|lace glue|wig bond|bonding glue/i.test(`${x.name || ''} ${cls.category || ''}`)) return false;
            return aiProd.toLowerCase().includes(String(x.name).toLowerCase());
          });
          if (verifiedMatches.length > 1) {
            chosenProd = verifiedMatches.map(m => `${m.name} (From Stash)`).join(' + ');
          } else if (verifiedMatches.length === 1) {
            chosenProd = `${verifiedMatches[0].name} (From Stash)`;
          }
        }

        if (isWrongDomainProduct(chosenProd)) {
          chosenProd = fb.productUsed;
        }

        return {
          step: stepTitle || fb.step,
          detail: stepDetail || fb.detail,
          productUsed: chosenProd,
          essential: Boolean(fb.essential)
        };
      });
    }

    function ensureNonEmptySteps(steps, fallbackSteps, domain = "hair") {
      return sanitizeRoutineStepAssignments(steps, domain, fallbackSteps);
    }

    function buildRootCauseRoutineLinks(sourceR, finalHairSteps, finalSkinSteps, finalBodySteps) {
      const p = state.profile || {};
      const ctx = getCheckinContext();
      const rawInsights = Array.isArray(sourceR.rootCauseInsights) ? sourceR.rootCauseInsights : [];

      const findStepMatch = (domain, regex) => {
        const list = domain === "hair" ? finalHairSteps : domain === "skin" ? finalSkinSteps : finalBodySteps;
        if (!list.length) return null;
        return list.find(s => regex.test(`${s.step} ${s.detail}`)) || list[0];
      };

      const linked = [];
      const addItem = (cause, domain, stepRegex, chemistryMechanism) => {
        const matchedStep = findStepMatch(domain, stepRegex);
        if (!matchedStep) return;
        const prod = String(matchedStep.productUsed || "Not in your stash — see Store Pick below").trim();
        if (linked.some(x => x.cause.toLowerCase() === cause.toLowerCase())) return;
        linked.push({
          cause,
          domain,
          stepName: matchedStep.step,
          productFix: prod,
          fix: `${chemistryMechanism} Applied in "${matchedStep.step}" using ${prod}.`
        });
      };

      (ctx.triggers || []).forEach(trig => {
        const tl = trig.toLowerCase();
        if (/temple|edge|wig|braid/.test(tl)) {
          addItem(trig, "hair", /leave-in|condition|cleanse/i, "Reduces mechanical friction and replenishes moisture along fragile vellus temple hairs without heavy pore-clogging buildup.");
        } else if (/heat|curl drop/.test(tl)) {
          addItem(trig, "hair", /heat|thermal|set|style/i, "Forms a silicone/polymer thermal shield before direct heat so cuticles don't scorch or revert in humidity.");
        } else if (/hard water|mineral|buildup/.test(tl)) {
          addItem(trig, "hair", /cleanse|wash/i, "Lifts calcium/magnesium mineral film and resets scalp/hair pH to 4.5–5.5 so moisture penetrates.");
        } else if (/protein|moisture|imbalance/.test(tl)) {
          addItem(trig, "hair", /bond|condition|leave-in/i, "Balances hydrolyzed protein strength with humectant slip so strands stay elastic without snapping.");
        } else if (/shift|sleep|hormon|stress|barrier|over-exfoliation/.test(tl)) {
          addItem(trig, "skin", /moistur|cleanse|treatment/i, "Supports stratum corneum lipids and spaces active ingredients so melanin-rich skin avoids rebound post-inflammatory hyperpigmentation.");
        } else if (/chaf|sweat|friction/.test(tl)) {
          addItem(trig, "body", /powder|friction|moistur/i, "Creates a breathable moisture-and-friction barrier on intact skin.");
        } else if (/kp|ingrown|dryness|soap/.test(tl)) {
          addItem(trig, "body", /targeted|cleanse|moistur/i, "Cleanses gently without stripping lipids, then softens keratin plugs on damp skin.");
        }
      });

      if (finalHairSteps.length && !linked.some(x => x.domain === "hair")) {
        const hairConcernLabel = [...(p.hairIssues || []), ...(p.hairGoals || [])].slice(0, 2).join(" & ") || "Hair & scalp balance";
        addItem(hairConcernLabel, "hair", /bond|leave-in|condition|cleanse/i, "Balances pH cleansing, cuticle slip, and bond/moisture protection matched to your hair state and chemical history.");
      }
      if (finalSkinSteps.length && !linked.some(x => x.domain === "skin")) {
        const skinConcernLabel = (p.faceConcerns || []).slice(0, 2).join(" & ") || "Face barrier & tone protection";
        addItem(skinConcernLabel, "skin", /treatment|sunscreen|moistur/i, "Pairs gentle barrier hydration with targeted care and daily broad-spectrum SPF 30+ to protect against UV darkening.");
      }
      if (finalBodySteps.length && !linked.some(x => x.domain === "body")) {
        const bodyConcernLabel = (p.bodyConcerns || []).slice(0, 2).join(" & ") || "Body moisture & texture";
        addItem(bodyConcernLabel, "body", /targeted|moistur|cleanse/i, "Seals hydration on damp skin and keeps targeted care away from irritated areas.");
      }

      rawInsights.forEach(rc => {
        const causeText = cleanFalseStashLackNote(rc && rc.cause);
        const fixText = cleanFalseStashLackNote(rc && rc.fix);
        if (!causeText) return;
        const cl = `${causeText} ${fixText}`.toLowerCase();
        const domain = /face|skin|acne|pigment|dark spot|spf|barrier|retinoid/.test(cl) && finalSkinSteps.length
          ? "skin"
          : /body|chaf|kp|ingrown|lotion|powder/.test(cl) && finalBodySteps.length
            ? "body"
            : finalHairSteps.length ? "hair" : (finalSkinSteps.length ? "skin" : "body");
        const stepRegex = /heat|thermal/.test(cl) ? /heat|thermal/i
          : /leave-in|ends|moisture|seal/.test(cl) ? /leave-in|moistur/i
          : /bond|protein/.test(cl) ? /bond|protein/i
          : /condition|detangl/.test(cl) ? /condition/i
          : /cleanse|shampoo|scalp|buildup/.test(cl) ? /cleanse|wash|shower/i
          : /spf|sunscreen/.test(cl) ? /sunscreen/i
          : /treatment|acne|dark|kp/.test(cl) ? /targeted|treatment|cleanse/i
          : /./;
        const matchedStep = findStepMatch(domain, stepRegex);
        if (!matchedStep) return;
        const existingIdx = linked.findIndex(x => x.cause.toLowerCase() === causeText.toLowerCase());
        const prod = String(matchedStep.productUsed || "Not in your stash — see Store Pick below").trim();
        const mergedObj = {
          cause: causeText,
          domain,
          stepName: matchedStep.step,
          productFix: prod,
          fix: `${fixText ? fixText + " " : ""}Routine step: "${matchedStep.step}" -> ${prod}.`
        };
        if (existingIdx >= 0) linked[existingIdx] = mergedObj;
        else linked.push(mergedObj);
      });

      return linked.slice(0, 6);
    }

    function buildPersonalizedStylingGuide() {
      const p = state.profile || {};
      const ctx = getCheckinContext();
      const mode = String(ctx.hairState || state.currentHairState || 'Relaxed Hair (Out / Styled)');
      const method = String(ctx.stylingMethod || state.selectedStylingMethod || 'None / Air Dry');
      const texture = (p.hairTexture || []).join(', ');
      const chemistry = (p.hairChemical || []).join(', ');
      const issues = (p.hairIssues || []).join(', ');
      const goals = (p.hairGoals || []).join(', ');
      const signals = `${issues} ${goals} ${(ctx.triggers || []).join(' ')} ${ctx.note || ''}`.toLowerCase();
      const fragile = /breakage|brittle|demarcation|thinning|shedding|temple|edge|damage|bleach|lighten/.test(`${signals} ${chemistry}`.toLowerCase());
      const heatSensitive = fragile || /fine strands|relaxed|colored|dyed|bleached|highlighted/i.test(`${texture} ${chemistry}`);
      let styles = [];
      let prep = '';
      let technique = '';
      let roller = '';

      if (/Wearing a Wig/.test(mode)) {
        styles = ['A glueless, low-tension wig with a satin/velvet grip', 'A loose side or middle part on the unit, without pulling the natural hairline', 'A low-friction satin-lined style for off-duty wear'];
        prep = 'Keep the hair underneath clean and fully dry before covering it. Use a breathable cap and avoid adhesive or tight bands if the hairline is irritated.';
        technique = 'Do not roller-set or tightly style the covered hair. Remove the unit regularly, cleanse the scalp as needed, and check the temples for friction or tenderness.';
        roller = 'Roller styling applies to the wig unit only: use large, smooth rollers on the unit if its fiber type allows it. Follow the wig manufacturer’s heat limit; do not apply heat to synthetic fibers unless explicitly heat-safe.';
      } else if (/Wig Prep/.test(mode)) {
        styles = ['Large, loose cornrows with minimal tension', 'A few flat twists if they lie comfortably under the unit', 'A smooth, low-bulk braid pattern that does not pull at the temples'];
        prep = 'Detangle gently, moisturize lightly, and let the hair dry completely before installing the wig. Avoid heavy creams that can cause buildup under the cap.';
        technique = 'Keep braid size and tension comfortable; leave edges out of tight anchor points and use a satin-lined cap or grip.';
        roller = 'Skip rollers while the hair is braided for wig prep. Choose a roller set after takedown, cleansing, and gentle detangling instead.';
      } else if (/Braid Extensions Installed/.test(mode)) {
        styles = ['A loose low ponytail or low bun using a soft scrunchie', 'A loose half-up style only if it does not pull at the braid roots', 'A scarf style that avoids tension at the edges'];
        prep = 'Keep scalp care lightweight and targeted. Avoid layering heavy creams or oils at the braid base, where buildup can collect.';
        technique = 'Do not add rollers or tight updos to installed extensions. Change the direction of ponytails, avoid prolonged tension, and take down any style that feels tight or causes soreness.';
        roller = 'Rollers are not recommended on installed extensions or braid roots. Style the braids loosely; save roller setting for after takedown and recovery.';
      } else if (/Braid Takedown/.test(mode)) {
        styles = ['A loose, low-manipulation wash-and-condition recovery period', 'A gentle twist-out only after detangling and the hair feels strong', 'A loose braid-out after recovery, with ends protected'];
        prep = 'Prioritize careful takedown, detangling in sections with slip, cleansing, and conditioning. Assess shedding versus breakage without forcing knots apart.';
        technique = 'Avoid immediate tight styles, extensions, high-tension ponytails, and repeated roller manipulation. Give the hair a recovery window before a set.';
        roller = 'Pause roller setting during takedown/recovery if there is tangling, tenderness, or breakage. Resume only when detangled and comfortable, using large rollers and low tension.';
      } else if (/Natural/.test(mode)) {
        styles = ['Two-strand twist-out or chunky twist-out', 'Braid-out or flat-twist-out for a stretched, defined finish', 'Large flexi-rod or perm-rod set for defined curls', 'Loose wash-and-go if the hair is healthy enough for the required detangling'];
        prep = 'Work on clean, conditioned hair with a light leave-in if needed. Use a setting foam or gel suited to your texture; avoid stacking several stylers.';
        technique = 'For twist-outs and braid-outs, use medium-to-large sections for less manipulation. Allow the set to dry fully, separate gently with lightly oiled fingertips if appropriate, and protect the style at night.';
        roller = /Flexi Rods|Foam|Sponge|Magnetic/i.test(method) ? 'Use flexi rods, perm rods, or magnetic rollers on damp—not dripping—hair with a light setting product. Smooth ends carefully and let hair dry fully before removing.' : 'For a roller set, choose large magnetic rollers for a stretched finish or flexi/perm rods for more curl definition. Keep sections manageable and tension comfortable.';
      } else {
        styles = ['Large magnetic-roller set for a smooth, voluminous finish', 'A wrap or pin-curl set for a low-manipulation finish', 'Large flexi-rod set for soft curls without a curling iron'];
        prep = 'Start with clean, conditioned hair and use a light leave-in only where needed. If using heat, apply a dedicated thermal protectant; leave-in or oil alone is not a substitute.';
        technique = 'Use smooth, even sections and secure rollers without pulling at the hairline. Allow curls to cool or dry completely, remove gently, and avoid brushing aggressively.';
        roller = /Hot Rollers|Curling Iron|Curling Wand/i.test(method) ? 'Use hot rollers only on fully dry hair with thermal protectant, moderate heat, and complete cooling before removal.' : 'For a lower-heat set, use magnetic rollers on damp hair with setting lotion/foam and dry completely. Use end papers if needed to protect ends.';
      }

      if (fragile) {
        styles = styles.filter(x => !/high|tight|wash-and-go/i.test(x));
        styles.unshift('A loose, low-manipulation style with ends tucked or protected');
        prep += ' Your profile/check-in flags fragility or breakage: prioritize recovery and avoid tension, small tight rollers, and repeated manipulation.';
        technique += ' Stop if you feel pulling, scalp pain, or see increased breakage; avoid tight roller clips around the temples.';
      }
      if (heatSensitive) {
        roller += ' Because your profile/check-in indicates a more fragile or chemically/color-treated state, prefer heatless rollers; if direct heat is unavoidable, use the lowest effective setting and a dedicated heat protectant.';
      }
      return { mode, method, texture, chemistry, issues, styles: [...new Set(styles)].slice(0, 4), prep, technique, roller };
    }


   
    function clearRoutineSubTabDone(domain) {
      if (!state.completedSteps || typeof state.completedSteps !== "object") return;
      Object.keys(state.completedSteps).forEach((k) => {
        if (k.startsWith(`${domain}:`)) delete state.completedSteps[k];
      });
      saveState();
      const rds = document.getElementById("routineDomainSelect"); if (rds) rds.value = state.activeRoutineSubTab;
      renderAIRoutine(state.lastAIRoutine || buildConcernRoutinePlan());
    }

 function toggleRoutineStepDone(domain, idx) {
      if (!state.completedSteps || typeof state.completedSteps !== "object") state.completedSteps = {};
      const key = `${domain}:${idx}`;
      state.completedSteps[key] = !state.completedSteps[key];
      saveState();
      const rds = document.getElementById("routineDomainSelect"); if (rds) rds.value = state.activeRoutineSubTab;
      renderAIRoutine(state.lastAIRoutine || buildConcernRoutinePlan());
    }

    function renderAIRoutine(r) {
      const box = document.getElementById("aiResultContainer");
      const fallbackPlan = buildConcernRoutinePlan();
      const sourceR = r && typeof r === "object" ? r : fallbackPlan;
      const isFallbackPlan = Boolean(sourceR._isFallback);

      const fullHairSteps = fallbackPlan.hairRoutine.length ? ensureNonEmptySteps(sourceR.hairRoutine, fallbackPlan.hairRoutine, "hair") : [];
      const fullSkinSteps = fallbackPlan.skinRoutine.length ? ensureNonEmptySteps(sourceR.skinRoutine, fallbackPlan.skinRoutine, "skin") : [];
      const fullBodySteps = fallbackPlan.bodyRoutine.length ? ensureNonEmptySteps(sourceR.bodyRoutine, fallbackPlan.bodyRoutine, "body") : [];

      const hairSteps = state.lowEnergyMode ? fullHairSteps.filter(s => s.essential) : fullHairSteps;
      const skinSteps = state.lowEnergyMode ? fullSkinSteps.filter(s => s.essential) : fullSkinSteps;
      const bodySteps = state.lowEnergyMode ? fullBodySteps.filter(s => s.essential) : fullBodySteps;

      const finalHairSteps = hairSteps.length ? hairSteps : fullHairSteps;
      const finalSkinSteps = skinSteps.length ? skinSteps : fullSkinSteps;
      const finalBodySteps = bodySteps.length ? bodySteps : fullBodySteps;

      const activeSub = ["hair", "skin", "body"].includes(state.activeRoutineSubTab) ? state.activeRoutineSubTab : "hair";
      ["hair", "skin", "body"].forEach(k => {
        const btn = document.getElementById(`rtab-${k}`);
        if (!btn) return;
        btn.className = k === activeSub
          ? "py-2 px-2 rounded-xl bg-[#D49B38] text-[#12100E] flex items-center justify-center gap-1"
          : "py-2 px-2 rounded-xl bg-[#241F1B] border border-[#3A332D] text-[#E6DDD2] flex items-center justify-center gap-1";
      });

      const isCrossDomainMistake = (item, targetDomain) => {
        if (!item) return true;
        if (item.domain && item.domain !== targetDomain) return true;
        const txt = `${item.category || ''} ${item.name || ''}`.toLowerCase();
        if (targetDomain === 'hair') {
          return /face cleanser|face moisturizer|face treatment|sunscreen|spf|tretinoin|retin-a|cerave|la roche-posay|body wash|bar soap|body lotion|body butter|body powder|deodorant|perfume/i.test(txt);
        }
        if (targetDomain === 'skin') {
          return /shampoo|conditioner|hair oil|hair dye|hair gel|edge control|relaxer|oil sheen|olaplex|aunt jackie|body wash|bar soap|body butter|body powder|deodorant|perfume/i.test(txt);
        }
        if (targetDomain === 'body') {
          return /shampoo|conditioner|hair dye|edge control|relaxer|oil sheen|olaplex|aunt jackie|face cleanser|face moisturizer|tretinoin|retin-a/i.test(txt);
        }
        return false;
      };

      const invNames = new Set((state.inventory || []).filter(x => x && x.stockStatus !== "empty").map(x => String(x && x.name || "").toLowerCase().trim()));
      const rawAdditions = Array.isArray(sourceR.missingProducts) ? sourceR.missingProducts : [];
      const additionsList = rawAdditions.filter(m => m && m.name && !invNames.has(String(m.name).toLowerCase().trim()) && m.domain === activeSub && !isCrossDomainMistake(m, activeSub));

      const allLinkedRootCauses = buildRootCauseRoutineLinks(sourceR, finalHairSteps, finalSkinSteps, finalBodySteps);
      const linkedRootCauses = (() => {
        const seen = new Set();
        return allLinkedRootCauses.filter(rc => {
          if (!rc || rc.domain !== activeSub) return false;
          const key = String(rc.label || rc.title || "").trim().toLowerCase();
          if (!key || seen.has(key)) return false;
          seen.add(key);
          return true;
        });
      })();

      const recommendationForStep = (step, domain) => {
        const missing = /not in your stash/i.test(String(step.productUsed || ''));
        if (!missing) return '';
        const title = `${step.step || ''} ${step.detail || ''}`.toLowerCase();
        const role = domain === 'hair'
          ? (/cleanse|wash\s*day|chelating/.test(title) ? /shampoo|cleanser|clarifying|chelating/i
            : /bond|protein|strength/.test(title) ? /bond|protein|treatment|repair|restructurizer/i
            : /condition/.test(title) ? /conditioner|mask|masque/i
            : /heat|thermal/.test(title) ? /heat protectant/i
            : /leave-in|hydration|seal/.test(title) ? /leave.?in|moisturizer|mist|hair oil|sealant/i
            : /set|finish|style/.test(title) ? /mousse|foam|setting|gel|oil sheen|edge/i
            : /shampoo|conditioner|leave-in|bond|heat|oil/i)
          : domain === 'skin'
            ? (/cleanse/.test(title) ? /face cleanser|cleanser/i
              : /sunscreen|spf/.test(title) ? /sunscreen|spf/i
              : /moistur|ceramide|barrier/.test(title) ? /face moisturizer|moisturizer|cream/i
              : /treatment|serum|brighten|acne/.test(title) ? /face treatment|serum|azelaic|benzoyl|retinoid|niacinamide/i
              : /face cleanser|face moisturizer|sunscreen|face treatment/i)
            : (/cleanse|shower/.test(title) ? /body wash|bar soap|scrub|exfoliant/i
              : /targeted|keratosis|ingrown|breakout|dark mark/.test(title) ? /body lotion|cream|body scrub|exfoliant/i
              : /oil.*butter|occlusive|seal/.test(title) ? /body oil|body butter/i
              : /powder|friction|chaf/.test(title) ? /body powder|dusting powder/i
              : /deodorant|fragrance|scent/.test(title) ? /deodorant|perfume|scents/i
              : /body lotion|cream|body butter/i);

        let rec = additionsList.find(m => m.domain === domain && !isCrossDomainMistake(m, domain) && role.test(`${m.category || ''} ${m.name || ''}`));
        if (!rec && typeof CATALOG_CANDIDATES !== 'undefined') {
          const catHit = CATALOG_CANDIDATES.find(c => c.domain === domain && !invNames.has(String(c.name || '').toLowerCase().trim()) && !isCrossDomainMistake(c, domain) && role.test(`${c.category || ''} ${c.name || ''}`));
          if (catHit) {
            const prefStore = (getEffectiveStores() || []).find(s => (catHit.stores || []).some(x => x.toLowerCase() === s.toLowerCase())) || (catHit.stores && catHit.stores[0]) || 'Target';
            rec = {
              name: catHit.name,
              domain: catHit.domain,
              category: catHit.category,
              bestStore: prefStore,
              store: prefStore,
              price: `$${Number(catHit.priceNum).toFixed(2)}`,
              estimatedPrice: `$${Number(catHit.priceNum).toFixed(2)}`,
              reason: catHit.why
            };
            if (!additionsList.some(x => String(x.name || '').toLowerCase() === catHit.name.toLowerCase())) {
              additionsList.push(rec);
            }
          }
        }
        return rec
          ? `<div class="mt-1.5 text-[11px] text-[#8E5D14]"><strong>Suggested Store Pick:</strong> ${escapeAttr(rec.name)}${rec.reason ? ` — ${escapeAttr(rec.reason)}` : ''}</div>`
          : '';
      };

      const activeSteps = activeSub === "hair" ? finalHairSteps : activeSub === "skin" ? finalSkinSteps : finalBodySteps;
      const domainLabels = { hair: "Hair & Scalp", skin: "Face / Skin", body: "Body Care" };
      const compatReport = evaluateIngredientCompatibility(activeSub, activeSteps, state.inventory);

      if (!activeSteps.length) {
        box.innerHTML = `
          <div class="studio-card p-4 space-y-2.5 text-xs">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold">No ${escapeAttr(domainLabels[activeSub])} Routine Generated Yet</h3>
              <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F8F3EA] text-[#8E5D14]">${escapeAttr(domainLabels[activeSub])}</span>
            </div>
            <p class="text-[#594E47]">No ${escapeAttr(domainLabels[activeSub].toLowerCase())} concerns or check-in triggers are selected right now. Select concerns in <strong>Profile &amp; Pro</strong> or tap symptoms/triggers in <strong>Check-In</strong>, then tap <strong>Build Routines</strong>.</p>
            <div class="flex gap-2 pt-1">
              <button type="button" onclick="switchTab('profile')" class="px-3 py-2 rounded-xl bg-[#12100E] text-white font-semibold">Open Profile Builder</button>
              <button type="button" onclick="switchTab('checkin')" class="px-3 py-2 rounded-xl border border-[#DCD4C8] bg-[#FAF6F0] font-semibold">Back to Check-In</button>
            </div>
          </div>
        `;
        return;
      }

      const fallbackBannerHtml = isFallbackPlan
        ? `<div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900"><strong>Offline / Profile-Driven Routine:</strong> Built directly from your saved Profile, Check-In, and Stash while the live AI service was unavailable.</div>`
        : "";

      const compatHtml = `
        <div class="p-3 rounded-xl bg-[#FAF6F0] border border-[#E2DBD0] space-y-1 text-xs">
          <div class="font-bold text-[#12100E]">🧪 Ingredient &amp; Formula Compatibility (${escapeAttr(domainLabels[activeSub])})</div>
          <p class="text-[#594E47]">${escapeAttr(compatReport.summary)}</p>
          ${compatReport.warnings.length ? `<ul class="list-disc pl-5 text-[11px] text-[#8E5D14] space-y-0.5 pt-0.5">${compatReport.warnings.map(w => `<li>${escapeAttr(w)}</li>`).join("")}</ul>` : ""}
        </div>
      `;

      box.innerHTML = `
        <div class="studio-card p-4 space-y-3">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h3 class="text-sm font-bold">${escapeAttr(domainLabels[activeSub])} Care Plan</h3>
              <div class="text-[11px] text-[#675E57] mt-0.5">${(() => {
                const doneCount = activeSteps.filter((_, i) => Boolean(state.completedSteps && state.completedSteps[`${activeSub}:${i}`])).length;
                const stashCount = activeSteps.filter(s => /\(From Stash\)/i.test(String(s.productUsed || ""))).length;
                return `${activeSteps.length} step(s) • ${doneCount}/${activeSteps.length} done • ${stashCount} from Stash`;
              })()}</div>
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">${(() => { const dCnt = activeSteps.filter((_, i) => Boolean(state.completedSteps && state.completedSteps[`${activeSub}:${i}`])).length; const pct = activeSteps.length ? Math.round((dCnt / activeSteps.length) * 100) : 0; const allDone = activeSteps.length > 0 && dCnt === activeSteps.length; return dCnt > 0 ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-900 border border-emerald-200">${allDone ? "100% Complete ✓" : `${pct}% Done`}</span><button type="button" onclick="clearRoutineSubTabDone('${activeSub}')" class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-[#8E5D14] border border-amber-200">Reset Done (${dCnt})</button>` : ""; })()}
              <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${state.lowEnergyMode ? "bg-emerald-100 text-emerald-900" : "bg-[#FAF6F0] border border-[#DCD4C8] text-[#594E47]"}">${state.lowEnergyMode ? "🌱 Short (Essential Steps)" : "🔋 Full Routine"}</span>
              ${activeSub === "hair" ? `<span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F8F3EA] text-[#8E5D14]">${escapeAttr(state.currentHairState)}</span>` : ""}
            </div>
          </div>

          ${fallbackBannerHtml}
          ${compatHtml}

          ${linkedRootCauses.length ? `<div class="space-y-1.5"><h4 class="text-xs font-bold uppercase text-[#726862]">Root Causes &amp; Routine Fixes</h4>${linkedRootCauses.map(rc => `<div class="p-2.5 rounded-xl bg-[#FAF6F0] border border-[#E2DBD0] text-xs space-y-1"><div class="font-bold">${escapeAttr(rc.cause)}</div><div class="text-[#594E47]">${escapeAttr(rc.fix)}</div><div class="text-[11px] font-semibold text-[#8E5D14]">Routine Step: ${escapeAttr(rc.stepName)} • Fix Product: ${escapeAttr(rc.productFix)}</div></div>`).join("")}</div>` : ""}

          ${activeSub === "hair" ? `<div class="space-y-2">
            <h4 class="text-xs font-bold uppercase text-[#8E5D14]">Hair, Scalp &amp; Protective Style Routine</h4>
            <p class="text-xs text-[#726862]">${escapeAttr(cleanFalseStashLackNote(sourceR.hairAssessment) || fallbackPlan.hairAssessment)}</p>
            ${finalHairSteps.map((s, idx) => { const done = Boolean(state.completedSteps && state.completedSteps[`hair:${idx}`]); return `<div class="p-3 rounded-xl ${done ? "bg-emerald-50/60 border-emerald-200" : "bg-[#FAF6F0] border-[#E6DDD0]"} border text-xs"><label class="flex items-start gap-2 cursor-pointer"><input type="checkbox" ${done ? "checked" : ""} onchange="toggleRoutineStepDone('hair', ${idx})" class="mt-0.5 accent-[#9C6621]" /><div class="flex-1 min-w-0"><div class="flex items-start justify-between gap-2"><div class="font-bold ${done ? "line-through text-[#6E6259]" : ""}">${escapeAttr(s.step)}</div><span class="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${/\(From Stash\)/i.test(String(s.productUsed || "")) ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"}">${/\(From Stash\)/i.test(String(s.productUsed || "")) ? "✓ In Stash" : "🛒 Gap"}</span></div><div class="text-[#594E47] mt-0.5">${escapeAttr(s.detail)}</div><div class="text-[11px] text-[#9C6621] font-semibold mt-1">Assigned: ${escapeAttr(s.productUsed)}</div>${recommendationForStep(s, "hair")}</div></label></div>`; }).join("")}
          </div>
          ${(() => { const guide = buildPersonalizedStylingGuide(); return `<div class="p-3 rounded-xl bg-[#F8F3EA]/70 border border-[#E5D7C1] space-y-2 text-xs">
            <div class="font-bold text-[#8E5D14]">🔥 Styling &amp; Roller Guide — ${escapeAttr(guide.mode)}</div>
            <div class="text-[11px] text-[#726862]">Matched to your current hair state${guide.texture ? `, ${escapeAttr(guide.texture)}` : ''}${guide.chemistry ? `, ${escapeAttr(guide.chemistry)}` : ''}${guide.issues ? `, and ${escapeAttr(guide.issues)}` : ''}.</div>
            <div><strong>Hairstyles to try now:</strong><ul class="list-disc pl-5 mt-1 space-y-1">${guide.styles.map(x => `<li>${escapeAttr(x)}</li>`).join('')}</ul></div>
            <div><strong>Prep &amp; Protection:</strong> ${escapeAttr(guide.prep)}</div>
            <div><strong>Roller method (${escapeAttr(guide.method)}):</strong> ${escapeAttr(guide.roller)}</div>
            <div><strong>Technique &amp; Takedown:</strong> ${escapeAttr(guide.technique)}</div>
          </div>`; })()}` : ""}

          ${activeSub === "skin" ? `<div class="space-y-2">
            <h4 class="text-xs font-bold uppercase text-[#355243]">Face Skin Routine (Distinct AM Cleanse, Moisturizer &amp; SPF 30+)</h4>
            <p class="text-xs text-[#726862]">${escapeAttr(cleanFalseStashLackNote(sourceR.skinAssessment) || fallbackPlan.skinAssessment)}</p>
            ${finalSkinSteps.map((s, idx) => { const done = Boolean(state.completedSteps && state.completedSteps[`skin:${idx}`]); return `<div class="p-3 rounded-xl ${done ? "bg-emerald-50/60 border-emerald-200" : "bg-[#FAF6F0] border-[#E6DDD0]"} border text-xs"><label class="flex items-start gap-2 cursor-pointer"><input type="checkbox" ${done ? "checked" : ""} onchange="toggleRoutineStepDone('skin', ${idx})" class="mt-0.5 accent-[#2F5241]" /><div class="flex-1 min-w-0"><div class="flex items-start justify-between gap-2"><div class="font-bold ${done ? "line-through text-[#6E6259]" : ""}">${escapeAttr(s.step)}</div><span class="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${/\(From Stash\)/i.test(String(s.productUsed || "")) ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"}">${/\(From Stash\)/i.test(String(s.productUsed || "")) ? "✓ In Stash" : "🛒 Gap"}</span></div><div class="text-[#594E47] mt-0.5">${escapeAttr(s.detail)}</div><div class="text-[11px] text-[#2F5241] font-semibold mt-1">Assigned: ${escapeAttr(s.productUsed)}</div>${recommendationForStep(s, "skin")}</div></label></div>`; }).join("")}
          </div>` : ""}

          ${activeSub === "body" ? `<div class="space-y-2">
            <h4 class="text-xs font-bold uppercase text-[#5B2C6F]">Body Care &amp; Targeted Treatment Routine</h4>
            ${finalBodySteps.map((s, idx) => { const done = Boolean(state.completedSteps && state.completedSteps[`body:${idx}`]); return `<div class="p-3 rounded-xl ${done ? "bg-emerald-50/60 border-emerald-200" : "bg-[#FAF6F0] border-[#E6DDD0]"} border text-xs"><label class="flex items-start gap-2 cursor-pointer"><input type="checkbox" ${done ? "checked" : ""} onchange="toggleRoutineStepDone('body', ${idx})" class="mt-0.5 accent-[#5A2E66]" /><div class="flex-1 min-w-0"><div class="flex items-start justify-between gap-2"><div class="font-bold ${done ? "line-through text-[#6E6259]" : ""}">${escapeAttr(s.step)}</div><span class="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${/\(From Stash\)/i.test(String(s.productUsed || "")) ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"}">${/\(From Stash\)/i.test(String(s.productUsed || "")) ? "✓ In Stash" : "🛒 Gap"}</span></div><div class="text-[#594E47] mt-0.5">${escapeAttr(s.detail)}</div><div class="text-[11px] text-[#5A2E66] font-semibold mt-1">Assigned: ${escapeAttr(s.productUsed)}</div>${recommendationForStep(s, "body")}</div></label></div>`; }).join("")}
          </div>` : ""}

          ${(!(state.profile.proPrefs || []).includes("At-Home Care Only Right Now") && sourceR.proTreatments && sourceR.proTreatments.length) ? `<div class="space-y-1.5 pt-2 border-t border-[#E2DBD0]"><h4 class="text-xs font-bold uppercase text-[#12100E]">Salon, Dermatologist &amp; Esthetician Suggestions</h4>${sourceR.proTreatments.map(pt => `<div class="p-2.5 rounded-xl bg-[#FAF6F0] border border-[#E2DBD0] text-xs"><div class="flex justify-between font-bold"><span class="text-[#B87D24]">${escapeAttr(pt.provider)}: ${escapeAttr(pt.treatment)}</span><span class="text-[10px] text-[#726862]">${escapeAttr(pt.cadence || "")}</span></div><div class="text-[#594E47] mt-0.5">${escapeAttr(cleanFalseStashLackNote(pt.why))}</div></div>`).join("")}</div>` : ""}

          ${additionsList.length ? `<div class="space-y-1.5 pt-2 border-t border-[#E2DBD0]"><h4 class="text-xs font-bold uppercase text-[#9A3412]">Recommended ${escapeAttr(domainLabels[activeSub])} Store Picks</h4>${additionsList.map(m => `<div class="p-2 rounded-lg bg-amber-50/70 text-xs flex justify-between items-start gap-2"><div><strong>${escapeAttr(m.name)}</strong> ${(m.bestStore || m.store) ? `(${escapeAttr(m.bestStore || m.store)})` : ""}<div class="text-[#594E47]">${escapeAttr(cleanFalseStashLackNote(m.reason || m.whyItFits))}</div></div><span class="font-bold text-[#8E5D14] shrink-0">${escapeAttr(m.estimatedPrice || m.price || (Number.isFinite(Number(m.numericPrice)) && Number(m.numericPrice) > 0 ? `$${Number(m.numericPrice).toFixed(2)}` : ""))}</span></div>`).join("")}</div>` : ""}
        </div>
      `;
    }

 const productLookupInProgress = new Set();

 function scoreProductNameMatch(queryName, candidateName, candidateBrand) {
   const normalize = (value) => String(value || '').toLowerCase()
     .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
     .replace(/[^a-z0-9]+/g, ' ').trim();
   const q = normalize(queryName);
   const c = normalize(candidateName);
   const b = normalize(candidateBrand);
   if (!q || !c) return 0;
   const combinedCand = `${b} ${c}`.trim();
   if (q === c || q === combinedCand) return 1;
   if (c.includes(q) && q.length >= 6) return 0.96;
   if (q.includes(c) && c.length >= Math.max(8, q.length * 0.78)) return 0.92;
   const stopWords = new Set(['the','and','for','with','of','in','no','hair','skin','body','care','cream','oil','shampoo','conditioner','lotion','spray','gel','mist','serum','beauty','eau','de','parfum','toilette','cologne']);
   const tokens = (value) => value.split(/\s+/).filter(t => t.length >= 2 && !stopWords.has(t));
   const qTokens = tokens(q);
   const cTokens = new Set([...tokens(c), ...tokens(b)]);
   if (!qTokens.length) return 0;
   const matchedTokens = qTokens.filter(t => cTokens.has(t));
   if (!matchedTokens.length) return 0;
   const overlap = matchedTokens.length / qTokens.length;
   const candidateTokens = tokens(c);
   const precision = candidateTokens.length ? matchedTokens.length / candidateTokens.length : 0;
   return Math.min(1, overlap * 0.75 + precision * 0.25);
 }

 function appendLookupNotes(existing, additions) {
   const clean = [...new Set((additions || []).map(x => String(x || '').trim()).filter(Boolean))];
   if (!clean.length) return String(existing || '');
   const prior = String(existing || '').trim();
   return [prior, ...clean.filter(x => !prior.toLowerCase().includes(x.toLowerCase()))].filter(Boolean).join(' • ').slice(0, 700);
 }

 async function enrichStashItemByName(id) {
   if (productLookupInProgress.has(id)) return;
   const idx = (state.inventory || []).findIndex(x => String(x.id) === String(id));
   if (idx === -1) return;
   const currentItem = state.inventory[idx];
   const queryName = String(currentItem.name || '').trim();
   if (!queryName) return;

   productLookupInProgress.add(id);
   const status = document.getElementById('scanStatusMsg');
   const button = document.getElementById(`lookup-${id}`);
   const originalLabel = button?.textContent || 'Lookup';
   if (button) { button.disabled = true; button.textContent = 'Looking up…'; button.classList.add('opacity-60'); }
   if (status) {
     status.textContent = `Looking for a reliable match for “${queryName}”…`;
     status.classList.remove('hidden');
     status.classList.remove('text-red-700');
     status.classList.add('text-[#8E5D14]');
   }

   const finish = (message, isError = false) => {
     if (status) {
       status.textContent = message;
       status.classList.remove('hidden', 'text-red-700', 'text-[#8E5D14]');
       status.classList.add(isError ? 'text-red-700' : 'text-[#8E5D14]');
     }
   };

   const fullSearchQuery = [currentItem.brand, queryName]
     .filter(Boolean)
     .join(' ')
     .replace(/\s+/g, ' ')
     .trim();

   try {
     // 1. Check built-in curated catalog & brand systems first for instant, zero-hallucination matches
     let localCatalogMatch = null;
     let localCatalogScore = 0;
     const curatedPool = [
       ...(typeof CATALOG_CANDIDATES !== 'undefined' ? CATALOG_CANDIDATES : []),
       ...(typeof BRAND_SYSTEM_SETS !== 'undefined'
         ? BRAND_SYSTEM_SETS.flatMap(sys => (sys.steps || []).map(st => ({
             name: st.name,
             brand: sys.brandLabel.replace(/\s+(Bond|Moisture|Protein|Thermal|Hydrating|Botanical|Rosemary|Ceramide).*$/i, ''),
             domain: sys.domain,
             category: st.category,
             why: st.why
           })))
         : [])
     ];
     for (const entry of curatedPool) {
       const eName = String(entry.name || '').trim();
       const eBrand = String(entry.brand || '').trim();
       const s = Math.max(
         scoreProductNameMatch(queryName, eName, eBrand),
         scoreProductNameMatch(fullSearchQuery, eName, eBrand)
       );
       if (s > localCatalogScore) {
         localCatalogScore = s;
         localCatalogMatch = entry;
       }
     }
     if (localCatalogMatch && localCatalogScore >= 0.78) {
       const inferredBrand = String(localCatalogMatch.brand || currentItem.brand || '').trim();
       const nextDomain = ['hair', 'skin', 'body'].includes(localCatalogMatch.domain) ? localCatalogMatch.domain : currentItem.domain;
       const nextCategory = STASH_CATEGORIES.includes(localCatalogMatch.category) ? localCatalogMatch.category : currentItem.category;
       const notes = appendLookupNotes(currentItem.notes, [localCatalogMatch.why || '']);
       state.inventory[idx] = applyProductClassification({
         ...currentItem,
         brand: inferredBrand,
         domain: nextDomain,
         category: nextCategory,
         notes,
         lookupSource: 'Curated catalog'
       });
       saveState(); const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
       if (typeof clientApiCache !== 'undefined') clientApiCache.clear(); void refreshScentProfileFromStash();
       finish(`✓ Matched “${queryName}” (${nextCategory}).`);
       return;
     }

     // 2. Open Beauty Facts search (only accept hits that actually provide brand or ingredient metadata)
     let bestHit = null;
     let bestScore = 0;
     const obfUrl = `https://world.openbeautyfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(fullSearchQuery)}&search_simple=1&action=process&json=1&page_size=20&fields=product_name,product_name_en,brands,ingredients_text,ingredients_text_en,categories,code`;
     try {
       const obfRes = await fetch(obfUrl, { headers: { Accept: 'application/json' } });
       if (obfRes.ok) {
         const obfData = await obfRes.json();
         for (const cand of (Array.isArray(obfData.products) ? obfData.products : [])) {
           const cName = String(cand.product_name_en || cand.product_name || '').trim();
           const cBrand = String(cand.brands || '').split(',')[0].trim();
           const cIng = String(cand.ingredients_text_en || cand.ingredients_text || '').trim();
           if (!cName || (!cBrand && !cIng)) continue;
           const score = Math.max(
             scoreProductNameMatch(queryName, cName, cBrand),
             scoreProductNameMatch(fullSearchQuery, cName, cBrand)
           );
           if (score > bestScore) { bestScore = score; bestHit = { cand, cName, cBrand }; }
         }
       }
     } catch (_) { /* Continue to the structured product-identification fallback. */ }

     if (bestHit && bestScore >= 0.72) {
       const cand = bestHit.cand;
       const brandVal = bestHit.cBrand || currentItem.brand || '';
       const ingredients = String(cand.ingredients_text_en || cand.ingredients_text || '').replace(/\s+/g, ' ').trim().slice(0, 220);
       const categoryText = String(cand.categories || '').toLowerCase();
       let domain = currentItem.domain;
       if (/hair|shampoo|conditioner|styling|scalp/i.test(categoryText)) domain = 'hair';
       else if (/face|facial|skin care|sunscreen/i.test(categoryText)) domain = 'skin';
       else if (/body|deodorant|perfume|soap/i.test(categoryText)) domain = 'body';
       const notes = appendLookupNotes(currentItem.notes, [
         `Open Beauty Facts match${cand.code ? ` · barcode ${cand.code}` : ''}`,
         ingredients ? `Ingredients listed: ${ingredients}` : ''
       ]);
       state.inventory[idx] = applyProductClassification({ ...currentItem, brand: brandVal, domain, fullIngredients: ingredients || currentItem.fullIngredients || '', ingredientsVerified: Boolean(ingredients || currentItem.ingredientsVerified), notes, lookupSource: 'Open Beauty Facts' });
       saveState(); const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
       if (typeof clientApiCache !== 'undefined') clientApiCache.clear(); void refreshScentProfileFromStash(); if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
       finish(`✓ Verified likely match for “${queryName}”${brandVal ? ` by ${brandVal}` : ''}. Review the product label for the current ingredient list.`);
       return;
     }

     // 3. Secondary AI identification via /api/analyze (mode: 'product_name')
     const res = await fetch('/api/analyze', {
       method: 'POST', headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({ mode: 'product_name', description: fullSearchQuery, currentHairState: state.currentHairState, profile: compactProfileForApi(state.profile), existingDomain: currentItem.domain, existingCategory: currentItem.category })
     });
     const data = await res.json().catch(() => ({}));
     if (!res.ok) throw new Error(data.error || `Lookup service returned ${res.status}.`);
     const info = data.result || {};
     const confidence = Number(info.confidence || 0);
     const matched = info.matched === true && confidence >= 0.78;
     if (!matched) {
       finish(`No reliable product match found for “${queryName}”. Your Stash entry was left unchanged.`, true);
       return;
     }

     const allowedDomains = ['hair', 'skin', 'body'];
     const allowedCategories = STASH_CATEGORIES;
     const domain = allowedDomains.includes(info.domain) ? info.domain : currentItem.domain;
     const category = allowedCategories.includes(info.category) ? info.category : currentItem.category;
     const ingredients = Array.isArray(info.keyIngredients) ? info.keyIngredients.filter(Boolean).slice(0, 5).join(', ') : '';
     const notes = appendLookupNotes(currentItem.notes, [
       info.safetyNote,
       ingredients ? `Key ingredients (verify on label): ${ingredients}` : '',
       'Product details identified by AI; verify against the packaging.'
     ]);
     state.inventory[idx] = applyProductClassification({ ...currentItem, brand: String(info.brand || currentItem.brand || '').trim(), domain, category, fullIngredients: ingredients || currentItem.fullIngredients || '', ingredientsVerified: Boolean(ingredients || currentItem.ingredientsVerified), notes, lookupSource: 'AI identification' });
     saveState(); const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
     if (typeof clientApiCache !== 'undefined') clientApiCache.clear(); void refreshScentProfileFromStash(); if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
     finish(`✓ Added likely product details for “${queryName}”. Please verify the brand and ingredients against the packaging.`);
   } catch (err) {
     finish(`Lookup couldn't complete: ${err.message || 'Please try again.'} Your Stash entry was not changed.`, true);
   } finally {
     productLookupInProgress.delete(id);
     const restoredButton = document.getElementById(`lookup-${id}`);
     if (restoredButton) { restoredButton.disabled = false; restoredButton.textContent = originalLabel; restoredButton.classList.remove('opacity-60'); }
   }
 }

 async function analyzeBase64ProductImage(imageBase64) {
 const status = document.getElementById("scanStatusMsg");
 const targetId = updatingStashId;
 updatingStashId = null;
 status.textContent = targetId
 ? "Scanning label to update your stash item..."
 : "Reading product label with AI...";
 status.classList.remove("hidden");
 try {
 const res = await fetch("/api/analyze", {
 method: "POST",
 headers: { "Content-Type": "application/json" },
 body: JSON.stringify({ mode: "product_photo", imageBase64, profile: compactProfileForApi(state.profile) })
 });
 const data = await res.json().catch(() => ({}));
 if (!res.ok || !data.result) throw new Error(data.error || "Scan failed");
 const item = data.result;
 const rawDom = String(item.domain || "").toLowerCase().trim();
 const conf = Number(item.confidence ?? 1);
 const nextDomain = (["hair", "skin", "body"].includes(rawDom) && conf >= 0.65) ? rawDom : "unclassified";
 const nextCategory = nextDomain === "unclassified"
   ? "Unclassified / Needs Review"
   : (STASH_CATEGORIES.includes(item.category) ? item.category : "Other");
 const fullIngs = Array.isArray(item.fullIngredients) && item.fullIngredients.length
   ? item.fullIngredients.join(", ")
   : (Array.isArray(item.keyIngredients) ? item.keyIngredients.join(", ") : "");
 const ingStatus = fullIngs ? `Verified ingredients: ${fullIngs}` : "Ingredients: Unverified from photo (compatibility unverified until label is confirmed)";
 const nextNotes = [
   item.safetyNote || "",
   ingStatus,
   nextDomain === "unclassified" ? "Domain uncertain — review and assign Hair, Face, or Body before using in a routine." : ""
 ].filter(Boolean).join(" • ").trim();

 if (targetId) {
 const existingIdx = (state.inventory || []).findIndex(x => x.id === targetId);
 if (existingIdx !== -1) {
 const prevItem = state.inventory[existingIdx];
 state.inventory[existingIdx] = applyProductClassification({
 ...prevItem,
 name: item.name || prevItem.name,
 brand: item.brand || prevItem.brand || "",
 domain: nextDomain,
 category: nextCategory,
 stockStatus: stockEl && ["in_stock", "low", "empty"].includes(stockEl.value) ? stockEl.value : "in_stock",
 fullIngredients: fullIngs || prevItem.fullIngredients || "",
 ingredientsVerified: Boolean(fullIngs || prevItem.ingredientsVerified),
 notes: nextNotes || prevItem.notes || "",
 entryMethods: [...new Set([...(prevItem.entryMethods || (prevItem.entryMethod ? [prevItem.entryMethod] : [])), "phone-scan"])]
 });
 saveState();
 const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
 if (typeof clientApiCache !== 'undefined') clientApiCache.clear(); void refreshScentProfileFromStash(); if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
 status.textContent = `✓ Updated "${state.inventory[existingIdx].name}" with scanned label details!`;
 return;
 }
 }

 const scannedNameNorm = String(item.name || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
 const autoMatchIdx = scannedNameNorm ? (state.inventory || []).findIndex(x => {
 const existingNorm = String(x.name || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
 return existingNorm && (existingNorm === scannedNameNorm || existingNorm.includes(scannedNameNorm) || scannedNameNorm.includes(existingNorm));
 }) : -1;

 if (autoMatchIdx !== -1) {
 const prevItem = state.inventory[autoMatchIdx];
 state.inventory[autoMatchIdx] = applyProductClassification({
 ...prevItem,
 name: item.name || prevItem.name,
 brand: item.brand || prevItem.brand || "",
 domain: nextDomain !== "unclassified" ? nextDomain : prevItem.domain,
 category: nextDomain !== "unclassified" ? nextCategory : prevItem.category,
 fullIngredients: fullIngs || prevItem.fullIngredients || "",
 ingredientsVerified: Boolean(fullIngs || prevItem.ingredientsVerified),
 notes: appendLookupNotes(prevItem.notes, [nextNotes]),
 entryMethods: [...new Set([...(prevItem.entryMethods || (prevItem.entryMethod ? [prevItem.entryMethod] : [])), "phone-scan"])]
 });
 saveState();
 const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
 if (typeof clientApiCache !== 'undefined') clientApiCache.clear(); void refreshScentProfileFromStash(); if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
 status.textContent = `✓ Merged scanned label details into "${state.inventory[autoMatchIdx].name}"!`;
 return;
 }

 state.inventory.unshift(applyProductClassification({
 id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
 name: item.name || "Scanned Product",
 brand: item.brand || "",
 domain: nextDomain,
 category: nextCategory,
 stockStatus: "in_stock",
 fullIngredients: fullIngs,
 ingredientsVerified: Boolean(fullIngs),
 notes: nextNotes,
 entryMethod: "phone-scan",
 entryMethods: ["phone-scan"]
 }));
 saveState();
 const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
 if (typeof clientApiCache !== 'undefined') clientApiCache.clear(); void refreshScentProfileFromStash(); if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
 status.textContent = `✓ Added "${item.name}" to your stash!`;
 } catch (err) {
 status.textContent = err.message;
 }
 }

 async function handleProductPhotoScan(e) {
 const file = e.target.files?.[0];
 if (!file) return;
 const status = document.getElementById("scanStatusMsg");
 status.textContent = "Preparing photo...";
 status.classList.remove("hidden");
 try {
 const imageBase64 = await compressImageToDataURL(file, 512);
 await analyzeBase64ProductImage(imageBase64);
 } catch (err) {
 status.textContent = `Could not read that product label: ${err.message || "Please try a clearer photo or enter it manually."}`;
 status.classList.remove("hidden");
 } finally {
 e.target.value = "";
 }
 }

 function updateManualCategoryOptions() {
 const domainEl = document.getElementById("manDomain");
 const catEl = document.getElementById("manCategory");
 if (!domainEl || !catEl) return;
 const domain = domainEl.value;
 const groups = {
 hair: STASH_CATEGORIES.filter(c => !/^(Face |Sunscreen|Body |Deodorant|Perfume|Unclassified)/i.test(c)),
 skin: STASH_CATEGORIES.filter(c => /^(Face |Sunscreen)/i.test(c)),
 body: STASH_CATEGORIES.filter(c => /^(Body |Deodorant|Perfume)/i.test(c)),
 unclassified: ["Unclassified / Needs Review"]
 };
 const options = groups[domain] || ["Other"];
 const previous = catEl.value;
 catEl.innerHTML = options.map(c => `<option value="${escapeAttr(c)}">${escapeAttr(c)}</option>`).join("") + `<option value="Other">Other / Not Sure</option>`;
 catEl.value = options.includes(previous) ? previous : (options[0] || "Other");
 }

 function addManualProduct() {
 const nameEl = document.getElementById("manName");
 const domainEl = document.getElementById("manDomain");
 const catEl = document.getElementById("manCategory");
 const stockEl = document.getElementById("manStockStatus");
 const name = (nameEl ? nameEl.value : "").trim();
 if (!name) {
 const status = document.getElementById("scanStatusMsg");
 if (status) {
 status.textContent = "Enter a product name first.";
 status.classList.remove("hidden");
 }
 return;
 }
 if (!Array.isArray(state.inventory)) state.inventory = [];
 const manDomainVal = domainEl ? domainEl.value : "unclassified";
 const manCatVal = catEl ? catEl.value : "Other";
 const manCls = classifyProductIdentity({ name, domain: manDomainVal, category: manCatVal });
 state.inventory.unshift({
 id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
 name,
 brand: "",
 stockStatus: "in_stock",
 domain: manCls.domain,
 category: manCls.category,
 verifiedRole: manCls.verifiedRole,
 productFunction: manCls.productFunction,
 roleVerified: manCls.roleVerified,
 notes: "",
 entryMethod: "manual",
 entryMethods: ["manual"]
 });
 nameEl.value = "";
 if (stockEl) stockEl.value = "in_stock";
 saveState();
 const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
 if (typeof clientApiCache !== 'undefined') clientApiCache.clear(); void refreshScentProfileFromStash(); if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
 const status = document.getElementById("scanStatusMsg");
 if (status) {
 status.textContent = `✓ Saved "${name}" to your stash.`;
 status.classList.remove("hidden");
 }
 }

  function setStockStatus(id, nextStatus) {
    const valid = ["in_stock", "low", "empty"].includes(nextStatus) ? nextStatus : "in_stock";
    state.inventory = (state.inventory || []).map(item => item.id === id ? { ...item, stockStatus: valid } : item);
    saveState();
    renderStash();
    if (typeof clientApiCache !== "undefined") clientApiCache.clear();
    if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
  }

  function cycleStockStatus(id) {
    const order = ["in_stock", "low", "empty"];
    const curItem = (state.inventory || []).find(i => i.id === id);
    const cur = curItem && order.includes(curItem.stockStatus) ? curItem.stockStatus : "in_stock";
    const next = order[(order.indexOf(cur) + 1) % order.length];
    setStockStatus(id, next);
  }

  function restockAllLowAndEmpty() {
    const inv = Array.isArray(state.inventory) ? state.inventory : [];
    const targetCount = inv.filter(i => i && (i.stockStatus === "empty" || i.stockStatus === "low")).length;
    if (!targetCount) return;
    state.inventory = inv.map(item => (item && (item.stockStatus === "empty" || item.stockStatus === "low"))
      ? { ...item, stockStatus: "in_stock" }
      : item);
    saveState();
    renderStash();
    if (typeof clientApiCache !== "undefined") clientApiCache.clear();
    if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
    const status = document.getElementById("scanStatusMsg");
    if (status) {
      status.textContent = `✓ Marked ${targetCount} item(s) back to In Stock.`;
      status.classList.remove("hidden", "text-red-700");
      status.classList.add("text-[#8E5D14]");
    }
  }

 function removeProduct(id) {
 if (editingStashId === id) editingStashId = null;
 state.inventory = (state.inventory || []).filter(i => i.id !== id);
 saveState();
 const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
 if (typeof clientApiCache !== 'undefined') clientApiCache.clear(); void refreshScentProfileFromStash(); if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
 }

 function filterStash(f) {
 const valid = ["all", "hair", "skin", "body", "unclassified", "restock"].includes(f) ? f : "all";
 currentStashFilter = valid;
 state.activeStashSubTab = valid;
 saveState();
 syncStashSubTabUI();
 const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
 }

 function syncStashSubTabUI() {
 const inv = Array.isArray(state.inventory) ? state.inventory : [];
 const counts = {
   all: inv.length,
   hair: inv.filter(i => i && i.domain === "hair").length,
   skin: inv.filter(i => i && i.domain === "skin").length,
   body: inv.filter(i => i && i.domain === "body").length,
   unclassified: inv.filter(i => i && i.domain === "unclassified").length
 };
 const labels = {
   all: `All (${counts.all})`,
   hair: `💇🏾‍♀️ Hair (${counts.hair})`,
   skin: `✨ Face (${counts.skin})`,
   body: `🧴 Body (${counts.body})`,
   unclassified: `❓ Review (${counts.unclassified})`
 };
 ["all", "hair", "skin", "body", "unclassified"].forEach(k => {
   const btn = document.getElementById(`f-${k}`);
   if (!btn) return;
   btn.textContent = labels[k];
   btn.className = k === currentStashFilter
     ? "py-1.5 px-1.5 rounded-xl bg-[#D49B38] text-[#12100E] text-center truncate"
     : "py-1.5 px-1.5 rounded-xl bg-[#241F1B] border border-[#3A332D] text-[#E6DDD2] text-center truncate";
 });
 const restockTotal = inv.filter(i => i && (i.stockStatus === "empty" || i.stockStatus === "low")).length;
 const rBtn = document.getElementById("f-restock");
 if (rBtn) {
   rBtn.textContent = `⚠️ Restock (${restockTotal})`;
   rBtn.className = currentStashFilter === "restock"
     ? "py-1.5 px-1 rounded-xl bg-[#D49B38] text-[#12100E] text-center truncate"
     : "py-1.5 px-1 rounded-xl bg-[#241F1B] border border-[#3A332D] text-[#E6DDD2] text-center truncate";
 }
 const sumEl = document.getElementById("stashSubTabSummary");
 if (sumEl) {
   sumEl.textContent = currentStashFilter === "all"
     ? `${counts.all} total item(s)${restockTotal ? ` • ${restockTotal} low/empty` : ""}`
     : currentStashFilter === "restock"
       ? `⚠️ Restock (${restockTotal}) sub-tab`
       : `${labels[currentStashFilter]} sub-tab`;
 }
 }

 function scanExistingProductLabel(id) {
 updatingStashId = id;
 const input = document.getElementById("productPhotoInput");
 if (input) input.click();
 }

 function startEditProduct(id) {
 editingStashId = id;
 const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
 }

 function cancelEditProduct() {
 editingStashId = null;
 const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
 }

 function escapeAttr(str) {
 return String(str || "")
 .replace(/&/g, "&amp;")
 .replace(/"/g, "&quot;")
 .replace(/'/g, "&#39;")
 .replace(/</g, "&lt;")
 .replace(/>/g, "&gt;");
 }


    function updateEditCategoryOptions(id) {
      const domEl = document.getElementById(`edit-domain-${id}`);
      const catEl = document.getElementById(`edit-category-${id}`);
      if (!domEl || !catEl) return;
      const d = domEl.value;
      const groups = {
        hair: STASH_CATEGORIES.filter(c => !/^(Face |Sunscreen|Body |Deodorant|Perfume|Unclassified)/i.test(c)),
        skin: STASH_CATEGORIES.filter(c => /^(Face |Sunscreen)/i.test(c)),
        body: STASH_CATEGORIES.filter(c => /^(Body |Deodorant|Perfume)/i.test(c)),
        unclassified: ["Unclassified / Needs Review", "Other"]
      };
      const opts = groups[d] || STASH_CATEGORIES;
      const prev = catEl.value;
      catEl.innerHTML = opts.map(c => `<option value="${escapeAttr(c)}">${escapeAttr(c)}</option>`).join("");
      catEl.value = opts.includes(prev) ? prev : (opts[0] || "Other");
    }

 function saveEditProduct(id) {
 const idx = (state.inventory || []).findIndex(item => item.id === id);
 if (idx === -1) return;

 const nameEl = document.getElementById(`edit-name-${id}`);
 const brandEl = document.getElementById(`edit-brand-${id}`);
 const domainEl = document.getElementById(`edit-domain-${id}`);
 const catEl = document.getElementById(`edit-category-${id}`);
 const stockEl = document.getElementById(`edit-stock-${id}`);
 const notesEl = document.getElementById(`edit-notes-${id}`);

 const updatedName = (nameEl ? nameEl.value : "").trim();
 if (!updatedName) {
 const status = document.getElementById("scanStatusMsg");
 if (status) {
 status.textContent = "Product name cannot be empty.";
 status.classList.remove("hidden");
 }
 return;
 }

 const nextEditDomain = domainEl ? domainEl.value : state.inventory[idx].domain || "unclassified";
 const nextEditCat = catEl ? catEl.value : state.inventory[idx].category || "Other";
 const nextEditBrand = brandEl ? brandEl.value.trim() : (state.inventory[idx].brand || "");
 const nextEditNotes = notesEl ? notesEl.value.trim() : "";
  const explicitCatSelected = Boolean(nextEditCat && !/^(other|unclassified \/ needs review)$/i.test(nextEditCat));
  const explicitDomSelected = Boolean(["hair", "skin", "body"].includes(nextEditDomain));
  const editCls = classifyProductIdentity({
    ...state.inventory[idx],
    name: updatedName,
    brand: nextEditBrand,
    domain: nextEditDomain,
    category: nextEditCat,
    notes: nextEditNotes
  });
  const finalDomain = explicitDomSelected ? nextEditDomain : editCls.domain;
  const finalCategory = explicitCatSelected ? nextEditCat : editCls.category;
  const finalStockStatus = stockEl && ["in_stock", "low", "empty"].includes(stockEl.value)
    ? stockEl.value
    : (state.inventory[idx].stockStatus || "in_stock");
  state.inventory[idx] = {
    ...state.inventory[idx],
    name: updatedName,
    brand: nextEditBrand,
    domain: finalDomain,
    category: finalCategory,
    verifiedRole: editCls.verifiedRole,
    productFunction: editCls.productFunction,
    roleVerified: editCls.roleVerified,
    stockStatus: finalStockStatus,
    notes: nextEditNotes
  };
 editingStashId = null;
 saveState();
 const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
 if (typeof clientApiCache !== 'undefined') clientApiCache.clear(); void refreshScentProfileFromStash(); if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);

 const status = document.getElementById("scanStatusMsg");
 if (status) {
 status.textContent = `✓ Updated "${updatedName}" in your stash.`;
 status.classList.remove("hidden");
 }
 }


   
    function clearStashSearch() {
      const inp = document.getElementById("stashSearchInput");
      if (inp) inp.value = "";
      const btn = document.getElementById("stashSearchClearBtn");
      if (btn) btn.classList.add("hidden");
      renderStash();
    }

 function reclassifyAllStashItems() {
      const inv = Array.isArray(state.inventory) ? state.inventory : [];
      if (!inv.length) return;
      state.inventory = inv.map(item => applyProductClassification(item));
      saveState();
      const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
      if (typeof clientApiCache !== "undefined") clientApiCache.clear();
      if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
      const status = document.getElementById("scanStatusMsg");
      if (status) {
        const verifiedCount = state.inventory.filter(x => x.roleVerified).length;
        status.textContent = `✓ Refreshed functions for ${state.inventory.length} stash item(s) (${verifiedCount} verified).`;
        status.classList.remove("hidden", "text-red-700");
        status.classList.add("text-[#8E5D14]");
      }
    }

 function renderStash() {
      const sfs = document.getElementById("stashFilterSelect"); if (sfs && currentStashFilter) sfs.value = currentStashFilter;
      const sClrBtn = document.getElementById("stashSearchClearBtn"); const sInpVal = String(document.getElementById("stashSearchInput")?.value || "").trim(); if (sClrBtn) sClrBtn.classList.toggle("hidden", !sInpVal);
 const list = document.getElementById("stashList");
 const inv = Array.isArray(state.inventory) ? state.inventory : [];
 if (state.activeStashSubTab && ["all", "hair", "skin", "body", "unclassified", "restock"].includes(state.activeStashSubTab)) {
   currentStashFilter = state.activeStashSubTab;
 }
 const searchQ = String(document.getElementById("stashSearchInput")?.value || "").trim().toLowerCase();
 const items = (currentStashFilter === "all" ? inv : currentStashFilter === "restock" ? inv.filter(i => i.stockStatus === "empty" || i.stockStatus === "low") : inv.filter(i => i.domain === currentStashFilter)).filter(i => {
   if (!searchQ) return true;
   const cls = i.productFunction ? i : classifyProductIdentity(i);
   const hay = `${i.name || ""} ${i.brand || ""} ${i.category || ""} ${cls.productFunction || ""} ${i.notes || ""}`.toLowerCase();
   return hay.includes(searchQ);
 });
 const restockCnt = inv.filter(x => x.stockStatus === "empty" || x.stockStatus === "low").length; document.getElementById("stashCount").textContent = restockCnt ? `${inv.length} (${restockCnt} low/empty)` : String(inv.length);
 syncStashSubTabUI();
 if (!items.length) {
 const emptyMsg = currentStashFilter === "all"
   ? "Your stash is empty. Snap a product label photo or add an item (including homemade body powder) above."
    : currentStashFilter === "restock"
      ? "No low or empty items right now. Tap any product's Stock badge to mark it Low Stock or Empty / Restock."
   : currentStashFilter === "unclassified"
     ? "No unclassified items needing review right now."
     : `No ${currentStashFilter === "skin" ? "Face / Skin" : currentStashFilter.charAt(0).toUpperCase() + currentStashFilter.slice(1)} items in your stash yet. Add one manually or scan a product label above.`;
 list.innerHTML = `<div class="studio-card p-4 text-xs text-[#726862]">${escapeAttr(emptyMsg)}</div>`;
 return;
 }
 const restockHeader = currentStashFilter === "restock"
   ? `<div class="studio-card p-3 bg-amber-50/70 border-amber-200 flex items-center justify-between gap-2 text-xs flex-wrap"><span class="font-semibold text-[#8E5D14]">⚠️ Showing ${items.length} item(s) marked Low Stock or Empty / Restock</span><div class="flex items-center gap-1.5 shrink-0"><button type="button" onclick="restockAllLowAndEmpty()" class="px-2.5 py-1 rounded-lg bg-emerald-700 text-white font-semibold">🔄 Restock All</button><button type="button" onclick="filterStash('all')" class="px-2.5 py-1 rounded-lg bg-white border border-[#DCD4C8] font-semibold text-[#12100E]">Show All</button></div></div>`
   : "";
 list.innerHTML = restockHeader + items.map(i => {
 if (editingStashId === i.id) {
 const catOptions = STASH_CATEGORIES.map(c =>
 `<option value="${escapeAttr(c)}" ${i.category === c ? "selected" : ""}>${escapeAttr(c)}</option>`
 ).join("");
 return `
 <div class="studio-card p-3.5 space-y-2 border-[#B87D24]">
 <div class="text-[11px] font-bold uppercase text-[#8E5D14]">Editing Stash Item</div>
 <input id="edit-name-${i.id}" type="text" value="${escapeAttr(i.name)}" placeholder="Product name..." onkeydown="if(event.key==='Enter'){event.preventDefault();saveEditProduct('${i.id}');}" class="w-full text-xs border border-[#DCD4C8] rounded-lg p-2 bg-[#FAF6F0]" />
 <input id="edit-brand-${i.id}" type="text" value="${escapeAttr(i.brand || "")}" placeholder="Brand (optional, improves fragrance & ingredient lookup)..." onkeydown="if(event.key==='Enter'){event.preventDefault();saveEditProduct('${i.id}');}" class="w-full text-xs border border-[#DCD4C8] rounded-lg p-2 bg-[#FAF6F0]" />
 <div class="grid grid-cols-2 gap-2">
 <select id="edit-domain-${i.id}" onchange="updateEditCategoryOptions('${i.id}')" class="text-xs border border-[#DCD4C8] rounded-lg p-2 bg-white">
 <option value="hair" ${i.domain === "hair" ? "selected" : ""}>Hair &amp; Styling</option>
 <option value="skin" ${i.domain === "skin" ? "selected" : ""}>Face Skin Care</option>
 <option value="body" ${i.domain === "body" ? "selected" : ""}>Body Care</option>
 <option value="unclassified" ${i.domain === "unclassified" ? "selected" : ""}>Unclassified / Needs Review</option>
 </select>
 <select id="edit-category-${i.id}" class="text-xs border border-[#DCD4C8] rounded-lg p-2 bg-white">
 ${catOptions}
 </select>
 </div>
  <select id="edit-stock-${i.id}" class="w-full text-xs border border-[#DCD4C8] rounded-lg p-2 bg-white font-semibold">
    <option value="in_stock" ${(i.stockStatus || "in_stock") === "in_stock" ? "selected" : ""}>Stock: In Stock</option>
    <option value="low" ${i.stockStatus === "low" ? "selected" : ""}>Stock: Low Stock</option>
    <option value="empty" ${i.stockStatus === "empty" ? "selected" : ""}>Stock: Empty / Restock</option>
  </select>
 <input id="edit-notes-${i.id}" type="text" value="${escapeAttr(i.notes || "")}" placeholder="Notes (optional)..." class="w-full text-xs border border-[#DCD4C8] rounded-lg p-2 bg-[#FAF6F0]" />
 <div class="flex justify-end gap-2 pt-1">
 <button type="button" onclick="cancelEditProduct()" class="px-3 py-1.5 rounded-lg border border-[#DCD4C8] text-xs font-semibold bg-white">Cancel</button>
 <button type="button" onclick="saveEditProduct('${i.id}')" class="px-3 py-1.5 rounded-lg bg-[#12100E] text-white text-xs font-semibold">Save Changes</button>
 </div>
 </div>
 `;
 }

 return `
 <div class="studio-card p-3.5 space-y-2.5 ${i.stockStatus === "empty" ? "border-red-300 bg-red-50/30" : i.stockStatus === "low" ? "border-amber-300 bg-amber-50/20" : ""}">
 <div class="min-w-0">
 <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#F8F3EA] text-[#8E5D14]">${escapeAttr(i.domain)} • ${escapeAttr(i.category)}</span>
 <div class="text-xs font-bold mt-1 break-words">${escapeAttr(i.name)}${i.brand ? ` <span class="font-normal text-[#726862]">(${escapeAttr(i.brand)})</span>` : ""}</div>
 <div class="text-[10px] text-[#8E5D14] mt-0.5">${(() => { const methods = i.entryMethods || (i.entryMethod ? [i.entryMethod] : []); const hasScan = methods.includes('phone-scan'); const hasManual = methods.includes('manual'); if (hasScan && hasManual) return '📷 Scanned with phone + ✍️ Entered manually'; if (hasScan) return '📷 Scanned with phone'; if (hasManual) return '✍️ Entered manually'; return 'Saved product'; })()}</div>
 ${(() => { const cls = i.productFunction ? i : classifyProductIdentity(i); return `<div class="text-[11px] mt-1 font-medium ${cls.roleVerified ? "text-[#2F5241]" : "text-amber-800"}">${cls.roleVerified ? "✓ Function: " : "⚠ "}${escapeAttr(cls.productFunction)}</div>`; })()}
 ${i.notes ? `<div class="text-[11px] text-[#726862] mt-0.5 break-words">${escapeAttr(i.notes)}</div>` : ""}
 </div>
 <div class="flex flex-wrap items-center gap-1 pt-2 border-t border-[#EFECE6]">
${(() => { const st = i.stockStatus || "in_stock"; const badgeMap = { in_stock: ["In Stock", "bg-emerald-50 text-emerald-800 border-emerald-200"], low: ["Low Stock", "bg-amber-50 text-amber-800 border-amber-200"], empty: ["Empty / Restock", "bg-red-50 text-red-700 border-red-200"] }; const [lbl, clsSt] = badgeMap[st] || badgeMap.in_stock; return `<button type="button" onclick="cycleStockStatus('${escapeAttr(i.id)}')" class="text-[10px] sm:text-[11px] font-semibold px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg border ${clsSt}" aria-label="Cycle stock status">Stock: ${lbl}</button>`; })()}
   <button type="button" onclick="scanExistingProductLabel('${escapeAttr(i.id)}')" class="text-[10px] sm:text-[11px] font-semibold px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg border border-[#B87D24]/40 bg-white text-[#8E5D14]" aria-label="Scan label to update ${escapeAttr(i.name)}">📷 Scan</button>
 <button id="lookup-${escapeAttr(i.id)}" type="button" onclick="enrichStashItemByName('${escapeAttr(i.id)}')" class="text-[10px] sm:text-[11px] font-semibold px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg border border-[#B87D24]/50 bg-[#F8F3EA] text-[#8E5D14] disabled:cursor-wait" aria-label="Look up product details for ${escapeAttr(i.name)}">Lookup</button>
 <button type="button" onclick="startEditProduct('${escapeAttr(i.id)}')" class="text-[10px] sm:text-[11px] font-semibold px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg border border-[#DCD4C8] bg-[#FAF6F0] text-[#12100E]">Edit</button>
 <button type="button" onclick="removeProduct('${escapeAttr(i.id)}')" aria-label="Delete item" class="text-[10px] sm:text-[11px] font-semibold px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg border border-red-200 bg-red-50 text-red-700">Delete</button>
 </div>
 </div>
 `;
 }).join("");
 }

 function renderStoreChips() {
 const box = document.getElementById("storeChipsContainer");
 box.innerHTML = ALL_STORES.map(store => {
 const active = (state.shoppingPrefs.stores || []).includes(store);
 return `<button type="button" onclick="toggleStorePref('${encodeURIComponent(store)}')" class="px-2.5 py-1 rounded-full text-xs font-semibold border ${active ? "bg-[#12100E] text-white border-[#12100E]" : "bg-white text-[#726862] border-[#DCD4C8]"}">${active ? "✓ " : "+ "}${store}</button>`;
 }).join("");
 }

 function toggleStorePref(store) {
 try { store = decodeURIComponent(store); } catch (_) {}
 persistTextFields();
 const arr = [...(state.shoppingPrefs.stores || [])];
 const idx = arr.indexOf(store);
 if (idx >= 0) arr.splice(idx, 1);
 else arr.push(store);
 state.shoppingPrefs.stores = arr;
 saveState();
 renderAllProfileChips();
 renderStoreChips();
 renderProfileSummary();
 }

 function updateBudgetSetting(val) {
 const num = Number(val) || 30;
 state.shoppingPrefs.maxPrice = num;
 saveState();
 renderAllProfileChips();
 renderProfileSummary();
 }

 let storeRecommendationsInProgress = false;
 async function fetchStoreRecommendations() {
   if (storeRecommendationsInProgress) return;
   const btn = document.getElementById('findDealsBtn');
   const status = document.getElementById('shopStatusMsg');
   const results = document.getElementById('shopResultsList');
   if (!btn || !status || !results) return;

   storeRecommendationsInProgress = true;
   const originalLabel = '🔍 Find Matches';
   btn.disabled = true;
   btn.textContent = 'Searching…';
   btn.classList.add('opacity-60', 'cursor-wait');
   status.textContent = 'Checking your profile, latest Check-In, Stash gaps, and preferred stores…';
   status.classList.remove('hidden', 'text-red-700');
   status.classList.add('text-[#8E5D14]');

   try {
     persistTextFields();
     const checkinContext = getCheckinContext();
     const payload = {
       mode: 'shop_recs',
       profile: compactProfileForApi(state.profile),
       checkInNote: checkinContext.note.slice(0, 600),
       checkInTriggers: checkinContext.triggers.slice(0, 10),
       lastCheckIn: state.lastCheckIn || null,
       currentHairState: checkinContext.hairState,
       selectedStylingMethod: checkinContext.stylingMethod,
       activeTriggers: checkinContext.triggers.slice(0, 10),
       inventory: compactInventoryForApi(state.inventory),
       shoppingPrefs: {
         stores: getEffectiveStores().slice(0, 5),
         focusArea: document.getElementById('shopFocusSelect')?.value || 'All missing essentials',
         scentBudget: Number(state.profile.scentBudget) || 30
       }
     };
     const cacheKey = JSON.stringify(payload);
     if (clientApiCache.has(cacheKey)) {
       const cachedObj = clientApiCache.get(cacheKey);
       const cachedRecs = Array.isArray(cachedObj) ? cachedObj : (cachedObj.recs || []);
       state.shopCompatibilitySummary = Array.isArray(cachedObj) ? '' : (cachedObj.compatibilitySummary || '');
       state.shopBudgetNote = Array.isArray(cachedObj) ? '' : (cachedObj.budgetNote || '');
       state.shopRecommendations = cachedRecs;
       saveState();
       renderShopResults(cachedRecs);
       status.textContent = /perfume|scent|fragrance|cologne|body mist/i.test(payload.shoppingPrefs.focusArea) ? `Showing saved fragrance matches for your scent profile (up to $${payload.shoppingPrefs.scentBudget}; prices are estimates).` : 'Showing your latest matches for this profile and Stash.';
       status.classList.remove('hidden');
       return;
     }

     const res = await fetch('/api/analyze', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(payload)
     });
     const data = await res.json().catch(() => ({}));
     if (!res.ok) throw new Error(data.error || `Recommendation service returned ${res.status}.`);
     if (!Array.isArray(data.result?.recommendations)) throw new Error(data.error || 'The recommendation service returned an unexpected response. Please try again.');

     const fragranceMode = /perfume|scent|fragrance|cologne|body mist/i.test(payload.shoppingPrefs.focusArea);
     const isAllFocus = /all missing/i.test(payload.shoppingPrefs.focusArea);
     const activeShopDomains = new Set([
       ...((state.profile.hairIssues || []).length || (state.profile.hairGoals || []).length || (state.profile.hairChemical || []).length ? ["hair"] : []),
       ...((state.profile.faceConcerns || []).length || state.profile.faceType ? ["skin"] : []),
       ...((state.profile.bodyConcerns || []).length || (state.profile.bodyCleansePref || []).length || (state.profile.bodyMoisturePref || []).length ? ["body"] : []),
       ...checkinContext.triggers.map(t => (TRIGGER_FACTORS.find(x => x.label === t) || {}).domain).filter(Boolean)
     ]);
     const baseRecs = (isAllFocus && activeShopDomains.size > 0)
       ? data.result.recommendations.filter(rec => !rec.domain || activeShopDomains.has(rec.domain))
       : data.result.recommendations;
     const ownedNamesLower = new Set((state.inventory || []).filter(x => x && x.stockStatus !== 'empty').map(x => String(x && x.name || '').trim().toLowerCase()).filter(Boolean));
     const dedupedRecs = baseRecs.filter(rec => {
       if (!rec || !rec.name) return false;
       const n = String(rec.name).trim().toLowerCase();
       return !ownedNamesLower.has(n);
     });
     const completedRecommendations = fragranceMode ? dedupedRecs : completeRecommendedBrandSets(dedupedRecs);
     state.shopCompatibilitySummary = String(data.result?.compatibilitySummary || '').trim();
     state.shopBudgetNote = String(data.result?.budgetNote || '').trim();
     clientApiCache.set(cacheKey, {
       recs: completedRecommendations,
       compatibilitySummary: state.shopCompatibilitySummary,
       budgetNote: state.shopBudgetNote
     });
     state.shopRecommendations = completedRecommendations;
     saveState();
     renderShopResults(completedRecommendations);
     const usedShopFallback = Boolean(data.result?.isFallback);
     status.textContent = fragranceMode
       ? (completedRecommendations.length ? `Found ${completedRecommendations.length} fragrance matches for your scent profile, at or below $${payload.shoppingPrefs.scentBudget}. Prices are estimates; retailer stock is not live-verified.` : `No fragrance matches could be responsibly priced within your $${payload.shoppingPrefs.scentBudget} cap. Try a higher cap or adjust your scent preferences.`)
       : (completedRecommendations.length
           ? `${usedShopFallback ? 'Showing built-in catalog fallback matches (AI service unavailable): ' : 'Found '}${completedRecommendations.length} match(es) based on your profile, Check-In, and products already in Stash.`
           : (isAllFocus && activeShopDomains.size === 0
               ? 'Select at least one hair, face skin, or body concern in Profile & Pro (or choose a specific category above) to get tailored matches.'
               : 'No additional products are needed for the selected concerns based on your current Stash.'));
     status.classList.remove('hidden');
   } catch (err) {
     status.textContent = err.message || 'Could not load product matches. Please try again.';
     status.classList.remove('hidden');
     status.classList.add('text-red-700');
   } finally {
     storeRecommendationsInProgress = false;
     btn.disabled = false;
     btn.textContent = originalLabel;
     btn.classList.remove('opacity-60', 'cursor-wait');
   }
 }

  function notifyUser(msg) {
    const status = document.getElementById("scanStatusMsg");
    if (status) {
      status.textContent = msg;
      status.classList.remove("hidden", "text-red-700");
      status.classList.add("text-[#8E5D14]");
    } else if (typeof alert === "function") {
      alert(msg);
    }
  }

 function addRecToStash(idxOrName) {
  const dedupedList = (() => { const seen = new Set(); return (state.shopRecommendations || []).filter(item => { const k = String(item && item.name || "").trim().toLowerCase(); if (!k || seen.has(k)) return false; seen.add(k); return true; }); })();
  let decodedName = "";
  if (typeof idxOrName === "string" && isNaN(Number(idxOrName))) {
    try { decodedName = decodeURIComponent(idxOrName).trim().toLowerCase(); } catch (_) { decodedName = idxOrName.trim().toLowerCase(); }
  }
  const item = decodedName
    ? (dedupedList.find(x => String(x && x.name || "").trim().toLowerCase() === decodedName) || (state.shopRecommendations || []).find(x => String(x && x.name || "").trim().toLowerCase() === decodedName))
    : (dedupedList[idxOrName] || (state.shopRecommendations || [])[idxOrName]);
 if (!item) return;
 if (!Array.isArray(state.inventory)) state.inventory = [];
 const existingIdx = state.inventory.findIndex(
 x => String(x.name || "").trim().toLowerCase() === String(item.name || "").trim().toLowerCase()
 );
 if (existingIdx !== -1) {
 const prev = state.inventory[existingIdx];
 if (prev.stockStatus === "empty" || prev.stockStatus === "low") {
 state.inventory[existingIdx] = { ...prev, stockStatus: "in_stock" };
 saveState();
 const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
 renderStash();
 if (Array.isArray(state.shopRecommendations)) {
 state.shopRecommendations = state.shopRecommendations.map(rec =>
 String(rec.name || "").trim().toLowerCase() === String(item.name || "").trim().toLowerCase()
 ? { ...rec, owned: true }
 : rec
 );
 saveState();
 renderShopResults(state.shopRecommendations);
 }
 if (typeof clientApiCache !== 'undefined') clientApiCache.clear();
 if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
 notifyUser(`✓ Restocked "${item.name}" back to In Stock in your stash.`);
 return;
 }
 notifyUser(`"${item.name}" is already in your stash.`);
 return;
 }
 state.inventory.unshift({
 id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
 name: item.name,
 brand: String(item.brand || "").trim(),
 domain: ["hair", "skin", "body"].includes(item.domain) ? item.domain : "hair",
 category: item.category || "Other",
 notes: `${item.price || ""} at ${item.bestStore || ""}`.trim()
 });
 saveState();
 const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
 if (Array.isArray(state.shopRecommendations)) {
   state.shopRecommendations = state.shopRecommendations.map(rec =>
     String(rec.name || "").trim().toLowerCase() === String(item.name || "").trim().toLowerCase()
       ? { ...rec, owned: true }
       : rec
   );
   saveState();
   renderShopResults(state.shopRecommendations);
 }
 if (typeof clientApiCache !== 'undefined') clientApiCache.clear(); void refreshScentProfileFromStash(); if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
 notifyUser(`✓ Added "${item.name}" to your stash.`);
 }

 function getSelectedConcernsForDomain(domain) {
   const p = state.profile || {};
   const keys = domain === "hair" ? ["hairIssues", "hairGoals"]
     : domain === "skin" ? ["faceConcerns"]
     : domain === "body" ? ["bodyConcerns"] : [];
   return [...new Set(keys.flatMap(key => Array.isArray(p[key]) ? p[key] : []))];
 }

 function getProductReason(rec) {
   const explicit = String(rec.whyItFits || rec.reason || "").trim();
   if (explicit) return explicit;
   return `This ${rec.category || "product"} was selected as a routine step for your ${rec.domain || "care"} profile. Check the ingredient list and directions before use.`;
 }

 function renderShopResults(recs) {
 const list = document.getElementById("shopResultsList");
 if (!recs || !recs.length) {
 list.innerHTML = `<div class="studio-card p-4 text-xs text-[#726862]">No recommendations generated yet. Select your profile options or click <strong>Find Matches</strong>.</div>`;
 return;
 }
 const invNameSet = new Set((state.inventory || []).filter(x => x && x.stockStatus !== "empty").map(x => String(x && x.name || "").trim().toLowerCase()).filter(Boolean));
 const summaryBanner = (state.shopCompatibilitySummary || state.shopBudgetNote || recs.length > 0)
   ? `<div class="studio-card p-3.5 bg-[#FAF6F0] border border-[#E5D7C1] space-y-1 text-xs"><div class="flex items-center justify-between gap-2"><span class="text-[10px] font-bold uppercase tracking-wide text-[#8E5D14]">Matches Ready</span><span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-[#E2DBD0] text-[#14110F]">${recs.length} item(s)</span></div>${state.shopCompatibilitySummary ? `<div><strong class="text-[#8E5D14]">Active &amp; Layering Compatibility:</strong> <span class="text-[#594E47]">${escapeAttr(state.shopCompatibilitySummary)}</span></div>` : ""}${state.shopBudgetNote ? `<div class="text-[11px] text-[#726862]">${escapeAttr(state.shopBudgetNote)}</div>` : ""}</div>`
   : "";
 const dedupedRecs = (() => {
    const seen = new Set();
    return recs.filter(item => {
      const k = String(item && item.name || "").trim().toLowerCase();
      if (!k || seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  })();
  list.innerHTML = summaryBanner + dedupedRecs.map((r, idx) => {
   const isOwned = Boolean(r.owned) || invNameSet.has(String(r.name || "").trim().toLowerCase());
   const isScentRecommendation = /perfume|scent|fragrance|cologne|body mist/i.test(String(r.category || "") + " " + String(r.domain || ""));
   const concerns = isScentRecommendation ? [] : getSelectedConcernsForDomain(r.domain);
   const reason = getProductReason(r);
   const scentMarkup = /perfume|scent|fragrance|cologne|body mist/i.test(String(r.category || "") + " " + String(r.domain || "")) ? `<div class="text-[11px] text-[#594E47]">${r.scentFamily ? `<strong>Family:</strong> ${escapeAttr(r.scentFamily)} · ` : ""}${r.notes ? `<strong>Notes:</strong> ${escapeAttr(Array.isArray(r.notes) ? r.notes.join(", ") : r.notes)} · ` : ""}${r.concentration ? `<strong>Type:</strong> ${escapeAttr(r.concentration)} · ` : ""}${r.wearProfile ? `<strong>Best for:</strong> ${escapeAttr(r.wearProfile)}` : ""}</div>` : "";
   const concernMarkup = concerns.length
     ? `<div class="rounded-lg bg-[#FAF6F0] p-2.5 mt-2"><div class="text-[10px] font-bold uppercase tracking-wide text-[#8E5D14]">Your selected ${escapeAttr(r.domain)} concerns</div><div class="text-[11px] text-[#594E47] mt-1">${concerns.map(escapeAttr).join(" · ")}</div><p class="text-[10px] text-[#726862] mt-1">This shows the concerns considered for this category; the product rationale above explains its intended role.</p></div>` : "";
   return `<div class="studio-card p-3.5 space-y-1.5"><div class="flex items-start justify-between gap-2"><div><span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#F8F3EA] text-[#8E5D14]">${escapeAttr(r.domain)} • ${escapeAttr(r.category)}</span><h4 class="text-sm font-bold mt-1">${escapeAttr(r.name)}</h4><div class="text-[11px] font-semibold text-[#12100E]">Store: ${escapeAttr(r.bestStore || r.store || "Any")} ${(r.alsoAt) ? `• Also: ${escapeAttr(r.alsoAt)}` : ""}</div></div><div class="text-sm font-extrabold text-[#2E6F40] shrink-0">${escapeAttr(r.price || r.estimatedPrice || "")}</div></div>${r.setName ? `<div class="text-[11px] font-bold text-[#8E5D14]">Complete set: ${escapeAttr(r.setName)} · ${Number(r.setItemCount || 0)} missing item(s) · $${Number(r.setTotal || 0).toFixed(2)} set completion estimate</div>` : ""}${isOwned ? `<span class="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">✓ In Stash</span>` : ""}<div class="rounded-lg border border-[#E2DBD0] p-2.5 mt-2"><div class="text-[10px] font-bold uppercase tracking-wide text-[#8E5D14]">Why this product was selected</div><p class="text-xs text-[#594E47] mt-1">${escapeAttr(reason)}</p></div>${(r.useOrder || r.compatibilityNotes) ? `<div class="text-[11px] text-[#594E47] mt-1.5 space-y-0.5">${r.useOrder ? `<div><strong>Routine Order:</strong> ${escapeAttr(r.useOrder)}</div>` : ""}${r.compatibilityNotes ? `<div><strong>Compatibility &amp; Layering:</strong> ${escapeAttr(r.compatibilityNotes)}</div>` : ""}</div>` : ""}${scentMarkup}${concernMarkup}<div class="pt-1 flex justify-end">${isOwned ? "" : `<button type="button" onclick="addRecToStash('${encodeURIComponent(r.name || "")}')" class="text-xs font-semibold px-3 py-1 rounded-lg bg-[#FAF6F0] border border-[#DCD4C8]">+ Add to Stash</button>`}</div></div>`;
 }).join("");
 }

 function exportBackupJSON() {
 persistTextFields();
 const payload = JSON.stringify(state);
 if (navigator.clipboard && navigator.clipboard.writeText) {
 navigator.clipboard.writeText(payload).then(() => {
 alert("Copied your full profile & stash backup to clipboard. Paste it anywhere to save a copy.");
 }).catch(() => {
 prompt("Copy your backup code below:", payload);
 });
 } else {
 prompt("Copy your backup code below:", payload);
 }
 }

 function importBackupJSON() {
 const raw = prompt("Paste a previously copied AuraCare backup code:");
 if (!raw) return;
 try {
 state = normalizeState(JSON.parse(raw.trim()));
 if (typeof clientApiCache !== "undefined") clientApiCache.clear();
 if (!state.lastAIRoutine) {
   const box = document.getElementById("aiResultContainer");
   if (box) box.innerHTML = "";
 }
 saveState();
 init();
 alert("Backup restored!");
 } catch (_) {
 alert("That backup code wasn't valid JSON.");
 }
 }

 function init() {
 syncInputsFromState();
 populateCheckinDropdowns();
 renderAllProfileChips();
 setBuilderStep(state.currentStep || 1);
 renderEnergyButton();
 renderHairModeChips(); const hs = document.getElementById("hairStateSelect"); if (hs && state.currentHairState) hs.value = state.currentHairState;
 renderProfileSummary();
 renderTriggers();
 const sfs = document.getElementById("stashFilterSelect"); if (sfs) sfs.value = currentStashFilter;
      renderStash();
 updateManualCategoryOptions();
 if (typeof clientApiCache !== 'undefined') clientApiCache.clear(); void refreshScentProfileFromStash(); if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
 updateBudgetSetting(state.shoppingPrefs.maxPrice || 30);
 renderStoreChips();
 renderShopResults(state.shopRecommendations || []);
 const ciInitEl = document.getElementById("checkinInput");
 if (ciInitEl && state.lastCheckIn && state.lastCheckIn.note && !ciInitEl.value) {
 ciInitEl.value = state.lastCheckIn.note;
 }
 if (state.lastAIRoutine) renderAIRoutine(state.lastAIRoutine);
 fetchLocalClimate();
 if ("serviceWorker" in navigator) {
 navigator.serviceWorker.register("/sw.js?v=6.74.0", { updateViaCache: "none" }).catch(() => {});
 }
 }

 init();