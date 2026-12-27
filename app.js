/* ==========================================================================
   EVA-RUA Academic Project Page — Results-First Showcase Interactive Engine
   Zero external dependencies; runs cleanly on GitHub Pages or locally.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Official Sealed 50-Task RoboTwin 2.0 Data (10,000 Official Episodes)
        Source: output/rt10000_official_20261217/rt10000_per_task.csv
        Format: [task_name, clean_wins_out_of_100, rand_wins_out_of_100]
     ------------------------------------------------------------------------ */
  const RT50_TASKS = [
    ["adjust_bottle", 95, 96],
    ["beat_block_hammer", 65, 53],
    ["blocks_ranking_rgb", 76, 65],
    ["blocks_ranking_size", 21, 33],
    ["click_alarmclock", 96, 99],
    ["click_bell", 100, 99],
    ["dump_bin_bigbin", 79, 73],
    ["grab_roller", 94, 89],
    ["handover_block", 46, 48],
    ["handover_mic", 69, 64],
    ["hanging_mug", 4, 8],
    ["lift_pot", 74, 74],
    ["move_can_pot", 83, 89],
    ["move_pillbottle_pad", 39, 44],
    ["move_playingcard_away", 70, 53],
    ["move_stapler_pad", 8, 7],
    ["open_laptop", 67, 68],
    ["open_microwave", 55, 73],
    ["pick_diverse_bottles", 71, 63],
    ["pick_dual_bottles", 71, 80],
    ["place_a2b_left", 80, 72],
    ["place_a2b_right", 69, 66],
    ["place_bread_basket", 65, 64],
    ["place_bread_skillet", 60, 46],
    ["place_burger_fries", 92, 71],
    ["place_can_basket", 56, 59],
    ["place_cans_plasticbox", 85, 81],
    ["place_container_plate", 96, 98],
    ["place_dual_shoes", 14, 21],
    ["place_empty_cup", 94, 94],
    ["place_fan", 13, 10],
    ["place_mouse_pad", 30, 32],
    ["place_object_basket", 46, 50],
    ["place_object_scale", 66, 58],
    ["place_object_stand", 80, 82],
    ["place_phone_stand", 66, 42],
    ["place_shoe", 29, 24],
    ["press_stapler", 95, 95],
    ["put_bottles_dustbin", 24, 14],
    ["put_object_cabinet", 55, 38],
    ["rotate_qrcode", 42, 51],
    ["scan_object", 32, 29],
    ["shake_bottle", 97, 95],
    ["shake_bottle_horizontally", 99, 98],
    ["stack_blocks_three", 60, 60],
    ["stack_blocks_two", 85, 86],
    ["stack_bowls_three", 53, 61],
    ["stack_bowls_two", 87, 86],
    ["stamp_seal", 60, 58],
    ["turn_switch", 27, 33]
  ];

  /* ------------------------------------------------------------------------
     2. Bilingual Translation Tables (EN / ZH)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      "doc.title": "EVA-RUA: Efficient, Versatile, and Aligned Robot-Use Agents",

      "nav.brandSub": "Robot-Use Agent",
      "nav.showcase": "Showcase",
      "nav.results": "Results",
      "nav.rt50": "50-Task Eval",
      "nav.findings": "Key Findings",
      "nav.method": "How It Works",
      "nav.deepdive": "Deep Dive",
      "nav.bibtex": "BibTeX",

      "hero.badge": "EVA-RUA · Generalist Robot-Use Agent (Qwen3.5-9B)",
      "hero.title": '<span class="accent">EVA-RUA</span>: Efficient, Versatile, and Aligned<br /><span style="white-space:nowrap;">Robot-Use Agents</span>',
      "hero.punchline": "A unified 9B VLM trained via multi-source SFT — generalist manipulation without online RL or large-scale VL co-training.",
      "hh.1.val": "230 GPU-h · 3.6B tok",
      "hh.1.sub": "217× less compute vs. 27B RL",
      "hh.2.val": "81.2% LIBERO · 62.8% RT2",
      "hh.2.sub": "Beats PEAR-27B & GPT-6 Astra",
      "hh.3.val": "70.8% General Avg",
      "hh.3.sub": "Within ~1 pp of 71.8% base",
      "hh.4.val": "2.6×–3.5× Faster",
      "hh.4.sub": "1.24–1.68 s/step native BF16",
      "hero.authorsInline": '<span class="authors-names"><span class="author-item">Brian Qiu<sup>1,&dagger;</sup></span> &middot; <span class="author-item">Zitai Sun<sup>2,&dagger;</sup></span> &middot; <span class="author-item">Yiqun Li<sup>3</sup></span> &middot; <span class="author-item">Xiangrui Zeng<sup>3</sup></span> &middot; <span class="author-item">Sen Cui<sup>4</sup></span> &middot; <span class="author-item">Cheng Yin<sup>3,5,*</sup></span> &middot; <span class="author-item">Mengwei Xu<sup>2,*</sup></span></span><br /><span class="affil-muted"><sup>1</sup>University of Chinese Academy of Sciences &middot; <sup>2</sup>Beijing University of Posts and Telecommunications<br /><sup>3</sup>Huazhong University of Science and Technology &middot; <sup>4</sup>Tsinghua University &middot; <sup>5</sup>Beijing Zhongguancun Academy</span><br /><span class="affil-note"><sup>&dagger;</sup>Equal contribution &middot; <sup>*</sup>Corresponding authors</span>',

      "btn.explore": "Explore Results",
      "btn.paper": "Paper",
      "btn.code": "Code",
      "btn.model": "Models & Data",
      "btn.bibtex": "BibTeX",
      "btn.soon": "Soon",

      "showcase.live": "LIVE MULTI-VIEW · EVA-RUA",
      "demo.dom.rt": "RoboTwin 2.0 Bimanual",
      "demo.dom.libero": "LIBERO-10 HD",
      "demo.dom.calvin": "CALVIN D 5/5 Zero-Shot",
      "demo.verified": "✓ Verified Success",
      "demo.completed": "✓ Task Completed!",
      "demo.planTitle": "Live Vision-Anchored Spatial Reasoning",
      "demo.actTitle": "Real-Time Controller Command",
      "roll.play": "Play",
      "roll.pause": "Pause",

      "hero.chip1": "2D Pixel Anchors (u, v)",
      "hero.chip3": "H-Bootstrap (10% Seeds)",
      "hero.chip4": "Decoupled Forward KL",

      "kpi.compute.label": "Training Cost & Latency",
      "kpi.compute.desc": "<0.5% of PEAR-27B · <1/12 of SPAR-9B · 2.6×–3.5× faster",
      "kpi.rt.label": "RoboTwin 2.0 (10,000 eps)",
      "kpi.rt.desc": "Clean / Rand · +20.9 / +27.3 pp over SPAR-9B",
      "kpi.cross.label": "LIBERO & Zero-Shot CALVIN",
      "kpi.cross.desc": "Beats PEAR (74.4%) & GPT-6 Astra · CALVIN vs. SPAR 3.02",
      "kpi.general.label": "9-Benchmark General Avg",
      "kpi.general.desc": "Only −1.0 pp vs. base across 5 vision & 4 text suites",

      "res.eyebrow": "Core Results",
      "res.title": "One 9B SFT Model Beats 27B Online RL — Without Forgetting",
      "res.lead": "Trained via multi-source SFT in 230 H100 GPU-h (3.6B tokens) without online RL, one unified 9B model beats 27B online RL and matches frontier APIs while preserving general capabilities.",
      "res.chart1.title": "Multi-Embodiment Closed-Loop Performance",
      "res.chart1.sub": "EVA-RUA vs. PEAR-27B & Same-Base SPAR-9B-CoSFT",
      "res.chart1.takeaway": "<strong>Key Takeaway:</strong> EVA-RUA beats PEAR-27B on shared LIBERO (<strong>81.15% vs. 74.4%</strong>), extends natively to dual-arm RoboTwin 2.0 &amp; zero-shot CALVIN D where single-env RL stalls (8.0% / 5.3% / 0.37), and beats SPAR-9B by <strong>+20.94 / +27.34 pp</strong> on RoboTwin with <strong>&lt;1/12</strong> tokens.",
      "res.chart2.title": "9-Benchmark General Intelligence Retention",
      "res.chart2.sub": "Same Qwen3.5-9B Base: EVA-RUA (70.8%) vs. SPAR-9B-CoSFT (48.7%)",
      "res.chart2.takeaway": "<strong>Key Takeaway:</strong> On the exact same Qwen3.5-9B base, SPAR-9B-CoSFT collapses to <strong>48.7%</strong> (-23.1 pp; thinking shrinks 3&times;–45&times;), whereas EVA-RUA preserves <strong>70.8%</strong> (-1.0 pp vs. base, <strong>+22.1 pp</strong> over SPAR).",
      "res.viewTable": "Inspect complete Table 1(a–c) exact scores →",

      "contrast.rand.tag": "Bimanual RoboTwin 2.0 & Clutter Resilience",
      "contrast.rand.stat": "+20.9 / +27.3 pp vs. SPAR · 11.5× PEAR Rand",
      "contrast.rand.col1": "Clean (Left)",
      "contrast.rand.col2": "Randomized Clutter (Right)",
      "contrast.rand.note": "Across 10,000 official RoboTwin 2.0 episodes, EVA-RUA beats SPAR-9B by +20.9 pp Clean & +27.3 pp Rand (<1/12 tokens), beats tool-augmented RoboHarness-RL (44.0% / 38.0%), and drops only −1.8 pp under clutter (vs. SPAR's −8.2 pp).",
      "contrast.cost.tag": "Compute & Token Efficiency",
      "contrast.cost.stat": "<0.5% PEAR GPU-h · <1/12 SPAR Tokens",
      "contrast.cost.pear": "Online RL · ~50,000 H100 GPU-h",
      "contrast.cost.spar": "CPT + Co-SFT · >45B CPT tokens (+550k eps)",
      "contrast.cost.eva": "Multi-Source SFT (32×H100, single stage)",
      "contrast.cost.evaPill": "230 GPU-h · 3.6B tok",
      "contrast.cost.note": "Single-stage 32×H100 training (13,450 steps, 907k turns across 5 public datasets) with zero online RL or external VL co-training. Compact (u,v) plans (~174–238 tok vs. PEAR's 3.23k) cut H100 BF16 inference to 1.24–1.68 s/step (2.6×–3.5× faster).",

      "rt50.eyebrow": "Scale & Robustness · Official 10,000 Episodes",
      "rt50.title": "50 Bimanual RoboTwin 2.0 Tasks × 200 Official Episodes",
      "rt50.lead": "Every single RoboTwin 2.0 task evaluated across 100 clean + 100 domain-randomized episodes with 0 simulator errors (6,192 / 10,000 wins). Almost half the tasks (24 / 50) show zero degradation under heavy clutter and lighting shifts.",
      "rt50.s1": "Clean (3,140/5,000)",
      "rt50.s2": "Rand (3,052/5,000)",
      "rt50.s3": "Tasks ≥ 80% Avg",
      "rt50.s4": "Zero Clutter Drop (Rand ≥ Clean)",
      "rt50.f.top": "Top 12 Tasks",
      "rt50.f.robust": "Zero-Drop Clutter (24)",
      "rt50.f.all": "All 50 Tasks",
      "rt50.leg.clean": "Clean (100 eps / task)",
      "rt50.leg.rand": "Domain-Randomized Clutter (100 eps / task)",

      "roll.cross.title": "Four Additional Real & Simulated Worlds (+ RoboTwin 2.0 Above)",
      "roll.cross.hover": "Hover to Animate",
      "roll.cross.sub": "EVA-RUA unifies 907k cleaned decision turns across dual-arm RoboTwin, single-arm LIBERO, zero-shot CALVIN, real Franka DROID, and egocentric human EgoDex.",
      "roll.d1.title": "Single-Arm Simulation",
      "roll.d1.desc": "40 tabletop tasks · 2,000 episodes / 45.9k cleaned steps · 0-OOB 2D anchors",
      "roll.d2.title": "Zero-Shot ABC → D",
      "roll.d2.desc": "5,610 clips / 54.4k steps in scenes ABC; scene D held out strictly zero-shot",
      "roll.d3.title": "Real-World Franka Arm",
      "roll.d3.desc": "7,125 real kitchen/tabletop trajectories / 147.4k steps · smoothed gripper transitions",
      "roll.d4.title": "Egocentric Human Hands",
      "roll.d4.desc": "12,669 bimanual human trajectories / 162.8k sampled steps · jitter-filtered contacts",

      "find.eyebrow": "Why EVA-RUA Works · Key Findings",
      "find.title": "Three Counterintuitive Results Behind the Gains",
      "find.lead": "Controlled ablations overturn three common assumptions about embodied VLM fine-tuning. Click any card to inspect the full controlled experiment.",
      "find.f1.pill": "H-Bootstrap · Q2",
      "find.f1.unit": "LIBERO Avg",
      "find.f1.title": "10% Seeds Match 100% Teacher — +8.2 pp on Long-Horizon",
      "find.f1.desc": "With 10.3% Astra seeds, same-backbone H-Bootstrap cuts API cost ~10×, matches 100% Astra overall (72.80% vs. 72.10%), halves <plan> loss (−55.7%), and surges +8.2 pp on long-horizon LIBERO-10 (p < 0.01).",
      "find.f1.mc": "LIBERO-10 Long-Horizon",
      "find.f1.b1": "H-Bootstrap (10%)",
      "find.f1.b2": "Full Astra (100%)",
      "find.jump": "Inspect Table 2 & Chart →",

      "find.f2.pill": "Forward KL vs CE · Q3",
      "find.f2.unit": "IFBench (FKL)",
      "find.f2.title": "Hard-Label CE Triggers Entropy Collapse; Forward KL Prevents It",
      "find.f2.desc": "On identical clean anchors, one-hot CE replay collapses entropy (−44.3%) and drops IFBench to 45.3% (−12.7 pp). Full-vocab Forward KL restores 56.7% IFBench, slashes drift >44×, and recovers +11.0 pp at 13k steps.",
      "find.f2.mc": "IFBench Accuracy",
      "find.f2.b1": "Forward KL (Ours)",
      "find.f2.b2": "Anchor CE Replay",
      "find.jump2": "Inspect Table 4 & Chart →",

      "find.f3.pill": "Real + Human Synergy · Q4",
      "find.f3.unit": "LIBERO Avg",
      "find.f3.title": "Real Robot + Human Hands Beat More In-Domain Data",
      "find.f3.desc": "More in-domain LIBERO overfits and drops IFBench (−4.0 pp). Splitting the same +68.8k budget across real DROID and human EgoDex lifts LIBERO-2000 to 78.70%, LIBERO-10 to 72.0%, and general avg to 63.74%.",
      "find.f3.mc": "LIBERO-2000 Avg",
      "find.f3.b1": "+ DROID + EgoDex",
      "find.f3.b2": "+ Cont. LIBERO",
      "find.jump3": "Inspect Table 5 & Chart →",

      "method.eyebrow": "How EVA-RUA Works",
      "method.title": "Three Tightly Coupled Mechanisms",
      "method.lead": "Explore how EVA-RUA unlocks 5 public heterogeneous datasets without online RL: 2D vision-anchored <plan> representation, in-manifold self-annotation (H-Bootstrap), and prior-preserving SFT with decoupled forward KL.",
      "method.tab0": "Overview · 3-Row Architecture",
      "method.tab2": "1. Vision-Anchored <plan> & ActW",
      "method.tab1": "2. H-Bootstrap Data Flywheel",
      "method.tab3": "3. Dual-Channel SFT & FKL",
      "method.arch.cap": "<strong>EVA-RUA 3-Row Architecture:</strong> <strong>(1) Self-Bootstrapping Data Flywheel (H-Bootstrap)</strong> fine-tunes a same-backbone annotator on ~10% seeds and freezes it to label all 907k steps; <strong>(2) Vision-Anchored Spatial Planning &amp; Action Supervision</strong> constructs 2D <code>(u,v)</code>-grounded 4-part <code>&lt;plan&gt;</code> + JSON actions with module freezing, decoupled clipping, and 3-class <code>ActW</code>; <strong>(3) Dual-Channel SFT &amp; Forward-KL Anti-Forgetting</strong> isolates <code>&lt;plan&gt;</code> from <code>&lt;think&gt;</code> while applying decoupled full-vocabulary Forward KL on self-distilled anchors.",

      "method.s1.tag": "Step 1 · Train Annotator",
      "method.s1.title": "~10% Seed Supervision",
      "method.s1.desc": "Clean 5 public datasets via kinematic onset filtering (2.4× less noise), project 3D object & TCP poses to 0-OOB 2D anchors, and fine-tune a same-backbone Qwen3.5-9B annotator on ~10% multi-domain seeds.",
      "method.s2.tag": "Step 2 · Self-Annotate",
      "method.s2.title": "In-Manifold Self-Labeling",
      "method.s2.desc": "Freeze the annotator and batch-label all remaining trajectories at 10,392 turns/H100·h under identical (u,v) constraints, yielding 907k deduplicated turns (~1.3B tokens) within the base language manifold.",
      "method.s3.tag": "Step 3 · Prior-Preserving SFT",
      "method.s3.title": "Single-Stage Unified Training",
      "method.s3.desc": "Train unified EVA-RUA directly from the pre-trained base on all 907k steps for 13,450 steps (GBS=192, max_len=6,144, last-20% EMA β=0.995) in 230 H100 GPU-h—no online rollouts and no large-scale external image-text co-training.",

      "method.mix.title": "5 Public Datasets Unified Corpus (907k Deduplicated Decision Steps · Target Sampling Mix)",
      "method.mix.rt": "RoboTwin 2.0",
      "method.mix.ego": "EgoDex (Human)",
      "method.mix.droid": "DROID (Franka)",
      "method.mix.calvin": "CALVIN ABC",
      "method.mix.libero": "LIBERO",

      "method.plan.caption": "Single-frame multi-view RGB + strictly in-bounds 2D pixel anchors (0 ≤ u < W, 0 ≤ v < H) + compact K-turn proprioceptive text summary (default K=4, ~64 tokens avg / ~59 on LIBERO, 15% dropout).",
      "method.actw.title": "Prefix-Unbiased 3-Class Action-Weighted Loss (ActW)",
      "method.actw.plan": "Plan Text",
      "method.actw.syn": "JSON Syntax",
      "method.actw.act": "Action Values",
      "method.actw.note": "Bimanual syntax & action weights are scaled by 0.5× for arm-count balance.",
      "method.code.header": "EVA-RUA Output Stream (Click Segment)",
      "method.code.mask": "<think> Masked (−∞)",

      "method.plan.note.anchor": "<strong>[1. Anchor Prefix]:</strong> Deterministically projected via calibrated camera intrinsics &amp; extrinsics (0-OOB bounds check), grounding 3D delta poses to exact image coordinates across embodiments.",
      "method.plan.note.global": "<strong>[2. Global Scene]:</strong> Summarizes current gripper holding status and coarse tabletop spatial relationships from the head camera without repeating boilerplate.",
      "method.plan.note.wrist": "<strong>[3. Wrist Alignment]:</strong> Uses close-up wrist observations to confirm finger clearance, local occlusion, and contact alignment, preventing ungrounded \"grasped\" hallucinations.",
      "method.plan.note.commit": "<strong>[4. Qualitative Commit]:</strong> States concise directional or grasp intent while deterministic gates strictly ban target action numbers inside <code>&lt;plan&gt;</code>, preventing copy-shortcut collapse.",
      "method.plan.note.json": "<strong>[Action JSON]:</strong> Standardized relative translation, Euler rotation, and gripper deltas weighted at 3.5&times; (0.5&times; arm-balanced for bimanual) under 3-class <code>ActW</code> while hard-masking <code>&lt;think&gt;/&lt;/think&gt;</code> logits to &minus;&infin; in embodied CE forward &amp; backward passes.",

      "method.l1.name": "Vision Encoder (ViT)",
      "method.l1.meta": "FP32 precision · Preserves pre-trained visual features",
      "method.tag.frozen": "Frozen",
      "method.l2.name": "Word Embeddings & LM Head",
      "method.l2.meta": "Zero vocabulary drift & zero-extra-VRAM shared LM head for online Forward KL",
      "method.l3.name": "Vision-Language Merger",
      "method.l3.meta": "0.7× base LR · Decoupled grad-clip 0.5",
      "method.tag.train": "Trainable",
      "method.l4.name": "LLM Backbone (Hybrid GatedDeltaNet)",
      "method.l4.meta": "1.0× LR (2.4e-6 WSD) · Clip 2.5 · FP32 A_log & norms · EMA β=0.995",
      "method.fkl.title": "Decoupled Forward KL Anchor Regularization — Eq. (2)",
      "method.fkl.desc": "Each global batch (GBS=192) mixes <strong>6 length-stratified self-distilled base anchors</strong> (42,114-trajectory pool deduplicated with 0 exact overlap against all 9 benchmarks) with <strong>186 embodied samples</strong>. Native <code>&lt;think&gt;</code> is restored on anchor batch <i>B</i><sub>anc</sub> using the shared frozen LM head, with decoupled normalization by <i>Z</i><sub>emb</sub> and <i>N</i><sub>anc</sub> (&lambda;=0.20) and identically zero step-0 KL &amp; gradient.",
      "method.whyfkl.title": "Why Forward KL Instead of Cross-Entropy Replay?",
      "method.whyfkl.desc": "On the exact same self-distilled anchor pool, one-hot CE replay collapses predictive entropy by -44.3% (0.458→0.255 nats), suppresses </think> log-prob by -5.12 nats, and triggers runaway repetition loops (IFBench empty truncations 10.7%→30.3%, accuracy 45.33%). Full-vocabulary forward KL preserves base entropy (0.460 nats), cuts Fwd-KL drift >44× (0.0019 nats), and prevents long-horizon forgetting at full 13k-step scale (+6.1 pp Vision-5, +11.0 pp IFBench).",

      "dd.eyebrow": "Deep Dive · Quantitative Verification",
      "dd.title": "Full Benchmark Tables & Controlled Ablation Studies",
      "dd.lead": "Inspect every exact metric from the manuscript across Main Benchmarks (Table 1) and controlled ablations (Tables 2–5).",
      "dd.tab.t1": "Table 1 · Main Results",
      "abl.tab.q2": "Q2 · H-Bootstrap (Tab. 2)",
      "abl.tab.q3a": "Q3 · CoT Grounding (Tab. 3)",
      "abl.tab.q3b": "Q3 · Prior & FKL (Tab. 4)",
      "abl.tab.q4": "Q4 · Het. Data (Tab. 5)",

      "res.t1a.cap": "<strong>Table 1(a): Multi-Embodiment Closed-Loop Control &amp; Training Cost (Q1).</strong> Bold marks best open-weight RUA per column; green shading marks EVA-RUA best.",
      "res.t1a.note": "<sup>&dagger;</sup> Published tool-augmented results under native harnesses (RoboHarness-RL: 250 eps/split, 454 H200 GPU-h on RoboTwin alone; Lento 1.0: LIBERO-130). <sup>&sect;</sup> Proprietary frontier APIs. <sup>&para;</sup> Local official PEAR-27B evaluation (150 eps/RT split, 200 CALVIN D sequences; <sup>zs</sup>: cross-embodiment zero-shot; LIBERO from original paper). <sup>&ddagger;</sup> SPAR-9B-CoSFT LIBERO &amp; Stage-1 CPT (~45B, excl. 550k-ep Co-SFT) from its paper; RT/CALVIN D evaluated locally. EVA-RUA reports 13,450-step total training tokens (~1.3B unique) and 32&times;H100 main SFT GPU-h.",
      "t1a.grp.tool": "Tool-Augmented RUAs (external perception / motion-planning harness)",
      "t1a.grp.prop": "Proprietary Frontier Native RUAs (zero action head, zero harness)",
      "t1a.grp.open": "Open-Weight Native RUAs (zero action head, zero harness)",
      "row.captain.type": "SFT+RL+Harness",
      "row.api.type": "Frontier API",
      "row.api.tok": "Prop.",
      "res.t1bc.cap": "<strong>Table 1(b–c): 9-Benchmark General Capability Retention (% &uarr;).</strong> Averages are computed from exact unrounded scores; bold marks best fine-tuned model, green marks best average.",
      "res.t1bc.note": "<sup>&starf;</sup> SPAR-9B-CoSFT suffers code-block format drift on LiveCodeBench v6 (3.4% strict; 28.6% with reasoning-trace fallback extraction, giving Text Avg 43.2% and 9-Bench Avg 51.5%), and its average thinking length shrinks 3&times;–45&times; vs. base (e.g., ERQA 7,398 &rarr; 164, IFBench 18,087 &rarr; 807 tokens).",

      "tbl.model": "Model",
      "tbl.paradigm": "Training Paradigm",
      "tbl.sr": "Success Rate (% ↑)",
      "tbl.avglen": "Avg. Len ↑",
      "tbl.cost": "Training Cost",
      "tbl.tokens": "Tokens ↓",
      "tbl.rtclean": "RT Clean",
      "tbl.rtrand": "RT Rand",
      "tbl.visavg": "Visual Avg",
      "tbl.txtavg": "Text Avg",
      "tbl.allavg": "9-Bench Avg",
      "tbl.total": "Total (% ↑)",
      "tbl.avg": "Avg (% ↑)",
      "tbl.totalShort": "Total",
      "tbl.avgShort": "Avg",

      "row.base": "Native Qwen3.5-9B",
      "row.base.type": "Pre-trained Base",
      "row.pear.type": "Online RL",
      "row.pear.tok": "Online",
      "row.spar.type": "CPT + Co-SFT",
      "row.eva": "EVA-RUA (Ours)",
      "row.eva.type": "Multi-Source SFT",

      "abl.q2.title": "H-Bootstrap vs. Full Closed-Source Annotation on Official LIBERO-2000",
      "abl.q2.sub": "Qwen3.5-9B · Strictly Aligned 2,220 Steps (GBS=64, FKL λ=0.20) · 10,392 turns / H100·h",
      "abl.q2.col1": "Annotation Strategy",
      "abl.q2.col2": "External Teacher Ratio ↓",
      "abl.q2.r1": "Full Closed-Source Teacher (Astra)",
      "abl.q2.r2": "H-Bootstrap (Qwen4-35B-A3B Seeds)",
      "abl.q2.r3": "H-Bootstrap (Astra Seeds, Ours)",
      "abl.q2.note": "Strictly single-variable control under the shared prior-preserving single-domain recipe (45,877 turns, 2,220 steps, GBS=64, FKL λ=0.20), varying only the <plan> rationale body. At ~10× lower API cost, 10.3% Astra-seed H-Bootstrap matches 100% Astra overall (72.80% vs. 72.10%, p=0.62) and beats it by a statistically significant +8.2 pp on long-horizon LIBERO-10 (54.0% vs. 45.8%, p=0.0095; vs. Qwen4 seeds p=0.033). Frozen-base audits confirm in-manifold alignment: PPL drops 7.917→7.622 (p=1.2e-10), zero-step CoT gradient SNR rises +8.8%, and step-2,220 <plan> CE drops -55.7% (0.230→0.102) while 5-domain seeds restore vocabulary (1,036 vs. 665 single-domain).",

      "abl.q3a.title": "CoT Design Ablation on Official LIBERO-2000",
      "abl.q3a.sub": "Qwen3.5-9B · Lightweight Control 2,150 steps (GBS=64) · 45.9k turns · 2,000 episodes",
      "abl.q3a.col1": "CoT Design",
      "abl.q3a.col2": "Tokens",
      "abl.q3a.r1": "No CoT (PureVLA)",
      "abl.q3a.r2": "Qualitative CoT (w/o (u,v))",
      "abl.q3a.r3": "2D Pixel-Anchored CoT (w/ (u,v), Ours)",
      "abl.q3a.note": "Lightweight 45.9k-turn LIBERO control (2,150 steps, GBS=64, without text history or forward-KL anchors). Qualitative CoT strips only the leading (u,v) Anchor sentence, yielding near-zero net gain over No CoT (59.60% vs. 59.50%) while hurting Object (-9.2 pp) and Goal (-5.4 pp). Adding 2D pixel anchors (u,v) lifts Avg to 68.50% (+9.00 pp over No CoT, p=3.0e-9; +8.90 pp over Qualitative CoT, p=4.5e-9), pushing Spatial to 84.8% (+19.0 pp) and LIBERO-10 to 42.4% (+17.4 pp). Frozen-base audits further confirm concise reasoning text cuts zero-shot critical gripper NLL by +0.6815 nats over uv-only prefixes (n=169).",

      "abl.q3b.title": "Stepwise Anti-Forgetting Ablation: Control, Retention & Distribution Drift",
      "abl.q3b.sub": "Qwen3.5-9B · LIBERO Single-Domain 2,220 steps (GBS=64) · Frozen embed/head · EMA · 248k-Vocab Fwd-KL",
      "abl.q3b.col1": "Configuration",
      "abl.q3b.col5": "3-Bench ↑",
      "abl.q3b.col6": "Fwd-KL ↓",
      "abl.q3b.r0": "Native Qwen3.5-9B (Ref.)",
      "abl.q3b.r1": "Standard SFT (Unfrozen ViT, Native <think>)",
      "abl.q3b.r2": "+ Freeze ViT",
      "abl.q3b.r3": "+ <plan> Isolation & <think> Masking",
      "abl.q3b.r4": "+ Anchor Cross-Entropy Replay (CE)",
      "abl.q3b.r5": "+ Anchor Forward KL Reg. (Ours)",
      "diag.ce.title": "Why Hard-Label CE Backfires (Held-Out IFBench Audit, n=120)",
      "diag.ce.body": "One-hot CE collapses entropy by <strong>-44.3%</strong> (0.458&rarr;0.255 nats), suppresses <code>&lt;/think&gt;</code> log-prob by <strong>-5.12 nats</strong>, and inflates Fwd-KL <strong>&gt;5&times;</strong> (0.0840)—inducing 81,920-token repetition loops that nearly triple IFBench empty answers (10.7%&rarr;30.3%, 36/56 regressions). Forward KL keeps base entropy (0.460), cuts drift <strong>&gt;44&times;</strong> (0.0019), and recovers 39/56 (69.6%) regressions.",
      "diag.lh.title": "Long-Horizon 5-Domain Proof (13k Steps, ~2.50M Embodied Turns)",
      "diag.lh.body": "At full 5-domain scale, replay-free <code>&lt;plan&gt;</code> isolation compounds unanchored drift—dropping Vision-5 by <strong>-7.2 pp</strong> (70.8%&rarr;63.6%, ERQA -12.0 pp) and IFBench by <strong>-13.0 pp</strong> (59.0%&rarr;46.0%). Adding decoupled Forward KL at matched budget restores <strong>+6.1 pp</strong> Vision-5 (69.7%) &amp; <strong>+11.0 pp</strong> IFBench (57.0%) while improving control (LIBERO <strong>81.15%</strong> vs. 78.60%, CALVIN D <strong>3.43</strong> vs. 3.38).",
      "abl.q3b.note": "LIBERO-2000 is evaluated under each arm's channel (<think> for the first two fine-tuned rows, <plan> for the last three); isolating <plan> alone surges LIBERO +27.25 pp (48.30%→75.55%, L10 +44.0 pp). Fwd-KL is exact 248k-vocab forward KL (nats ↓) on held-out IFBench trajectories. The last two rows compare CE vs. Forward KL in parallel atop <plan> isolation (2 anchors/step, λ=0.20): Forward KL reverses this replay backfire (LIBERO +1.55 pp, IFBench +11.34 pp p=0.0055, RWQA +5.10 pp, 3-Bench +5.40 pp, drift >44× lower).",

      "abl.q4.title": "Controlled-Budget Heterogeneous Data Synergy (Real DROID + Human EgoDex)",
      "abl.q4.sub": "Qwen3.5-9B · GBS=64 · Decoupled FKL λ=0.20 · EMA · Official LIBERO-2000 + General 3-Bench",
      "abl.q4.col1": "Training Data Configuration",
      "abl.q4.grp1": "Official Full LIBERO-2000 (% ↑)",
      "abl.q4.grp2": "General Capability Retention (% ↑)",
      "abl.q4.sec1": "Base Single-Domain Training (137.6k Samples, 2,220 Steps)",
      "abl.q4.r1": "LIBERO Only",
      "abl.q4.sec2": "Equal-Budget +68.8k Embodied Samples (3,330 Steps Total; 50/50 Split for Dual-Source)",
      "abl.q4.r2": "+ Continued LIBERO",
      "abl.q4.r3": "+ Real DROID",
      "abl.q4.r4": "+ Human EgoDex",
      "abl.q4.r5": "+ DROID + EgoDex (Ours)",
      "abl.q4.note": "Splitting the +68.8k budget equally between real Franka DROID and egocentric human EgoDex unlocks strong cross-source complementarity: LIBERO-2000 jumps to 78.70% (+5.90 pp over base p=1.3e-5; +2.75 pp over continued LIBERO p=0.038), long-horizon LIBERO-10 surges to 72.0% (+18.0 pp p=3.8e-9; +8.0 pp p=0.0067), and general average peaks at 63.74% instead of overfitting.",

      "abs.drawer": "Read Full Paper Abstract",
      "abs.drawerHint": "Click to expand",
      "abs.drawerCollapse": "Click to collapse",
      "abs.p1": "Robot-Use Agents (RUAs) use vision-language models (VLMs) to control robots through standardized interfaces. Yet online reinforcement learning (RL) and full closed-source distillation are costly, while direct supervised fine-tuning (SFT) on offline data suffers from misaligned spatial reasoning, representation conflicts between general reasoning and action generation, and general capability loss.",
      "abs.p2": "We introduce <strong>EVA-RUA</strong>, a data curation and prior-preserving fine-tuning framework for offline datasets spanning simulation, real-robot teleoperation, and egocentric human manipulation, without online RL or large-scale vision-language co-training. On the data side, EVA-RUA combines kinematic cleaning with in-bounds 2D pixel anchors <code>(u, v)</code> for cross-embodiment alignment, isolates spatial planning from numeric actions in a <code>&lt;plan&gt;</code> channel, and scales labeling via <strong>H-Bootstrap</strong>—fine-tuning a same-backbone annotator on a small closed-source seed set, avoiding template collapse while staying within the base model's language manifold. On the optimization side, EVA-RUA pairs selective parameter freezing with dual-channel isolation and decoupled forward-KL regularization toward the base model to achieve precise control without eroding general capabilities.",
      "abs.p3": "Built on <strong>Qwen3.5-9B</strong>, <strong>EVA-RUA</strong> trains in <strong>230 H100 GPU-hours</strong> (&lt;0.5% of PEAR-27B's main training compute), surpassing PEAR-27B on the shared in-domain LIBERO benchmark (<strong>81.15% vs. 74.4%</strong>) while extending natively to dual-arm RoboTwin 2.0 (<strong>62.80%</strong> Clean, <strong>61.04%</strong> Randomized) and zero-shot CALVIN D (<strong>3.43</strong> chain length), where single-environment RL struggles to transfer. It also retains a <strong>70.8%</strong> average across nine general benchmarks (within ~1.0 point of the 71.8% base model). Ablations confirm that with ~10% seed data, H-Bootstrap matches full closed-source annotation overall (<strong>72.80% vs. 72.10%</strong>) while delivering a statistically significant <strong>+8.2 pp</strong> gain on long-horizon LIBERO-10 (<strong>54.0% vs. 45.8%</strong>, <i>p</i> &lt; 0.01), forward KL prevents the entropy collapse caused by cross-entropy replay, and adding DROID and EgoDex lifts LIBERO to 78.70% while curbing single-domain overfitting.",

      "bib.eyebrow": "Citation",
      "bib.title": "BibTeX",
      "bib.lead": "If you find EVA-RUA useful in your research, please cite our paper:",
      "bib.copy": "Copy BibTeX",
      "bib.copied": "Copied!",

      "footer.left": "EVA-RUA Project Page · Preprint Release",
      "footer.right": "All metrics verified against the Qwen3.5-9B unified EVA-RUA manuscript.",

      "toast.paper": "Preprint PDF link will be added upon public release.",
      "toast.code": "Training & evaluation code will be released publicly soon.",
      "toast.model": "EVA-RUA checkpoints & curated manifest will be released publicly soon.",
      "toast.copied": "BibTeX copied to clipboard."
    }
  };

  /* ------------------------------------------------------------------------
     3. Curated Case Labels & Camera View Titles for Real EVA-RUA Demo Videos
        Video + per-turn verbatim traces loaded from window.EVA_DEMOS_DATA
     ------------------------------------------------------------------------ */
  const CASE_META = {
    rt_rand_place_burger_fries: {
      en: "Burger & Fries",
      tag: "Rand 26T"
    },
    rt_rand_put_object_cabinet: {
      en: "Cabinet Drawer",
      tag: "Rand 30T"
    },
    rt_rand_scan_object: {
      en: "Scan Object",
      tag: "Rand 19T"
    },
    rt_rand_stack_blocks_three: {
      en: "3-Block Stack",
      tag: "Rand 51T"
    },
    rt_rand_blocks_ranking_rgb: {
      en: "RGB Ranking",
      tag: "Rand 49T"
    },
    rt_clean_place_burger_fries: {
      en: "Burger & Fries",
      tag: "Clean 27T"
    },
    libero10_t09_mug_microwave_close: {
      en: "Mug → Microwave & Close",
      tag: "512 HD · 27T"
    },
    libero10_t02_stove_moka_pot: {
      en: "Turn On Stove + Moka Pot",
      tag: "512 HD · 29T"
    },
    calvinD_seq_0811: {
      en: "Zero-Shot 5/5 Chain #1",
      tag: "5/5 · 61T"
    },
    calvinD_seq_0352: {
      en: "Zero-Shot 5/5 Chain #2",
      tag: "5/5 · 42T"
    }
  };

  const CAM_LABELS = {
    robotwin: {
      en: ["Left Wrist", "Head View", "Right Wrist"]
    },
    libero: {
      en: ["Agent View (512×512)", "Wrist View (512×512)"]
    },
    calvin: {
      en: ["Static View", "Gripper View"]
    }
  };

  /* ------------------------------------------------------------------------
     4. Global State
     ------------------------------------------------------------------------ */
  const state = {
    lang: "en",
    activePlanSeg: "anchor",
    demoDomain: "robotwin",
    demoCaseId: "rt_rand_place_burger_fries",
    demoTurnIdx: 0,
    demoFinalHold: false,
    demoSpeed: 1.5,
    demoPlaying: true,
    demoScrubbing: false,
    pendingSeekTime: null,
    demoRafId: null,
    lastRenderKey: "",
    rt50Filter: "top12",
    toastTimer: null
  };

  function t(key) {
    const table = I18N[state.lang] || I18N.en;
    return table[key] !== undefined ? table[key] : (I18N.en[key] || "");
  }

  /* ------------------------------------------------------------------------
     5. SVG Helper Utilities
     ------------------------------------------------------------------------ */
  const COLORS = {
    teal: "#0b6e7d",
    tealMid: "#0e8799",
    tealSoft: "#e6f4f6",
    coral: "#d95d39",
    coralSoft: "#fdf2ee",
    mint: "#059669",
    mintSoft: "#e6f7ef",
    slate: "#64748b",
    slateLight: "#94a3b8",
    ink: "#0f172a",
    inkSub: "#334155",
    grid: "#e2e8f0",
    axis: "#cbd5e1"
  };

  function fmt1(v) {
    return (Math.round((v + Number.EPSILON) * 10) / 10).toFixed(1);
  }

  /* Prevent awkward mid-token browser breaks at ASCII hyphens (e.g. EVA- / RUA, 9- / benchmark, +27.3 / pp) */
  const NBH = "\u2011";
  const NBS = "\u00A0";
  function protectTypographyText(str) {
    if (!str) return str;
    return String(str)
      .replace(/([A-Za-z0-9])-(?=[A-Za-z0-9])/g, "$1" + NBH)
      .replace(/(\d)( )(?=(?:pp|nats|tok|steps|eps|GPU|H100|s\/step)\b)/g, "$1" + NBS);
  }

  function protectTypographyHtml(html) {
    if (!html) return html;
    // Process only text segments outside HTML tags and outside <code>...</code>
    let inCode = false;
    return String(html)
      .split(/(<[^>]+>)/g)
      .map((part) => {
        if (part.startsWith("<")) {
          if (/^<code\b/i.test(part)) inCode = true;
          else if (/^<\/code>/i.test(part)) inCode = false;
          return part;
        }
        return inCode ? part : protectTypographyText(part);
      })
      .join("");
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderLegend(containerId, items) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = items
      .map(
        (it) =>
          `<span class="legend-chip"><span class="legend-swatch" style="background:${it.color};${
            it.border ? "border:1.5px dashed " + it.border + ";" : ""
          }"></span>${escHtml(it.label)}</span>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     6. Official 50-Task RoboTwin 2.0 Explorer Renderer
     ------------------------------------------------------------------------ */
  function renderRT50Grid() {
    const grid = document.getElementById("rt50-grid");
    if (!grid) return;
    const isZh = false;

    let list = RT50_TASKS.map(([name, clean, rand]) => ({
      name,
      clean,
      rand,
      avg: (clean + rand) / 2,
      delta: rand - clean
    }));

    if (state.rt50Filter === "top12") {
      list.sort((a, b) => b.avg - a.avg || b.clean - a.clean);
      list = list.slice(0, 12);
    } else if (state.rt50Filter === "robust") {
      list = list.filter((x) => x.delta >= 0);
      list.sort((a, b) => b.delta - a.delta || b.avg - a.avg);
    } else {
      list.sort((a, b) => b.avg - a.avg || b.clean - a.clean);
    }

    grid.innerHTML = list
      .map((item) => {
        const dCls = item.delta > 0 ? "pos" : item.delta === 0 ? "neu" : "neg";
        const dTxt = (item.delta > 0 ? "+" : "") + item.delta + "%";
        const cleanLbl = "Clean";
        const randLbl = "Rand";
        return `
          <div class="rt50-card" title="${escHtml(item.name)} — ${cleanLbl}: ${item.clean}%, ${randLbl}: ${item.rand}% (${dTxt})">
            <div class="rt50-card-head">
              <span class="rt50-task-name">${escHtml(item.name)}</span>
              <span class="rt50-delta ${dCls}">${dTxt}</span>
            </div>
            <div class="rt50-bar-row">
              <div class="rt50-track"><div class="rt50-fill-clean" style="width:${item.clean}%;"></div></div>
              <span class="rt50-pct">${item.clean}%</span>
            </div>
            <div class="rt50-bar-row">
              <div class="rt50-track"><div class="rt50-fill-rand" style="width:${item.rand}%;"></div></div>
              <span class="rt50-pct">${item.rand}%</span>
            </div>
          </div>`;
      })
      .join("");
  }

  function initRT50Explorer() {
    const btns = Array.from(document.querySelectorAll(".filter-pill[data-rt50-filter]"));
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.rt50Filter = btn.getAttribute("data-rt50-filter") || "top12";
        btns.forEach((b) => b.classList.toggle("active", b === btn));
        renderRT50Grid();
      });
    });
    renderRT50Grid();
  }

  /* ------------------------------------------------------------------------
     7. Chart Renderers (6 Publication-Style Vector SVG Charts)
     ------------------------------------------------------------------------ */

  /* Chart 1: Multi-Embodiment Closed-Loop Performance (Table 1a: EVA-RUA vs. SPAR-9B & PEAR-27B) */
  function renderChartMainEmbodied() {
    const wrap = document.getElementById("chart-main-embodied");
    if (!wrap) return;
    const isZh = false;

    const series = [
      { key: "eva", label: "EVA-RUA (Ours, 230h / 3.6B)", color: COLORS.teal },
      { key: "spar", label: isZh ? "SPAR-9B-CoSFT（>45B CPT）" : "SPAR-9B-CoSFT (>45B CPT)", color: "#7c3aed" },
      { key: "pear", label: "PEAR-27B (~50k GPU-h)", color: COLORS.coral }
    ];
    renderLegend("legend-main-embodied", series);

    const groups = [
      {
        label: "RT Clean",
        sub: "(% ↑)",
        vals: [
          { v: 62.8, txt: "62.8" },
          { v: 41.86, txt: "41.9" },
          { v: 8.0, txt: "8.0" }
        ]
      },
      {
        label: "RT Rand",
        sub: "(% ↑)",
        vals: [
          { v: 61.04, txt: "61.0" },
          { v: 33.7, txt: "33.7" },
          { v: 5.33, txt: "5.3" }
        ]
      },
      {
        label: "LIBERO",
        sub: "(% ↑)",
        vals: [
          { v: 81.15, txt: "81.2" },
          { v: 94.05, txt: "94.1" },
          { v: 74.4, txt: "74.4" }
        ]
      },
      {
        label: "CALVIN D",
        sub: "Len / 5.0",
        vals: [
          { v: (3.43 / 5) * 100, txt: "3.43" },
          { v: (3.02 / 5) * 100, txt: "3.02" },
          { v: (0.37 / 5) * 100, txt: "0.37" }
        ]
      }
    ];

    const W = 520, H = 296;
    const pad = { top: 24, right: 34, bottom: 48, left: 38 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;
    const yPos = (v) => pad.top + ch * (1 - v / 100);

    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escHtml(t("res.chart1.title"))}">`;

    [0, 25, 50, 75, 100].forEach((tick) => {
      const y = yPos(tick);
      svg += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="${
        tick === 0 ? COLORS.axis : COLORS.grid
      }" stroke-width="${tick === 0 ? 1.2 : 1}" stroke-dasharray="${tick === 0 ? "" : "3,3"}" />`;
      svg += `<text x="${pad.left - 7}" y="${y + 3.5}" text-anchor="end" font-size="10.5" fill="${COLORS.slate}" font-family="JetBrains Mono, monospace">${tick}%</text>`;
      const cTick = (tick / 100) * 5;
      svg += `<text x="${W - pad.right + 6}" y="${y + 3.5}" text-anchor="start" font-size="10" fill="${COLORS.teal}" font-family="JetBrains Mono, monospace">${cTick === Math.floor(cTick) ? cTick.toFixed(1) : cTick.toFixed(2).replace(/0$/, "")}</text>`;
    });

    svg += `<line x1="${W - pad.right}" y1="${pad.top}" x2="${W - pad.right}" y2="${pad.top + ch}" stroke="${COLORS.teal}" stroke-width="1" opacity="0.35" />`;

    const gw = cw / groups.length;
    const divX = pad.left + gw * 3;
    svg += `<line x1="${divX}" y1="${pad.top}" x2="${divX}" y2="${pad.top + ch}" stroke="${COLORS.axis}" stroke-width="1.2" stroke-dasharray="4,4" />`;

    const barW = 24;
    const gap = 5;
    const clusterW = series.length * barW + (series.length - 1) * gap;

    groups.forEach((g, gi) => {
      const cx = pad.left + gw * gi + gw / 2;
      const startX = cx - clusterW / 2;

      g.vals.forEach((d, si) => {
        const x = startX + si * (barW + gap);
        const isOurs = si === 0;
        if (d.v === null) {
          const baseY = pad.top + ch;
          svg += `<g><title>${escHtml(g.label)} · ${escHtml(series[si].label)}: ${"Not reported"}</title>`;
          svg += `<rect x="${x + 2}" y="${baseY - 14}" width="${barW - 4}" height="12" rx="3" fill="#f1f5f9" stroke="${COLORS.axis}" stroke-dasharray="2,2" />`;
          svg += `<text x="${x + barW / 2}" y="${baseY - 4.5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${COLORS.slate}" font-family="JetBrains Mono, monospace">–</text>`;
          svg += `</g>`;
        } else {
          const y = yPos(d.v);
          const h = Math.max(3, pad.top + ch - y);
          svg += `<g><title>${escHtml(g.label)} · ${escHtml(series[si].label)}: ${d.txt}</title>`;
          svg += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="4" fill="${series[si].color}" opacity="${isOurs ? 1 : 0.88}" />`;
          svg += `<text x="${x + barW / 2}" y="${y - 5}" text-anchor="middle" font-size="10" font-weight="${
            isOurs ? 800 : 600
          }" fill="${isOurs ? COLORS.teal : COLORS.inkSub}" font-family="JetBrains Mono, monospace">${d.txt}</text>`;
          svg += `</g>`;
        }
      });

      svg += `<text x="${cx}" y="${H - 24}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${COLORS.ink}">${escHtml(g.label)}</text>`;
      svg += `<text x="${cx}" y="${H - 10}" text-anchor="middle" font-size="10" fill="${COLORS.slate}">${escHtml(g.sub)}</text>`;
    });

    svg += `</svg>`;
    wrap.innerHTML = svg;
  }

  /* Chart 2: 9-Benchmark General Intelligence Retention (Base vs. EVA-RUA vs. SPAR-9B-CoSFT) */
  function renderChartMainGeneral() {
    const wrap = document.getElementById("chart-main-general");
    if (!wrap) return;
    const isZh = false;

    renderLegend("legend-main-general", [
      { label: "Native Qwen3.5-9B", color: COLORS.slateLight },
      { label: "EVA-RUA (Ours 70.8%)", color: COLORS.teal },
      { label: isZh ? "SPAR-9B-CoSFT（48.7%）" : "SPAR-9B-CoSFT (48.7%)", color: COLORS.coral }
    ]);

    const rows = [
      { name: "ERQA", base: 57.8, eva: 56.0, spar: 39.0, group: "vis" },
      { name: "MMMU", base: 76.6, eva: 75.6, spar: 68.0, group: "vis" },
      { name: "MMMU-Pro Std10", base: 71.0, eva: 70.7, spar: 57.7, group: "vis" },
      { name: "MMMU-Pro Vis", base: 69.0, eva: 67.6, spar: 55.8, group: "vis" },
      { name: "RealWorldQA", base: 79.9, eva: 78.7, spar: 70.1, group: "vis" },
      { name: "AIME 2026", base: 89.0, eva: 88.5, spar: 56.7, group: "txt" },
      { name: "GPQA Diamond", base: 81.2, eva: 79.9, spar: 66.6, group: "txt" },
      { name: "IFBench", base: 59.0, eva: 57.0, spar: 21.0, group: "txt" },
      { name: "LiveCodeBench v6", base: 63.0, eva: 63.2, spar: 3.4, star: true, group: "txt" },
      { name: "9-Bench Avg", base: 71.8, eva: 70.8, spar: 48.7, group: "avg" }
    ];

    const W = 520;
    const rowH = 26;
    const extraGaps = 14;
    const pad = { top: 18, right: 118, bottom: 24, left: 112 };
    const H = pad.top + rows.length * rowH + extraGaps + pad.bottom;
    const cw = W - pad.left - pad.right;
    const xPos = (v) => pad.left + (v / 100) * cw;

    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escHtml(t("res.chart2.title"))}">`;

    // Column mini-headers for right side numbers: Base | EVA | SPAR
    svg += `<text x="${W - 80}" y="11" text-anchor="end" font-size="8.6" font-weight="700" fill="${COLORS.slate}">Base</text>`;
    svg += `<text x="${W - 43}" y="11" text-anchor="end" font-size="8.6" font-weight="800" fill="${COLORS.teal}">EVA</text>`;
    svg += `<text x="${W - 6}" y="11" text-anchor="end" font-size="8.6" font-weight="800" fill="${COLORS.coral}">SPAR</text>`;

    [0, 25, 50, 75, 100].forEach((tick) => {
      const x = xPos(tick);
      svg += `<line x1="${x}" y1="${pad.top}" x2="${x}" y2="${H - pad.bottom}" stroke="${
        tick === 0 ? COLORS.axis : COLORS.grid
      }" stroke-width="1" stroke-dasharray="${tick === 0 ? "" : "3,3"}" />`;
      svg += `<text x="${x}" y="${H - 8}" text-anchor="middle" font-size="10" fill="${COLORS.slate}" font-family="JetBrains Mono, monospace">${tick}%</text>`;
    });

    let y = pad.top;
    rows.forEach((r, idx) => {
      if (idx === 5 || idx === 9) {
        svg += `<line x1="${pad.left}" y1="${y + 2}" x2="${W - 6}" y2="${y + 2}" stroke="${COLORS.axis}" stroke-width="1" stroke-dasharray="3,3" />`;
        y += 7;
      }

      const isAvg = r.group === "avg";
      if (isAvg) {
        svg += `<rect x="4" y="${y - 1}" width="${W - 8}" height="${rowH + 1}" rx="5" fill="${COLORS.tealSoft}" />`;
      }

      const bW = Math.max(2, (r.base / 100) * cw);
      const eW = Math.max(2, (r.eva / 100) * cw);
      const sW = Math.max(2, (r.spar / 100) * cw);

      svg += `<g><title>${escHtml(r.name)} — Base: ${r.base.toFixed(1)}%, EVA-RUA: ${r.eva.toFixed(1)}%, SPAR-9B: ${r.spar.toFixed(1)}%</title>`;
      svg += `<text x="${pad.left - 8}" y="${y + 16}" text-anchor="end" font-size="10.4" font-weight="${
        isAvg ? 800 : 600
      }" fill="${isAvg ? COLORS.teal : COLORS.inkSub}">${escHtml(r.name)}</text>`;

      // 3 stacked thin bars: Base (top), EVA-RUA (middle), SPAR (bottom)
      svg += `<rect x="${pad.left}" y="${y + 3}" width="${bW}" height="5" rx="2" fill="${COLORS.slateLight}" opacity="0.78" />`;
      svg += `<rect x="${pad.left}" y="${y + 9.5}" width="${eW}" height="6" rx="2" fill="${
        isAvg ? COLORS.teal : COLORS.tealMid
      }" />`;
      svg += `<rect x="${pad.left}" y="${y + 17}" width="${sW}" height="5" rx="2" fill="${COLORS.coral}" opacity="0.88" />`;

      // Right-margin exact scores: Base | EVA | SPAR
      svg += `<text x="${W - 80}" y="${y + 16}" text-anchor="end" font-size="9.6" font-weight="${
        isAvg ? 700 : 500
      }" fill="${COLORS.slate}" font-family="JetBrains Mono, monospace">${r.base.toFixed(1)}</text>`;
      svg += `<text x="${W - 43}" y="${y + 16}" text-anchor="end" font-size="10" font-weight="${
        isAvg ? 800 : 700
      }" fill="${COLORS.teal}" font-family="JetBrains Mono, monospace">${r.eva.toFixed(1)}</text>`;
      svg += `<text x="${W - 6}" y="${y + 16}" text-anchor="end" font-size="9.6" font-weight="${
        isAvg || r.spar < 40 ? 800 : 600
      }" fill="${COLORS.coral}" font-family="JetBrains Mono, monospace">${r.spar.toFixed(1)}${r.star ? "★" : ""}</text>`;
      svg += `</g>`;

      y += rowH;
    });

    svg += `</svg>`;
    wrap.innerHTML = svg;
  }

  /* Chart 3: Q2 H-Bootstrap on Official LIBERO-2000 (Table 2) */
  function renderChartQ2() {
    const wrap = document.getElementById("chart-q2");
    if (!wrap) return;
    const isZh = false;

    const series = [
      { label: "Full Closed-Source Astra (100%)", color: COLORS.slate },
      { label: "H-Bootstrap (Qwen4-35B-A3B ~7.5%)", color: COLORS.coral },
      { label: "H-Bootstrap (Astra 10.3%, Ours)", color: COLORS.teal }
    ];
    renderLegend("legend-q2", series);

    const groups = [
      { label: "Spatial", vals: [88.2, 75.8, 83.0] },
      { label: "Object", vals: [93.8, 92.0, 96.0] },
      { label: "Goal", vals: [60.6, 60.4, 58.2] },
      { label: "LIBERO-10", vals: [45.8, 50.8, 54.0], highlight: "+8.2 pp" },
      { label: "Avg", vals: [72.1, 69.75, 72.8], highlight: "+0.7 pp" }
    ];

    const W = 760, H = 242;
    const pad = { top: 34, right: 20, bottom: 34, left: 42 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;
    const yPos = (v) => pad.top + ch * (1 - v / 100);

    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escHtml(t("abl.q2.title"))}">`;

    [0, 25, 50, 75, 100].forEach((tk) => {
      const y = yPos(tk);
      svg += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="${
        tk === 0 ? COLORS.axis : COLORS.grid
      }" stroke-dasharray="${tk === 0 ? "" : "3,3"}" />`;
      svg += `<text x="${pad.left - 8}" y="${y + 3.5}" text-anchor="end" font-size="10.5" fill="${COLORS.slate}" font-family="JetBrains Mono, monospace">${tk}%</text>`;
    });

    const gw = cw / groups.length;
    svg += `<rect x="${pad.left + gw * 4 + 6}" y="${pad.top}" width="${gw - 12}" height="${ch}" rx="6" fill="${COLORS.tealSoft}" opacity="0.65" />`;

    const barW = 28;
    const gap = 6;
    const clusterW = 3 * barW + 2 * gap;

    groups.forEach((g, gi) => {
      const cx = pad.left + gw * gi + gw / 2;
      const sx = cx - clusterW / 2;
      g.vals.forEach((v, si) => {
        const x = sx + si * (barW + gap);
        const y = yPos(v);
        const h = Math.max(2, pad.top + ch - y);
        const isOurs = si === 2;
        svg += `<g><title>${escHtml(g.label)} · ${escHtml(series[si].label)}: ${v.toFixed(1)}%</title>`;
        svg += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="4" fill="${series[si].color}" opacity="${isOurs ? 1 : 0.85}" />`;
        svg += `<text x="${x + barW / 2}" y="${y - 5}" text-anchor="middle" font-size="10.4" font-weight="${
          isOurs ? 800 : 600
        }" fill="${isOurs ? COLORS.teal : COLORS.inkSub}" font-family="JetBrains Mono, monospace">${v.toFixed(1)}</text>`;
        svg += `</g>`;
      });

      if (g.highlight) {
        const bx = sx + 2 * (barW + gap) + barW / 2;
        const by = yPos(g.vals[2]) - 22;
        svg += `<rect x="${bx - 24}" y="${by - 10}" width="48" height="15" rx="7.5" fill="${COLORS.mintSoft}" stroke="${COLORS.mint}" stroke-width="0.8" />`;
        svg += `<text x="${bx}" y="${by + 0.5}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${COLORS.mint}" font-family="JetBrains Mono, monospace">${g.highlight}</text>`;
      }

      svg += `<text x="${cx}" y="${H - 12}" text-anchor="middle" font-size="11.8" font-weight="${
        gi === 4 ? 800 : 700
      }" fill="${COLORS.ink}">${escHtml(g.label)}</text>`;
    });

    svg += `</svg>`;
    wrap.innerHTML = svg;
  }

  /* Chart 4: Q3a CoT Design Ablation on Official LIBERO-2000 (Table 3) */
  function renderChartQ3a() {
    const wrap = document.getElementById("chart-q3a");
    if (!wrap) return;
    const isZh = false;

    const series = [
      { label: "No CoT (PureVLA, 0.0 tok)", color: COLORS.slate },
      { label: "Qualitative CoT (w/o (u,v), 79.4 tok)", color: COLORS.coral },
      { label: "2D Pixel-Anchored CoT (w/ (u,v), 117.3 tok, Ours)", color: COLORS.teal }
    ];
    renderLegend("legend-q3a", series);

    const groups = [
      { label: "Spatial", vals: [65.8, 76.4, 84.8], highlight: "+19.0 pp" },
      { label: "Object", vals: [93.2, 84.0, 87.6] },
      { label: "Goal", vals: [54.0, 48.6, 59.2] },
      { label: "LIBERO-10", vals: [25.0, 29.4, 42.4], highlight: "+17.4 pp" },
      { label: "Avg", vals: [59.5, 59.6, 68.5], highlight: "+9.0 pp" }
    ];

    const W = 760, H = 242;
    const pad = { top: 36, right: 20, bottom: 34, left: 42 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;
    const yPos = (v) => pad.top + ch * (1 - v / 100);

    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escHtml(t("abl.q3a.title"))}">`;

    [0, 25, 50, 75, 100].forEach((tk) => {
      const y = yPos(tk);
      svg += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="${
        tk === 0 ? COLORS.axis : COLORS.grid
      }" stroke-dasharray="${tk === 0 ? "" : "3,3"}" />`;
      svg += `<text x="${pad.left - 8}" y="${y + 3.5}" text-anchor="end" font-size="10.5" fill="${COLORS.slate}" font-family="JetBrains Mono, monospace">${tk}%</text>`;
    });

    const gw = cw / groups.length;
    svg += `<rect x="${pad.left + gw * 4 + 6}" y="${pad.top}" width="${gw - 12}" height="${ch}" rx="6" fill="${COLORS.tealSoft}" opacity="0.65" />`;

    const barW = 28;
    const gap = 6;
    const clusterW = 3 * barW + 2 * gap;

    groups.forEach((g, gi) => {
      const cx = pad.left + gw * gi + gw / 2;
      const sx = cx - clusterW / 2;
      g.vals.forEach((v, si) => {
        const x = sx + si * (barW + gap);
        const y = yPos(v);
        const h = Math.max(2, pad.top + ch - y);
        const isOurs = si === 2;
        svg += `<g><title>${escHtml(g.label)} · ${escHtml(series[si].label)}: ${v.toFixed(1)}%</title>`;
        svg += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="4" fill="${series[si].color}" opacity="${isOurs ? 1 : 0.85}" />`;
        svg += `<text x="${x + barW / 2}" y="${y - 5}" text-anchor="middle" font-size="10.4" font-weight="${
          isOurs ? 800 : 600
        }" fill="${isOurs ? COLORS.teal : COLORS.inkSub}" font-family="JetBrains Mono, monospace">${v.toFixed(1)}</text>`;
        svg += `</g>`;
      });

      if (g.highlight) {
        const bx = sx + 2 * (barW + gap) + barW / 2;
        const by = Math.max(15, yPos(g.vals[2]) - 23);
        svg += `<rect x="${bx - 27}" y="${by - 10}" width="54" height="15" rx="7.5" fill="${COLORS.mintSoft}" stroke="${COLORS.mint}" stroke-width="0.8" />`;
        svg += `<text x="${bx}" y="${by + 0.5}" text-anchor="middle" font-size="9.4" font-weight="800" fill="${COLORS.mint}" font-family="JetBrains Mono, monospace">${g.highlight}</text>`;
      }

      svg += `<text x="${cx}" y="${H - 12}" text-anchor="middle" font-size="11.8" font-weight="${
        gi === 4 ? 800 : 700
      }" fill="${COLORS.ink}">${escHtml(g.label)}</text>`;
    });

    svg += `</svg>`;
    wrap.innerHTML = svg;
  }

  /* Chart 5: Q3b Stepwise Anti-Forgetting Ablation — Control, Retention & Drift (Table 4) */
  function renderChartQ3b() {
    const wrap = document.getElementById("chart-q3b");
    if (!wrap) return;
    const isZh = false;

    const series = [
      { label: "LIBERO-2000", color: "#7c3aed" },
      { label: "RealWorldQA", color: COLORS.tealMid },
      { label: "ERQA", color: COLORS.slateLight },
      { label: "IFBench", color: COLORS.coral },
      { label: "3-Bench Avg", color: COLORS.teal },
      {
        label: "Dashed: Base 3-Bench Avg (65.54%)",
        color: "#ffffff",
        border: COLORS.inkSub
      }
    ];
    renderLegend("legend-q3b", series);

    const arms = [
      { label: "Std SFT", kl: "KL 0.0158", vals: [54.85, 66.01, 51.0, 56.0, 57.67] },
      { label: "+ Freeze ViT", kl: "KL 0.0159", vals: [48.3, 71.11, 51.75, 56.0, 59.62] },
      { label: "+ <plan> Isol.", kl: "KL 0.0166", vals: [75.55, 77.12, 51.5, 58.0, 62.21] },
      { label: "+ Anchor CE", kl: "KL 0.0840 (5×)", vals: [71.25, 73.59, 52.5, 45.33, 57.14], warn: true },
      { label: "+ Forward KL (Ours)", kl: "KL 0.0019 (44×↓)", vals: [72.8, 78.69, 52.25, 56.67, 62.54], best: true }
    ];

    const W = 760, H = 272;
    const pad = { top: 26, right: 44, bottom: 52, left: 42 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;
    const yMin = 35, yMax = 86;
    const yPos = (v) => pad.top + ch * (1 - (v - yMin) / (yMax - yMin));

    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escHtml(t("abl.q3b.title"))}">`;

    [40, 50, 60, 70, 80].forEach((tk) => {
      const y = yPos(tk);
      svg += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="${COLORS.grid}" stroke-dasharray="3,3" />`;
      svg += `<text x="${pad.left - 8}" y="${y + 3.5}" text-anchor="end" font-size="10.2" fill="${COLORS.slate}" font-family="JetBrains Mono, monospace">${tk}%</text>`;
    });

    const baseY = yPos(65.54);
    svg += `<line x1="${pad.left}" y1="${baseY}" x2="${W - pad.right}" y2="${baseY}" stroke="${COLORS.ink}" stroke-width="1.2" stroke-dasharray="5,4" opacity="0.55" />`;
    svg += `<rect x="${W - pad.right + 4}" y="${baseY - 8}" width="38" height="16" rx="4" fill="#f1f5f9" stroke="${COLORS.axis}" stroke-width="0.9" />`;
    svg += `<text x="${W - pad.right + 23}" y="${baseY + 3.5}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${COLORS.inkSub}" font-family="JetBrains Mono, monospace">65.5</text>`;

    const gw = cw / arms.length;
    const barW = 19;
    const gap = 3;
    const clusterW = 5 * barW + 4 * gap;

    svg += `<rect x="${pad.left + gw * 3 + 4}" y="${pad.top}" width="${gw - 8}" height="${ch}" rx="6" fill="${COLORS.coralSoft}" opacity="0.7" />`;
    svg += `<rect x="${pad.left + gw * 4 + 4}" y="${pad.top}" width="${gw - 8}" height="${ch}" rx="6" fill="${COLORS.tealSoft}" opacity="0.85" />`;

    arms.forEach((a, gi) => {
      const cx = pad.left + gw * gi + gw / 2;
      const sx = cx - clusterW / 2;

      a.vals.forEach((v, si) => {
        const x = sx + si * (barW + gap);
        const y = yPos(v);
        const h = Math.max(2, pad.top + ch - y);
        const isAvgBar = si === 4;
        const isLiberoBar = si === 0;
        const isCeDrop = a.warn && si === 3;
        svg += `<g><title>${escHtml(a.label)} · ${escHtml(series[si].label)}: ${v.toFixed(2)}%</title>`;
        svg += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="3.2" fill="${series[si].color}" opacity="${
          isAvgBar || isCeDrop || isLiberoBar ? 1 : 0.84
        }" />`;
        svg += `<text x="${x + barW / 2}" y="${y - 4}" text-anchor="middle" font-size="8.6" font-weight="${
          isAvgBar || isCeDrop || isLiberoBar ? 800 : 600
        }" fill="${isCeDrop ? "#b44322" : isLiberoBar ? "#6d28d9" : isAvgBar ? COLORS.teal : COLORS.inkSub}" font-family="JetBrains Mono, monospace">${fmt1(v)}</text>`;
        svg += `</g>`;
      });

      svg += `<text x="${cx}" y="${H - 29}" text-anchor="middle" font-size="11" font-weight="${
        a.best || a.warn ? 800 : 700
      }" fill="${a.best ? COLORS.teal : a.warn ? "#b44322" : COLORS.ink}">${escHtml(a.label)}</text>`;
      svg += `<text x="${cx}" y="${H - 13}" text-anchor="middle" font-size="9.4" font-weight="${
        a.best || a.warn ? 800 : 600
      }" fill="${a.best ? COLORS.mint : a.warn ? "#b44322" : COLORS.slate}" font-family="JetBrains Mono, monospace">${escHtml(a.kl)}</text>`;
    });

    // Explicit truncated y-axis break mark (//) and 0% baseline anchor
    svg += `<line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${pad.top + ch - 10}" stroke="${COLORS.axis}" stroke-width="1.2" />`;
    svg += `<path d="M ${pad.left - 4} ${pad.top + ch - 7} L ${pad.left + 4} ${pad.top + ch - 11} M ${pad.left - 4} ${pad.top + ch - 2} L ${pad.left + 4} ${pad.top + ch - 6}" stroke="${COLORS.slate}" stroke-width="1.3" fill="none" />`;
    svg += `<text x="${pad.left - 8}" y="${pad.top + ch + 3}" text-anchor="end" font-size="9.2" fill="${COLORS.slate}" font-family="JetBrains Mono, monospace">0%</text>`;
    svg += `<line x1="${pad.left}" y1="${pad.top + ch}" x2="${W - pad.right}" y2="${pad.top + ch}" stroke="${COLORS.axis}" stroke-width="1.2" />`;
    svg += `</svg>`;
    wrap.innerHTML = svg;
  }

  /* Chart 6: Q4 Controlled-Budget Heterogeneous Data Synergy (Table 5) */
  function renderChartQ4() {
    const wrap = document.getElementById("chart-q4");
    if (!wrap) return;
    const isZh = false;

    const series = [
      { label: "LIBERO-2000 Total", color: COLORS.teal },
      { label: "LIBERO-10 Long-Horizon", color: COLORS.coral },
      { label: "General 3-Bench Avg", color: COLORS.mint }
    ];
    renderLegend("legend-q4", series);

    const arms = [
      { label: "LIBERO Only", sub: "2,220 steps", vals: [72.8, 54.0, 62.54] },
      { label: "+ Cont. LIBERO", sub: "3,330 steps", vals: [75.95, 64.0, 60.99], warn: true },
      { label: "+ Real DROID", sub: "3,330 steps", vals: [70.3, 52.8, 63.55] },
      { label: "+ Human EgoDex", sub: "3,330 steps", vals: [73.05, 58.6, 62.44] },
      { label: isZh ? "+ DROID+EgoDex" : "+ DROID+EgoDex", sub: "3,330 steps · Ours", vals: [78.7, 72.0, 63.74], best: true }
    ];

    const W = 760, H = 258;
    const pad = { top: 28, right: 20, bottom: 44, left: 42 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;
    const yMin = 40, yMax = 88;
    const yPos = (v) => pad.top + ch * (1 - (v - yMin) / (yMax - yMin));

    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escHtml(t("abl.q4.title"))}">`;

    [45, 55, 65, 75, 85].forEach((tk) => {
      const y = yPos(tk);
      svg += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="${COLORS.grid}" stroke-dasharray="3,3" />`;
      svg += `<text x="${pad.left - 8}" y="${y + 3.5}" text-anchor="end" font-size="10.2" fill="${COLORS.slate}" font-family="JetBrains Mono, monospace">${tk}%</text>`;
    });

    const gw = cw / arms.length;
    const divX = pad.left + gw;
    svg += `<line x1="${divX}" y1="${pad.top}" x2="${divX}" y2="${pad.top + ch}" stroke="${COLORS.axis}" stroke-dasharray="4,4" />`;
    svg += `<rect x="${pad.left + gw * 4 + 6}" y="${pad.top}" width="${gw - 12}" height="${ch}" rx="6" fill="${COLORS.mintSoft}" opacity="0.72" />`;

    const barW = 28;
    const gap = 6;
    const clusterW = 3 * barW + 2 * gap;

    arms.forEach((a, gi) => {
      const cx = pad.left + gw * gi + gw / 2;
      const sx = cx - clusterW / 2;

      a.vals.forEach((v, si) => {
        const x = sx + si * (barW + gap);
        const y = yPos(v);
        const h = Math.max(2, pad.top + ch - y);
        const isWarnGen = a.warn && si === 2;
        svg += `<g><title>${escHtml(a.label)} · ${escHtml(series[si].label)}: ${v.toFixed(2)}%</title>`;
        svg += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="4" fill="${series[si].color}" opacity="${a.best ? 1 : 0.86}" />`;
        svg += `<text x="${x + barW / 2}" y="${y - 4.5}" text-anchor="middle" font-size="10" font-weight="${
          a.best || isWarnGen ? 800 : 600
        }" fill="${isWarnGen ? "#b44322" : a.best ? COLORS.ink : COLORS.inkSub}" font-family="JetBrains Mono, monospace">${fmt1(v)}</text>`;
        svg += `</g>`;
      });

      if (a.best) {
        svg += `<rect x="${cx - 42}" y="${pad.top - 20}" width="84" height="16" rx="8" fill="${COLORS.teal}" />`;
        svg += `<text x="${cx}" y="${pad.top - 9}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">L10 +18.0 pp</text>`;
      }

      svg += `<text x="${cx}" y="${H - 22}" text-anchor="middle" font-size="11.2" font-weight="${
        a.best ? 800 : 700
      }" fill="${a.best ? COLORS.teal : COLORS.ink}">${escHtml(a.label)}</text>`;
      svg += `<text x="${cx}" y="${H - 8}" text-anchor="middle" font-size="9.6" fill="${a.best ? COLORS.teal : COLORS.slate}">${escHtml(a.sub)}</text>`;
    });

    // Explicit truncated y-axis break mark (//) and 0% baseline anchor
    svg += `<line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${pad.top + ch - 10}" stroke="${COLORS.axis}" stroke-width="1.2" />`;
    svg += `<path d="M ${pad.left - 4} ${pad.top + ch - 7} L ${pad.left + 4} ${pad.top + ch - 11} M ${pad.left - 4} ${pad.top + ch - 2} L ${pad.left + 4} ${pad.top + ch - 6}" stroke="${COLORS.slate}" stroke-width="1.3" fill="none" />`;
    svg += `<text x="${pad.left - 8}" y="${pad.top + ch + 3}" text-anchor="end" font-size="9.2" fill="${COLORS.slate}" font-family="JetBrains Mono, monospace">0%</text>`;
    svg += `<line x1="${pad.left}" y1="${pad.top + ch}" x2="${W - pad.right}" y2="${pad.top + ch}" stroke="${COLORS.axis}" stroke-width="1.2" />`;
    svg += `</svg>`;
    wrap.innerHTML = svg;
  }

  function renderAllCharts() {
    renderChartMainEmbodied();
    renderChartMainGeneral();
    renderChartQ2();
    renderChartQ3a();
    renderChartQ3b();
    renderChartQ4();
  }

  /* ------------------------------------------------------------------------
     8. Language Switcher
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    state.lang = "en";
    document.documentElement.lang = "en";
    document.title = t("doc.title");

    try {
      window.localStorage.setItem("eva_lang", state.lang);
    } catch (_) {
      /* ignore storage errors */
    }

    document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-switch") === state.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key === "roll.pause" || key === "roll.play") {
        el.textContent = state.demoPlaying ? t("roll.pause") : t("roll.play");
        return;
      }
      const val = t(key);
      if (val) el.textContent = protectTypographyText(val);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = t(key);
      if (val) el.innerHTML = protectTypographyHtml(val);
    });

    updatePlanInspectorNote(state.activePlanSeg);
    renderDemoCaseStrip();
    renderDemoCamLabels();
    state.lastRenderKey = "";
    syncDemoUI(true);
    renderRT50Grid();
    renderAllCharts();
  }

  /* ------------------------------------------------------------------------
     9. Interactive Tabs & Jump-to-Tab Navigation
     ------------------------------------------------------------------------ */
  function activateTab(targetId) {
    const targetBtn = document.querySelector(`.tab-btn[data-tab-target="${targetId}"]`);
    if (!targetBtn) return;
    const bar = targetBtn.closest(".tab-bar");
    if (!bar) return;
    const buttons = Array.from(bar.querySelectorAll(".tab-btn[data-tab-target]"));
    buttons.forEach((b) => {
      const isActive = b === targetBtn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
      const pid = b.getAttribute("data-tab-target");
      const panel = pid ? document.getElementById(pid) : null;
      if (panel) panel.classList.toggle("active", pid === targetId);
    });
  }

  function initTabs() {
    document.querySelectorAll(".tab-bar[data-tab-group]").forEach((bar) => {
      bar.querySelectorAll(".tab-btn[data-tab-target]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activateTab(btn.getAttribute("data-tab-target"));
        });
      });
    });

    // Cross-section jump links (Findings / Results -> Deep Dive specific tab)
    document.querySelectorAll("[data-jump-tab]").forEach((link) => {
      link.addEventListener("click", () => {
        const target = link.getAttribute("data-jump-tab");
        if (target) activateTab(target);
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Method Tab 2: <plan> Segment Interactive Inspector
     ------------------------------------------------------------------------ */
  function updatePlanInspectorNote(segKey) {
    state.activePlanSeg = segKey;
    const noteEl = document.getElementById("plan-inspector-note");
    if (!noteEl) return;
    const i18nKey = "method.plan.note." + segKey;
    noteEl.setAttribute("data-i18n-html", i18nKey);
    noteEl.innerHTML = protectTypographyHtml(t(i18nKey));
  }

  function initPlanInspector() {
    const segs = Array.from(document.querySelectorAll(".plan-seg[data-plan-note]"));
    segs.forEach((seg) => {
      seg.setAttribute("tabindex", "0");
      seg.setAttribute("role", "button");
      const activate = () => {
        const key = seg.getAttribute("data-plan-note");
        segs.forEach((s) => s.classList.toggle("active", s === seg));
        updatePlanInspectorNote(key);
      };
      seg.addEventListener("click", activate);
      seg.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. Silky-Smooth Multi-View Video Showcase + Real-Time Synchronized Console
     ------------------------------------------------------------------------ */
  function getAllDemoCases() {
    return (window.EVA_DEMOS_DATA && window.EVA_DEMOS_DATA.cases) || [];
  }

  function getActiveDemoCase() {
    const all = getAllDemoCases();
    return all.find((c) => c.id === state.demoCaseId) || all[0] || null;
  }

  function formatTimecode(sec) {
    const s = Math.max(0, Number(sec) || 0);
    const m = Math.floor(s / 60);
    const rem = s - m * 60;
    return `${String(m).padStart(2, "0")}:${rem < 10 ? "0" : ""}${rem.toFixed(1)}`;
  }

  function highlightCoords(text) {
    return escHtml(text)
      .replace(/\(\s*-?\d+\s*,\s*-?\d+\s*\)/g, '<span class="coord-hl">$&</span>')
      .replace(/\boff-frame\b/gi, '<span class="offframe-hl">$&</span>');
  }

  function splitPlanCot(planText) {
    const clean = (planText || "").trim();
    const m = clean.match(/^((?:Head|Agent|Static)\s+view:\s*[^.]+\.)\s*([\s\S]*)$/i);
    if (m) {
      return { anchor: m[1].trim(), body: m[2].trim() };
    }
    const idx = clean.indexOf(". ");
    if (idx > 0 && idx < 180) {
      return { anchor: clean.slice(0, idx + 1).trim(), body: clean.slice(idx + 2).trim() };
    }
    return { anchor: "", body: clean };
  }

  function formatActionJsonHtml(act) {
    if (!act || typeof act !== "object") return "{}";
    const fmtObj = (obj) => {
      const parts = Object.entries(obj).map(([k, v]) => {
        const valStr = typeof v === "number" ? `<span class="jn">${v}</span>` : escHtml(JSON.stringify(v));
        return `<span class="jk">"${escHtml(k)}"</span>: ${valStr}`;
      });
      return `{ ${parts.join(", ")} }`;
    };
    const fmtGrip = (obj) => {
      const w = obj && typeof obj.width === "number" ? obj.width : null;
      const cls = w !== null && w > 0.05 ? "jg-act" : w !== null && w < -0.05 ? "jg-close" : "jn";
      return `{ <span class="jk">"width"</span>: <span class="${cls}">${w !== null ? w : escHtml(JSON.stringify(obj))}</span> }`;
    };

    const lines = ["{"];
    const entries = Object.entries(act);
    entries.forEach(([k, v], i) => {
      const comma = i < entries.length - 1 ? "," : "";
      const isGrip = k.toLowerCase().includes("gripper");
      const valHtml = v && typeof v === "object" ? (isGrip ? fmtGrip(v) : fmtObj(v)) : `<span class="jn">${escHtml(JSON.stringify(v))}</span>`;
      lines.push(`  <span class="jk">"${escHtml(k)}"</span>: ${valHtml}${comma}`);
    });
    lines.push("}");
    return lines.join("\n");
  }

  function findTurnIdxForFrame(c, frame) {
    const turns = c.turns || [];
    if (!turns.length) return 0;
    let lo = 0, hi = turns.length - 1, ans = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (turns[mid].f0 <= frame) {
        ans = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return ans;
  }

  function renderDemoCamLabels() {
    const el = document.getElementById("video-cam-labels");
    const c = getActiveDemoCase();
    if (!el || !c) return;
    const labels = (CAM_LABELS[c.domain] && CAM_LABELS[c.domain][state.lang]) || CAM_LABELS.robotwin.en;
    el.className = "video-cam-labels " + (labels.length === 3 ? "cams-3" : "cams-2");
    el.innerHTML = labels.map((l) => `<span class="cam-pill">${escHtml(l)}</span>`).join("");
  }

  function renderDemoCaseStrip() {
    const strip = document.getElementById("demo-case-strip");
    if (!strip) return;
    const cases = getAllDemoCases().filter((c) => c.domain === state.demoDomain);
    strip.innerHTML = cases
      .map((c) => {
        const meta = CASE_META[c.id] || { en: c.id, zh: c.id, tag: `${c.total_turns}T` };
        const label = meta[state.lang] || meta.en;
        const active = c.id === state.demoCaseId ? "active" : "";
        return `
          <button type="button" class="case-pill ${active}" data-case-id="${escHtml(c.id)}">
            <span class="case-ok-dot" aria-hidden="true"></span>
            <span>${escHtml(label)}</span>
            <span class="case-meta-tag">${escHtml(meta.tag)}</span>
          </button>`;
      })
      .join("");

    strip.querySelectorAll(".case-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        loadDemoCase(btn.getAttribute("data-case-id"));
      });
    });
  }

  function renderTurnTicks(c) {
    const el = document.getElementById("demo-turn-ticks");
    if (!el || !c || !c.turns.length) return;
    const totalF = Math.max(1, c.video_frames || c.trace_frames);
    el.innerHTML = c.turns
      .map((tr) => `<span class="turn-tick" style="left:${Math.min(99.5, (tr.f0 / totalF) * 100).toFixed(2)}%;"></span>`)
      .join("");
  }

  function renderCalvinChainBar(c, activeSubtask) {
    const bar = document.getElementById("calvin-chain-bar");
    if (!bar) return;
    if (c.domain !== "calvin" || !c.tasks || !c.tasks.length) {
      bar.hidden = true;
      return;
    }
    bar.hidden = false;
    bar.innerHTML = c.tasks
      .map((name, k) => {
        const cls = state.demoFinalHold || k < activeSubtask ? "done" : k === activeSubtask ? "active" : "";
        const prefix = state.demoFinalHold || k < activeSubtask ? "✓ " : `${k + 1}. `;
        return `<button type="button" class="chain-step-btn ${cls}" data-subtask-k="${k}" title="${escHtml(c.instructions[k] || name)}">${prefix}${escHtml(name)}</button>`;
      })
      .join("");

    bar.querySelectorAll(".chain-step-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = Number(btn.getAttribute("data-subtask-k"));
        const firstTurn = c.turns.find((tr) => tr.sk === k);
        if (firstTurn) seekToTurn(firstTurn.n - 1);
      });
    });
  }

  function updatePlayButtonUI() {
    const icon = document.getElementById("demo-play-icon");
    const lbl = document.querySelector("#demo-play-btn [data-i18n]");
    if (icon) icon.innerHTML = state.demoPlaying ? "&#10074;&#10074;" : "&#9654;";
    if (lbl) lbl.textContent = state.demoPlaying ? t("roll.pause") : t("roll.play");
  }

  function setDemoSpeed(spd) {
    state.demoSpeed = spd;
    const video = document.getElementById("demo-video");
    if (video) video.playbackRate = spd;
    document.querySelectorAll(".speed-btn[data-speed]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.getAttribute("data-speed")) === spd);
    });
  }

  function seekToTurn(turnIdx) {
    const c = getActiveDemoCase();
    const video = document.getElementById("demo-video");
    if (!c || !video || !c.turns.length) return;
    const clamped = Math.max(0, Math.min(c.turns.length - 1, turnIdx));
    const tr = c.turns[clamped];
    const targetSec = Math.max(0, (tr.f0 - 1) / c.fps);
    if (video.readyState >= 1) {
      state.pendingSeekTime = null;
      video.currentTime = targetSec;
    } else {
      state.pendingSeekTime = targetSec;
    }
    state.lastRenderKey = "";
    syncDemoUI(true);
  }

  function syncDemoUI(force) {
    const c = getActiveDemoCase();
    const video = document.getElementById("demo-video");
    if (!c || !video) return;

    const dur = video.duration && isFinite(video.duration) && video.duration > 0 ? video.duration : c.dur_s;
    const curT = state.pendingSeekTime !== null ? state.pendingSeekTime : (video.currentTime || 0);
    const pct = dur > 0 ? Math.min(100, Math.max(0, (curT / dur) * 100)) : 0;

    // Update smooth 60fps scrubber + timecode
    const scrubber = document.getElementById("demo-scrubber");
    if (scrubber && !state.demoScrubbing) {
      scrubber.value = String(Math.round(pct * 10));
      scrubber.style.background = `linear-gradient(90deg, #38bdf8 ${pct.toFixed(2)}%, rgba(148,163,184,0.28) ${pct.toFixed(2)}%)`;
    }
    const tc = document.getElementById("demo-timecode");
    if (tc) tc.textContent = `${formatTimecode(curT)} / ${formatTimecode(dur)}`;

    const frame = Math.floor(curT * c.fps) + 1;
    const turnIdx = findTurnIdxForFrame(c, frame);
    const isFinalHold = frame > c.trace_frames;

    state.demoTurnIdx = turnIdx;
    state.demoFinalHold = isFinalHold;

    const renderKey = `${c.id}|${turnIdx}|${isFinalHold ? 1 : 0}|${state.lang}`;
    if (!force && renderKey === state.lastRenderKey) return;
    state.lastRenderKey = renderKey;

    const tr = c.turns[turnIdx] || c.turns[0];
    if (!tr) return;

    const isZh = false;
    const turnBadge = document.getElementById("video-turn-badge");
    if (turnBadge) {
      turnBadge.textContent = `Turn ${tr.n} / ${c.total_turns}`;
    }

    const okBadge = document.getElementById("video-success-badge");
    if (okBadge) {
      okBadge.classList.toggle("celebrate", isFinalHold);
      okBadge.textContent = isFinalHold ? t("demo.completed") : t("demo.verified");
    }

    const metaPill = document.getElementById("demo-plan-meta");
    if (metaPill) {
      metaPill.textContent = `Turn ${tr.n}/${c.total_turns} · ${tr.tok} tok`;
    }

    const instEl = document.getElementById("demo-instruction");
    if (instEl) {
      const instText = tr.inst || c.instruction;
      const prefix = "Task: ";
      const subTag = c.domain === "calvin" && tr.sn ? ` [${tr.sk + 1}/5 · ${tr.sn}]` : "";
      instEl.innerHTML = `<strong>${prefix}</strong>${escHtml(instText)}<span style="color:#38bdf8;font-family:var(--font-mono);">${escHtml(subTag)}</span>`;
    }

    const parsed = splitPlanCot(tr.plan);
    const anchorEl = document.getElementById("demo-anchor-line");
    const reasonEl = document.getElementById("demo-reasoning-text");
    if (anchorEl) {
      if (parsed.anchor) {
        anchorEl.style.display = "block";
        anchorEl.innerHTML = highlightCoords(parsed.anchor);
      } else {
        anchorEl.style.display = "none";
      }
    }
    if (reasonEl) {
      reasonEl.innerHTML = highlightCoords(parsed.body);
    }

    const jsonEl = document.getElementById("demo-action-json");
    if (jsonEl) {
      jsonEl.innerHTML = formatActionJsonHtml(tr.act);
    }

    const telEl = document.getElementById("demo-telemetry");
    if (telEl) {
      telEl.innerHTML = `<span>Frames ${tr.f0}–${tr.f1} (${c.fps} fps)</span><span>Greedy T=0.0</span><span class="tel-ok">${isFinalHold ? "✓ Success Verified" : "Valid JSON"}</span>`;
    }

    renderCalvinChainBar(c, tr.sk || 0);
  }

  function demoRafLoop() {
    const video = document.getElementById("demo-video");
    if (video && !video.paused && !video.ended) {
      syncDemoUI(false);
    }
    state.demoRafId = window.requestAnimationFrame(demoRafLoop);
  }

  function loadDemoCase(caseId) {
    const all = getAllDemoCases();
    const c = all.find((x) => x.id === caseId);
    if (!c) return;

    state.demoDomain = c.domain;
    state.demoCaseId = c.id;
    state.demoTurnIdx = 0;
    state.demoFinalHold = false;
    state.pendingSeekTime = null;
    state.lastRenderKey = "";

    // Sync domain tab active state
    document.querySelectorAll(".dom-tab[data-demo-domain]").forEach((btn) => {
      const act = btn.getAttribute("data-demo-domain") === c.domain;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-selected", String(act));
    });

    const wrap = document.getElementById("video-cinema-wrap");
    if (wrap) {
      wrap.className = `video-cinema-wrap domain-${c.domain}`;
    }

    renderDemoCaseStrip();
    renderDemoCamLabels();
    renderTurnTicks(c);

    const video = document.getElementById("demo-video");
    if (video) {
      const targetSpeed = c.domain === "robotwin" ? 1.5 : 1;
      setDemoSpeed(targetSpeed);
      const bust = window.location.protocol.startsWith("http") && c.domain === "robotwin" ? "?v=lhr" : "";
      video.poster = c.poster + bust;
      video.src = c.video + bust;
      video.load();
      video.playbackRate = state.demoSpeed;
      const p = video.play();
      if (p && p.catch) p.catch(() => {});
    }

    syncDemoUI(true);
  }

  function initDemoShowcase() {
    const all = getAllDemoCases();
    if (!all.length) return;

    // Domain switcher tabs
    document.querySelectorAll(".dom-tab[data-demo-domain]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dom = btn.getAttribute("data-demo-domain");
        const first = all.find((c) => c.domain === dom);
        if (first) loadDemoCase(first.id);
      });
    });

    // Speed buttons
    document.querySelectorAll(".speed-btn[data-speed]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setDemoSpeed(Number(btn.getAttribute("data-speed")) || 1);
      });
    });

    const video = document.getElementById("demo-video");
    const playBtn = document.getElementById("demo-play-btn");
    const scrubber = document.getElementById("demo-scrubber");
    const prevBtn = document.getElementById("demo-prev-turn");
    const nextBtn = document.getElementById("demo-next-turn");

    if (video) {
      video.addEventListener("play", () => {
        state.demoPlaying = true;
        updatePlayButtonUI();
      });
      video.addEventListener("pause", () => {
        state.demoPlaying = false;
        updatePlayButtonUI();
      });
      video.addEventListener("timeupdate", () => syncDemoUI(false));
      video.addEventListener("seeked", () => syncDemoUI(true));
      const applyPendingSeek = () => {
        video.playbackRate = state.demoSpeed;
        if (state.pendingSeekTime !== null && video.readyState >= 1) {
          const target = state.pendingSeekTime;
          state.pendingSeekTime = null;
          video.currentTime = target;
        }
        syncDemoUI(true);
      };
      video.addEventListener("loadedmetadata", applyPendingSeek);
      video.addEventListener("canplay", applyPendingSeek);
    }

    if (playBtn && video) {
      playBtn.addEventListener("click", () => {
        if (video.paused) video.play().catch(() => {});
        else video.pause();
      });
    }

    if (scrubber && video) {
      scrubber.addEventListener("pointerdown", () => {
        state.demoScrubbing = true;
      });
      const endScrub = () => {
        state.demoScrubbing = false;
      };
      scrubber.addEventListener("pointerup", endScrub);
      scrubber.addEventListener("change", endScrub);
      scrubber.addEventListener("input", () => {
        const c = getActiveDemoCase();
        const dur = video.duration && isFinite(video.duration) && video.duration > 0 ? video.duration : (c ? c.dur_s : 1);
        const pct = Number(scrubber.value) / 10;
        scrubber.style.background = `linear-gradient(90deg, #38bdf8 ${pct.toFixed(2)}%, rgba(148,163,184,0.28) ${pct.toFixed(2)}%)`;
        video.currentTime = (pct / 100) * dur;
        syncDemoUI(true);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => seekToTurn(state.demoTurnIdx - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => seekToTurn(state.demoTurnIdx + 1));
    }

    // Boot default case & smooth rAF loop
    loadDemoCase(all[0].id);
    if (!state.demoRafId) {
      state.demoRafId = window.requestAnimationFrame(demoRafLoop);
    }
  }

  /* ------------------------------------------------------------------------
     12. Toast, BibTeX Copy & Coming-Soon Buttons
     ------------------------------------------------------------------------ */
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    if (state.toastTimer) window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  function initActions() {
    document.querySelectorAll("[data-coming-soon]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const kind = el.getAttribute("data-coming-soon");
        if (kind !== "paper") e.preventDefault();
        showToast(t("toast." + kind) || t("toast.code"));
      });
    });

    const copyBtn = document.getElementById("copy-bibtex-btn");
    const codeEl = document.getElementById("bibtex-code");
    if (copyBtn && codeEl) {
      copyBtn.addEventListener("click", () => {
        const text = codeEl.textContent || "";
        const onSuccess = () => {
          copyBtn.classList.add("copied");
          copyBtn.textContent = t("bib.copied");
          showToast(t("toast.copied"));
          window.setTimeout(() => {
            copyBtn.classList.remove("copied");
            copyBtn.textContent = t("bib.copy");
          }, 1800);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(onSuccess).catch(() => fallbackCopy(text, onSuccess));
        } else {
          fallbackCopy(text, onSuccess);
        }
      });
    }
  }

  function fallbackCopy(text, onSuccess) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } catch (_) {
      /* ignore */
    }
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------------------
     13. Sticky Navigation Scroll-Spy
     ------------------------------------------------------------------------ */
  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const sections = links
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || !sections.length) return;

    const map = new Map();
    links.forEach((a) => map.set(a.getAttribute("href").slice(1), a));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            links.forEach((a) => a.classList.toggle("active", a === map.get(id)));
          }
        });
      },
      { rootMargin: "-25% 0px -62% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     14. Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang-switch"));
      });
    });

    initTabs();
    initPlanInspector();
    initDemoShowcase();
    initRT50Explorer();
    initActions();
    initScrollSpy();

    applyLanguage("en");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
