async function callGroqChat(apiKey, model, messages, temperature = 0.2, max_tokens = 650, jsonMode = true) {
  const safeMaxTokens = Math.min(Math.max(Number(max_tokens) || 650, 128), 2048);
  const baseBody = {
    model,
    temperature,
    max_tokens: safeMaxTokens,
    messages
  };

  const bodyWithJson = jsonMode
    ? { ...baseBody, response_format: { type: 'json_object' } }
    : baseBody;

  let groqResp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(bodyWithJson)
  });

  let data = await groqResp.json().catch(() => ({}));

  if (!groqResp.ok && jsonMode && /response_format|json_object/i.test(data.error?.message || '')) {
    groqResp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(baseBody)
    });
    data = await groqResp.json().catch(() => ({}));
  }

  if (!groqResp.ok) {
    const providerMsg = data.error?.message || data.message || `Groq API error (${groqResp.status})`;
    const err = new Error(`[${groqResp.status}] ${providerMsg}`);
    err.status = groqResp.status;
    throw err;
  }

  let content = data.choices?.[0]?.message?.content;
  if (Array.isArray(content)) {
    content = content.map((part) => (typeof part === 'string' ? part : part?.text || '')).join('\n');
  }
  return typeof content === 'string' ? content : JSON.stringify(content || {});
}

function sanitizeJsonString(rawText) {
  let cleaned = String(rawText || '')
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/```json|```/gi, '')
    .trim();

  const startIdx = cleaned.indexOf('{');
  const endIdx = cleaned.lastIndexOf('}');
  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    cleaned = cleaned.slice(startIdx, endIdx + 1);
  }

  let out = '';
  let inString = false;
  let escaped = false;
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (escaped) {
      out += ch;
      escaped = false;
      continue;
    }
    if (ch === '\\' && inString) {
      const nextCh = cleaned[i + 1] || '';
      if (!/["\\/bfnrtu]/.test(nextCh)) {
        out += '\\\\';
        continue;
      }
      out += ch;
      escaped = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      out += ch;
      continue;
    }
    if (inString) {
      if (ch === '\n') {
        out += '\\n';
        continue;
      }
      if (ch === '\r') {
        out += '\\r';
        continue;
      }
      if (ch === '\t') {
        out += '\\t';
        continue;
      }
      if (ch.charCodeAt(0) < 0x20) {
        continue;
      }
    }
    out += ch;
  }

  return out.replace(/,\s*([}\]])/g, '$1').trim();
}

function parseJsonLoose(rawText) {
  return JSON.parse(sanitizeJsonString(rawText));
}

const SERVER_CATALOG = [
  {
    name: 'Olaplex No. 3 Hair Perfector',
    domain: 'hair',
    category: 'Bond Repair',
    priceNum: 28,
    stores: ['Ulta Beauty', 'Amazon', 'Target'],
    tags: ['breakage', 'color', 'dye', 'bleached', 'relaxed', 'bond', 'repair'],
    whyItFits: 'Rebuilds bonds in chemically treated or color-processed hair.'
  },
  {
    name: "Aunt Jackie's Knot On My Watch Instant Detangling Therapy",
    domain: 'hair',
    category: 'Leave-In / Mist',
    priceNum: 9,
    stores: ['Sally Beauty', 'Target', 'Walmart', 'Ulta Beauty', 'Amazon'],
    tags: ['breakage', 'tangle', 'moisture', 'relaxed', 'edge', 'temple'],
    whyItFits: 'Helps detangle and reduce breakage on relaxed or styled hair.'
  },
  {
    name: 'Mizani Miracle Milk Leave-In Conditioner',
    domain: 'hair',
    category: 'Leave-In / Mist',
    priceNum: 22,
    stores: ['Ulta Beauty', 'Sally Beauty', 'Amazon'],
    tags: ['moisture', 'heat', 'roller', 'curling', 'breakage', 'color'],
    whyItFits: 'Adds moisture, slip, and heat protection before styling.'
  },
  {
    name: 'ORS Olive Oil Sheen Spray',
    domain: 'hair',
    category: 'Oil Sheen',
    priceNum: 8,
    stores: ['Sally Beauty', 'Walmart', 'CVS', 'Walgreens', 'Amazon'],
    tags: ['sheen', 'shine', 'dull', 'dry', 'roller', 'curling', 'wig', 'braid'],
    whyItFits: 'Adds lightweight shine without heavy buildup.'
  },
  {
    name: 'CeraVe Hydrating Facial Cleanser',
    domain: 'skin',
    category: 'Face Cleanser',
    priceNum: 16,
    stores: ['Target', 'Walmart', 'CVS', 'Walgreens', 'Ulta Beauty', 'Amazon'],
    tags: ['dry', 'sensitive', 'barrier', 'face', 'cleanser'],
    whyItFits: 'Gentle non-foaming cleanser with ceramides for barrier care.'
  },
  {
    name: 'AmLactin Daily Moisturizing Body Lotion',
    domain: 'body',
    category: 'Body Lotion / Cream',
    priceNum: 18,
    stores: ['Target', 'Walmart', 'CVS', 'Walgreens', 'Amazon'],
    tags: ['rough', 'kp', 'bumps', 'ingrown', 'body', 'dry'],
    whyItFits: 'Smooths rough or bumpy body skin and supports hydration.'
  }
];

function buildFallbackRoutine({ currentHairState, selectedStylingMethod, weather, activeTriggers, checkInNote = "", profile = {}, inventory = [] }) {
  const hairConcerns = [...(profile.hairIssues || []), ...(profile.hairGoals || [])];
  const faceConcerns = [...(profile.faceConcerns || [])];
  const bodyConcerns = [...(profile.bodyConcerns || [])];
  const triggerText = [...(activeTriggers || []), checkInNote].join(' ').toLowerCase();
  const hairSelected = hairConcerns.length || (profile.hairChemical || []).length || /hair|scalp|edge|temple|breakage|wig|braid|heat|relax|color|dye|bleach/.test(triggerText);
  const faceSelected = faceConcerns.length || Boolean(profile.faceType) || /face|skin|acne|pigment|barrier|dark spot|dry|redness|dull/.test(triggerText);
  const bodySelected = bodyConcerns.length || (profile.bodyCleansePref || []).length || (profile.bodyMoisturePref || []).length || /body|chaf|friction|kp|ingrown|ashy|rough/.test(triggerText);
  const stash = (Array.isArray(inventory) ? inventory : []).filter(i => i && i.stockStatus !== "empty");
  const findOwned = (domain, pattern, excludePattern = null) => {
    const item = stash.find(x => {
      if (String(x.domain || '').toLowerCase() !== domain) return false;
      const cat = String(x.category || '').trim();
      const full = `${cat} ${x.name || ''}`;
      if (!cat || /other|unclassified/i.test(cat)) return false;
      if (excludePattern && excludePattern.test(full)) return false;
      return pattern.test(cat) || pattern.test(full);
    });
    return item ? `${item.name} (From Stash)` : 'Not in your stash — see Store Pick below';
  };
  const wStr = weather && weather.tempF != null
    ? `${weather.tempF}°F, ${weather.humidity ?? '--'}% hum, AQI ${weather.aqi ?? '--'}`
    : 'current weather';

  const skinText = [...faceConcerns, profile.faceType || ''].join(', ').toLowerCase();
  const hasPigment = /dark spot|hyperpigmentation|uneven tone|dullness/.test(skinText + ' ' + triggerText);
  const hasAcne = /acne|breakout|pore|shine/.test(skinText + ' ' + triggerText);

  const skinRoutine = faceSelected ? [
    { step: 'AM & PM Step 1: Gentle Barrier-Safe Cleanse', detail: 'Cleanse for 30–45 seconds with a non-stripping facial cleanser and lukewarm water; pat dry gently.', productUsed: findOwned('skin', /face cleanser|cleanser/i), essential: true },
    { step: 'AM Step 2: Barrier Moisturizer (Distinct from SPF)', detail: 'Apply facial moisturizer while skin is slightly damp to lock in hydration and support the lipid barrier before sunscreen.', productUsed: findOwned('skin', /face moisturizer|moisturizer/i), essential: true },
    { step: 'AM Step 3: Broad-Spectrum SPF 30+', detail: 'Finish every morning routine with broad-spectrum SPF 30+ as a separate step to protect the barrier and prevent UV darkening of marks.', productUsed: findOwned('skin', /sunscreen|spf/i), essential: true },
    { step: 'PM Step 4: Targeted Treatment & Recovery', detail: hasPigment ? 'PM: apply one melanin-safe brightening active (azelaic acid, alpha arbutin, or gentle retinoid) without stacking multiple harsh acids, then moisturize.' : hasAcne ? 'PM: apply one acne-targeted active on dry skin, then moisturize; alternate nights if dryness occurs.' : 'PM: press a hydrating barrier serum onto damp skin before moisturizing.', productUsed: findOwned('skin', /face treatment|serum/i), essential: false }
  ] : [];

  const bodyText = [...bodyConcerns, ...(profile.bodyCleansePref || []), ...(profile.bodyMoisturePref || [])].join(', ').toLowerCase();
  const bodyRoutine = bodySelected ? [
    { step: 'Shower Step 1: Gentle Body Cleanse', detail: 'Use a moisturizing body wash or bar soap with warm water; exfoliate rough/KP areas 2–3x weekly without over-scrubbing.', productUsed: findOwned('body', /body wash|bar soap|scrub/i), essential: true },
    { step: 'Post-Shower Step 2: Damp-Skin Lotion / Cream Base', detail: 'Apply body lotion or cream within 3 minutes of patting dry to trap moisture.', productUsed: findOwned('body', /body lotion|cream|body butter/i), essential: true },
    { step: 'Post-Shower Step 3: Body Oil / Butter Seal & Powder', detail: /chaf|friction|powder/.test(bodyText + ' ' + triggerText) ? 'Seal elbows/knees with body oil or butter, then lightly dust body powder on friction zones once absorbed.' : 'Seal dry areas (elbows, knees, heels) with body oil or body butter to prevent ashiness.', productUsed: findOwned('body', /body oil|body butter|body powder/i), essential: false }
  ] : [];

  return {
    _isFallback: true,
    climateImpact: `Conditions (${wStr}) are context only; product steps are based on your selected concerns.`,
    rootCauseInsights: (activeTriggers || []).slice(0, 3).map(t => ({ cause: t, fix: 'Use domain-matched products in thin-to-thick order without mixing clashing actives.' })),
    hairAssessment: hairSelected ? `${currentHairState}: routine matched strictly to your hair/scalp profile and hair stash.` : '',
    skinAssessment: faceSelected ? `Face routine matched strictly to your facial skin profile (${[profile.faceType, ...faceConcerns].filter(Boolean).join(', ') || 'barrier & clarity'}).` : '',
    hairRoutine: hairSelected ? [
      { step: 'Wash Day Step 1: Gentle Scalp & Strand Cleanse', detail: 'Focus shampoo on the scalp and rinse through lengths without rough friction.', productUsed: findOwned('hair', /shampoo|clarifying|chelating/i, /conditioner(?!.*shampoo)|dye|relaxer/i), essential: true },
      { step: 'Wash Day Step 2: Bond Repair / Strengthening', detail: 'Apply bond repair or mild protein treatment to fragile mid-lengths and temples per label timing.', productUsed: findOwned('hair', /bond repair|protein treatment/i, /dye|relaxer/i), essential: true },
      { step: 'Wash Day Step 3: Moisture & Slip Conditioning', detail: 'Condition thoroughly, detangle in sections from ends upward, and rinse cool-to-lukewarm.', productUsed: findOwned('hair', /deep conditioner|conditioner/i, /shampoo|leave-in|dye|relaxer/i), essential: true },
      { step: 'Post-Wash Step 4: Leave-In & Edge/End Seal', detail: `Apply water-based leave-in on damp strands, seal ends/temples with light oil, and finish for ${selectedStylingMethod}.`, productUsed: findOwned('hair', /leave-in|mist|hair oil|sealant|heat protectant/i, /dye|relaxer/i), essential: false }
    ] : [],
    stylingGuide: { method: selectedStylingMethod, prepAndProtection: 'Do not apply heat without a dedicated heat protectant. Keep tension low around the hairline.', recommendedProducts: [], techniqueAndTakedown: 'Work in sections and remove styles gently; stop any style that causes pain or persistent tension.' },
    skinRoutine,
    bodyRoutine,
    proTreatments: [],
    missingProducts: []
  };
}

function buildFallbackShopRecs({ shoppingPrefs, profile, activeTriggers, checkInNote = "", inventory }) {
  const stores = Array.isArray(shoppingPrefs?.stores) ? shoppingPrefs.stores : [];
  const focusLower = String(shoppingPrefs?.focusArea || '').toLowerCase();
  const invNames = new Set((inventory || []).map(x => String((x && typeof x === 'object' ? x.name : x) || '').toLowerCase()));
  const ctx = JSON.stringify({ profile, activeTriggers, checkInNote, focusLower }).toLowerCase();

  let targetDomain = 'all';
  if (focusLower.includes('all')) targetDomain = 'all';
  else if (focusLower.includes('face') || focusLower.includes('skin')) targetDomain = 'skin';
  else if (focusLower.includes('body')) targetDomain = 'body';
  else if (focusLower.includes('hair') || focusLower.includes('wig') || focusLower.includes('braid') || focusLower.includes('curling') || focusLower.includes('roller')) targetDomain = 'hair';

  const checkinText = `${JSON.stringify(activeTriggers || [])} ${checkInNote || ''}`.toLowerCase();
  const selectedDomains = new Set();
  if ((profile?.hairIssues || []).length || (profile?.hairGoals || []).length || /hair|scalp|edge|breakage|wig|braid|heat|thinning|shed|brittle/.test(checkinText)) selectedDomains.add('hair');
  if ((profile?.faceConcerns || []).length || /face|skin|acne|break.?out|pimple|blemish|pigment|barrier|dark spot|forehead|cheek|complexion|dry patch/.test(checkinText)) selectedDomains.add('skin');
  if ((profile?.bodyConcerns || []).length || /body|chaf|friction|kp|ingrown|rough skin|arms|legs|body bump/.test(checkinText)) selectedDomains.add('body');

  const matches = SERVER_CATALOG
    .filter(item => {
      if (invNames.has(item.name.toLowerCase())) return false;
      if (targetDomain !== 'all' && item.domain !== targetDomain) return false;
      if (targetDomain === 'all' && selectedDomains.size && !selectedDomains.has(item.domain)) return false;
      if (targetDomain === 'all' && !selectedDomains.size) return false;
      return true;
    })
    .map(item => {
      let score = 0;
      if (stores.some(s => item.stores.map(x => x.toLowerCase()).includes(s.toLowerCase()))) score += 3;
      item.tags.forEach(t => { if (ctx.includes(t)) score += 2; });
      return { item, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ item }) => {
      const bestStore = stores.find(s => item.stores.map(x => x.toLowerCase()).includes(s.toLowerCase())) || item.stores[0] || 'Target';
      const alsoAt = item.stores.filter(s => s.toLowerCase() !== bestStore.toLowerCase()).slice(0, 2).join(', ');
      return {
        name: item.name,
        domain: item.domain,
        category: item.category,
        price: `$${item.priceNum.toFixed(2)}`,
        numericPrice: item.priceNum,
        bestStore,
        alsoAt,
        whyItFits: item.whyItFits
      };
    });

  return { recommendations: matches, isFallback: true };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = String(process.env.GROQ_API_KEY || '').trim();

  try {
    const parsedBody = typeof req.body === 'string'
      ? JSON.parse(req.body || '{}')
      : (req.body && typeof req.body === 'object' ? req.body : {});
    if (!apiKey && (parsedBody.mode || 'routine') === 'routine') {
      return res.status(200).json({
        result: buildFallbackRoutine({
          currentHairState: parsedBody.currentHairState || 'Relaxed Hair (Out / Styled)',
          selectedStylingMethod: parsedBody.selectedStylingMethod || 'None / Air Dry / Protective Set',
          weather: parsedBody.weather || {},
          activeTriggers: Array.isArray(parsedBody.activeTriggers) ? parsedBody.activeTriggers : [],
          checkInNote: String(parsedBody.checkInNote || parsedBody.description || '').slice(0, 600),
          profile: parsedBody.profile || {},
          inventory: Array.isArray(parsedBody.inventory) ? parsedBody.inventory : []
        }),
        aiSource: 'missing-api-key',
        aiError: 'GROQ_API_KEY is not set in Vercel Environment Variables.'
      });
    }
    if (!apiKey) {
      return res.status(500).json({ error: 'GROQ_API_KEY is not set in Vercel Environment Variables.' });
    }
    const {
      mode = 'routine',
      description = '',
      checkInNote = '',
      checkInTriggers = [],
      lastCheckIn = null,
      activeTriggers = [],
      currentHairState = 'Relaxed Hair (Out / Styled)',
      selectedStylingMethod = 'None / Air Dry / Protective Set',
      imageBase64 = null,
      profile = {},
      weather = {},
      inventory = [],
      lowEnergyMode = false,
      shoppingPrefs = {},
      existingDomain = 'hair',
      existingCategory = 'Other'
    } = parsedBody;
    const effectiveCheckInNote = String(checkInNote || description || lastCheckIn?.note || '').slice(0, 600);
    const effectiveTriggers = [...new Set([
      ...(Array.isArray(activeTriggers) ? activeTriggers : []),
      ...(Array.isArray(checkInTriggers) ? checkInTriggers : []),
      ...(Array.isArray(lastCheckIn?.triggers) ? lastCheckIn.triggers : [])
    ])].slice(0, 12);

    if (mode === 'product_photo') {
      if (!imageBase64) return res.status(400).json({ error: 'No product photo provided.' });

      const visionPrompt = `Read the personal-care product label carefully and return compact single-line JSON (no newlines in strings). STRICT CLASSIFICATION RULES: Only set domain="hair", "skin" (face only), or "body" when the label clearly states its use area with confidence >= 0.70. If the product's use area is unclear, ambiguous, or unreadable, set domain="unclassified", category="Unclassified / Needs Review", and confidence < 0.60—NEVER guess or default to "hair". If the label is a perfume, eau de parfum, eau de toilette, cologne, body mist, or fragrance oil, set domain="body" and category="Perfume / Scents". Record the full ingredient list in fullIngredients ONLY if legible on the label; otherwise return fullIngredients: [] and state in safetyNote that ingredients could not be read from the photo:
{"name":"Brand & Name","brand":"Brand","domain":"hair|skin|body|unclassified","confidence":0.9,"category":"Bond Repair|Clarifying / Chelating Shampoo|Conditioner|Deep Conditioner|Edge Control / Wax|Hair Dye|Hair Gel|Hair Oil / Sealant|Hair Relaxer|Heat Protectant|Leave-In / Mist|Moisturizer|Oil Sheen|Protein Treatment|Setting Mousse / Foam / Lotion|Shampoo|Wig / Braid Scalp & Edge Care|Face Cleanser|Face Moisturizer|Face Treatment|Sunscreen|Body Butter|Body Lotion / Cream|Body Oil|Body Powder / Dusting Powder|Body Scrub / Exfoliant|Body Wash / Bar Soap|Deodorant|Perfume / Scents|Unclassified / Needs Review|Other","fullIngredients":["full legible ingredient list in order or empty array"],"keyIngredients":["active1","active2"],"safetyNote":"concise chemistry/usage note"}`;

      const rawText = await callGroqChat(
        apiKey,
        'qwen/qwen3.8-27b',
        [
          {
            role: 'user',
            content: [
              { type: 'text', text: visionPrompt },
              { type: 'image_url', image_url: { url: imageBase64 } }
            ]
          }
        ],
        0.2,
        450,
        true
      );

      let parsedPhoto;
      try {
        parsedPhoto = parseJsonLoose(rawText);
      } catch (_) {
        return res.status(422).json({ error: 'Could not read product label details clearly. Please try a sharper photo or add the item manually.' });
      }
      return res.status(200).json({ result: parsedPhoto });
    }

    if (mode === 'product_name') {
      const prodQuery = String(description || '').trim().slice(0, 160);
      if (!prodQuery) return res.status(400).json({ error: 'Enter a product name before looking it up.' });

      const safeQuery = prodQuery.replace(/["\\]/g, ' ').replace(/[\r\n]/g, ' ').trim();
      const namePrompt = `Identify the real personal-care product (hair care, skincare, body care, deodorant, or fragrance/perfume) from its user-entered name.
Query: "${safeQuery}"
Existing domain/category: ${existingDomain}/${existingCategory}
Rules:
- If you recognize this real commercial product (including well-known Black hair care lines like Aunt Jackie's, Olaplex, ApHogee, Mizani, KeraCare, Design Essentials, Camille Rose, Mielle, ORS, SheaMoisture, Eco Style, Ebin, TGIN, As I Am, Pattern, Carol's Daughter, or well-known skincare/body/perfume products), set "matched": true, set "confidence" between 0.80 and 0.99, fill in the real "brand", best matching "domain" ("hair"|"skin"|"body"), best matching "category" from ["Bond Repair","Clarifying / Chelating Shampoo","Conditioner","Deep Conditioner","Edge Control / Wax","Hair Dye","Hair Gel","Hair Oil / Sealant","Hair Relaxer","Heat Protectant","Leave-In / Mist","Moisturizer","Oil Sheen","Protein Treatment","Setting Mousse / Foam / Lotion","Shampoo","Wig / Braid Scalp & Edge Care","Face Cleanser","Face Moisturizer","Face Treatment","Sunscreen","Body Butter","Body Lotion / Cream","Body Oil","Body Powder / Dusting Powder","Body Scrub / Exfoliant","Body Wash / Bar Soap","Deodorant","Perfume / Scents","Other"], up to 5 verified "keyIngredients" (or fragrance notes if it is a Perfume / Scents product), and a concise "safetyNote" (or scent family/usage note).
- Only if the query is completely unrecognized, homemade/DIY, or ambiguous across unrelated products, set "matched": false and "confidence": 0.
Return compact single-line JSON only:
{"matched":true,"confidence":0.92,"name":"${safeQuery}","brand":"Brand Name","domain":"${existingDomain}","category":"${existingCategory}","keyIngredients":["Ingredient 1","Ingredient 2"],"safetyNote":"Concise chemistry/usage or scent note"}`;

      const formatProductNameResult = (rawText) => {
        let result = {};
        try {
          result = parseJsonLoose(rawText) || {};
        } catch (_) {
          result = {};
        }
        const confidence = Math.max(0, Math.min(1, Number(result.confidence) || 0));
        const matched = result.matched === true && confidence >= 0.72;
        return {
          matched,
          confidence: matched ? confidence : 0,
          name: prodQuery,
          brand: matched ? String(result.brand || '').slice(0, 80) : '',
          domain: matched && ['hair','skin','body'].includes(result.domain) ? result.domain : existingDomain,
          category: matched ? String(result.category || existingCategory).slice(0, 80) : existingCategory,
          keyIngredients: matched && Array.isArray(result.keyIngredients) ? result.keyIngredients.filter(x => typeof x === 'string').slice(0, 5) : [],
          safetyNote: matched ? String(result.safetyNote || '').slice(0, 240) : ''
        };
      };

      try {
        const rawText = await callGroqChat(apiKey, 'openai/gpt-oss-120b', [{ role: 'user', content: namePrompt }], 0.1, 320, true);
        return res.status(200).json({ result: formatProductNameResult(rawText) });
      } catch (_) {
        try {
          const rawText = await callGroqChat(apiKey, 'qwen/qwen3.8-27b', [{ role: 'user', content: namePrompt }], 0.1, 320, true);
          return res.status(200).json({ result: formatProductNameResult(rawText) });
        } catch (__) {
          return res.status(200).json({ result: { matched: false, confidence: 0, name: prodQuery, brand: '', domain: existingDomain, category: existingCategory, keyIngredients: [], safetyNote: '' } });
        }
      }
    }

    if (mode === 'scent_profile_from_stash') {
      const fragrances = (Array.isArray(req.body?.fragrances) ? req.body.fragrances : [])
        .filter(x => x && typeof x === 'object' && String(x.name || '').trim())
        .slice(0, 30)
        .map(x => ({
          name: String(x.name || '').slice(0, 120),
          brand: String(x.brand || '').slice(0, 80),
          category: String(x.category || 'Perfume / Scents').slice(0, 60),
          notes: String(x.notes || '').slice(0, 300)
        }));
      if (!fragrances.length) {
        return res.status(200).json({ result: { families: [], notes: [], summary: 'Add fragrances to My Stash to begin building your scent profile.', fragranceCount: 0 } });
      }
      const scentAnalysisPrompt = `You are analyzing the user's OWN fragrance collection to infer their likely scent preferences. Do not recommend products. Analyze only the fragrance names, brands, categories, and user-entered/lookup notes supplied. Identify scent families and notes only when you have reliable knowledge of the exact fragrance or the notes are explicitly present in the supplied notes. Product names can be ambiguous; do not guess. Do not infer a disliked note merely because it is absent. Do not infer occasion, projection, longevity, or concentration unless explicitly stated in the data. Weight repeated patterns across multiple fragrances more strongly than a single item. Return only compact JSON with family names chosen from: Gourmand, Vanilla / Amber, Warm & Spicy, Woody, Musky, Floral, Fruity, Fresh / Citrus, Clean / Soapy, Aquatic, Green / Herbal, Powdery, Sweet / Creamy. Notes should be concise, common fragrance note names, max 12. Keep uncertain/unknown products out of the inferred profile. The summary must explain the strongest recurring patterns and disclose when the sample is too small or product details are uncertain. JSON schema: {"families":["Gourmand"],"notes":["Vanilla","Amber"],"summary":"Short evidence-based summary"}. Fragrances: ${JSON.stringify(fragrances)}`;
      const allowedFamilies = ['Gourmand', 'Vanilla / Amber', 'Warm & Spicy', 'Woody', 'Musky', 'Floral', 'Fruity', 'Fresh / Citrus', 'Clean / Soapy', 'Aquatic', 'Green / Herbal', 'Powdery', 'Sweet / Creamy'];
      const formatScentStashResult = (rawText) => {
        const parsed = parseJsonLoose(rawText);
        const families = [...new Set((Array.isArray(parsed.families) ? parsed.families : []).filter(x => allowedFamilies.includes(String(x))))].slice(0, 8);
        const notes = [...new Set((Array.isArray(parsed.notes) ? parsed.notes : []).map(x => String(x || '').trim()).filter(x => x && x.length <= 40))].slice(0, 12);
        return {
          families,
          notes,
          summary: String(parsed.summary || 'Inferred from the fragrance details available in My Stash.').slice(0, 400),
          fragranceCount: fragrances.length
        };
      };
      try {
        const rawText = await callGroqChat(apiKey, 'openai/gpt-oss-120b', [{ role: 'user', content: scentAnalysisPrompt }], 0.1, 400, true);
        return res.status(200).json({ result: formatScentStashResult(rawText) });
      } catch (_) {
        try {
          const rawText = await callGroqChat(apiKey, 'qwen/qwen3.8-27b', [{ role: 'user', content: scentAnalysisPrompt }], 0.1, 400, true);
          return res.status(200).json({ result: formatScentStashResult(rawText) });
        } catch (__) {
          return res.status(200).json({ result: {
            families: [], notes: [],
            summary: 'The fragrance details could not be identified reliably yet. Add a brand or product notes, then refresh the profile.',
            fragranceCount: fragrances.length
          }});
        }
      }
    }

    if (mode === 'shop_recs') {
      const stores = Array.isArray(shoppingPrefs.stores) && shoppingPrefs.stores.length
        ? shoppingPrefs.stores.join(', ')
        : 'Any';
      const focusArea = shoppingPrefs.focusArea || 'Missing essentials';
      const scentFocus = /scent|fragrance|perfume|cologne|body mist/i.test(String(focusArea));
      const scentRetailers = ['Burlington Coat Factory', 'Scentbird', 'Bath & Body Works', 'Amazon'];
      const recommendationStores = scentFocus ? scentRetailers.join(', ') : stores;
      const scentBudget = Math.max(1, Number(shoppingPrefs.scentBudget || profile?.scentBudget || 30));
      const scentDerived = profile?.scentDerived && typeof profile.scentDerived === 'object' ? profile.scentDerived : {};
      const scentProfile = {
        families: [...new Set([...(profile?.scentFamilies || []), ...(scentDerived.families || [])])],
        notes: [...new Set([...(profile?.scentNotes || []), ...(scentDerived.notes || [])])],
        occasions: profile?.scentOccasions || [], intensity: profile?.scentIntensity || '',
        likes: profile?.scentLikes || '', avoid: profile?.scentAvoid || '',
        learnedFromCollection: scentDerived.summary || '',
        fragranceCountInStash: Number(scentDerived.fragranceCount || 0)
      };

      const shopPrompt = `Act as a licensed cosmetology-informed textured-hair specialist, esthetician, and dermatologist-informed skincare educator with expertise in Black women's hair and melanin-rich skin. Do not claim to diagnose or replace a clinician. Recommend the most suitable effective products for "${focusArea}" at [${recommendationStores}]. ${scentFocus ? `FRAGRANCE MODE: Build recommendations from the user's personal scent profile, including patterns inferred from the fragrances they already own in My Stash. Treat explicitly selected preferences as direct preferences and stash-derived patterns as evidence-based signals, not absolute rules. Preferred retailers are Burlington Coat Factory, Scentbird, Bath & Body Works, and Amazon; include options across these stores when suitable, but do not force an unsuitable item merely to represent every store. Treat Burlington assortment as variable, Scentbird as fragrance discovery/subscription, Bath & Body Works as body-mist/fragrance, and Amazon as a broad marketplace where seller authenticity matters. HARD BUDGET CAP: Each recommended fragrance must cost no more than $${scentBudget} per item. Do not include an item over budget. Return only items with a plausible price estimate and numericPrice <= ${scentBudget}; if you cannot responsibly estimate a price within budget, omit it. Prices and availability are not live-verified; label prices as estimates and never claim in-stock status. Scent profile to honor: ${JSON.stringify(scentProfile)}. Use family/notes/likes/avoid/intensity/occasion to infer a coherent scent direction, explain the match, distinguish perfume/EDP/EDT/body mist/oil, and avoid suggesting notes/styles the user explicitly dislikes. If the profile is sparse, state the provisional nature of the profile rather than inventing preferences. Do not mix fragrance recommendations into hair/skin treatment steps.` : ''} Use the saved profile AND current/saved Check-In note and triggers together. Only recommend for concern areas actually selected in the profile or directly supported by the Check-In; do not fill every category when no concern is selected. Exclude every product already in Stash from purchase recommendations. ${scentFocus ? `The fragrance budget cap of $${scentBudget} is mandatory and overrides the general price guidance.` : 'Price is secondary: do not exclude a product because it exceeds a saved budget preference.'} Match the user's complete saved profile AND current/saved Check-In note and triggers, hair state, porosity, chemical/color history, protective styles, skin type, sensitivities, preferences, and stash. Recommend value-conscious options when performance and suitability are comparable, but prioritize fit and results over the lowest price.
NON-NEGOTIABLE RULES:
1) Recommend only products that have a clear purpose for this profile; do not default to the cheapest option; choose the best match for the concern and explain why it is worth considering.
2) Every item in a routine must have a compatible role and layer/order. Do not pair duplicate products doing the same job unnecessarily.
3) Check active ingredient interactions and irritation burden. Do not stack multiple exfoliating acids, retinoids, benzoyl peroxide, strong vitamin C, or other potentially irritating actives without a cautious schedule. Explain separation/alternation where appropriate. Do not describe ingredients as universally incompatible when they can be used safely with suitable scheduling.
4) For melanin-rich skin, prioritize daily broad-spectrum SPF 30+, gentle barrier support, and low-irritation approaches to post-inflammatory hyperpigmentation; do not promise to lighten or bleach natural skin tone.
5) For textured/Black hair, account for shrinkage, dryness, scalp health, traction risk, and chemical services; never recommend tight styles or overlapping relaxer/bleach. Distinguish cosmetic breakage care from medical hair-loss treatment.
6) CRITICAL SET RULE for hair/skin/body care: if you recommend ANY product that belongs to a named brand system/set, recommend EVERY other suitable member in that same set, marking owned versus needed. FRAGRANCE MODE EXCEPTION: do not force fragrance gift sets or exceed the user's hard per-fragrance scentBudget; budget cap takes precedence.
7) Never invent prices, availability, ingredient lists, or product efficacy. Mark uncertain prices as estimates.
Profile:${JSON.stringify(profile || {})} Mode:${currentHairState} Style:${selectedStylingMethod} Check-in note:${effectiveCheckInNote || 'None'} Triggers:${effectiveTriggers.join(',') || 'None'} Saved check-in:${JSON.stringify(lastCheckIn || {})} Stash:${JSON.stringify((inventory || []).slice(0, 30))}
Return JSON only:
{"recommendations":[{"name":"Item","domain":"hair|skin|body","category":"Cat","price":"$12.99","numericPrice":12.99,"bestStore":"Store","alsoAt":"Store2","whyItFits":"reason","setId":"brand-set-id or empty","setName":"complete system name or empty","setTotal":0,"owned":false,"compatibilityNotes":"how it fits and what not to layer with","useOrder":"AM/PM or wash-day order","scentFamily":"family","notes":["note"],"concentration":"EDP|EDT|body mist|oil","wearProfile":"occasion / projection fit"}],"compatibilitySummary":"brief explanation of why recommendations work together and any actives to alternate","budgetNote":"optional price context; suitability takes priority"}`;

      try {
        const rawText = await callGroqChat(apiKey, 'openai/gpt-oss-120b', [{ role: 'user', content: shopPrompt }], 0.25, 950, true);
          const resolveFragrancePrice = (item) => {
            const direct = Number(item && item.numericPrice);
            if (Number.isFinite(direct) && direct > 0) return direct;
            const fromStr = parseFloat(String((item && item.price) || '').replace(/[^0-9.]/g, ''));
            return Number.isFinite(fromStr) && fromStr > 0 ? fromStr : NaN;
          };
          const filterFragrancesWithinCap = (recs) => (Array.isArray(recs) ? recs : [])
            .map(item => ({ item, priceVal: resolveFragrancePrice(item) }))
            .filter(({ priceVal }) => Number.isFinite(priceVal) && priceVal > 0 && priceVal <= scentBudget)
            .map(({ item, priceVal }) => ({
              ...item,
              domain: 'body',
              category: 'Perfume / Scents',
              numericPrice: priceVal,
              price: item.price || `Estimated $${priceVal.toFixed(2)}`
            }));
      try {
        const rawText = await callGroqChat(apiKey, 'openai/gpt-oss-120b', [{ role: 'user', content: shopPrompt }], 0.25, 950, true);
        const parsed = parseJsonLoose(rawText);
        if (scentFocus) {
          parsed.recommendations = filterFragrancesWithinCap(parsed.recommendations);
          parsed.budgetNote = `Hard cap applied: no more than $${scentBudget} per fragrance. Prices are estimates, not live retailer quotes.`;
        }
        return res.status(200).json({ result: parsed });
      } catch (_) {
        try {
          const rawText = await callGroqChat(apiKey, 'qwen/qwen3.8-27b', [{ role: 'user', content: shopPrompt }], 0.25, 950, true);
          const parsed = parseJsonLoose(rawText);
          if (scentFocus) {
            parsed.recommendations = filterFragrancesWithinCap(parsed.recommendations);
            parsed.budgetNote = `Hard cap applied: no more than $${scentBudget} per fragrance. Prices are estimates, not live retailer quotes.`;
          }
          return res.status(200).json({ result: parsed });
        } catch (__) {
          return res.status(200).json({ result: scentFocus ? { recommendations: [], budgetNote: `No fragrance price could be verified or responsibly estimated within $${scentBudget}. Try a higher budget or search again.` } : buildFallbackShopRecs({ shoppingPrefs, profile, activeTriggers: effectiveTriggers, checkInNote: effectiveCheckInNote, inventory }) });
        }
      }
          return res.status(200).json({ result: scentFocus ? { recommendations: [], budgetNote: `No fragrance price could be verified or responsibly estimated within $${scentBudget}. Try a higher budget or search again.` } : buildFallbackShopRecs({ shoppingPrefs, profile, activeTriggers: effectiveTriggers, checkInNote: effectiveCheckInNote, inventory }) });
        }
      }
    }

    const stores = Array.isArray(shoppingPrefs.stores) && shoppingPrefs.stores.length
      ? shoppingPrefs.stores.join(', ')
      : 'Any';

    const systemInstructions = `Act as an expert cosmetologist specializing in Black hair and a cosmetic chemist specializing in Black hair and melanin-rich skin chemistry, formulation compatibility, and active ingredient interactions. Do not claim to diagnose. Apply evidence-aware Black hair/scalp chemistry: porosity and mineral/product buildup, relaxed/color-treated/bleached hair disulfide bond fragility, bond repair vs hydrolyzed protein vs moisture balance, thermal silicone/polymer protection, traction prevention, and protective-style scalp hygiene. For melanin-rich skin prioritize barrier lipids, low-irritation hyperpigmentation care, and daily broad-spectrum SPF 30+. STRICT ROUTINE CONTRACT: read the complete saved profile AND the current/saved Check-In note, triggers, hair state, and styling method. Build a routine ONLY for domains with at least one selected concern or directly relevant check-in trigger. Never create a generic routine for an unselected domain. For each step, map it to a specific need and explain role, order, application area, frequency, and chemical compatibility (what layers well vs what must not be paired in the same session). Never assign shampoo to a conditioning/leave-in step, moisturizer to an SPF step, or an unrelated product to any step. Inspect each Stash product's productFunction, category, domain, and roleVerified fields first. Pull from Stash ONLY when roleVerified is true and the product's known productFunction genuinely matches that step's exact purpose, and put the exact matching Stash product name in productUsed. Formulation chemist rule: never layer retinoids, exfoliating acids (AHA/BHA), benzoyl peroxide, or Vitamin C in the same step without AM/PM or alternating-night spacing, and never treat wig adhesives/melt sprays as scalp treatments or heat protectants as protein/moisture balancers (e.g., "Product Name (From Stash)"). If Stash has no matching item for that role, set productUsed to "Not in your stash — see Store Pick below" and include the matched product in missingProducts. Every item in rootCauseInsights MUST explicitly tie the root cause to the exact routine step name and the exact productUsed (from Stash or missingProducts) that serves as the fix. Owned products must never appear in missingProducts. Recommend the most suitable products at [${stores}]. ${lowEnergyMode ? 'Use a simplified version of the same relevant routine, not unrelated steps.' : 'Be specific and concise.'} Single-line JSON only:
{"climateImpact":"1 sentence","rootCauseInsights":[{"cause":"C","fix":"F"}],"hairAssessment":"1 sentence","skinAssessment":"1 sentence","hairRoutine":[{"step":"S","detail":"D","productUsed":"Stash item","essential":true}],"stylingGuide":{"method":"${selectedStylingMethod}","prepAndProtection":"Prep","recommendedProducts":[{"productType":"T","suggestion":"Item","howToUse":"Use"}],"techniqueAndTakedown":"Tip"},"skinRoutine":[{"step":"S","detail":"D","productUsed":"Stash item","essential":true}],"bodyRoutine":[{"step":"S","detail":"D","productUsed":"Stash item","essential":true}],"proTreatments":[{"provider":"Salon|Dermatologist|Esthetician","treatment":"T","why":"W","cadence":"C"}],"missingProducts":[{"name":"N","brand":"B","domain":"hair|skin|body","store":"S","reason":"R","estimatedPrice":"$12.99","priority":"essential|optional","forConcern":"selected concern","compatibilityNotes":"safe layering/use notes"}]}`;

    const userPrompt = `Note:${description || 'None'} Mode:${currentHairState} Style:${selectedStylingMethod} Check-in note:${effectiveCheckInNote || description || 'None'} Triggers:${effectiveTriggers.join(',') || 'None'} Saved check-in:${JSON.stringify(lastCheckIn || {})} Profile:${JSON.stringify(profile || {})} Weather:${JSON.stringify(weather || {})} Stash:${JSON.stringify((inventory || []).slice(0, 15))}`;

    const messages = imageBase64
      ? [
          {
            role: 'user',
            content: [
              { type: 'text', text: systemInstructions + '\n' + userPrompt },
              { type: 'image_url', image_url: { url: imageBase64 } }
            ]
          }
        ]
      : [
          { role: 'system', content: systemInstructions },
          { role: 'user', content: userPrompt }
        ];

    const primaryModel = imageBase64 ? 'qwen/qwen3.8-27b' : 'openai/gpt-oss-120b';
    const fallbackModel = imageBase64 ? 'openai/gpt-oss-120b' : 'qwen/qwen3.8-27b';

    const normalizeRoutinePayload = (parsed) => {
      const fb = buildFallbackRoutine({ currentHairState, selectedStylingMethod, weather, activeTriggers: effectiveTriggers, checkInNote: effectiveCheckInNote, profile, inventory });
      if (!parsed || typeof parsed !== 'object') return fb;
      const cleanSteps = (arr, fbArr) => {
        if (!Array.isArray(fbArr) || !fbArr.length) return [];
        const list = Array.isArray(arr) ? arr.filter(x => x && (x.step || x.detail)) : [];
        if (!list.length) return fbArr;
        return list.map((item, idx) => {
          const def = fbArr[idx] || { step: 'Targeted care step', detail: 'Follow label directions.', productUsed: 'Not in your stash — see Store Pick below', essential: false };
          const prod = String(item.productUsed || '').trim();
          return {
            step: String(item.step || def.step).trim(),
            detail: String(item.detail || def.detail).trim(),
            productUsed: (!prod || /^none\b/i.test(prod)) ? def.productUsed : prod,
            essential: Boolean(item.essential !== undefined ? item.essential : def.essential)
          };
        });
      };
      return {
        ...fb,
        ...parsed,
        hairRoutine: cleanSteps(parsed.hairRoutine, fb.hairRoutine),
        skinRoutine: cleanSteps(parsed.skinRoutine, fb.skinRoutine),
        bodyRoutine: cleanSteps(parsed.bodyRoutine, fb.bodyRoutine),
        missingProducts: (Array.isArray(parsed.missingProducts) ? parsed.missingProducts : fb.missingProducts)
          .filter(item => {
            if (!item || !item.name) return false;
            const dom = String(item.domain || '').toLowerCase();
            if (!['hair', 'skin', 'body'].includes(dom)) return false;
            const full = `${item.category || ''} ${item.name || ''}`.toLowerCase();
            if (dom === 'hair' && /face cleanser|face moisturizer|face treatment|sunscreen|spf|tretinoin|retin-a|cerave|la roche-posay|body wash|bar soap|body lotion|body butter|body powder|deodorant|perfume/i.test(full)) return false;
            if (dom === 'skin' && /shampoo|conditioner|hair oil|hair dye|hair gel|edge control|relaxer|oil sheen|olaplex|aunt jackie|body wash|bar soap|body butter|body powder|deodorant|perfume/i.test(full)) return false;
            if (dom === 'body' && /shampoo|conditioner|hair dye|edge control|relaxer|oil sheen|olaplex|aunt jackie|face cleanser|face moisturizer|tretinoin|retin-a/i.test(full)) return false;
            const key = String(item.name).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
            if (!key) return false;
            return !(inventory || []).some(owned => {
              const ownedKey = String(owned && owned.name || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
              return ownedKey && (ownedKey === key || ownedKey.includes(key) || key.includes(ownedKey));
            });
          })
      };
    };

    let lastAiErr = '';
    try {
      const rawText = await callGroqChat(apiKey, primaryModel, messages, 0.25, 1400, true);
      const normalized = normalizeRoutinePayload(parseJsonLoose(rawText));
      return res.status(200).json({ result: { ...normalized, _isFallback: false, aiSource: 'groq' } });
    } catch (err1) {
      lastAiErr = err1 && err1.message ? err1.message : 'Primary AI model failed';
      try {
        const rawText = await callGroqChat(apiKey, fallbackModel, messages, 0.25, 1400, true);
        const normalized = normalizeRoutinePayload(parseJsonLoose(rawText));
        return res.status(200).json({ result: { ...normalized, _isFallback: false, aiSource: 'groq-fallback-model' } });
      } catch (err2) {
        lastAiErr = err2 && err2.message ? err2.message : lastAiErr;
        return res.status(200).json({
          result: buildFallbackRoutine({ currentHairState, selectedStylingMethod, weather, activeTriggers: effectiveTriggers, checkInNote: effectiveCheckInNote, profile, inventory }),
          aiSource: 'local-fallback',
          aiError: lastAiErr
        });
      }
    }
  } catch (err) {
    const reqMode = typeof req.body === 'string' ? 'routine' : (req.body?.mode || 'routine');
    if (reqMode === 'routine') {
      const b = typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch (_) { return {}; } })() : (req.body || {});
      return res.status(200).json({
        result: buildFallbackRoutine({
          currentHairState: b.currentHairState || 'Relaxed Hair (Out / Styled)',
          selectedStylingMethod: b.selectedStylingMethod || 'None / Air Dry / Protective Set',
          weather: b.weather || {},
          activeTriggers: Array.isArray(b.activeTriggers) ? b.activeTriggers : [],
          checkInNote: String(b.checkInNote || b.description || '').slice(0, 600),
          profile: b.profile || {},
          inventory: Array.isArray(b.inventory) ? b.inventory : []
        }),
        errorNote: err.message || 'Server error analyzing request'
      });
    }
    return res.status(500).json({ error: err.message || 'Server error analyzing request' });
  }
}