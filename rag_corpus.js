// Structured 35-Paper RAG Literature Corpus (Categories A ~ G)
window.OA_RAG_CORPUS = [
  // A. 發炎反應動力學 (6 篇)
  { doc_id: "A01", category: "A. 發炎反應動力學", title: "LPS-stimulated NF-κB p65 dynamic response marks the initiation of TNF expression and transition to IL-10 expression in RAW 264.7 macrophages (2018)", model: "RAW264.7, LPS", extract: "TNF-α、IL-10、NF-κB 時間變化", tags: ["OA_Model", "Control", "il6", "tnf", "nfkb", "發炎"] },
  { doc_id: "A02", category: "A. 發炎反應動力學", title: "LPS Tolerance Inhibits Cellular Respiration and Induces Global Changes in the Macrophage Secretome (2021)", model: "RAW264.7, LPS", extract: "IL-6、TNF-α、代謝變化", tags: ["OA_Model", "OA_2DG", "il6", "tnf", "代謝", "發炎"] },
  { doc_id: "A03", category: "A. 發炎反應動力學", title: "CCN4 induces IL-6 production through αvβ5 receptor, PI3K, Akt, and NF-κB signaling pathway in human synovial fibroblasts (2013)", model: "Human OA-FLS", extract: "6、12、24 h 的 IL-6；濃度依賴性反應 (Fig. 1B–E)", tags: ["OA_Model", "il6", "fls", "發炎"] },
  { doc_id: "A04", category: "A. 發炎反應動力學", title: "Inflammatory Fibroblast-Like Synoviocyte-Derived Exosomes Aggravate Osteoarthritis via Enhancing Macrophage Glycolysis (2024)", model: "FLS, RAW264.7, ATDC5", extract: "OA 發炎指標與藥物介入反應", tags: ["OA_Model", "OA_GW4869", "OA_2DG", "OA_PX478", "il6", "tnf", "ev", "發炎"] },
  { doc_id: "A05", category: "A. 發炎反應動力學", title: "An investigation of cell proliferation and soluble mediators induced by interleukin 1beta in human synovial fibroblasts (2001)", model: "Human OA/RA FLS", extract: "IL-6、IL-8、VEGF、MMP-1、細胞增殖", tags: ["OA_Model", "il6", "mmp", "fls", "發炎"] },
  { doc_id: "A06", category: "A. 發炎反應動力學", title: "Constitutive mRNA and protein production of M-CSF by synovial fibroblasts from RA and OA patients (1994)", model: "Human OA/RA FLS", extract: "IL-6、IL-8、M-CSF、GM-CSF 時間變化及 mRNA 半衰期", tags: ["OA_Model", "il6", "fls", "發炎"] },

  // B. EV 分泌動力學 (5 篇)
  { doc_id: "B01", category: "B. EV 分泌動力學", title: "Inflammatory Fibroblast-Like Synoviocyte-Derived Exosomes Aggravate Osteoarthritis via Enhancing Macrophage Glycolysis (2024)", model: "FLS, OA", extract: "EV 顆粒數、粒徑、RAB27A", tags: ["OA_Model", "OA_GW4869", "OA_siRNA_Rab27a", "ev", "外泌體"] },
  { doc_id: "B02", category: "B. EV 分泌動力學", title: "Rab27a and Rab27b control different steps of the exosome secretion pathway (2010)", model: "HeLa", extract: "RAB27A/RAB27B 敲低與 EV 分泌量 (MVB 停靠融合)", tags: ["OA_siRNA_Rab27a", "OA_GW4869", "ev", "外泌體", "rab27a"] },
  { doc_id: "B03", category: "B. EV 分泌動力學", title: "Ceramide triggers budding of exosome vesicles into multivesicular endosomes (2008)", model: "非 OA 細胞模型", extract: "nSMase、Ceramide、EV 釋放", tags: ["OA_GW4869", "ev", "外泌體", "gw4869"] },
  { doc_id: "B04", category: "B. EV 分泌動力學", title: "Extracellular Vesicle Measurements with Nanoparticle Tracking Analysis: A Different Appreciation of Up and Down Secretion (2022)", model: "HCT116, U87-MG", extract: "24、48、72 h 培養條件、EV 濃度、EV/cell、siRAB27A", tags: ["OA_siRNA_Rab27a", "ev", "外泌體", "rab27a"] },
  { doc_id: "B05", category: "B. EV 分泌動力學", title: "Exosome secretion kinetics are controlled by temperature (2023)", model: "EV 即時影像模型", extract: "EV 釋放事件、溫度與分泌動力學", tags: ["OA_Model", "Control", "ev", "外泌體"] },

  // C. 細胞存活與增殖動力學 (4 篇)
  { doc_id: "C01", category: "C. 細胞存活與增殖動力學", title: "Monocarboxylate Transporter-1 Is Required for Cell Death in Mouse Chondrocytic ATDC5 Cells Exposed to IL-1β (2011)", model: "ATDC5, IL-1β", extract: "0–72 h 細胞存活、細胞數量、MTT", tags: ["OA_Model", "Control", "viability", "存活", "毒性", "atdc5"] },
  { doc_id: "C02", category: "C. 細胞存活與增殖動力學", title: "Inflammatory Fibroblast-Like Synoviocyte-Derived Exosomes Aggravate Osteoarthritis via Enhancing Macrophage Glycolysis (2024)", model: "ATDC5, RAW264.7", extract: "Live/Dead、TUNEL、BAX、BCL-2、Cyclin D1", tags: ["OA_Model", "viability", "存活", "毒性"] },
  { doc_id: "C03", category: "C. 細胞存活與增殖動力學", title: "Interleukin-1β induces death in chondrocyte-like ATDC5 cells through mitochondrial dysfunction and energy depletion (2005)", model: "ATDC5, IL-1β", extract: "存活率、ATP、ROS、粒線體膜電位", tags: ["OA_Model", "OA_2DG", "viability", "存活", "毒性"] },
  { doc_id: "C04", category: "C. 細胞存活與增殖動力學", title: "Ascorbate-enhanced chondrogenesis of ATDC5 cells (2006)", model: "ATDC5 分化培養", extract: "增殖階段、分化時間、細胞結節、基質形成", tags: ["Control", "viability", "atdc5", "軟骨"] },

  // D. 巨噬細胞活化動力學 (4 篇)
  { doc_id: "D01", category: "D. 巨噬細胞活化動力學", title: "Inflammatory Fibroblast-Like Synoviocyte-Derived Exosomes Aggravate Osteoarthritis via Enhancing Macrophage Glycolysis (2024)", model: "RAW264.7, FLS EV", extract: "iNOS、CD86、CD163、CD206 (M1/M2 極化指標)", tags: ["OA_Model", "m1", "極化", "raw"] },
  { doc_id: "D02", category: "D. 巨噬細胞活化動力學", title: "Experimental Control of Macrophage Pro-Inflammatory Dynamics Using Predictive Models (2020)", model: "RAW264.7, LPS, IFN-γ, IL-4", extract: "iNOS 時間曲線、刺激濃度、重複刺激反應、預測模型", tags: ["OA_Model", "m1", "極化", "raw"] },
  { doc_id: "D03", category: "D. 巨噬細胞活化動力學", title: "Effect of stimulation time on the expression of human macrophage polarization markers (2022)", model: "人類單核球衍生巨噬細胞", extract: "4、8、12、24、48、72 h 的 CD86、CD206、CD163、TNF、IL-1β", tags: ["OA_Model", "m1", "tnf", "極化"] },
  { doc_id: "D04", category: "D. 巨噬細胞活化動力學", title: "The glycolysis inhibitor 2-deoxyglucose ameliorates adjuvant-induced arthritis by regulating macrophage polarization in an AMPK-dependent manner (2021)", model: "RAW264.7, LPS, 2-DG", extract: "iNOS、Arg1、AMPK、NF-κB、巨噬細胞表型", tags: ["OA_2DG", "m1", "2-dg", "極化"] },

  // E. 細胞能量代謝動力學 (5 篇)
  { doc_id: "E01", category: "E. 細胞能量代謝動力學", title: "Inflammatory Fibroblast-Like Synoviocyte-Derived Exosomes Aggravate Osteoarthritis via Enhancing Macrophage Glycolysis (2024)", model: "RAW264.7, FLS EV", extract: "ECAR、Glucose、Lactate、HIF1A、GLUT1、HK2、PKM2", tags: ["OA_Model", "OA_2DG", "OA_PX478", "代謝", "糖解"] },
  { doc_id: "E02", category: "E. 細胞能量代謝動力學", title: "Two-stage metabolic remodelling in macrophages in response to lipopolysaccharide and interferon-γ stimulation (2019)", model: "RAW264.7, BMDM", extract: "0–72 h 代謝物、乳酸、HIF1A、細胞激素", tags: ["OA_Model", "OA_PX478", "代謝"] },
  { doc_id: "E03", category: "E. 細胞能量代謝動力學", title: "Pyruvate Kinase M2 regulates Hif-1α activity and IL-1β induction, and is a critical determinant of the Warburg Effect (2015)", model: "小鼠巨噬細胞", extract: "ECAR、OCR、PKM2、Succinate、HIF1A", tags: ["OA_PX478", "OA_2DG", "代謝", "hif"] },
  { doc_id: "E04", category: "E. 細胞能量代謝動力學", title: "Repurposing mitochondria from ATP production to ROS generation drives a pro-inflammatory phenotype in macrophages (2016)", model: "小鼠巨噬細胞", extract: "ROS、Succinate、HIF1A、IL-1β、糖解代謝", tags: ["OA_PX478", "OA_2DG", "代謝"] },
  { doc_id: "E05", category: "E. 細胞能量代謝動力學", title: "The glycolysis inhibitor 2-deoxyglucose ameliorates adjuvant-induced arthritis by regulating macrophage polarization (2021)", model: "RAW264.7, 2-DG", extract: "ECAR、OCR、Glucose consumption、Lactate、ATP", tags: ["OA_2DG", "代謝", "2-dg", "viability"] },

  // F. 軟骨基質退化動力學 (5 篇，模組二核心)
  { doc_id: "F01", category: "F. 軟骨基質退化動力學", title: "1,25-dihydroxyvitamin D3 Activates MMP13 Gene Expression in Chondrocytes through p38 MAPK Pathway", model: "ATDC5", extract: "4、24、48 h 的 MMP13 mRNA 表現", tags: ["OA_Model", "mmp", "軟骨", "退化", "atdc5"] },
  { doc_id: "F02", category: "F. 軟骨基質退化動力學", title: "Inflammatory Fibroblast-Like Synoviocyte-Derived Exosomes Aggravate Osteoarthritis via Enhancing Macrophage Glycolysis (2024)", model: "ATDC5, RAW264.7", extract: "MMP-3、MMP-13、ACAN、COL2A1", tags: ["OA_Model", "OA_PX478", "mmp", "軟骨", "退化", "gag"] },
  { doc_id: "F03", category: "F. 軟骨基質退化動力學", title: "Composition-Function Relationships During IL-1-Induced Cartilage Degradation and Recovery (2009)", model: "軟骨組織培養", extract: "32 天 sGAG、Collagen、含水率、力學性質 (楊氏模量 E)", tags: ["OA_Model", "gag", "軟骨", "退化", "應變", "fem"] },
  { doc_id: "F04", category: "F. 軟骨基質退化動力學", title: "Release of hyaluronan and hyaladherins from articular cartilage exposed to ADAMTS-4 or ADAMTS-5 (2004)", model: "牛關節軟骨組織", extract: "ADAMTS-4/5、sGAG 釋放、HA、Aggrecan 降解", tags: ["OA_Model", "gag", "軟骨", "退化"] },
  { doc_id: "F05", category: "F. 軟骨基質退化動力學", title: "Degradation of type II collagen, but not proteoglycan, correlates with matrix metalloproteinase activity in cartilage explant cultures (1997)", model: "牛軟骨組織", extract: "4 週 MMP 活性、Proteoglycan、Type II collagen 降解", tags: ["OA_Model", "mmp", "gag", "軟骨", "退化"] },

  // G. 藥物反應動力學 (6 篇，對應 4 種藥物介入)
  { doc_id: "G01", category: "G. 藥物反應動力學", title: "Inflammatory Fibroblast-Like Synoviocyte-Derived Exosomes Aggravate Osteoarthritis via Enhancing Macrophage Glycolysis (2024)", model: "GW4869, 2-DG, PX-478", extract: "介入濃度、處理時間、相對反應幅度", tags: ["OA_GW4869", "OA_2DG", "OA_PX478", "藥物", "劑量"] },
  { doc_id: "G02", category: "G. 藥物反應動力學", title: "Ceramide triggers budding of exosome vesicles into multivesicular endosomes (2008)", model: "nSMase 抑制 (GW4869)", extract: "EV 分泌變化、作用機制", tags: ["OA_GW4869", "gw4869", "藥物", "ev"] },
  { doc_id: "G03", category: "G. 藥物反應動力學", title: "Rab27a and Rab27b control different steps of the exosome secretion pathway (2010)", model: "RNA interference (siRNA-Rab27a)", extract: "RAB27A/B 敲低效果、EV 分泌", tags: ["OA_siRNA_Rab27a", "rab27a", "藥物", "ev"] },
  { doc_id: "G04", category: "G. 藥物反應動力學", title: "The glycolysis inhibitor 2-deoxyglucose ameliorates adjuvant-induced arthritis by regulating macrophage polarization (2021)", model: "2-DG", extract: "介入條件、ECAR、OCR、發炎與極化反應", tags: ["OA_2DG", "2-dg", "藥物", "劑量"] },
  { doc_id: "G05", category: "G. 藥物反應動力學", title: "Molecular mechanisms for the activity of PX-478, an antitumor inhibitor of the hypoxia-inducible factor-1α (2008)", model: "PX-478", extract: "HIF1A 抑制時間、劑量反應、停藥恢復", tags: ["OA_PX478", "px-478", "px478", "藥物", "劑量"] },
  { doc_id: "G06", category: "G. 藥物反應動力學", title: "Extracellular Vesicle Measurements with Nanoparticle Tracking Analysis: A Different Appreciation of Up and Down Secretion (2022)", model: "siRAB27A 等", extract: "敲低效率、作用時間、EV 顆粒數、細胞存活", tags: ["OA_siRNA_Rab27a", "rab27a", "藥物", "ev", "viability"] }
];

// Extracted Technical Specifications from Uploaded PDFs (PDF 1, PDF 2, PDF 4)
window.OA_SPECS_DB = {
  chip_and_physics: {
    geometry: "晶片外形 35×18×5 mm；單腔室 10×5×0.5 mm (名義容積 25 μL)；流道寬 0.8-1.0 mm、高 0.3-0.5 mm；支架厚 0.5 mm；雙路獨立灌流 (Q = 2, 5, 10 μL/min)",
    pet_membrane: "PET track-etched membrane；孔徑 d=0.4 μm (比較 0.2, 1.0 μm)；厚 L=10 μm；孔密度 N=10^8 pores/cm^2；孔隙率 ε=12.6%；固有滲透率 k=6.28×10^-16 m^2；交換面積上限 50 mm^2",
    medium_and_scaffold: "37°C (310.15 K), ρ=1000 kg/m^3, μ=0.0007 Pa·s, pH=7.2-7.4；支架候選：明膠/γ-PGA 水凝膠或 GelMA，孔徑 50-200 μm，孔隙率 0.5/0.7/0.9，固有滲透率 10^-14~10^-10 m^2，支架楊氏模量 1/10/100 kPa，曲折度 τ=1.5-3",
    diffusion_D0_m2_s: {
      EV_100_150nm: "4.3–6.5 × 10^-12 (r=50-75 nm)",
      IL6: "1.30 × 10^-10 (r=2.5 nm)",
      TNFa: "1.08 × 10^-10 (r=3.0 nm)",
      IL1b: "1.41 × 10^-10 (r=2.3 nm)",
      Glucose_and_2DG: "9.0 × 10^-10 (r=0.36 nm)",
      Lactate: "1.08 × 10^-9 (r=0.30 nm)"
    },
    governing_equations: "Darcy u=-(k/μ)∇p; Fick J=-D_eff∇C; 對流擴散反應 ∂C/∂t+u·∇C=∇·(D∇C)+S-k_dC; 跨膜 J=P(C_A-C_B), P=D_eff/L; 壁面剪切 τw≈6μQ/(wh^2)"
  },
  drugs_and_stimuli: {
    IL1b: "促發炎細胞激素 (IL-1R1 -> NF-κB/MAPK)，FLS 1-10 ng/mL，ATDC5 10 ng/mL，常見刺激 24h，對流-擴散-降解模型",
    GW4869: "小分子 nSMase/Ceramide 抑制劑 (C30H28N6O2, 504.58 g/mol)，作用於 FLS，文獻 10 μM (24-48h)，DMSO 對照，對流-擴散-吸附模型",
    siRNA_Rab27a: "RNAi 降低 RAB27A 表現阻斷 MVB 與細胞膜融合，作用於 FLS (nM 級，觀察 24/48/72h)，攝取-降解-基因調控模型",
    "2-DG": "糖酵解抑制劑 (C6H12O5, 164.16 g/mol)，作用於 RAW264.7，文獻 10 mM (1h 或 24h)，以 ECAR/乳酸評估，對流-擴散-細胞攝取模型",
    "PX-478": "小分子 HIF-1α 抑制劑，作用於 RAW264.7 (μM 級)，調控 GLUT1/LDHA/IL-1β，對流-擴散-細胞攝取模型"
  },
  cell_models: {
    FLS: "人類/小鼠滑膜纖維母細胞 (原代或特定株，DMEM + 10% FBS，細長梭形，80-90% 融合繼代，最多傳代 3 次)，OA 模型中為滑膜發炎訊號與 EV 來源",
    RAW264_7: "小鼠 BALB/c 巨噬細胞株 (DMEM + 10% FBS，接種 4-8×10^4 cells/cm^2)，負責免疫發炎反應與 M1/M2 極化",
    ATDC5: "小鼠 129 前軟骨細胞株 (RIKEN RCB0565, DMEM/F12 + 5% FBS，接種 6.4×10^3 cells/cm^2，ITS 誘導軟骨分化 14-34 天形成 GAG/Col2a1/Aggrecan)"
  }
};



// Fetched Open-Access PMC Article Abstracts (NCBI E-utilities)
window.OA_PMC_ABSTRACTS = [
  {
    "pmcid": "",
    "title": "The Role of Extracellular Vesicles in Musculoskeletal Diseases",
    "abstract_excerpt": "ABSTRACTExtracellular Vesicles (EVs), nanoscale membrane‐bound cell‐released structures, are vital for intercellular communication and material transport. Their role in musculoskeletal health and diseases has recently drawn significant attention. This review focuses on the latest EV research in musculoskeletal diseases, including their roles in disease progression and potential as biomarkers and therapies. Musculoskeletal disorders are the third‐leading cause of global disability‐adjusted life‐years among adolescents and young adults. Current treatments face issues like limited tissue regeneration and poor drug targeting. With their natural m"
  },
  {
    "pmcid": "",
    "title": "Metabolic regulation of RA macrophages is distinct from RA fibroblasts and blockade of glycolysis alleviates inflammatory phenotype in both cell types",
    "abstract_excerpt": "Recent studies have shown the significance of metabolic reprogramming in immune and stromal cell function. Yet, the metabolic reconfiguration of RA macrophages (MΦs) is incompletely understood during active disease and in crosstalk with other cell types in experimental arthritis. This study elucidates a distinct regulation of glycolysis and oxidative phosphorylation in RA MΦs compared to fibroblast (FLS), although PPP (Pentose Phosphate pathway) is similarly reconfigured in both cell types. 2-DG treatment showed a more robust impact on impairing the RA M1 MΦ-mediated inflammatory phenotype than IACS-010759 (IACS, complexli), by reversing ERK,"
  },
  {
    "pmcid": "",
    "title": "Development and characterization of an in vitro fluorescently tagged 3D bone-cartilage interface model",
    "abstract_excerpt": "Three-dimensional cultures are widely used to study bone and cartilage. These models often focus on the interaction between osteoblasts and osteoclasts or osteoblasts and chondrocytes. A culture of osteoblasts, osteoclasts and chondrocytes would represent the cells that interact in the joint and a model with these cells could be used to study many diseases that affect the joints. The goal of this study was to develop 3D bone-cartilage interface (3D-BCI) that included osteoblasts, osteocytes, osteoclasts, and cartilage. Fluorescently tagged cell lines were developed to assess the interactions as cells differentiate to form bone and cartilage. "
  },
  {
    "pmcid": "",
    "title": "Wnt and RUNX2 mediate cartilage breakdown by osteoarthritis synovial fibroblast‐derived ADAMTS‐7 and ‐12",
    "abstract_excerpt": "AbstractFailure of therapeutic approaches for the treatment of osteoarthritis (OA) based on the inhibition of metalloproteinases, might be because of their constitutive expression in homeostasis, together with their network complexity. The knowledge of this network would contribute to selective target pathological conditions. In this sense, blockade of mediators produced by neighbouring joint cells, such as synovial fibroblasts (SF), would prevent cartilage damage. Thus, we studied the contribution of ADAMTS‐7 and ‐12 from SF to cartilage oligomeric matrix protein (COMP) degradation, and the signalling pathways involved in their expression. W"
  },
  {
    "pmcid": "",
    "title": "Interaction with hyaluronan matrix and miRNA cargo as contributors for in vitro potential of mesenchymal stem cell-derived extracellular vesicles in a model of human osteoarthritic synoviocytes",
    "abstract_excerpt": "BackgroundOsteoarthritis (OA) is the most prevalent joint disease, and to date, no options for effective tissue repair and restoration are available. With the aim of developing new therapies, the impact of mesenchymal stem cells (MSCs) has been explored, and the efficacy of MSCs started to be deciphered. A strong paracrine capacity relying on both secreted and vesicle-embedded (EVs) protein or nucleic acid-based factors has been proposed as the principal mechanism that contributes to tissue repair. This work investigated the mechanism of internalization of extracellular vesicles (EVs) released by adipose-derived MSCs (ASCs) and the role of sh"
  },
  {
    "pmcid": "",
    "title": "Adipose tissue‐derived extracellular vesicles aggravate temporomandibular joint osteoarthritis associated with obesity",
    "abstract_excerpt": "AbstractIntroductionTemporomandibular joint osteoarthritis (TMJ OA) is a major disease that affects maxillofacial health and is characterised by cartilage degeneration and subchondral bone remodelling. Obesity is associated with the exacerbation of pathological manifestations of TMJ OA. However, the underlying mechanism between adipose tissue and the TMJ axis remains limited.ObjectivesTo evaluate the effects of obesity and the adipose tissue on the development of TMJ OA.MethodsThe obesity‐related metabolic changes in TMJ OA patients were detected by physical signs and plasma metabolites. The effects of adipose tissue‐derived EVs (Ad‐EVs) on T"
  },
  {
    "pmcid": "",
    "title": "Glycolytic Stimulation is not a Requirement for M2 Macrophage Differentiation",
    "abstract_excerpt": "SummaryEnhanced glucose uptake and a switch to glycolysis are key traits of M1 macrophages, whereas enhanced fatty acid oxidation and oxidative phosphorylation are the main metabolic characteristics of M2 macrophages. Recent studies challenge this traditional view, indicating that glycolysis may also be critically important for M2 macrophage differentiation, based on experiments with 2-DG. Here we confirm the inhibitory effect of 2-DG on glycolysis but also demonstrate that 2-DG impairs oxidative phosphorylation, significantly reduces 13C-labeled Krebs cycle metabolites and intracellular ATP levels. These metabolic derangements were associate"
  },
  {
    "pmcid": "",
    "title": "Therapeutic effects of hypoxia-preconditioned cartilage progenitor cell-exosomes on osteoarthritis through autophagy activation and macrophage polarization modulation",
    "abstract_excerpt": "Osteoarthritis (OA) is a prevalent degenerative joint disease characterized by progressive cartilage loss, pain, and functional disability. While tissue engineering holds promise for cartilage repair, obtaining high-quality seed cells with optimized functional activity remains a bottleneck. Exosomes derived from cartilage progenitor cells (CPCs) have emerged as potent cell-free therapeutic candidates. Here, we demonstrate that exosomes from hypoxia-preconditioned CPCs (H-Exos) possess superior regenerative capabilities compared to their normoxic counterparts. specifically by promoting proliferation and migration while suppressing catabolism i"
  },
  {
    "pmcid": "",
    "title": "Autofluorescence imaging of 3D tumor-macrophage microscale cultures resolves spatial and temporal dynamics of macrophage metabolism",
    "abstract_excerpt": "Macrophages within the tumor microenvironment (TME) exhibit a spectrum of pro-tumor and anti-tumor functions, yet it is unclear how the TME regulates this macrophage heterogeneity. Standard methods to measure macrophage heterogeneity require destructive processing, limiting spatiotemporal studies of function within the live, intact 3D TME. Here we demonstrate two-photon autofluorescence imaging of NAD(P)H and FAD to non-destructively resolve spatiotemporal metabolic heterogeneity of individual macrophages within 3D microscale TME models. Fluorescence lifetimes and intensities of NAD(P)H and FAD were acquired at 24, 48, and 72 hours post-stimu"
  },
  {
    "pmcid": "",
    "title": "Exosomes derived from miR-338-3p-modified adipose stem cells inhibited inflammation injury of chondrocytes via targeting RUNX2 in osteoarthritis",
    "abstract_excerpt": "BackgroundOsteoarthritis (OA) is a chronic degenerative disease that is one of the main causes of disability in middle-aged and elderly people. Adipose stem cell (ASC)-derived exosomes (ASC-Exo) could repair cartilage damage and treat OA. MiRNA-338-3p expression was confirmed to play a role in inhibiting proinflammatory cytokines. Herein, we aimed to explore the mechanism by which exosomes derived from miR-338-3p overexpressing ASCs protects chondrocytes from interleukin (IL)-1β-induced chondrocyte change.MethodsExosomes were extracted from ASCs transfected with miR-338-3p or its antisense inhibitor. The ASC-Exos (miR-338-3p silencing/overexp"
  }
];
