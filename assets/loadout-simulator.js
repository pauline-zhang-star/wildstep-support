(function () {
  "use strict";

  var ITEMS = [
    {
      id: "flint_steel",
      icon: "🔥",
      weight: 0.08,
      extraWeight: 0,
      calories: 0,
      waterBonus: 0,
      name: { en: "Flint & Steel", fr: "Pierre à feu", zh: "打火石" },
      detail: {
        en: "Reusable fire-starting tool (15 kcal to light campfire).",
        fr: "Allume-feu réutilisable (15 kcal pour allumer le feu).",
        zh: "可反复使用的生火工具（生火仅耗 15 kcal）。"
      }
    },
    {
      id: "camp_pot",
      icon: "🍲",
      weight: 0.68,
      extraWeight: 0,
      calories: 0,
      waterBonus: 2,
      name: { en: "Lidded Iron Pot", fr: "Marmite avec couvercle", zh: "带盖铁锅" },
      detail: {
        en: "−30% kcal for boiling, stews & snow melting; +2 water storage.",
        fr: "−30 % de kcal pour bouillir, soupes et fonte de neige ; +2 réserves d’eau.",
        zh: "煮水/做汤/煮粥耗卡 −30%，可融雪烧水，并增加 +2 份储水上限。"
      }
    },
    {
      id: "folding_knife",
      icon: "🔪",
      weight: 0.10,
      extraWeight: 0,
      calories: 0,
      waterBonus: 0,
      name: { en: "Folding Knife", fr: "Couteau pliant", zh: "折叠刀" },
      detail: {
        en: "Ultralight blade & can opener. Yields +1 free meat bait when cooking/drying fish or meat.",
        fr: "Lame ultralégère et ouvre-boîte. Donne +1 appât carné en cuisinant/fumant poisson ou viande.",
        zh: "超轻木工小刀与开罐器。烹饪或风干鱼肉时每次额外留下 1 份荤饵。"
      }
    },
    {
      id: "multitool",
      icon: "🛠️",
      weight: 0.25,
      extraWeight: 0,
      calories: 0,
      waterBonus: 0,
      name: { en: "Multitool Pliers", fr: "Pince multifonction", zh: "多功能工具钳" },
      detail: {
        en: "Acts as knife + can opener (saves +1 meat bait) and shapes scrap metal.",
        fr: "Remplace le couteau + ouvre-boîte (+1 appât carné) et façonne le métal.",
        zh: "可替代小刀与开罐（加工鱼肉留荤饵），还能加工金属罐材。"
      }
    },
    {
      id: "hand_saw",
      icon: "🪚",
      weight: 0.37,
      extraWeight: 0,
      calories: 0,
      waterBonus: 0,
      name: { en: "Hand Saw", fr: "Scie à main", zh: "手锯" },
      detail: {
        en: "Preps timber stakes; −25% calorie cost when building shelters & food chest.",
        fr: "Prépare les pieux ; −25 % de kcal pour construire abris et caisse à vivres.",
        zh: "整备木桩，搭建各类庇护所与食物箱省力 25%。"
      }
    },
    {
      id: "hatchet",
      icon: "🪓",
      weight: 0.82,
      extraWeight: 0,
      calories: 0,
      waterBonus: 0,
      name: { en: "Hatchet", fr: "Hachette", zh: "手斧" },
      detail: {
        en: "Breaks river ice below −5°C, splits 1 branch → 3 logs, opens cans, −15% shelter kcal.",
        fr: "Brise la glace sous −5 °C, fend 1 branche → 3 bûches, ouvre-boîte, −15 % kcal abri.",
        zh: "低于 −5°C 河滩凿冰取水必备；1 粗木劈 3 柴、开罐，建棚省力 15%。"
      }
    },
    {
      id: "starter_tarp",
      icon: "⛺",
      weight: 0.57,
      extraWeight: 0,
      calories: 0,
      waterBonus: 0,
      name: { en: "Waterproof Tarp", fr: "Bâche imperméable", zh: "防水布" },
      detail: {
        en: "Build weatherproof shelter against cold rain (1.25× burn) or craft rain gear.",
        fr: "Construit un abri étanche contre la pluie froide (×1,25) ou un sac étanche.",
        zh: "快速搭建防雨庇护所（抵御冷雨渗水）或制作防雨袋。"
      }
    },
    {
      id: "paracord_spool",
      icon: "🪢",
      weight: 0.42,
      extraWeight: 0,
      calories: 0,
      waterBonus: 0,
      name: { en: "Paracord Spool", fr: "Bobine de paracorde", zh: "一捆伞绳" },
      detail: {
        en: "Essential cordage for shelters, bear-hang food protection, and bow-drill fire.",
        fr: "Cordage clé pour abris, suspension anti-ours des vivres et feu par archet.",
        zh: "搭棚绑扎、防熊吊粮防夜间偷窃，也是钻木取火与营地工具材料。"
      }
    },
    {
      id: "wire_spool",
      icon: "➰",
      weight: 0.24,
      extraWeight: 0,
      calories: 0,
      waterBonus: 0,
      name: { en: "Wire Spool", fr: "Bobine de fil de fer", zh: "一卷铁丝" },
      detail: {
        en: "Splits into 8 thin wires at camp to craft passive rabbit snares (up to 5 active).",
        fr: "Se divise en 8 fils fins pour fabriquer des collets à lapins (jusqu’à 5 actifs).",
        zh: "可在合成台拆成 8 份细铁丝，批量制作兔子套索（最多同时布设 5 个）。"
      }
    },
    {
      id: "fishing_kit",
      icon: "🎣",
      weight: 0.13,
      extraWeight: 0,
      calories: 0,
      waterBonus: 0,
      name: { en: "Fishing Line & Hooks", fr: "Ligne et hameçons", zh: "鱼线鱼钩组" },
      detail: {
        en: "Reusable pro tackle (+15pp catch bonus, 60% base catch rate at Gravel Riverbank).",
        fr: "Kit pro réutilisable (+15 pts de capture, 60 % de base à la Berge de gravier).",
        zh: "专业可重复使用钓具（碎石河滩基础成功率 60%，比简易钓具高 +15 个百分点）。"
      }
    },
    {
      id: "empty_canteen",
      icon: "🍶",
      weight: 0.18,
      extraWeight: 0,
      calories: 0,
      waterBonus: 2,
      name: { en: "Empty Canteen", fr: "Gourde vide", zh: "空水壶" },
      detail: {
        en: "+2 water storage capacity; divides 50% boiled water into 60% stowed rations.",
        fr: "+2 capacité de stockage d’eau ; répartit l’eau bouillie (50 % → 60 %).",
        zh: "增加 +2 份储水上限，且可将 50% 净水分装为 60% 营地分装水。"
      }
    },
    {
      id: "wool_blanket",
      icon: "🧶",
      weight: 0.83,
      extraWeight: 0,
      calories: 0,
      waterBonus: 0,
      name: { en: "Wool Blanket", fr: "Couverture en laine", zh: "羊毛毯" },
      detail: {
        en: "+5% shelter burn reduction immediately; upgrades into +10% / +15% fur sleeping mat.",
        fr: "+5 % de réduction thermique sous abri ; améliorable en tapis (+10 % / +15 %).",
        zh: "存仓即享 +5% 庇护减耗，后续可升级为保暖垫（+10%）与兽皮保暖垫（+15%）。"
      }
    },
    {
      id: "pemmican",
      icon: "🥩",
      weight: 0.30,
      extraWeight: 0,
      calories: 1050,
      waterBonus: 0,
      name: { en: "Pemmican Ration", fr: "Ration de pemmican", zh: "肉脂干粮" },
      detail: {
        en: "1,050 kcal high-energy emergency ration for safe Day 1–3 shelter setup.",
        fr: "Ration d’urgence de 1 050 kcal pour sécuriser la construction des premiers jours.",
        zh: "1,050 kcal 高能耐存干粮，为前三天搭棚与过渡提供热量缓冲。"
      }
    },
    {
      id: "hunting_bow",
      icon: "🏹",
      weight: 0.95,
      extraWeight: 0.25,
      calories: 0,
      waterBonus: 0,
      name: { en: "Hunting Bow & Quiver", fr: "Arc de chasse & carquois", zh: "猎弓与箭袋" },
      detail: {
        en: "Includes 5 arrows (+0.25 kg). Pro bow (+15pp hit rate) for small game & forest deer.",
        fr: "Inclut 5 flèches (+0,25 kg). Arc pro (+15 pts de précision) pour petit gibier et cerf.",
        zh: "附带 5 支木箭（+0.25 kg），仅占 1 个名额。林道/深林主动狩猎命中率 +15 个百分点。"
      }
    }
  ];

  var MODES = {
    standard: {
      limit: 5,
      banFlint: false,
      flashFreeze: false,
      label: { en: "Standard (5 Tools)", fr: "Standard (5 outils)", zh: "标准模式（14 选 5）" },
      desc: {
        en: "30-day polar curve (+10°C → −40°C). Pick up to 5 free starting tools; Deep Freeze begins Day 15.",
        fr: "Courbe polaire de 30 jours (+10 °C → −40 °C). Choisissez 5 outils ; le grand gel débute au jour 15.",
        zh: "标准 30 天极地曲线（+10°C → −40°C），任选 5 件免费装备，第 15 天进入极地封冬。"
      }
    },
    minimalist: {
      limit: 3,
      banFlint: false,
      flashFreeze: false,
      label: { en: "Minimalist Pack (3 Tools)", fr: "Sac minimaliste (3 outils)", zh: "大师 · 极简行囊（3 件）" },
      desc: {
        en: "Master Challenge: Starting loadout capped at 3 items. Every tool slot must cover multiple roles.",
        fr: "Défi Maître : Limité à 3 objets au départ. Chaque choix doit couvrir plusieurs besoins vitaux.",
        zh: "大师挑战：开局上限缩减为 3 件，每件装备都必须兼顾多重生存职责。"
      }
    },
    no_flint: {
      limit: 5,
      banFlint: true,
      flashFreeze: false,
      label: { en: "No-Flint Start", fr: "Départ sans silex", zh: "大师 · 无火开局" },
      desc: {
        en: "Master Challenge: Flint & Steel is banned. Rely on Bow Drill (100 kcal + wood + cordage + tinder) or alternative ignition.",
        fr: "Défi Maître : Pierre à feu interdite. Allumez le feu par archet (100 kcal + bois + corde + amadou).",
        zh: "大师挑战：禁选打火石，需依靠「钻木取火」知识卡（木材+绳索+引火物，100 kcal）或其他生火途径。"
      }
    },
    flash_freeze: {
      limit: 5,
      banFlint: false,
      flashFreeze: true,
      label: { en: "Flash Freeze (2× Cold)", fr: "Hiver éclair (froid ×2)", zh: "大师 · 极速入冬" },
      desc: {
        en: "Master Challenge: Climate drops at 2× speed—river freezes (< −5°C) within days and Deep Freeze hits Day 8.",
        fr: "Défi Maître : Le climat chute 2× plus vite — rivière gelée (< −5 °C) très tôt et grand gel dès le jour 8.",
        zh: "大师挑战：气候按双倍速度恶化，第 8 天即提前进入极地封冬，河面迅速结冰（< −5°C）。"
      }
    }
  };

  var PRESETS = [
    {
      id: "balanced",
      mode: "standard",
      gear: ["flint_steel", "camp_pot", "hatchet", "fishing_kit", "folding_knife"],
      label: { en: "Balanced River Angler", fr: "Pêcheur équilibré", zh: "均衡垂钓凿冰流" }
    },
    {
      id: "fortress",
      mode: "standard",
      gear: ["flint_steel", "camp_pot", "hand_saw", "hatchet", "wool_blanket"],
      label: { en: "Subzero Shelter Builder", fr: "Bâtisseur grand froid", zh: "抗寒建棚稳健流" }
    },
    {
      id: "hunter",
      mode: "standard",
      gear: ["flint_steel", "camp_pot", "folding_knife", "wire_spool", "hunting_bow"],
      label: { en: "Hunter & Trapper", fr: "Chasseur & trappeur", zh: "猎弓套索双栖流" }
    },
    {
      id: "minimal",
      mode: "minimalist",
      gear: ["flint_steel", "camp_pot", "hatchet"],
      label: { en: "3-Tool Master Trio", fr: "Trio Maître (3 outils)", zh: "极简 3 件黄金组合" }
    }
  ];

  var UI = {
    en: {
      modeTitle: "Challenge Rule",
      presetTitle: "Quick Archetypes",
      selectedLabel: "Selected Gear",
      packWeight: "Carry Weight",
      packSub: "0 kg once stored at camp",
      carryOverhead: "Pack Burn",
      waterCap: "Water Cap",
      waterUnit: "batches",
      mFire: "Fire & Fuel Prep",
      mWater: "Water & Boiling",
      mShelter: "Shelter & Woodcraft",
      mFood: "Hunting / Fishing / Snares",
      mCold: "Subzero Protection",
      copyBtn: "Copy Build Link",
      copiedBtn: "Link Copied!",
      clearBtn: "Clear",
      appStoreBtn: "Try in WildStep (iOS)",
      bannedTag: "Banned",
      noteEmpty: "Pick tools on the left to simulate your Day-1 polar readiness, backpack calorie burn, and −40°C survival bottlenecks.",
      noteNoFire: "No Flint & Steel: lighting fire requires the Bow Drill knowledge card (100 kcal + wood + cordage + tinder). Below −15°C without fire triggers a 4–6h hypothermia timer.",
      noteNoPot: "No Lidded Iron Pot: you cannot boil river water or melt snow (< 0°C) until you scavenge an empty tin can at Gravel Riverbank (1,500 steps).",
      noteBaitLoop: "Synergy active: Knife/Multitool + Fishing Kit yields +1 free meat bait every time you cook or smoke fish/meat.",
      noteIceAxe: "Ice-ready: Hatchet lets you break frozen river ice below −5°C without crafting an improvised stone axe first.",
      noteNoIceAxe: "Below −5°C warning: without a Hatchet, you must craft an Improvised Stone Axe before gathering water at Gravel Riverbank.",
      noteFlash: "Flash Freeze active: temperatures plunge 2× faster (7,000 steps/day recommended). Prioritize fire, shelter (−25% Saw / −15% Hatchet), and ice-breaking.",
      noteHeavy: "Heavy starting pack (> 3.0 kg): move non-expedition tools (Pot, Blanket, extra Wire) into Camp Storage right after arrival to save ~35+ kcal/hour!"
    },
    fr: {
      modeTitle: "Règle du défi",
      presetTitle: "Archétypes rapides",
      selectedLabel: "Équipement choisi",
      packWeight: "Poids porté",
      packSub: "0 kg une fois stocké au camp",
      carryOverhead: "Surcoût sac",
      waterCap: "Réserve d’eau",
      waterUnit: "portions",
      mFire: "Feu & bois de chauffe",
      mWater: "Eau & ébullition",
      mShelter: "Abri & menuiserie",
      mFood: "Chasse / Pêche / Collets",
      mCold: "Isolation grand froid",
      copyBtn: "Copier le lien",
      copiedBtn: "Lien copié !",
      clearBtn: "Effacer",
      appStoreBtn: "Jouer sur iOS",
      bannedTag: "Interdit",
      noteEmpty: "Sélectionnez vos outils à gauche pour simuler votre dépense calorique, votre réserve d’eau et vos points faibles face au −40 °C.",
      noteNoFire: "Sans pierre à feu : il faudra la fiche Feu par archet (100 kcal + bois + corde + amadou). Sous −15 °C sans feu, l’hypothermie démarre (4–6 h).",
      noteNoPot: "Sans marmite : impossible de bouillir l’eau ou fondre la neige (< 0 °C) avant de trouver une boîte vide à la Berge de gravier (1 500 pas).",
      noteBaitLoop: "Synergie active : Couteau/Multifonction + Kit de pêche produit +1 appât carné gratuit à chaque cuisson ou fumage.",
      noteIceAxe: "Prêt pour le gel : la Hachette brise la glace de rivière sous −5 °C sans devoir fabriquer une hache en pierre.",
      noteNoIceAxe: "Alerte < −5 °C : sans Hachette, vous devrez fabriquer une hache en pierre avant de puiser l’eau sous la glace.",
      noteFlash: "Hiver éclair actif : le froid progresse 2× plus vite (7 000 pas/j conseillés). Priorisez feu, abri et déglaçage.",
      noteHeavy: "Sac initial lourd (> 3,0 kg) : déposez marmite et couverture dans l’entrepôt du camp dès l’arrivée pour économiser ~35+ kcal/h !"
    },
    zh: {
      modeTitle: "挑战规则",
      presetTitle: "一键流派预设",
      selectedLabel: "已选开局工具",
      packWeight: "随身总重",
      packSub: "存入营地仓库后负重归零",
      carryOverhead: "背包耗卡",
      waterCap: "储水上限",
      waterUnit: "份液体",
      mFire: "生火与劈柴续航",
      mWater: "取水、融雪与储水",
      mShelter: "建棚与木工效率",
      mFood: "钓鱼 / 弓猎 / 套索循环",
      mCold: "极寒保温与容错",
      copyBtn: "复制配装链接",
      copiedBtn: "已复制链接！",
      clearBtn: "清空",
      appStoreBtn: "在 App Store 体验",
      bannedTag: "禁选",
      noteEmpty: "点击左侧 14 项装备模拟开局负重、储水上限及 −40°C 极寒生存短板。",
      noteNoFire: "未带打火石：需解锁「钻木取火」知识卡（木材+绳索+引火物，耗 100 kcal）。气温 ≤ −15°C 无火且无石屋将触发 4–6 小时失温倒计时。",
      noteNoPot: "未带带盖铁锅：前期无法直接煮水或低于 0°C 融雪，需先去碎石河滩（1,500 步）搜寻空铁罐充当炊具。",
      noteBaitLoop: "荤饵循环已激活：折叠刀/工具钳 + 鱼线鱼钩组，每次烤肉或风干鱼肉都会额外产出 1 份免费荤饵！",
      noteIceAxe: "破冰就绪：手斧可在气温低于 −5°C 时直接在碎石河滩凿冰取水，且 1 粗木可劈 3 份柴。",
      noteNoIceAxe: "封冻预警：未带手斧时，气温跌破 −5°C 后需先在合成台制作「简易石斧」才能去河滩凿冰取水。",
      noteFlash: "极速入冬已开启：降温速度翻倍（第 8 天封冬，建议日均 7,000 步），请优先保障生火、建棚省力与破冰取水。",
      noteHeavy: "开局随身较重（> 3.0 kg）：进入营地后记得第一时间把铁锅、羊毛毯等驻地装备移入「仓库」，每小时可立省 35+ kcal 负重消耗！"
    }
  };

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function initSimulator(root) {
    var lang = root.getAttribute("data-lang") || "en";
    if (!UI[lang]) lang = "en";
    var t = UI[lang];

    var state = {
      mode: "standard",
      selected: ["flint_steel", "camp_pot", "hatchet", "fishing_kit", "folding_knife"]
    };

    // Hydrate from URL query params if present
    try {
      var params = new URLSearchParams(window.location.search);
      var qMode = params.get("mode");
      if (qMode && MODES[qMode]) state.mode = qMode;
      var qGear = params.get("gear");
      if (qGear !== null) {
        var validIds = ITEMS.map(function (i) { return i.id; });
        var parsed = qGear.split(",").filter(function (id) {
          return validIds.indexOf(id) !== -1;
        });
        if (MODES[state.mode].banFlint) {
          parsed = parsed.filter(function (id) { return id !== "flint_steel"; });
        }
        state.selected = parsed.slice(0, MODES[state.mode].limit);
      }
    } catch (e) {}

    function has(id) {
      return state.selected.indexOf(id) !== -1;
    }

    function setMode(newMode) {
      if (!MODES[newMode]) return;
      state.mode = newMode;
      var rule = MODES[newMode];
      if (rule.banFlint) {
        state.selected = state.selected.filter(function (id) { return id !== "flint_steel"; });
      }
      if (state.selected.length > rule.limit) {
        state.selected = state.selected.slice(0, rule.limit);
      }
      render();
    }

    function toggleItem(id) {
      var rule = MODES[state.mode];
      if (rule.banFlint && id === "flint_steel") return;
      var idx = state.selected.indexOf(id);
      if (idx !== -1) {
        state.selected.splice(idx, 1);
      } else if (state.selected.length < rule.limit) {
        state.selected.push(id);
      }
      render();
    }

    function evaluate() {
      var totalWeight = 0;
      var waterCap = 2;
      state.selected.forEach(function (id) {
        for (var i = 0; i < ITEMS.length; i++) {
          if (ITEMS[i].id === id) {
            totalWeight += ITEMS[i].weight + ITEMS[i].extraWeight;
            waterCap += ITEMS[i].waterBonus;
            break;
          }
        }
      });

      var packKcalPerHour = totalWeight * 12;
      var packWaterPerHour = totalWeight * 0.2;

      var fireScore = (has("flint_steel") ? 65 : 12) +
                      (has("hatchet") ? 30 : 0) +
                      (has("paracord_spool") ? 10 : 0) +
                      (has("folding_knife") || has("multitool") ? 8 : 0);

      var waterScore = 20 +
                       (has("camp_pot") ? 48 : 0) +
                       (has("empty_canteen") ? 24 : 0) +
                       (has("hatchet") ? 15 : 0) +
                       (has("starter_tarp") ? 5 : 0);

      var shelterScore = 15 +
                         (has("hand_saw") ? 35 : 0) +
                         (has("hatchet") ? 25 : 0) +
                         (has("starter_tarp") ? 22 : 0) +
                         (has("paracord_spool") ? 20 : 0) +
                         (has("wool_blanket") ? 12 : 0);

      var hasBlade = has("folding_knife") || has("multitool");
      var foodScore = 10 +
                      (has("fishing_kit") ? 34 : 0) +
                      (has("fishing_kit") && hasBlade ? 16 : 0) +
                      (has("hunting_bow") ? 36 : 0) +
                      (has("wire_spool") ? 28 : 0) +
                      (has("pemmican") ? 18 : 0) +
                      (hasBlade || has("hatchet") ? 8 : 0);

      var coldScore = 15 +
                      (has("flint_steel") ? 25 : 0) +
                      (has("wool_blanket") ? 30 : 0) +
                      (has("hand_saw") || has("hatchet") ? 20 : 0) +
                      (has("camp_pot") ? 15 : 0) -
                      (MODES[state.mode].flashFreeze ? 15 : 0);

      var notes = [];
      if (state.selected.length === 0) {
        notes.push({ kind: "warn", text: t.noteEmpty });
      } else {
        if (!has("flint_steel")) notes.push({ kind: "warn", text: t.noteNoFire });
        if (!has("camp_pot")) notes.push({ kind: "warn", text: t.noteNoPot });
        if (has("fishing_kit") && hasBlade) notes.push({ kind: "good", text: t.noteBaitLoop });
        if (has("hatchet")) {
          notes.push({ kind: "good", text: t.noteIceAxe });
        } else {
          notes.push({ kind: "warn", text: t.noteNoIceAxe });
        }
        if (MODES[state.mode].flashFreeze) notes.push({ kind: "warn", text: t.noteFlash });
        if (totalWeight > 3.0) notes.push({ kind: "good", text: t.noteHeavy });
      }

      return {
        weight: totalWeight,
        packKcal: packKcalPerHour,
        packWater: packWaterPerHour,
        waterCap: waterCap,
        meters: [
          { label: t.mFire, val: clamp(fireScore, 5, 100) },
          { label: t.mWater, val: clamp(waterScore, 5, 100) },
          { label: t.mShelter, val: clamp(shelterScore, 5, 100) },
          { label: t.mFood, val: clamp(foodScore, 5, 100) },
          { label: t.mCold, val: clamp(coldScore, 5, 100) }
        ],
        notes: notes.slice(0, 4)
      };
    }

    function buildShareUrl() {
      var url = new URL(window.location.href);
      url.searchParams.set("mode", state.mode);
      url.searchParams.set("gear", state.selected.join(","));
      return url.toString();
    }

    function render() {
      var rule = MODES[state.mode];
      var stats = evaluate();

      var modeBtns = Object.keys(MODES).map(function (mKey) {
        var active = mKey === state.mode ? " active" : "";
        return '<button type="button" class="sim-pill' + active + '" data-sim-mode="' + mKey + '" aria-pressed="' + (mKey === state.mode) + '">' +
          MODES[mKey].label[lang] + "</button>";
      }).join("");

      var presetBtns = PRESETS.map(function (p) {
        return '<button type="button" class="sim-pill preset" data-sim-preset="' + p.id + '">' + p.label[lang] + "</button>";
      }).join("");

      var itemsHtml = ITEMS.map(function (item) {
        var isSel = has(item.id);
        var isBanned = rule.banFlint && item.id === "flint_steel";
        var isFull = !isSel && state.selected.length >= rule.limit;
        var cls = "sim-item" + (isSel ? " selected" : "") + (isBanned ? " banned" : "");
        var disabledAttr = (isBanned || isFull) ? " disabled" : "";
        var totalW = (item.weight + item.extraWeight).toFixed(2);
        var badgeText = isBanned ? t.bannedTag : (totalW + " kg");
        return (
          '<button type="button" class="' + cls + '" data-sim-item="' + item.id + '" aria-pressed="' + isSel + '"' + disabledAttr + ">" +
            '<div class="sim-item-top">' +
              '<span class="sim-item-title"><span>' + item.icon + "</span><span>" + item.name[lang] + "</span></span>" +
              '<span class="sim-item-weight">' + badgeText + "</span>" +
            "</div>" +
            '<div class="sim-item-detail">' + item.detail[lang] + "</div>" +
          "</button>"
        );
      }).join("");

      var metersHtml = stats.meters.map(function (m) {
        var tier = m.val < 35 ? " low" : (m.val < 65 ? " mid" : "");
        return (
          '<div class="sim-meter">' +
            '<div class="sim-meter-head"><strong>' + m.label + "</strong><span>" + m.val + "/100</span></div>" +
            '<div class="sim-meter-track"><div class="sim-meter-fill' + tier + '" style="width:' + m.val + '%"></div></div>' +
          "</div>"
        );
      }).join("");

      var notesHtml = stats.notes.map(function (n) {
        return '<li class="' + n.kind + '">' + n.text + "</li>";
      }).join("");

      root.innerHTML =
        '<div class="sim-shell">' +
          '<div class="sim-toolbar">' +
            "<div>" +
              '<span class="sim-group-label">' + t.modeTitle + "</span>" +
              '<div class="sim-pills">' + modeBtns + "</div>" +
            "</div>" +
            "<div>" +
              '<span class="sim-group-label">' + t.presetTitle + "</span>" +
              '<div class="sim-pills">' + presetBtns + "</div>" +
            "</div>" +
          "</div>" +
          '<div class="sim-mode-desc">' + rule.desc[lang] + "</div>" +
          '<div class="sim-layout">' +
            '<div class="sim-items-grid">' + itemsHtml + "</div>" +
            '<aside class="sim-panel" aria-live="polite">' +
              '<div class="sim-panel-header">' +
                '<div class="sim-slot-counter">' + t.selectedLabel + ": <span>" + state.selected.length + " / " + rule.limit + "</span></div>" +
                '<button type="button" class="sim-pill preset" data-sim-clear="1">' + t.clearBtn + "</button>" +
              "</div>" +
              '<div class="sim-stats-row">' +
                '<div class="sim-stat-box">' +
                  '<span class="sim-stat-label">' + t.packWeight + "</span>" +
                  '<span class="sim-stat-val">' + stats.weight.toFixed(2) + " kg</span>" +
                  '<span class="sim-stat-sub">' + t.packSub + "</span>" +
                "</div>" +
                '<div class="sim-stat-box">' +
                  '<span class="sim-stat-label">' + t.carryOverhead + "</span>" +
                  '<span class="sim-stat-val">+' + stats.packKcal.toFixed(1) + " kcal/h</span>" +
                  '<span class="sim-stat-sub">+' + stats.packWater.toFixed(2) + " H₂O/h</span>" +
                "</div>" +
                '<div class="sim-stat-box">' +
                  '<span class="sim-stat-label">' + t.waterCap + "</span>" +
                  '<span class="sim-stat-val">' + stats.waterCap + "</span>" +
                  '<span class="sim-stat-sub">' + t.waterUnit + "</span>" +
                "</div>" +
              "</div>" +
              '<div class="sim-meters">' + metersHtml + "</div>" +
              '<ul class="sim-notes">' + notesHtml + "</ul>" +
              '<div class="sim-actions">' +
                '<button type="button" class="sim-action-btn" data-sim-copy="1">' + t.copyBtn + "</button>" +
                '<a class="sim-action-btn primary" href="https://apps.apple.com/app/id6844812600" target="_blank" rel="noopener">' + t.appStoreBtn + "</a>" +
              "</div>" +
            "</aside>" +
          "</div>" +
        "</div>";
    }

    root.addEventListener("click", function (e) {
      var target = e.target.closest("button");
      if (!target) return;
      var modeAttr = target.getAttribute("data-sim-mode");
      if (modeAttr) {
        setMode(modeAttr);
        return;
      }
      var presetAttr = target.getAttribute("data-sim-preset");
      if (presetAttr) {
        for (var i = 0; i < PRESETS.length; i++) {
          if (PRESETS[i].id === presetAttr) {
            state.mode = PRESETS[i].mode;
            state.selected = PRESETS[i].gear.slice();
            render();
            break;
          }
        }
        return;
      }
      var itemAttr = target.getAttribute("data-sim-item");
      if (itemAttr) {
        toggleItem(itemAttr);
        return;
      }
      if (target.getAttribute("data-sim-clear")) {
        state.selected = [];
        render();
        return;
      }
      if (target.getAttribute("data-sim-copy")) {
        var shareUrl = buildShareUrl();
        try {
          window.history.replaceState(null, "", shareUrl);
        } catch (err) {}
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(function () {
            target.textContent = t.copiedBtn;
            setTimeout(function () { target.textContent = t.copyBtn; }, 1800);
          });
        } else {
          target.textContent = t.copiedBtn;
        }
      }
    });

    render();
  }

  function boot() {
    var nodes = document.querySelectorAll("[data-wildstep-loadout-sim]");
    for (var i = 0; i < nodes.length; i++) {
      initSimulator(nodes[i]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
