const toggle = document.getElementById("multiSelectToggle");
const modeLabel = document.getElementById("modeLabel");
const clearSelectionButton = document.getElementById("clearSelection");
const selectionSummary = document.getElementById("selectionSummary");
const activityCount = document.getElementById("activityCount");
const assessmentCount = document.getElementById("assessmentCount");
const ploGroups = document.getElementById("ploGroups");
const ploEmpty = document.getElementById("ploEmpty");
const ploSelectionSummary = document.getElementById("ploSelectionSummary");
let multiSelectEnabled = false;

/*
CATEGORY_DATA:
Mapping of category IDs to their learning and assessment items
- Example: category 1 highlights activity-1, activity-4, activity-7, and
  assessment-1, assessment-4, assessment-7.
*/
const CATEGORY_DATA = {
  1: {
    learning: [1, 4, 7],
    assessment: [1, 4, 7]
  },
  2: {
    learning: [10, 13, 16],
    assessment: [10, 13, 16]
  },
  
  3: {
    learning: [19, 22, 25],
    assessment: [19, 22, 25]
  },
  4: {
    learning: [2, 5, 8],
    assessment: [2, 5, 8]
  },
  5: {
    learning: [11, 14, 17],
    assessment: [11, 14, 17]
  },
  6: {
    learning: [20, 23, 26],
    assessment: [20, 23, 26]
  },
  
  7: {
    learning: [3, 6, 9],
    assessment: [3, 6, 9]
  },
  
  8: {
    learning: [12, 15, 18],
    assessment: [12, 15, 18]
  },
  
  9: {
    learning: [21, 24, 27],
    assessment: [21, 24, 27]
  },
  
  10: {
    learning: [28, 31, 34],
    assessment: [28, 31, 34]
  },
  
  11: {
    learning: [29, 32, 35],
    assessment: [29, 32, 35]
  },
  
  12: {
    learning: [30, 33, 36],
    assessment: [30, 33, 36]
  },
 
};

// This is the list of Program Learning Outcomes (PLOs) for each Graduate Attribute.
// Each PLO has a code, a title, and the activity/assessment numbers related to it.

const PLO_DATA = {
  1: [
    { 
      code: "1.1",
      title: "Apply Foundational Knowledge in Engineering Contexts",
      description: "Apply foundational knowledge in mathematics, natural sciences, and engineering fundamentals to engineering contexts.",
      learning: [1],assessment: [1]
    },

    { 
      code: "1.2",
      title: "Integrate Foundational and Specialized Engineering Knowledge",
      description: "Integrate foundational and specialized engineering knowledge, while recognizing the assumptions, limits, and contexts of that knowledge, to support advanced study and professional practice.",
      learning: [4, 7],assessment: [4, 7]
    },
  ],
  2: [
    { code: "2.1", title: "Problem Identification and Analysis",
      description: "Frame complex engineering problems by critically defining system boundaries, articulating assumptions, distinguishing between relevant and irrelevant information and exploring alternative problem interpretations to enable effective and innovative solution pathways.",
       learning: [10], assessment: [10] },


    { code: "2.2", title: "Analytical Modelling and Reasoning", 
      description:"Apply mathematical, scientific, and engineering principles, including appropriate abstractions, modelling and optimization methods, to analyze and generate solutions for complex engineering problems.",
      learning: [16], assessment: [16] },


    { code: "2.3", title: "Substantiate and Evaluate Analytical Conclusions", 
      description:"Evaluate analytical results by checking assumptions, uncertainty, sources of error, and model or method limitations, and justify conclusions or recommendations based on the strength of the available evidence.",
      learning: [13], assessment: [13] },

    { code: "2.4", title: "Intersectionality and Knowledge Systems", 
      description: "Analyze complex engineering problems using a relational and intersectional approach that critically engages multiple ways of knowing, being, and doing — including First Nations, Métis and Inuit and Western knowledge systems — evaluates their underlying assumptions, and develops evidence-based conclusions that acknowledge limitations and impacts.",
      learning: [10, 13], assessment: [10, 13] }
  ],
  3: [
    { code: "3.1", title: "Critically Evaluate Data", 
      description:"Critically evaluate data from experiments, simulations, and field, operational, or observational sources, accounting for uncertainty, variability, measurement limitations, and model assumptions.",
      learning: [19, 25], assessment: [19, 25] },


    { code: "3.2", title: "Synthesize Evidence and Justify Conclusions", 
      description: "Synthesize information from investigations and multiple data sources and justify defensible engineering conclusions grounded in evidence.",
      learning: [22, 25], assessment: [22, 25] }
  ],
  4: [
    { code: "4.1", title: "Problem Definition", 
      description:"Frame complex engineering design problems by integrating stakeholder perspectives, contextual considerations, system dynamics, and concern for human and environmental well-being to establish appropriate requirements, criteria, constraints, and problem boundaries.",
      learning: [2], assessment: [2] },

    { code: "4.2", title: "Design and Development of Engineering Solutions", 
      description: "Design creative, feasible, and evidence-informed systems, components or processes that address complex, open-ended engineering problems and meet specified performance requirements while accounting for technical, safety, regulatory, societal, environmental, and resource constraints.",
      learning: [5], assessment: [5] },

    { code: "4.3", title: "Apply Iterative and Evidence-Informed Design Processes", 
      description: "Apply iterative, evidence-informed design processes, including prototyping, testing, and refinement, to improve performance and address uncertainty in complex engineering systems.",
      learning: [2, 5], assessment: [2, 5] },


    { code: "4.4", title: "Engage Stakeholders and Diverse Knowledge Systems in Design", 
      description: "Engage stakeholders and diverse knowledge systems in design with humility, respect, and care, integrating relevant perspectives into the co-development and evaluation of engineering solutions.", 
      learning: [8], assessment: [8] },

    { code: "4.5", title: "Integrate Sustainability and Systems Thinking into Design Decisions",
      description: "Integrate environmental, societal, and cultural considerations into engineering design decisions by critically evaluating trade-offs, balancing competing objectives, and designing for long-term sustainability and system resilience.", 
      learning: [2, 8], assessment: [2, 8] }
  ],
  5: [
    { code: "5.1", title: "Select and Apply Engineering Tools Appropriately", 
      description: "Select and apply engineering techniques, computational, experimental, and data-driven tools suited to the problem context to address engineering problems across a range of complexity.",
      learning: [11], assessment: [11] },

    { code: "5.2", title: "Critically Evaluate Tool Outputs and Limitations", 
      description: "Critically evaluate the assumptions, data quality, limitations, and potential biases of engineering tools and models to ensure reliable, valid, and context-aware engineering analysis and decision-making.",
      learning: [17], assessment: [17] },

    { code: "5.3", title: "Adapt, Extend, and Innovate Engineering Tools", 
      description: "Adapt, extend, and innovate tools, models, and methods to address novel or complex challenges when existing approaches are insufficient.",
      learning: [14, 17], assessment: [14, 17] }
  ],
  6: [
    { code: "6.1", title: "Contribute Responsibly and Effectively Within Collaborative and Interdisciplinary Teams", 
      description: "Collaborate responsibly and effectively within interdisciplinary teams, demonstrating shared accountability for collective outcomes.Adapt, extend, and innovate tools, models, and methods to address novel or complex challenges when existing approaches are insufficient.",
      learning: [20, 23], assessment: [20, 23] },

    { code: "6.2", title: "Exercise Initiative and Leadership in Teams", 
      description: "Practice shared and adaptive leadership within teams by facilitating inclusive collaboration, navigating power dynamics constructively, and strengthening collective performance.",
      learning: [26], assessment: [26] }
  ],
  7: [
    { code: "7.1", title: "Communicate Engineering Knowledge Clearly and Responsibly", 
      description: "Communicate complex engineering concepts, analyses, and decisions clearly, accurately, and responsibly to diverse technical and non-technical audiences through written, oral, visual, graphical and digital forms.",
      learning: [3, 6], assessment: [3, 6] },

    { code: "7.2", title: "Listen, Interpret and Engage", 
      description: "Listen actively, interpret, and respond to the perspectives, concerns, and knowledge of diverse stakeholders with empathy and respect, integrating this understanding into engineering communication and decision-making.",
      learning: [9], assessment: [9] }
  ],
  8: [
    { code: "8.1", title: "Public Protection, Professional Obligation, and Societal Trust", 
      description: "Prioritize public protection and act in the public interest within applicable laws, regulations, and professional standards, sustaining societal trust in the profession.",
      learning: [12, 18], assessment: [12, 18] },

    { code: "8.2", title: "Professional Judgement, Conduct, and Accountability", 
      description: "Exercise professional judgment and accountability by acting with honesty, integrity, reliability, and respect; acknowledging errors, uncertainty, and limits of competence; and responding responsibly to competing obligations, external pressures, or legal and regulatory constraints.",
      learning: [15, 18], assessment: [15, 18] }
  ],
  9: [
    { code: "9.1", title: "Indigenous Relationship and Intercultural Partnership in Engineering", 
      description:"Critically analyze engineering activities in relation to First Nations, Métis and Inuit Lands, Peoples, and communities by recognizing Land as relational, not only as a physical site or resource, but as living, storied, ecological, legal, cultural, spiritual, and intergenerational, and by assessing how respectful partnership, Indigenous sovereignty, Knowledge Systems, treaty relationships, rights, responsibilities, and intercultural competency should shape engineering decisions, impacts, and project adaptation.",
      learning: [21, 24], assessment: [21, 24] },
      
    { code: "9.2", title: "Systems Level and Structural Impact Analysis", 
      description: "Critically interrogate how engineering activities interact with environmental, societal, economic, health, safety, legal, and cultural systems, and examine how historical and contemporary power structures, including colonial and global dynamics, shape the distribution of impacts, risks, and benefits across communities.",
      learning: [21, 27], assessment: [21, 27] },

    { code: "9.3", title: "Sustainability and Intergenerational Responsibility", 
      description: "Evaluate the short- and long-term environmental and societal consequences of engineering decisions, apply principles of sustainability and environmental stewardship, and act with responsibility toward ecological resilience, affected communities, and future generations.",
      learning: [24, 27], assessment: [24, 27] }
  ],

  10: [
    { code: "10.1", title: "Ethical Reasoning & Professional Judgement", 
      description: "Formulate and justify defensible decisions regarding ethical issues in engineering by analyzing competing obligations, evaluating consequences and applying professional codes, standards, and ethical frameworks in the public interest.",
      learning: [31], assessment: [31] },

    { code: "10.2", title: "Accountability and Responsibility", 
      description: "Exercise professional accountability by upholding legal, ethical, and professional responsibilities and by taking responsibility for the consequences of engineering decisions and actions.",
      learning: [34], assessment: [34] },

    { code: "10.3", title: "Equity, Diversity, and Inclusive Practice", 
      description: "Identify and address systemic inequities in engineering contexts by evaluating how technologies, designs, and decisions distribute risks, benefits, and opportunities across diverse and historically, persistently or systemically marginalized communities.",
      learning: [28], assessment: [28] },

    { code: "10.4", title: "Integrate Ethical and Equity Considerations in Engineering", 
      description: "Integrate ethical and equity considerations into engineering practice by evaluating trade-offs among technical, economic, societal, environmental, and human factors to support responsible and just outcomes.",
      learning: [28, 31], assessment: [28, 31] },

    { code: "10.5", title: "Ethical and Relational Engagement", 
      description: "Explain how to engage ethically and reciprocally with First Nations, Métis and Inuit communities, Elders, and Knowledge Keepers by applying frameworks that prioritize sovereignty, rights, values, protocols, consent, reciprocity, knowledge protection, mutual benefit, and the prevention of harms associated with non-engagement or inadequate engagement in engineering contexts.",
      learning: [34], assessment: [34] }
  ],

  11: [
    { code: "11.1", title: "Economic and Risk-Informed Engineering Decision Making", 
      description: "Justify engineering decisions by applying economic analysis, technical and project risk assessment, and trade-off evaluation to support technically sound and economically viable solutions under conditions of uncertainty.",
      learning: [29], assessment: [29] },

    { code: "11.2", title: "Project Organization and Execution", 
      description: "Execute engineering projects by establishing scope, objectives, constraints, resources, schedules, and deliverables, and adapting plans in response to technical, economic, and organizational change.",
      learning: [35], assessment: [35] },

    { code: "11.3", title: "Enterprise and Value Creation", 
      description: "Evaluate opportunities for responsible value creation within organizational contexts by managing constraints and recognizing the limitations of economic and management models.",
      learning: [32], assessment: [32] },

    { code: "11.4", title: "Consultation and Relationship Building", 
      description: "Develop intercultural communication skills and an understanding of the professional responsibility to consult with local First Nations, Métis and Inuit Peoples on engineering activities, build sustained relationships, and account for the technical, ethical, legal, social, and project risks associated with non-engagement or inadequate engagement.",
      learning: [32, 35], assessment: [32, 35] }

  ],
  12: [
    { code: "12.1", title: "Reflective Professional Self-Assessment", 
      description: "Critically reflect on their professional practice and competence, recognize the limits of their expertise, and address their learning needs required to maintain responsible, ethical engineering practice.",
      learning: [30, 36], assessment: [30, 36] },

    { code: "12.2", title: "Collaborative and Adaptive Knowledge Development",
      description: "Strategically integrate new and emerging knowledge into their professional practice through self-directed learning, interdisciplinary collaboration, reciprocal engagement with knowledge holders, and engagement with professional learning communities to respond effectively to emerging technical, societal, and organizational challenges.",
      learning: [33, 36], assessment: [33, 36] }
  ]
};


// Background color for learning rectangles (per category)

const RECTANGLE_COLORS = {
  1: "#B9D0F5", // Light blue
  2: "#B7E4F3", // Aqua
  3: "#C2EDD8",
  4: "#DDEBC2",
  5: "#F6F0B9",
  6: "#F8E6D4",
  7: "#F8D4C2",
  8: "#F6C3A9",
  9: "#E6D5F3",
  10: "#D1B1E9",
  11: "#F5CFE6",
  12: "#F1B9D9",
  
  // Add up to category 12
};

// Text color for assessment section (per category)
const TEXT_COLORS = {
  1: "#1D53AA", // Dark blue
  2: "#1C8CAB", // Teal
  3: "#2D835B", // Deep green
  4: "#8A9A2F", // Olive green
  5: "#AC9E23",
  6: "#D79859",
  7: "#DB7C4C",
  8: "#C37953",
  9: "#9A78B4",
  10: "#70379A",
  11: "#AE3C81",
  12: "#8F2C65",
  // Add up to category 12
};

// Track which categories are currently selected
const activeCategories = new Set();
const activePLOs = new Set();
const categoryButtons = [...document.querySelectorAll(".category-icon")];
const activityElements = [...document.querySelectorAll(".rectangle.grey")];
const assessmentElements = [...document.querySelectorAll(".rectangle.white")];

// Show or hide one item on the page. The visible value decides whether it is displayed.
function showElement(element, visible) {
  element.style.display = visible ? "flex" : "none";
}

// Look through all GAs and find the PLO that matches the code provided.
function findPLO(code) {
  for (const [categoryId, outcomes] of Object.entries(PLO_DATA)) {
    const outcome = outcomes.find(item => item.code === code);
    if (outcome) return { ...outcome, categoryId: Number(categoryId) };
  }
  return null;
}


// Build or refresh the PLO selection area based on the GAs currently selected.
// The buttons shown here let the user narrow the results to specific PLOs.
function renderPLOExplorer() {
  if (activeCategories.size === 0) {
    ploEmpty.hidden = false;
    ploGroups.hidden = true;
    ploGroups.innerHTML = "";
    ploSelectionSummary.textContent = "Choose a graduate attribute to view its PLOs";
    return;
  }

  ploEmpty.hidden = true;
  ploGroups.hidden = false;
  const selectedCategoryIds = [...activeCategories].sort((a, b) => a - b);
  ploGroups.innerHTML = selectedCategoryIds.map(categoryId => {
    const categoryName = categoryButtons
      .find(button => Number(button.dataset.categoryId) === categoryId)
      .querySelector(".category-name").textContent;
    const outcomes = PLO_DATA[categoryId];
    return `
      <div class="plo-group">
        <div class="plo-group-label">
          <strong>GA ${String(categoryId).padStart(2, "0")}</strong>
          <span>${categoryName} · ${outcomes.length} PLO${outcomes.length === 1 ? "" : "s"}</span>
        </div>
        <div class="plo-button-grid">
          ${outcomes.map(outcome => `
            <button class="plo-button ${activePLOs.has(outcome.code) ? "selected" : ""}" type="button" data-plo-code="${outcome.code}" aria-pressed="${activePLOs.has(outcome.code)}">

              <span class="plo-code">PLO ${outcome.code}</span>
              <span class="plo-title">${outcome.title}</span>
              <span class="plo-tooltip">
                ${outcome.description || "Description coming soon."}
                </span>

            </button>
          `).join("")}
        </div>
      </div>
    `;
  }).join("");

 

  ploGroups.querySelectorAll(".plo-button").forEach(button => {
    button.addEventListener("click", () => {
      const code = button.dataset.ploCode;
      if (activePLOs.has(code)) activePLOs.delete(code);
      else activePLOs.add(code);
      renderSelection();
    });
  });

  ploSelectionSummary.textContent = activePLOs.size
    ? `${activePLOs.size} PLO${activePLOs.size === 1 ? "" : "s"} selected · workspace refined`
    : `${selectedCategoryIds.reduce((total, id) => total + PLO_DATA[id].length, 0)} mapped PLOs available`;
}


// Update the main page after the user selects or clears a GA or PLO.
// This controls which activity/assessment boxes are visible, their colours, and the selection counts.
function renderSelection() {
  const hasSelection = activeCategories.size > 0;
  const visibleActivities = new Set();
  const visibleAssessments = new Set();

  [...activePLOs].forEach(code => {
    const outcome = findPLO(code);
    if (!outcome || !activeCategories.has(outcome.categoryId)) activePLOs.delete(code);
  });


    // Update the visual appearance of every Graduate Attribute button.
  // This shows which buttons are currently selected.
  categoryButtons.forEach(button => {
    const categoryId = Number(button.dataset.categoryId);
    const selected = activeCategories.has(categoryId);
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  if (hasSelection) {
    const mappings = activePLOs.size
      ? [...activePLOs].map(findPLO)
      : [...activeCategories].map(categoryId => ({ ...CATEGORY_DATA[categoryId], categoryId }));

    mappings.forEach(data => {
      const categoryId = data.categoryId;
      data.learning.forEach(id => {
        visibleActivities.add(id);
        const element = document.getElementById(`activity-${id}`);
        if (element) {
          element.style.backgroundColor = RECTANGLE_COLORS[categoryId];
          element.style.borderLeftColor = TEXT_COLORS[categoryId];
        }
      });
      data.assessment.forEach(id => {
        visibleAssessments.add(id);
        const element = document.getElementById(`assessment-${id}`);
        if (element) {
          element.style.color = TEXT_COLORS[categoryId];
          element.style.borderLeftColor = TEXT_COLORS[categoryId];
          element.style.fontWeight = "600";
        }
      });
    });
  }

  // Show only the activities that match the current selection.
  // If nothing is selected, show all activities and remove their special colours.
  activityElements.forEach(element => {
    const id = Number(element.id.replace("activity-", ""));
    showElement(element, !hasSelection || visibleActivities.has(id));
    if (!hasSelection) {
      element.style.backgroundColor = "";
      element.style.borderLeftColor = "";
    }
  });

  // Show only the assessments that match the current selection.
  // If nothing is selected, show all assessments and restore their default appearance.
  assessmentElements.forEach(element => {
    const id = Number(element.id.replace("assessment-", ""));
    showElement(element, !hasSelection || visibleAssessments.has(id));
    if (!hasSelection) {
      element.style.color = "";
      element.style.borderLeftColor = "";
      element.style.fontWeight = "";
    }
  });

  // Update the numbers displayed on the page to show how many activities and assessments are visible.
  activityCount.textContent = hasSelection ? visibleActivities.size : activityElements.length;
  assessmentCount.textContent = hasSelection ? visibleAssessments.size : assessmentElements.length;

  // Refresh the PLO explorer so it matches the current selection.
  renderPLOExplorer();

  if (!hasSelection) {
    selectionSummary.textContent = "Showing all recommendations";
    return;
  }

  // Collect the names of the selected Graduate Attributes to display in the summary.
  const selectedNames = categoryButtons
    .filter(button => activeCategories.has(Number(button.dataset.categoryId)))
    .map(button => button.querySelector(".category-name").textContent);

  // Display a summary that changes depending on whether the user selected GAs or individual PLOs.
  selectionSummary.textContent = activePLOs.size
    ? `${activePLOs.size} PLO${activePLOs.size === 1 ? "" : "s"} selected · ${visibleActivities.size} activities + ${visibleAssessments.size} assessments`
    : `${activeCategories.size} selected · ${selectedNames.join(" + ")}`;
}


// Add a click action to every Graduate Attribute button.
// Depending on the selected mode, the user can select one GA or several GAs.
categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    const categoryId = Number(button.dataset.categoryId);
    const isSelected = activeCategories.has(categoryId);

    if (!multiSelectEnabled) {
      activeCategories.clear();
      if (!isSelected) activeCategories.add(categoryId);
    } else if (isSelected) {
      activeCategories.delete(categoryId);
    } else {
      activeCategories.add(categoryId);
    }

    renderSelection();
  });
});

// When the selection-mode switch changes, update whether one or multiple GAs can be selected.
toggle.addEventListener("change", () => {
  multiSelectEnabled = toggle.checked;
  modeLabel.textContent = multiSelectEnabled ? "Multiple attributes enabled" : "One attribute at a time";

  // If multiple GAs were selected and the user switches back to single-selection mode,
  // keep the first selected GA and remove the others.

  if (!multiSelectEnabled && activeCategories.size > 1) {
    const firstSelection = activeCategories.values().next().value;
    activeCategories.clear();
    activeCategories.add(firstSelection);
    renderSelection();
  }
});


// The Clear button removes all selected GAs and PLOs.
clearSelectionButton.addEventListener("click", () => {
  activeCategories.clear();
  activePLOs.clear();
  renderSelection();
});

// Run the selection function once when the page first loads.
// This sets the initial appearance and counts.
renderSelection();

// Find the elements used by the pop-up workspace that opens when an activity or assessment is clicked.
const popup = document.getElementById('popup');
const popupActivity = document.getElementById('popup-activity');
const popupImage = document.getElementById('popup-image');
const closeBtn = document.getElementById('close');
const popupBanner = document.getElementById('popup-banner');
const popupAttributeCode = document.getElementById('popup-attribute-code');
const popupAttributeName = document.getElementById('popup-attribute-name');
const popupWorkspaceLabel = document.getElementById('popup-workspace-label');
const popupPLOList = document.getElementById('popup-plo-list');
const activityObjective = document.getElementById('activity-objective');
const alignedAssessments = document.getElementById('aligned-assessments');
const alignedEvidenceTitle = document.getElementById('aligned-evidence-title');
const overviewNavTitle = document.getElementById('overview-nav-title');
const overviewNavSubtitle = document.getElementById('overview-nav-subtitle');
const casesNavTitle = document.getElementById('cases-nav-title');
const casesNavSubtitle = document.getElementById('cases-nav-subtitle');
const overviewEyebrow = document.getElementById('overview-eyebrow');
const overviewTitle = document.getElementById('overview-title');
const recommendedFormat = document.getElementById('recommended-format');
const suggestedDuration = document.getElementById('suggested-duration');
const evidenceType = document.getElementById('evidence-type');
const casesEyebrow = document.getElementById('cases-eyebrow');
const casesTitle = document.getElementById('cases-title');
const casesIntro = document.getElementById('cases-intro');
const templatesIntro = document.getElementById('templates-intro');
const plannerTypeLabel = document.getElementById('planner-type-label');
const plannerTitle = document.getElementById('planner-title');
const plannerDescription = document.getElementById('planner-description');
const plannerButtonLabel = document.getElementById('planner-button-label');
const rubricTypeLabel = document.getElementById('rubric-type-label');
const rubricTitle = document.getElementById('rubric-title');
const rubricDescription = document.getElementById('rubric-description');
const labChecklistCard = document.getElementById('lab-checklist-card');
const conceptQuestionSetCard = document.getElementById('concept-question-set-card');
const cadBuildLogCard = document.getElementById('cad-build-log-card');
const softwareExamPackCard = document.getElementById('software-exam-pack-card');
const ethicsDecisionRecordCard = document.getElementById('ethics-decision-record-card');
const ethicsEssayMapCard = document.getElementById('ethics-essay-map-card');
const resourceNavButtons = [...document.querySelectorAll('.resource-nav-button')];
const resourcePanels = [...document.querySelectorAll('.resource-panel')];
const caseStudyList = document.getElementById('case-study-list');
const caseStudyReader = document.getElementById('case-study-reader');
const backToCases = document.getElementById('back-to-cases');
const externalTemplateCard = document.getElementById('external-template-card');
const externalTemplateTitle = document.getElementById('external-template-title');
let lastFocusedElement = null;


//CONNECTION TO ACTIVITIES, BANNERS, DOWNLOADS, CASE-STUDY INFORMATION

const ACTIVITY_IMAGES = {
  //Graduate attribute 1: Knowledge base
  "activity-1": "Images/cs-1.png",
  "activity-7": "Images/CaseStudy-ReverseEngineering.png", 
  "activity-4": "Images/cs-1.3.png",
  //Graduate attribute 2: Problem analysis
  "activity-10": "Images/cs-2.png",
  "activity-13": "Images/cs-2.1.png",
  "activity-16": "Images/cs-2.3.png",
  //Graduate attribute 3: Investigation
  "activity-19": "Images/cs-3.1.png",
  "activity-22": "Images/cs-3.png",
  "activity-25": "Images/cs-3.3.png",
  //Graduate attribute 4: Design
  "activity-2": "Images/cs-4.1.png",
  "activity-5": "Images/cs-4.png",
  "activity-8": "Images/cs-4.3.png",
  //Graduate attribute 7: Communication skills
  "activity-3": "Images/cs-7.1.png",
  "activity-6": "Images/ga7-casestudy1.png",
  "activity-9": "Images/cs-7.3.png",
  //Graduate attribute 8: Professionalism
  "activity-12": "Images/cs-8.1.png",
  "activity-15": "Images/cs-8.2.png",
  //Graduate attribute 9: Impact of engineering on society and environment
  "activity-21": "Images/ga9-casestudy1.png",
  "activity-24": "Images/cs-9.2.png",
  "activity-27": "Images/cs-9.3.png",
  //Graduate attribute 10: Ethis and equity
  "activity-28": "Images/cs-10.1.png",
  "activity-31": "Images/ga10-casestudy1.png",
  "activity-34": "Images/cs-10.3.png",
  //Graduate attribute 11: Economics and management
  "activity-29": "Images/cs-11.1.png",
  "activity-32": "Images/cs-11.2.png",
  "activity-35": "Images/cs-11.3.png",
  //Graduate attribute 12: Lifelong learning
  "activity-30": "Images/cs-12.1.png",
  "activity-33": "Images/cs-12.2.png",
  "activity-36": "Images/cs-12.3.png",

};

// NEW: MAP OF ACTIVITY IDS TO DOWNLOAD LINK AND LINK TEXT
const ACTIVITY_DOWNLOADS = {
  "activity-7": {
    url: "https://docs.google.com/document/d/1ySSiB2JSHtFZbWfc9uWaZagOa_OnEJtT0GXbC3wq5HU/edit?usp=sharing",
    text: "Reverse Engineering Worksheet"
  },
  // ADD MORE ACTIVITIES AS NEEDED
};

// GET LINK ELEMENT
const popupTemplateLink = document.getElementById('popup-template-link');

// ADD HOVER IMAGES FOR EACH CATEGORY
const CATEGORY_HOVER_DATA = {
  1: {
    image: "Images/ga1-hover.png",
    title: "Knowledge Base for Engineering",
    description: "Apply knowledge of mathematics, natural sciences, engineering fundamentals, and specialized engineering knowledge to solve complex engineering problems."
  },
  2: {
    image: "Images/ga2-hover.png",
    title: "Problem Analysis",
    description: "Identify, formulate, analyze, and solve complex engineering problems using engineering principles and analytical methods."
  },
  3: {
    image: "Images/ga3-hover.png",
    title: "Investigation",
    description: "Investigate complex problems through research, experimentation, data analysis, and interpretation of results."
  },
  4: {
    image: "Images/ga4-hover.png",
    title: "Design",
    description: " The ability to perform engineering design. Engineering design is a process of making informed decisions to creatively devise products, systems, components, or processes to meet specified goals based on engineering analysis and judgement."
  },
  5: {
    image: "Images/ga5-hover.png",
    title: "Use of Engineering Tools",
    description: "An ability to create, select, apply, and adapt appropriate techniques, resources, and modern engineering tools to a range of engineering activities from simple to complex."
  },
  6: {
    image: "Images/ga6-hover.png",
    title: "Individual and Teamwork",
    description: "An ability to work effectively as a member and leader in teams, preferably in a multi-disciplinary setting."
  },
  7: {
    image: "Images/ga7-hover.png",
    title: "Communication Skills",
    description: "An ability to communicate complex engineering concepts within the profession and with society at large, including ability to comprehend and write effective reports and design documentation, and to give and effectively respond to clear instructions."
  },
  8: {
    image: "Images/ga8-hover.png",
    title: "Professionalism",
    description: "An understanding of the roles and responsibilities of the professional engineer in society, especially the primary role of protection of the public and the public interest."
  },
  9: {
    image: "Images/ga9-hover.png",
    title: "Impact on Society and Environment",
    description: "An ability to analyze social and environmental aspects of engineering activities. Such ability includes an understanding of the concepts of sustainable design."
  },
  10: {
    image: "Images/ga10-hover.png",
    title: "Ethics and Equity",
    description: "An ability to apply professional ethics, accountability, and equity."
  },
  11: {
    image: "Images/ga11-hover.png",
    title: "Economics and Project Management",
    description: "An ability to appropriately incorporate economics and business practices including project, risk, and change management into the practice of engineering and to understand their limitations."
  },
  12: {
    image: "Images/ga12-hover.png",
    title: "Lifelong Learning",
    description: "An ability to identify and to address their own educational needs in a changing world in ways sufficient to maintain their competence and to allow them to contribute to the advancement of knowledge."
  }
};


//HOVE OVER DESCRIPTIONS

  // ==========================================
  // GRADUATE ATTRIBUTE FLOATING HOVER PREVIEW
  // ==========================================

  // Get the floating preview elements from the HTML
  const gaPreview = document.getElementById("ga-hover-preview");
  const gaPreviewImage = document.getElementById("ga-preview-image");
  const gaPreviewNumber = document.getElementById("ga-preview-number");
  const gaPreviewTitle = document.getElementById("ga-preview-title");
  const gaPreviewDescription = document.getElementById("ga-preview-description");

  // Show the floating preview for the selected GA
  function showGAPreview(categoryId) {
    const data = CATEGORY_HOVER_DATA[categoryId];

    // Stop if this category has no hover information
    if (!data) {
      console.warn("No hover data found for GA:", categoryId);
      return;
    }

    // Check that the preview elements exist in the HTML
    if (
      !gaPreview ||
      !gaPreviewImage ||
      !gaPreviewNumber ||
      !gaPreviewTitle ||
      !gaPreviewDescription
    ) {
      console.error("One or more GA hover preview elements are missing from the HTML.");
      return;
    }

    // Update the image and text
    gaPreviewImage.src = data.image;
    gaPreviewImage.alt = data.title;

    gaPreviewNumber.textContent =
      `GRADUATE ATTRIBUTE ${String(categoryId).padStart(2, "0")}`;

    gaPreviewTitle.textContent = data.title;
    gaPreviewDescription.textContent = data.description;

    // Make the preview visible
    gaPreview.classList.add("is-visible");
  }

  // Hide the floating preview
  function hideGAPreview() {
    if (gaPreview) {
      gaPreview.classList.remove("is-visible");
    }
  }

  // Connect each GA icon to its matching preview
  categoryButtons.forEach(button => {

    // Find the element that contains the category number.
    // This works whether data-category-id is on the icon
    // itself or on one of its parent elements.
    const categoryElement = button.closest("[data-category-id]");

    const categoryId = Number(
      categoryElement?.dataset.categoryId
    );

    // Skip icons without a valid category number
    if (!Number.isFinite(categoryId)) {
      console.warn("Could not find category ID for:", button);
      return;
    }

    // Show the correct preview when the mouse enters
    button.addEventListener("mouseenter", () => {
      showGAPreview(categoryId);
    });

    // Hide the preview when the mouse leaves
    button.addEventListener("mouseleave", hideGAPreview);

    // Also support keyboard users
    button.addEventListener("focus", () => {
      showGAPreview(categoryId);
    });

    button.addEventListener("blur", hideGAPreview);
  });






// CUSTOM BACKGROUND IMAGES FOR EXPERIENTIAL LEARNING ACTIVITIES
const ACTIVITY_BANNERS = {
  // Graduate Attribute 1
  "activity-1": "Images/Activities/activity-1.png",
  "activity-4": "Images/Activities/activity-1.png",
  "activity-7": "Images/Activities/activity-1.png",

  // Graduate Attribute 2
  "activity-10": "Images/Activities/activity-2.png",
  "activity-13": "Images/Activities/activity-2.png",
  "activity-16": "Images/Activities/activity-2.png",

  // Graduate Attribute 3
  "activity-19": "Images/Activities/activity-3.png",
  "activity-22": "Images/Activities/activity-3.png",
  "activity-25": "Images/Activities/activity-3.png",

  // Graduate Attribute 4
  "activity-2": "Images/Activities/activity-4.png",
  "activity-5": "Images/Activities/activity-4.png",
  "activity-8": "Images/Activities/activity-4.png",

  // Graduate Attribute 5
  "activity-11": "Images/Activities/activity-5.png",
  "activity-14": "Images/Activities/activity-5.png",
  "activity-17": "Images/Activities/activity-5.png",


  //REPLACE FROM HERE
  // Graduate Attribute 6
  "activity-20": "Images/Activities/activity-5.png",
  "activity-23": "Images/Activities/activity-5.png",
  "activity-26": "Images/Activities/activity-5.png",

  //Graduate attribute 7: Communication skills
  "activity-3": "Images/Activities/activity-5.png",
  "activity-6": "Images/Activities/activity-5.png",
  "activity-9": "Images/Activities/activity-5.png",
  //Graduate attribute 8: Professionalism
  "activity-12": "Images/Activities/activity-5.png",
  "activity-15": "Images/Activities/activity-5.png",
  //Graduate attribute 9: Impact of engineering on society and environment
  "activity-21": "Images/Activities/activity-5.png",
  "activity-24": "Images/Activities/activity-5.png",
  "activity-27": "Images/Activities/activity-5.png",
  //Graduate attribute 10: Ethis and equity
  "activity-28": "Images/Activities/activity-5.png",
  "activity-31": "Images/Activities/activity-5.png",
  "activity-34": "Images/Activities/activity-5.png",
  //Graduate attribute 11: Economics and management
  "activity-29": "Images/Activities/activity-5.png",
  "activity-32": "Images/Activities/activity-5.png",
  "activity-35": "Images/Activities/activity-5.png",
  //Graduate attribute 12: Lifelong learning
  "activity-30": "Images/Activities/activity-5.png",
  "activity-33": "Images/Activities/activity-5.png",
  "activity-36": "Images/Activities/activity-5.png",



  // Continue the same pattern for activities 5–12...
};


// CUSTOM BACKGROUND IMAGES FOR ASSESSMENT METHODS
const ASSESSMENT_BANNERS = {
  // Graduate Attribute 1
  "assessment-1": "Images/Activities/activity-1.png",
  "assessment-4": "Images/Activities/activity-1.png",
  "assessment-7": "Images/Activities/activity-1.png",

  // Graduate Attribute 2
  "assessment-10": "Images/Activities/activity-2.png",
  "assessment-13": "Images/Activities/activity-2.png",
  "assessment-16": "Images/Activities/activity-2.png",

  //Graduate attribute 3: Investigation
  "assessment-19": "Images/Activities/activity-3.png",
  "assessment-22": "Images/Activities/activity-3.png",
  "assessment-25": "Images/Activities/activity-3.png",
  //Graduate attribute 4: Design 
  "assessment-2": "Images/Activities/activity-4.png",
  "assessment-5": "Images/Activities/activity-4.png",
  "assessment-8": "Images/Activities/activity-4.png",
  //Graduate attribute 5: Use of engineering tools activities
  "assessment-11": "Images/Activities/activity-5.png",
  "assessment-14": "Images/Activities/activity-5.png",
  "assessment-17": "Images/Activities/activity-5.png",
  //Graduate attribute 6: Individual and teamwork activities
  "assessment-20": "Images/Activities/activity-5.png",
  "assessment-23": "Images/Activities/activity-5.png",
  "assessment-26": "Images/Activities/activity-5.png",
   //Graduate attribute 7: Communication skills activities
  "assessment-3": "Images/Activities/activity-5.png",
  "assessment-6": "Images/Activities/activity-5.png",
  "assessment-9": "Images/Activities/activity-5.png",
  ///Graduate attribute 8: Professionalism
  "assessment-12": "Images/Activities/activity-5.png",
  "assessment-15": "Images/Activities/activity-5.png",
  "assessment-18": "Images/Activities/activity-5.png",
  //Graduate attribute 9: Impact of engineering activities
  "assessment-21": "Images/Activities/activity-5.png",
  "assessment-24": "Images/Activities/activity-5.png",
  "assessment-27": "Images/Activities/activity-5.png",
  //Graduate attribute 10: Ethics and quality
  "assessment-28": "Images/Activities/activity-5.png",
  "assessment-31": "Images/Activities/activity-5.png",
  "assessment-34": "Images/Activities/activity-5.png",
  //Graduate attribute 11: Economics and project management 
  "assessment-29": "Images/Activities/activity-5.png",
  "assessment-32": "Images/Activities/activity-5.png",
  "assessment-35": "Images/Activities/activity-5.png",
  //Graduate attribute 12: Lifelong learning activities
  "assessment-30": "Images/Activities/activity-5.png",
  "assessment-33": "Images/Activities/activity-5.png",
  "assessment-36": "Images/Activities/activity-5.png",


};



// This is the main content library for each Graduate Attribute.
// It stores case studies, including their context, challenge, suggested approach, evidence, and discussion questions.

const CATEGORY_RESOURCE_DATA = {
  1: {
    name: "Knowledge base for engineering",
    cases: [
      {
        sector: "Thermodynamics and fluid mechanics · Undergraduate laboratory",
        title: "Measuring heat transfer in a double-pipe heat exchanger",
        summary: "Students operate a bench-scale heat exchanger, connect thermodynamics and fluid mechanics theory to measured data, and recommend an evidence-based performance improvement.",
        context: "In a second-year engineering laboratory, teams use a double-pipe heat exchanger with independently controlled hot- and cold-water loops. They adjust flow rates, monitor inlet and outlet temperatures, and observe how operating conditions affect heat-transfer performance.",
        challenge: "Teams must establish safe, steady-state operation; collect reliable measurements; reconcile the hot- and cold-side energy balances; and explain differences between theoretical predictions and experimental results using uncertainty, heat loss, and flow behaviour.",
        approach: "Use the five-step visual to guide the laboratory: set up and safety-check the system; collect baseline temperatures and flow rates; calculate heat-transfer rate and effectiveness; compare results with theoretical predictions and discuss sources of error; then propose one practical modification to improve efficiency. Require teams to record assumptions and measurement uncertainty throughout.",
        evidence: ["Completed setup and safety checklist", "Organized temperature and flow-rate data table", "Hot- and cold-side energy balance with uncertainty", "Heat-transfer rate and effectiveness calculations", "Theory-to-experiment comparison", "Evidence-based improvement recommendation"],
        prompts: ["Why might the heat-transfer rates calculated from the hot and cold streams differ?", "How did changing flow rate influence effectiveness and pressure or pumping considerations?", "Which measurement or model assumption contributed most to uncertainty?", "What design or operating change would most improve performance, and what trade-off would it introduce?"]
      },
      {
        sector: "Mechanical systems · Reverse engineering",
        title: "Text holder",
        summary: "Text holder",
        context: "Text holder.",
        challenge: "Text holder.",
        approach: "Text holder.",
        evidence: ["Text holder"],
        prompts: ["Text holder"]
      }
    ]
  },
  2: {
    name: "Problem analysis",
    cases: [
      {
        sector: "Infrastructure · Failure analysis",
        title: "Tracing the cause of a pedestrian bridge vibration",
        summary: "Students analyze incomplete field evidence to separate symptoms, contributing factors, and root causes.",
        context: "Users report uncomfortable lateral movement on a recently opened pedestrian bridge during peak traffic.",
        challenge: "Teams must define the problem, evaluate competing explanations, and avoid jumping directly to a preferred solution.",
        approach: "Release evidence in stages: user reports, modal data, weather records, and structural details. Require teams to update a living hypothesis table.",
        evidence: ["Problem statement", "Hypothesis matrix", "Evidence weighting", "Root-cause recommendation"],
        prompts: ["What evidence changed your initial hypothesis?", "How did you distinguish correlation from causation?"]
      },
      {
        sector: "Fluid systems · Operations",
        title: "Text holder",
        summary: "Text holder",
        context: "Text holder.",
        challenge: "Text holder.",
        approach: "Text holder.",
        evidence: ["Text holder"],
        prompts: ["Text holder"]
      }
    ]
  },
  3: {
    name: "Investigation",
    cases: [
      {
        sector: "Materials · Experimental design",
        title: "Investigating premature fatigue in an aluminum bracket",
        summary: "Students design an investigation that can separate material, geometry, loading, and manufacturing effects.",
        context: "Prototype brackets fail earlier than predicted during repeated-load testing.",
        challenge: "Only a small number of specimens and limited laboratory time are available.",
        approach: "Teams define variables, controls, sampling strategy, and acceptance criteria before receiving simulated test results for interpretation.",
        evidence: ["Testable hypothesis", "Experimental plan", "Uncertainty analysis", "Evidence-based conclusion"],
        prompts: ["How does your design protect against confirmation bias?", "What claim is justified by this sample size?"]
      },
      {
        sector: "Smart systems · Data validation",
        title: "Text holder",
        summary: "Text holder",
        context: "Text holder.",
        challenge: "Text holder.",
        approach: "Text holder.",
        evidence: ["Text holder"],
        prompts: ["Text holder"]
      }
    ]
  },
  4: {
    name: "Design",
    cases: [
      {
        sector: "Assistive technology · Human-centred design",
        title: "Designing a one-handed jar-opening aid",
        summary: "Students translate user observations into requirements and iteratively test a safe, manufacturable prototype.",
        context: "A community partner needs an affordable aid for users with limited grip strength and dexterity.",
        challenge: "The design must work across container sizes without creating sharp edges or excessive counter force.",
        approach: "Use stakeholder personas, measurable requirements, rapid prototypes, and structured user feedback across two design iterations.",
        evidence: ["Needs-to-requirements trace", "Concept selection matrix", "Prototype test results", "Iteration rationale"],
        prompts: ["Which requirement most constrained the design?", "How did user feedback change your engineering priorities?"]
      },
      {
        sector: "Energy systems · Retrofit",
        title: "Text holder",
        summary: "Text holder",
        context: "Text holder.",
        challenge: "Text holder.",
        approach: "Text holder.",
        evidence: ["Text holder"],
        prompts: ["Text holder"]
      }
    ]
  },
  5: {
    name: "Use of engineering tools",
    cases: [
      {
        sector: "Digital engineering · Simulation",
        title: "Text holder",
        summary: "Text holder",
        context: "Text holder.",
        challenge: "Text holder.",
        approach: "Text holder.",
        evidence: ["Text holder"],
        prompts: ["Text holder"]
      },
      {
        sector: "Advanced manufacturing · Automation",
        title: "Text holder",
        summary: "Text holder",
        context: "Text holder.",
        challenge: "Text holder.",
        approach: "Text holder.",
        evidence: ["Text holder"],
        prompts: ["Text holder"]
      }
    ]
  },
  6: {
    name: "Individual and teamwork",
    cases: [
      {
        sector: "Product development · Multidisciplinary teams",
        title: "Text holder",
        summary: "Text holder",
        context: "Text holder.",
        challenge: "Text holder.",
        approach: "Text holder.",
        evidence: ["Text holder"],
        prompts: ["Text holder"]
      },
      {
        sector: "Industry partnership · Project handoff",
        title: "Text holder",
        summary: "Text holder",
        context: "Text holder.",
        challenge: "Text holder.",
        approach: "Text holder.",
        evidence: ["Text holder"],
        prompts: ["Text holder"]
      }
    ]
  },
  7: {
    name: "Communication skills",
    cases: [
      {
        sector: "Design review · Technical audience",
        title: "Defending a pressure-vessel concept at design review",
        summary: "Students communicate analysis, uncertainty, and design decisions to a panel acting as senior engineers.",
        context: "A concept review must determine whether the design is ready to move into detailed engineering.",
        challenge: "Students must be concise while retaining enough technical evidence for scrutiny.",
        approach: "Provide a review brief and evidence checklist. Include a timed presentation, technical questioning, and written response to actions.",
        evidence: ["Design-review slides", "Technical visualizations", "Question response log", "Revised recommendation"],
        prompts: ["Which visual made the technical argument clearest?", "How did you communicate uncertainty without weakening confidence?"]
      },
      {
        sector: "Public infrastructure · Non-technical audience",
        title: "Text holder",
        summary: "Text holder",
        context: "Text holder.",
        challenge: "Text holder.",
        approach: "Text holder.",
        evidence: ["Text holder"],
        prompts: ["Text holder"]
      }
    ]
  },
  8: {
    name: "Professionalism",
    cases: [
      {
        sector: "Consulting · Duty of care",
        title: "Responding to an incomplete safety review",
        summary: "Students decide how a junior engineer should respond when schedule pressure conflicts with professional responsibility.",
        context: "A project manager asks for approval before a required equipment-guarding review is complete.",
        challenge: "The engineer must protect the public while communicating respectfully within organizational constraints.",
        approach: "Use role briefs for the engineer, manager, and client. Require a documented decision path tied to professional obligations.",
        evidence: ["Stakeholder analysis", "Professional duty mapping", "Escalation plan", "Decision memo"],
        prompts: ["What professional obligation is non-negotiable?", "How can the concern be raised constructively?"]
      },
      {
        sector: "Field engineering · Scope and competence",
        title: "Text holder",
        summary: "Text holder",
        context: "Text holder.",
        challenge: "Text holder.",
        approach: "Text holder.",
        evidence: ["Text holder"],
        prompts: ["Text holder"]
      }
    ]
  },
  9: {
    name: "Impact on society and the environment",
    cases: [
      {
        sector: "Renewable energy · Life-cycle assessment",
        title: "Comparing wind-turbine blade end-of-life options",
        summary: "Students assess environmental and social trade-offs among disposal, co-processing, and emerging recycling routes.",
        context: "A regional wind operator must choose a strategy for a growing stock of retired composite blades.",
        challenge: "Data quality varies and local infrastructure limits theoretically preferred options.",
        approach: "Provide boundary definitions, inventory data, and stakeholder positions. Require sensitivity analysis and a contextual recommendation.",
        evidence: ["System boundary diagram", "Impact comparison", "Sensitivity analysis", "Stakeholder-aware recommendation"],
        prompts: ["How did system boundaries shape the result?", "Which impact cannot be reduced to a single score?"]
      },
      {
        sector: "Text holder",
        title: "Text holder",
        summary: "Text holder",
        context: "Text holder.",
        challenge: "Text holder.",
        approach: "Text holder.",
        evidence: ["Text holder"],
        prompts: ["Text holder"]
      }
    ]
  },
  10: {
    name: "Ethics and equity",
    cases: [
      {
        sector: "Mobility · Inclusive design",
        title: "Auditing equity in an autonomous shuttle pilot",
        summary: "Students evaluate who benefits, who carries risk, and whose needs are absent from a technology pilot.",
        context: "A university plans an autonomous shuttle route using average-demand data and limited accessibility consultation.",
        challenge: "Efficiency metrics obscure unequal access and potential exclusion of users with disabilities.",
        approach: "Provide stakeholder personas, route data, and constraints. Require an equity audit and redesign recommendations.",
        evidence: ["Affected-party map", "Equity criteria", "Bias and gap analysis", "Inclusive redesign proposal"],
        prompts: ["Which users were invisible in the original data?", "How should equity be weighted against efficiency?"]
      },
      {
        sector: "Manufacturing · Ethical decision-making",
        title: "Text holder",
        summary: "Text holder",
        context: "Text holder.",
        challenge: "Text holder.",
        approach: "Text holder.",
        evidence: ["Text holder"],
        prompts: ["Text holder"]
      }
    ]
  },
  11: {
    name: "Economics and project management",
    cases: [
      {
        sector: "Capital projects · Cost and schedule",
        title: "Recovering a delayed laboratory modernization project",
        summary: "Students rebalance scope, cost, schedule, and risk after a critical equipment delivery slips by eight weeks.",
        context: "A teaching laboratory must reopen before term while the original upgrade plan is no longer achievable.",
        challenge: "Every recovery option affects learning quality, safety validation, or project cost.",
        approach: "Give teams a schedule, budget, risk register, and change requests. Require a recovery baseline and sponsor briefing.",
        evidence: ["Critical-path analysis", "Cost forecast", "Risk response plan", "Change recommendation"],
        prompts: ["Which constraint became dominant and why?", "What information would trigger another rebaseline?"]
      },
      {
        sector: "Entrepreneurship · Feasibility",
        title: "Text holder",
        summary: "Text holder",
        context: "Text holder.",
        challenge: "Text holder.",
        approach: "Text holder.",
        evidence: ["Text holder"],
        prompts: ["Text holder"]
      }
    ]
  },
  12: {
    name: "Lifelong learning",
    cases: [
      {
        sector: "Controls · Self-directed upskilling",
        title: "Building competence in an unfamiliar control platform",
        summary: "Students plan, document, and evaluate a self-directed learning pathway for a new industrial technology.",
        context: "A project requires a control platform not covered in the formal curriculum and documentation quality varies.",
        challenge: "Students must judge source credibility and demonstrate competence rather than simply complete tutorials.",
        approach: "Ask students to define a learning goal, curate sources, complete a practical challenge, and evaluate remaining gaps.",
        evidence: ["Learning plan", "Source credibility review", "Demonstration artifact", "Gap reflection"],
        prompts: ["How did you decide a source was trustworthy?", "What evidence shows you can transfer this learning?"]
      },
      {
        sector: "Professional practice · Growth planning",
        title: "Text holder",
        summary: "Text holder",
        context: "Text holder.",
        challenge: "Text holder.",
        approach: "Text holder.",
        evidence: ["Text holder"],
        prompts: ["Text holder"]
      }
    ]
  }
};

// ASSESSMENTS SECTION

// HERE ARE THE TEXT PLACE HOLDERS FOR EACH ASSESSMENT METHOD
// Replace any "TEXT PLACEHOLDER" value below with the finished guide description.
const ASSESSMENT_DESCRIPTIONS = {
  1: "Short, focused checks that measure students’ understanding of foundational engineering concepts and reveal misconceptions early enough for instructional response.",
  2: "A practical examination in which students demonstrate accurate, efficient, and responsible use of engineering software under defined conditions.",
  3: "A structured evaluation of students’ ability to interpret environmental evidence, compare impacts, and justify sustainability recommendations.",
  4: "TEXT PLACEHOLDER: Add the assessment guide description for lab reports and technical write-ups here.",
  5: "A collection of digital artifacts that demonstrates tool proficiency, design progression, verification, and reflective growth over time.",
  6: "TEXT PLACEHOLDER: Add the assessment guide description for public outreach project presentations here.",
  7: "A concise oral or poster presentation that evaluates scientific reasoning, technical accuracy, visual communication, and response to questions.",
  8: "TEXT PLACEHOLDER: Add the assessment guide description for peer reviews of tool implementation in projects here.",
  9: "An evidence-based research paper that assesses students’ ability to investigate environmental effects and synthesize technical and societal perspectives.",
  10: "TEXT PLACEHOLDER: Add the assessment guide description for graded reports analyzing problem solutions here.",
  11: "A combination of peer and self-rating that makes teamwork behaviours, contribution quality, reliability, and collaborative growth visible.",
  12: "TEXT PLACEHOLDER: Add the assessment guide description for ethical dilemma resolution essays here.",
  13: "A guided peer critique that assesses the logic, efficiency, assumptions, and communication of another student’s problem-solving approach.",
  14: "TEXT PLACEHOLDER: Add the assessment guide description for industry supervisor feedback here.",
  15: "A facilitated discussion and reflection that captures how students interpret experience, integrate feedback, and revise professional judgement.",
  16: "TEXT PLACEHOLDER: Add the assessment guide description for peer evaluation of problem-solving approaches here.",
  17: "A reflective account that connects team outcomes to individual decisions, responsibilities, contributions, and areas for improvement.",
  18: "TEXT PLACEHOLDER: Add the assessment guide description for equity-focused project assessment here.",
  19: "A formal research report that evaluates data quality, statistical interpretation, uncertainty, and the relationship between evidence and claims.",
  20: "TEXT PLACEHOLDER: Add the assessment guide description for presentation scoring here.",
  21: "A financial and strategic evaluation that tests whether students can connect technical choices to cost, value, risk, and organizational feasibility.",
  22: "TEXT PLACEHOLDER: Add the assessment guide description for experimental design and methodology here.",
  23: "A criterion-based review of technical documentation for completeness, traceability, precision, usability, and professional quality.",
  24: "TEXT PLACEHOLDER: Add the assessment guide description for simulation-based project management scenarios here.",
  25: "Direct observation of laboratory preparation, safe practice, procedural skill, data quality, troubleshooting, and professional conduct.",
  26: "TEXT PLACEHOLDER: Add the assessment guide description for industry judge or faculty feedback here.",
  27: "A panel review of whether a proposed project is technically credible, operationally practical, economically viable, and ready for further investment.",
  28: "TEXT PLACEHOLDER: Add the assessment guide description for design reports and CAD models here.",
  29: "A reflective written analysis of professional responsibility, conduct, judgement, communication, and lessons for future engineering practice.",
  30: "TEXT PLACEHOLDER: Add the assessment guide description for learning journals documenting skill development here.",
  31: "A live demonstration that assesses whether a prototype performs its intended function and whether students can explain results and limitations.",
  32: "TEXT PLACEHOLDER: Add the assessment guide description for ethics-based role-playing assessments here.",
  33: "Verified completion of a relevant certification used as evidence of defined technical or professional competence, supported by reflection on application.",
  34: "TEXT PLACEHOLDER: Add the assessment guide description for innovation, feasibility, and sustainability rubrics here.",
  35: "A multi-source evaluation of professional performance, collaboration, reliability, communication, and contribution in an authentic practice setting.",
  36: "TEXT PLACEHOLDER: Add the assessment guide description for personal learning plans with faculty feedback here."
};

const caseStudySector = document.getElementById('case-study-sector');
const caseStudyTitle = document.getElementById('case-study-title');
const caseStudySummary = document.getElementById('case-study-summary');
const caseStudyContext = document.getElementById('case-study-context');
const caseStudyChallenge = document.getElementById('case-study-challenge');
const caseStudyApproach = document.getElementById('case-study-approach');
const caseStudyEvidence = document.getElementById('case-study-evidence');
const caseStudyPrompts = document.getElementById('case-study-prompts');
const caseStudyFigure = document.getElementById('case-study-figure');
const figureReference = document.getElementById('figure-reference');
const figureCaption = document.getElementById('figure-caption');
let currentItemId = null;
let currentCategoryId = null;
let currentResourceType = 'activity';
let currentCases = [];

function categoryForItem(itemId, dataKey, prefix) {
  const numericId = Number(itemId.replace(`${prefix}-`, ''));
  return Number(Object.keys(CATEGORY_DATA).find(categoryId => CATEGORY_DATA[categoryId][dataKey].includes(numericId)));
}

function renderPopupPLOs(itemId, type) {
  const numericId = Number(itemId.replace(`${type}-`, ""));
  const dataKey = type === "activity" ? "learning" : "assessment";
  const outcomes = PLO_DATA[currentCategoryId].filter(outcome => outcome[dataKey].includes(numericId));
  popupPLOList.innerHTML = outcomes
    .map(outcome => `<span title="${outcome.title}">PLO ${outcome.code} · ${outcome.title}</span>`)
    .join("");
}

function assessmentProfile(title) {
  const normalized = title.toLowerCase();
  if (/quiz|test|exam/.test(normalized)) return {format: 'Individual', duration: '20–60 minutes', evidence: 'Direct knowledge'};
  if (/presentation|poster|demonstration|pitch|panel/.test(normalized)) return {format: 'Individual or team', duration: '8–15 minutes', evidence: 'Performance'};
  if (/peer|self|reflection|journal|learning plan/.test(normalized)) return {format: 'Individual reflection', duration: '15–30 minutes', evidence: 'Reflective'};
  if (/lab|prototype|simulation/.test(normalized)) return {format: 'Observed practice', duration: '1 class session', evidence: 'Performance'};
  return {format: 'Individual submission', duration: '1–2 weeks', evidence: 'Documented work'};
}

const ASSESSMENT_APPLICATION_EXAMPLES = {
  "assessment-1": [
    {
      sector: "Thermodynamics laboratory · Formative diagnostic",
      title: "Pre-lab concept test for heat-exchanger readiness",
      summary: "A short diagnostic identifies misconceptions about steady-state energy balances, heat-transfer rate, flow rate, and exchanger effectiveness before students operate the apparatus.",
      context: "Second-year students have completed introductory thermodynamics and fluid mechanics instruction and are preparing for the double-pipe heat-exchanger laboratory.",
      challenge: "The instructor needs to identify conceptual gaps before equipment use without turning the pre-lab into a lengthy calculation exercise or a high-stakes barrier.",
      approach: "Administer five multiple-choice questions before the laboratory. Ask students to select an answer, state their confidence, and justify one response. Use distractors based on common misconceptions, then provide targeted feedback and a brief readiness review before startup authorization.",
      evidence: ["Item-level response distribution", "Student confidence ratings", "One-sentence reasoning sample", "Misconception summary by topic", "Targeted pre-lab teaching action"],
      prompts: ["Which distractor reveals the most consequential misunderstanding for safe and valid laboratory work?", "What response pattern should trigger reteaching before students begin the experiment?", "How will students use feedback to revise their prediction or run plan?"]
    },
    {
      sector: "Thermal-fluid sciences · Post-lab transfer",
      title: "Concept quiz using experimental heat-exchanger evidence",
      summary: "Students interpret a compact data set from the laboratory and transfer energy-balance and fluid-flow concepts to a changed operating condition.",
      context: "After completing the laboratory, students receive inlet and outlet temperatures, flow rates, uncertainty information, and a comparison between hot- and cold-side heat-transfer calculations.",
      challenge: "The quiz must assess conceptual transfer and interpretation rather than reward memorized equations or repeat calculations already completed in the lab report.",
      approach: "Use scenario-based items that ask students to predict trends, identify defensible explanations for energy imbalance, select evidence needed to test a claim, and evaluate a proposed efficiency improvement. Include an answer key that links each option to the underlying concept or misconception.",
      evidence: ["Scored concept responses", "Selected rationale or brief justification", "Item discrimination and distractor performance", "Achievement summary by learning outcome", "Planned instructional or laboratory improvement"],
      prompts: ["Which item best distinguishes calculation fluency from conceptual understanding?", "What alternative explanation should be accepted if it is supported by the supplied evidence?", "How will item results inform the next course offering or laboratory design?"]
    }
  ],
  "assessment-2": [
    {
      sector: "Mechanical design · Timed CAD practical",
      title: "Parametric redesign of an assistive-device component",
      summary: "Students modify a supplied CAD model for a one-handed jar-opening aid, preserve design intent, and produce a manufacturable revision under controlled exam conditions.",
      context: "Students receive a baseline model, a concise change request, interface dimensions, additive-manufacturing constraints, and a test requirement drawn from the assistive-device design case.",
      challenge: "The assessment must distinguish software command recall from the ability to interpret requirements, manage parametric relationships, make defensible engineering decisions, and verify a design change.",
      approach: "Provide a clean starter file and a version-controlled task brief. Require students to identify affected requirements, revise the model, resolve feature or constraint failures, check critical dimensions and printability, and submit the native model, exchange file, drawing or annotated views, and a short verification note. Capture progress at defined checkpoints so process evidence is available.",
      evidence: ["Native parametric CAD file with feature history", "Revised STL or 3MF export", "Dimension and interference checks", "Annotated design-decision summary", "Submission manifest and file hashes", "Evaluator rubric and technical-incident log"],
      prompts: ["Which model features best reveal whether the student understands design intent?", "What support should be provided for software failure without changing the construct being assessed?", "How will alternate valid modeling strategies be scored consistently?"]
    },
    {
      sector: "Additive manufacturing · CAD-to-print readiness",
      title: "Engineering software practical for prototype release",
      summary: "Students inspect, repair, orient, and prepare a CAD model for additive manufacture, then justify process settings and evaluate the resulting toolpath evidence.",
      context: "A design team must release a functional prototype within material, build-time, tolerance, and safety constraints. Students work with a controlled printer profile and a model containing deliberate manufacturability issues.",
      challenge: "Students must demonstrate competent use of CAD and slicing tools while recognizing that a successful export or toolpath does not by itself prove engineering suitability.",
      approach: "Ask students to diagnose geometry and clearance issues, select orientation and supports, set walls and infill, estimate time and material, inspect the sliced preview, and document one trade-off. Use a contingency protocol for verified workstation or software failures and preserve an audit trail of any accommodation.",
      evidence: ["Repaired and versioned CAD model", "Slicer project and machine-ready export", "Manufacturing-readiness checklist", "Toolpath screenshots or report", "Parameter rationale and trade-off note", "Technical incident and accommodation record"],
      prompts: ["Which evidence shows engineering judgement rather than interface familiarity?", "How will you distinguish a student error from a software or workstation failure?", "What files are needed to reproduce and independently review the submitted work?"]
    }
  ],
  "assessment-12": [
    {
      sector: "Consulting practice · Duty of care",
      title: "Essay on approving work before a safety review is complete",
      summary: "Students write a defensible professional judgement essay about schedule pressure, incomplete guarding review, and the engineer's obligation to protect the public.",
      context: "A project manager asks a junior engineer to approve equipment for release before a required safety review is complete. The evidence packet includes the approval request, project schedule, preliminary hazard information, organizational procedures, and relevant professional obligations.",
      challenge: "Students must avoid a simplistic rule-recitation response and instead distinguish facts from assumptions, weigh duties to the public, employer, client, and profession, evaluate feasible actions, and justify proportional escalation.",
      approach: "Provide a common evidence packet and a structured essay prompt. Require a clear thesis, evidence-based reconstruction, stakeholder and power analysis, application of at least two ethical frameworks and relevant professional duties, evaluation of alternatives and counterarguments, and a practical decision with safeguards and escalation. Use annotated exemplars and brief evaluator calibration.",
      evidence: ["Evidence and assumption table", "Stakeholder and professional-duty analysis", "Essay thesis and argument map", "Referenced ethical analysis", "Defensible action and escalation recommendation", "Scored essay and feedback record"],
      prompts: ["What evidence would justify pausing work, and what uncertainty can remain?", "How should obligations to an employer be weighed when they conflict with public protection?", "What makes escalation proportionate rather than premature or retaliatory?"]
    },
    {
      sector: "Field engineering · Scope and competence",
      title: "Essay on accepting urgent work beyond current competence",
      summary: "Students analyze whether and how an engineer should respond when asked to make a time-critical field decision outside their demonstrated area of competence.",
      context: "After an extreme weather event, an engineer is asked to assess damaged equipment and authorize temporary operation. Specialist support is delayed, operations are under pressure to resume, and available evidence is incomplete.",
      challenge: "Students must address genuine public and operational needs without treating urgency as permission to exceed competence, ignore uncertainty, or transfer responsibility without action.",
      approach: "Ask students to compare accepting the task, refusing without further action, and accepting a limited role with explicit boundaries, supervision, temporary safeguards, and escalation. Require attention to affected communities, uncertainty, documentation, communication, and the conditions under which a decision must be revisited.",
      evidence: ["Scope-of-competence boundary statement", "Evidence and uncertainty analysis", "Comparison of response options", "Professional-code and ethical-framework application", "Temporary safeguard and referral plan", "Reflective essay and evaluator feedback"],
      prompts: ["How can an engineer contribute responsibly without implying competence they do not possess?", "Which temporary safeguards are ethically defensible while specialist review is pending?", "What should be documented to preserve accountability and continuity?"]
    }
  ]
};

function buildAssessmentExamples(assessmentTitle, categoryId) {
  const activityTitles = CATEGORY_DATA[categoryId].learning.map(id => document.getElementById(`activity-${id}`).textContent.trim());
  return [
    {
      sector: 'Course delivery · Formative use',
      title: `Using ${assessmentTitle.toLowerCase()} during applied learning`,
      summary: `A course-level example that pairs this method with ${activityTitles[0].toLowerCase()} to provide timely evidence and feedback.`,
      context: `Students complete ${activityTitles[0].toLowerCase()} as part of a sequence addressing ${CATEGORY_RESOURCE_DATA[categoryId].name.toLowerCase()}.`,
      challenge: 'The assessment must reveal student reasoning without adding excessive marking workload or interrupting the learning experience.',
      approach: `Define two or three observable criteria, collect a concise artifact through ${assessmentTitle.toLowerCase()}, and provide feedback before the next application task.`,
      evidence: ['Observable performance criteria', 'Student work sample', 'Concise feedback record', 'Instructional follow-up note'],
      prompts: ['What decision will the evidence help the instructor make?', 'How will students use the feedback in their next task?']
    },
    {
      sector: 'Program evidence · Summative use',
      title: `Documenting graduate attribute achievement`,
      summary: `A program-level example that uses ${assessmentTitle.toLowerCase()} to produce consistent, reviewable accreditation evidence.`,
      context: `Faculty need comparable evidence from ${activityTitles[1].toLowerCase()} while preserving authentic engineering judgement.`,
      challenge: 'Scoring must be reliable across sections and evaluators while still recognizing different valid engineering approaches.',
      approach: 'Use a shared rubric, anchor examples, brief evaluator calibration, and a documented sampling plan. Store de-identified evidence with the resulting improvement action.',
      evidence: ['Shared assessment rubric', 'Anchor work samples', 'Achievement summary', 'Course improvement action'],
      prompts: ['What evidence is sufficient to support an achievement claim?', 'How will consistency be checked across evaluators?']
    }
  ];
}

function showResource(resourceName) {
  resourceNavButtons.forEach(button => {
    const selected = button.dataset.resource === resourceName;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-selected', String(selected));
  });
  resourcePanels.forEach(panel => {
    panel.hidden = panel.dataset.panel !== resourceName;
  });
  if (resourceName === 'cases') {
    document.getElementById('resource-cases').classList.remove('reading');
    caseStudyList.hidden = false;
    caseStudyReader.hidden = true;
  }
  document.querySelector('.resource-main').scrollTop = 0;
}

function setStep(number, title, copy) {
  document.getElementById(`step-${number}-title`).textContent = title;
  document.getElementById(`step-${number}-copy`).textContent = copy;
}

function configureWorkspace(type) {
  const isAssessment = type === 'assessment';
  const isHeatExchangerLab = !isAssessment && currentItemId === 'activity-1';
  const isCadPrintingChallenge = !isAssessment && currentItemId === 'activity-5';
  const isEthicsCaseStudy = !isAssessment && currentItemId === 'activity-12';
  const isConceptTestQuiz = isAssessment && currentItemId === 'assessment-1';
  const isSoftwarePracticalExam = isAssessment && currentItemId === 'assessment-2';
  const isEthicalDilemmaEssay = isAssessment && currentItemId === 'assessment-12';
  popupWorkspaceLabel.textContent = isAssessment ? 'Assessment method workspace' : 'Faculty resource workspace';
  overviewNavTitle.textContent = isAssessment ? 'Assessment brief' : 'Activity brief';
  overviewNavSubtitle.textContent = isAssessment ? 'Description & purpose' : 'Implementation guidance';
  casesNavTitle.textContent = isAssessment ? 'Application examples' : 'Case studies';
  casesNavSubtitle.textContent = isAssessment ? '2 course contexts' : '2 engineering examples';
  overviewEyebrow.textContent = isAssessment ? 'Assessment method' : 'Implementation brief';
  overviewTitle.textContent = isAssessment ? 'Design this assessment for your course' : 'Bring this activity into your course';
  casesEyebrow.textContent = isAssessment ? 'Course implementation' : 'Engineering examples';
  casesTitle.textContent = isAssessment ? 'Assessment application examples' : 'Case study library';
  casesIntro.textContent = isAssessment
    ? 'Select an example to see how this method can support formative feedback or program-level graduate attribute evidence.'
    : 'Select a case study to read the scenario, teaching approach, expected evidence, and discussion prompts.';
  templatesIntro.textContent = isAssessment
    ? isEthicalDilemmaEssay
      ? 'Use these materials to design a rigorous evidence-based ethics essay, support student reasoning, and assess professional judgement consistently.'
      : isSoftwarePracticalExam
      ? 'Use these materials to design, administer, score, and quality-assure an authentic CAD or engineering-software practical exam.'
      : isConceptTestQuiz
      ? 'Use these materials to design, administer, review, and improve concept tests connected to the heat-exchanger laboratory case study.'
      : 'Download an assessment-design worksheet and a four-level rubric that you can customize for your course.'
    : isHeatExchangerLab
      ? 'Use these ready-to-run materials for the double-pipe heat-exchanger case study, from laboratory setup through analysis and assessment.'
      : isCadPrintingChallenge
        ? 'Use these materials to frame a CAD design challenge, prepare a safe and traceable print, test the prototype, and document evidence-based iteration.'
      : isEthicsCaseStudy
        ? 'Use these materials to analyze engineering failures and dilemmas, apply professional obligations, compare defensible options, and document accountable action.'
      : 'Download and customize these resources for your course, learning management system, or accreditation file.';
  plannerTypeLabel.textContent = isEthicalDilemmaEssay ? 'ETHICS ESSAY DESIGN' : (isSoftwarePracticalExam ? 'PRACTICAL EXAM DESIGN' : (isConceptTestQuiz ? 'CONCEPT TEST DESIGN' : (isAssessment ? 'ASSESSMENT DESIGN' : (isHeatExchangerLab ? 'STUDENT LAB MATERIAL' : (isCadPrintingChallenge ? 'CAD DESIGN CHALLENGE' : (isEthicsCaseStudy ? 'ETHICS CASE ANALYSIS' : 'ACTIVITY DESIGN'))))));
  plannerTitle.textContent = isEthicalDilemmaEssay ? 'Ethical dilemma essay assignment planner' : (isSoftwarePracticalExam ? 'Engineering-software practical exam planner' : (isConceptTestQuiz ? 'Concept-test and quiz design worksheet' : (isAssessment ? 'Assessment design worksheet' : (isHeatExchangerLab ? 'Heat-exchanger lab and data worksheet' : (isCadPrintingChallenge ? 'CAD and additive design workbook' : (isEthicsCaseStudy ? 'Engineering ethics case analysis workbook' : 'Faculty planning worksheet'))))));
  plannerDescription.textContent = isAssessment
    ? isEthicalDilemmaEssay
      ? 'Define the evidence packet, essay question, reasoning requirements, counterargument, professional duties, integrity conditions, and feedback plan.'
      : isSoftwarePracticalExam
      ? 'Define authentic tasks, controlled files, software conditions, required evidence, contingency rules, scoring, and submission checks.'
      : isConceptTestQuiz
      ? 'Map concepts and misconceptions, write diagnostic items, plan feedback, and define how response evidence will guide instruction.'
      : 'Define evidence targets, conditions, criteria, scoring, feedback, and accessibility checks.'
    : isHeatExchangerLab
      ? 'Record setup checks, operating data, energy balances, effectiveness, uncertainty, findings, and a proposed improvement.'
      : isCadPrintingChallenge
        ? 'Define requirements, compare concepts, capture design intent, plan the print, test the prototype, and justify each revision.'
      : isEthicsCaseStudy
        ? 'Reconstruct the failure or dilemma, map affected parties and duties, evaluate options, justify a decision, and plan responsible escalation.'
      : 'Define outcomes, constraints, student tasks, timing, and evidence collection.';
  rubricTypeLabel.textContent = isEthicalDilemmaEssay ? 'ETHICS ESSAY ASSESSMENT' : (isSoftwarePracticalExam ? 'PRACTICAL PERFORMANCE' : (isConceptTestQuiz ? 'ASSESSMENT QUALITY' : (isHeatExchangerLab ? 'LAB ASSESSMENT' : (isCadPrintingChallenge ? 'DESIGN ASSESSMENT' : (isEthicsCaseStudy ? 'PROFESSIONAL JUDGEMENT' : 'ASSESSMENT')))));
  rubricTitle.textContent = isEthicalDilemmaEssay ? 'Ethical dilemma essay rubric' : (isSoftwarePracticalExam ? 'Engineering-software practical rubric' : (isConceptTestQuiz ? 'Concept-test evidence review rubric' : (isHeatExchangerLab ? 'Heat-exchanger laboratory rubric' : (isCadPrintingChallenge ? 'CAD and prototype performance rubric' : (isEthicsCaseStudy ? 'Ethical reasoning and professionalism rubric' : 'Graduate attribute rubric')))));
  rubricDescription.textContent = isEthicalDilemmaEssay
    ? 'Assess case framing, evidence, stakeholder and duty analysis, ethical reasoning, counterargument, defensible action, structure, and citation.'
    : isSoftwarePracticalExam
    ? 'Assess file management, model quality, design intent, engineering decisions, verification, outputs, explanation, and professional practice.'
    : isConceptTestQuiz
    ? 'Review alignment, conceptual demand, distractor quality, accessibility, feedback, and the defensibility of conclusions drawn from results.'
    : isHeatExchangerLab
      ? 'Assess preparation and safety, data quality, engineering analysis, uncertainty, interpretation, and recommendations.'
      : isCadPrintingChallenge
        ? 'Assess requirements, CAD model quality, design for additive manufacturing, prototype testing, iteration, and technical communication.'
      : isEthicsCaseStudy
        ? 'Assess evidence use, stakeholder analysis, professional duties, ethical reasoning, option evaluation, decision quality, and accountable action.'
      : 'A four-level rubric for technical quality, process, evidence, and reflection.';
  labChecklistCard.hidden = !isHeatExchangerLab;
  conceptQuestionSetCard.hidden = !isConceptTestQuiz;
  cadBuildLogCard.hidden = !isCadPrintingChallenge;
  softwareExamPackCard.hidden = !isSoftwarePracticalExam;
  ethicsDecisionRecordCard.hidden = !isEthicsCaseStudy;
  ethicsEssayMapCard.hidden = !isEthicalDilemmaEssay;
  plannerButtonLabel.textContent = 'Word (.doc)';

  if (isAssessment) {
    setStep(1, 'Define the evidence target', 'Identify the observable performance and graduate attribute indicator this method should reveal.');
    setStep(2, 'Design the task and conditions', 'Set the prompt, permitted resources, timing, authenticity, and accessibility requirements.');
    setStep(3, 'Score, feedback, and improve', 'Apply explicit criteria, give actionable feedback, and record what the evidence suggests for course improvement.');
  } else {
    setStep(1, 'Frame the engineering context', 'Introduce the authentic constraint, stakeholder need, and expected graduate attribute.');
    setStep(2, 'Guide active application', 'Have students make, test, analyze, or defend an engineering decision using course concepts.');
    setStep(3, 'Capture evidence and reflection', 'Collect an artifact and ask students to connect their process to professional practice.');
  }
}

function renderCaseCards(cases) {
  currentCases = cases;
  caseStudyList.innerHTML = cases.map((caseStudy, index) => `
    <button class="case-study-card" type="button" data-case-index="${index}">
      <span class="case-index">${currentResourceType === 'assessment' ? 'EXAMPLE' : 'CASE'} ${String(index + 1).padStart(2, '0')}</span>
      <small>${caseStudy.sector}</small>
      <h4>${caseStudy.title}</h4>
      <p>${caseStudy.summary}</p>
    </button>
  `).join('');
  caseStudyList.querySelectorAll('.case-study-card').forEach(button => {
    button.addEventListener('click', () => openCaseStudy(Number(button.dataset.caseIndex)));
  });
}

function renderActivityResources(activityId) {
  currentItemId = activityId;
  currentResourceType = 'activity';
  currentCategoryId = categoryForItem(activityId, 'learning', 'activity');
  const category = CATEGORY_RESOURCE_DATA[currentCategoryId];
  const activityTitle = document.getElementById(activityId).textContent.trim();
  configureWorkspace('activity');

  popupActivity.textContent = activityTitle;
  popupAttributeCode.textContent = `GA ${String(currentCategoryId).padStart(2, '0')}`;
  popupAttributeName.textContent = category.name;
  renderPopupPLOs(activityId, "activity");
  activityObjective.textContent = `Use ${activityTitle.toLowerCase()} to help students apply course knowledge and produce observable evidence of ${category.name.toLowerCase()}.`;
  recommendedFormat.textContent = 'Small teams';
  suggestedDuration.textContent = '1–2 sessions';
  evidenceType.textContent = 'Applied work';
  alignedEvidenceTitle.textContent = 'Aligned assessment evidence';
  const bannerSource = ACTIVITY_BANNERS[activityId] || '';
  popupBanner.src = bannerSource;
  popupBanner.style.display = bannerSource ? 'block' : 'none';
  alignedAssessments.innerHTML = CATEGORY_DATA[currentCategoryId].assessment
    .map(id => `<span>${document.getElementById(`assessment-${id}`).textContent.trim()}</span>`).join('');
  renderCaseCards(category.cases);

  const externalResource = ACTIVITY_DOWNLOADS[activityId];
  externalTemplateCard.hidden = !externalResource;
  if (externalResource) {
    externalTemplateTitle.textContent = externalResource.text;
    popupTemplateLink.href = externalResource.url;
  }
  showResource('overview');
}

//
function renderAssessmentResources(assessmentId) {
  currentItemId = assessmentId;
  currentResourceType = 'assessment';
  currentCategoryId = categoryForItem(assessmentId, 'assessment', 'assessment');
  const category = CATEGORY_RESOURCE_DATA[currentCategoryId];
  const assessmentNumber = Number(assessmentId.replace('assessment-', ''));
  const assessmentTitle = document.getElementById(assessmentId).textContent.trim();
  const profile = assessmentProfile(assessmentTitle);
  configureWorkspace('assessment');

  popupActivity.textContent = assessmentTitle;
  popupAttributeCode.textContent = `GA ${String(currentCategoryId).padStart(2, '0')}`;
  popupAttributeName.textContent = category.name;
  renderPopupPLOs(assessmentId, "assessment");
  activityObjective.textContent = ASSESSMENT_DESCRIPTIONS[assessmentNumber];
  recommendedFormat.textContent = profile.format;
  suggestedDuration.textContent = profile.duration;
  evidenceType.textContent = profile.evidence;
  alignedEvidenceTitle.textContent = 'Aligned experiential learning activities';


  
// Get the customized background image assigned to this assessment.
// Each assessment has its own image in the ASSESSMENT_BANNERS list.
const bannerSource = ASSESSMENT_BANNERS[assessmentId] || '';

// Display the selected image in the pop-up header.
popupBanner.src = bannerSource;
popupBanner.style.display = bannerSource ? 'block' : 'none';



  alignedAssessments.innerHTML = CATEGORY_DATA[currentCategoryId].learning
    .map(id => `<span>${document.getElementById(`activity-${id}`).textContent.trim()}</span>`).join('');
  renderCaseCards(ASSESSMENT_APPLICATION_EXAMPLES[assessmentId] || buildAssessmentExamples(assessmentTitle, currentCategoryId));
  externalTemplateCard.hidden = true;
  showResource('overview');
}

function openCaseStudy(index) {
  const caseStudy = currentCases[index];
  caseStudySector.textContent = caseStudy.sector;
  caseStudyTitle.textContent = caseStudy.title;
  caseStudySummary.textContent = caseStudy.summary;
  caseStudyContext.textContent = caseStudy.context;
  caseStudyChallenge.textContent = caseStudy.challenge;
  caseStudyApproach.textContent = caseStudy.approach;
  caseStudyEvidence.innerHTML = caseStudy.evidence.map(item => `<li>${item}</li>`).join('');
  caseStudyPrompts.innerHTML = caseStudy.prompts.map(item => `<li>${item}</li>`).join('');

  const imageSource = currentResourceType === 'activity' && index === 0 ? (ACTIVITY_IMAGES[currentItemId] || '') : '';
  popupImage.src = imageSource;
  popupImage.alt = imageSource ? `${caseStudy.title} case study visual` : '';
  caseStudyFigure.hidden = !imageSource;
  if (imageSource) {
    const activityNumber = Number(currentItemId.replace('activity-', ''));
    figureReference.textContent = `GA ${String(currentCategoryId).padStart(2, '0')} · FIG. ${String(activityNumber).padStart(2, '0')}`;
    figureCaption.textContent = `${caseStudy.title} — staged experiential learning sequence`;
  }
  document.getElementById('resource-cases').classList.add('reading');
  caseStudyList.hidden = true;
  caseStudyReader.hidden = false;
  document.querySelector('.resource-main').scrollTop = 0;
  backToCases.focus();
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[character]));
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function toPdfText(value) {
  return String(value)
    .replace(/[–—]/g, '-')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[^\x20-\x7e]/g, '')
    .replace(/([\\()])/g, '\\$1');
}

function wrapPdfText(value, maxCharacters = 88) {
  const words = String(value).split(/\s+/);
  const lines = [];
  let line = '';
  words.forEach(word => {
    if (!line || `${line} ${word}`.length <= maxCharacters) {
      line = line ? `${line} ${word}` : word;
    } else {
      lines.push(line);
      line = word;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function createFillablePdf(template) {
  const objects = [];
  const reserveObject = () => {
    objects.push('');
    return objects.length;
  };
  const setObject = (reference, value) => {
    objects[reference - 1] = value;
  };

  const catalogRef = reserveObject();
  const pagesRef = reserveObject();
  const formRef = reserveObject();
  const regularFontRef = reserveObject();
  const boldFontRef = reserveObject();
  const pages = [];
  const fields = [];
  let page;
  let y;

  const drawText = (text, x, baseline, size = 10, bold = false, color = '0.08 0.14 0.23') => {
    page.commands.push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${color} rg ${x} ${baseline} Td (${toPdfText(text)}) Tj ET`);
  };

  const addPage = () => {
    page = {pageRef: reserveObject(), contentRef: reserveObject(), commands: [], fieldIndexes: []};
    pages.push(page);
    y = 742;
    drawText(template.title, 48, y, 20, true, '0.04 0.17 0.29');
    y -= 24;
    drawText(template.subtitle, 48, y, 11, false, '0.09 0.41 0.88');
    y -= 30;
  };

  const addField = (name, x, fieldY, width, height, value = '', multiline = false) => {
    const fieldIndex = fields.length;
    fields.push({
      name: `${name}-${fieldIndex + 1}`,
      pageIndex: pages.length - 1,
      rect: [x, fieldY, x + width, fieldY + height],
      value,
      multiline
    });
    page.fieldIndexes.push(fieldIndex);
  };

  const ensureSpace = needed => {
    if (y - needed < 48) addPage();
  };

  addPage();
  template.metadata.forEach((item, index) => {
    ensureSpace(32);
    drawText(item.label, 48, y + 4, 9, true);
    addField(`metadata-${index + 1}`, 180, y - 4, 384, 22, item.value || '');
    y -= 32;
  });
  y -= 8;

  template.sections.forEach((section, index) => {
    const promptLines = wrapPdfText(section.prompt || '');
    const promptHeight = promptLines.length * 13;
    const fieldHeight = section.height || 72;
    ensureSpace(34 + promptHeight + fieldHeight);
    drawText(`${index + 1}. ${section.heading}`, 48, y, 12, true, '0.04 0.17 0.29');
    y -= 18;
    promptLines.forEach(line => {
      drawText(line, 48, y, 9, false, '0.25 0.32 0.40');
      y -= 13;
    });
    if (promptLines.length) y -= 4;
    addField(`section-${index + 1}`, 48, y - fieldHeight, 516, fieldHeight, '', true);
    y -= fieldHeight + 22;
  });

  const fieldRefs = fields.map(() => reserveObject());
  setObject(regularFontRef, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  setObject(boldFontRef, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  setObject(catalogRef, `<< /Type /Catalog /Pages ${pagesRef} 0 R /AcroForm ${formRef} 0 R >>`);
  setObject(pagesRef, `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map(item => `${item.pageRef} 0 R`).join(' ')}] >>`);
  setObject(formRef, `<< /Fields [${fieldRefs.map(reference => `${reference} 0 R`).join(' ')}] /NeedAppearances true /DA (/Helv 10 Tf 0 g) /DR << /Font << /Helv ${regularFontRef} 0 R >> >> >>`);

  fields.forEach((field, index) => {
    const [x1, y1, x2, y2] = field.rect;
    setObject(fieldRefs[index], `<< /Type /Annot /Subtype /Widget /FT /Tx /T (${toPdfText(field.name)}) /Rect [${x1} ${y1} ${x2} ${y2}] /P ${pages[field.pageIndex].pageRef} 0 R /V (${toPdfText(field.value)}) /DA (/Helv 10 Tf 0.08 0.14 0.23 rg) /F 4 /Ff ${field.multiline ? 4096 : 0} /MK << /BC [0.55 0.66 0.76] /BG [1 1 1] >> /BS << /W 1 /S /S >> >>`);
  });

  pages.forEach(item => {
    const stream = item.commands.join('\n');
    setObject(item.contentRef, `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    setObject(item.pageRef, `<< /Type /Page /Parent ${pagesRef} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${regularFontRef} 0 R /F2 ${boldFontRef} 0 R >> >> /Contents ${item.contentRef} 0 R /Annots [${item.fieldIndexes.map(index => `${fieldRefs[index]} 0 R`).join(' ')}] >>`);
  });

  let pdf = '%PDF-1.7\n%\xE2\xE3\xCF\xD3\n';
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets[index + 1] = pdf.length;
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach(offset => {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogRef} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([Uint8Array.from(pdf, character => character.charCodeAt(0) & 255)], {type: 'application/pdf'});
}

function downloadTemplate(type, format) {
  const itemTitle = document.getElementById(currentItemId).textContent.trim();
  const category = CATEGORY_RESOURCE_DATA[currentCategoryId];
  const isAssessment = currentResourceType === 'assessment';
  const isHeatExchangerLab = !isAssessment && currentItemId === 'activity-1';
  const isCadPrintingChallenge = !isAssessment && currentItemId === 'activity-5';
  const isEthicsCaseStudy = !isAssessment && currentItemId === 'activity-12';
  const isConceptTestQuiz = isAssessment && currentItemId === 'assessment-1';
  const isSoftwarePracticalExam = isAssessment && currentItemId === 'assessment-2';
  const isEthicalDilemmaEssay = isAssessment && currentItemId === 'assessment-12';
  const relatedItems = CATEGORY_DATA[currentCategoryId][isAssessment ? 'learning' : 'assessment']
    .map(id => document.getElementById(`${isAssessment ? 'activity' : 'assessment'}-${id}`).textContent.trim());
  const safeTitle = escapeHtml(itemTitle);
  const safeCategory = escapeHtml(category.name);
  const slug = itemTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 55);

  const activityPlannerBody = `
    <h1>Faculty Activity Planning Worksheet</h1><p class="subtitle">${safeTitle}</p>
    <table class="meta"><tr><th>Graduate attribute</th><td>GA ${String(currentCategoryId).padStart(2, '0')} — ${safeCategory}</td></tr><tr><th>Course / term</th><td></td></tr><tr><th>Instructor</th><td></td></tr></table>
    <h2>1. Learning intention</h2><p>What should students know or be able to demonstrate after this activity?</p><div class="writing"></div>
    <h2>2. Engineering context and constraints</h2><p>Describe the authentic problem, stakeholders, constraints, and resources.</p><div class="writing tall"></div>
    <h2>3. Student workflow</h2><table><tr><th>Phase</th><th>Student task</th><th>Faculty support</th><th>Time</th></tr><tr><td>Prepare</td><td></td><td></td><td></td></tr><tr><td>Apply</td><td></td><td></td><td></td></tr><tr><td>Reflect</td><td></td><td></td><td></td></tr></table>
    <h2>4. Evidence collection</h2><p>Suggested aligned methods: ${relatedItems.map(escapeHtml).join('; ')}.</p><div class="writing"></div>
    <h2>5. Inclusion, safety, and accessibility</h2><div class="writing"></div><h2>6. Post-activity reflection</h2><div class="writing tall"></div>`;

  const assessmentPlannerBody = `
    <h1>Assessment Method Design Worksheet</h1><p class="subtitle">${safeTitle}</p>
    <table class="meta"><tr><th>Graduate attribute</th><td>GA ${String(currentCategoryId).padStart(2, '0')} — ${safeCategory}</td></tr><tr><th>Course / term</th><td></td></tr><tr><th>Evaluator</th><td></td></tr></table>
    <h2>1. Evidence target</h2><p>What observable knowledge, skill, or professional judgement should this assessment reveal?</p><div class="writing tall"></div>
    <h2>2. Assessment description</h2><p>${escapeHtml(ASSESSMENT_DESCRIPTIONS[Number(currentItemId.replace('assessment-', ''))])}</p>
    <h2>3. Task, conditions, and instructions</h2><table><tr><th>Prompt / task</th><td></td></tr><tr><th>Time and resources</th><td></td></tr><tr><th>Individual / team conditions</th><td></td></tr><tr><th>Submission format</th><td></td></tr></table>
    <h2>4. Criteria and scoring</h2><p>Define the criteria, performance levels, weighting, and minimum acceptable achievement.</p><div class="writing tall"></div>
    <h2>5. Feedback plan</h2><p>When and how will students receive feedback, and what will they do with it?</p><div class="writing"></div>
    <h2>6. Validity, fairness, and accessibility check</h2><div class="writing tall"></div>
    <h2>7. Evidence management</h2><p>Aligned learning contexts: ${relatedItems.map(escapeHtml).join('; ')}.</p><div class="writing"></div>`;

  const rubricBody = `
    <h1>Graduate Attribute Assessment Rubric</h1><p class="subtitle">${safeTitle}</p>
    <table class="meta"><tr><th>Graduate attribute</th><td>GA ${String(currentCategoryId).padStart(2, '0')} — ${safeCategory}</td></tr><tr><th>Student / team</th><td></td></tr><tr><th>Evaluator</th><td></td></tr></table>
    <table class="rubric"><tr><th>Criterion</th><th>Beginning</th><th>Developing</th><th>Proficient</th><th>Advanced</th></tr><tr><th>Engineering knowledge</th><td>Uses concepts inaccurately or without justification.</td><td>Applies relevant concepts with gaps.</td><td>Applies appropriate concepts accurately.</td><td>Integrates concepts insightfully across the problem.</td></tr><tr><th>Process and decisions</th><td>Process is unclear or unsupported.</td><td>Documents a partial process with limited rationale.</td><td>Uses a systematic process and explains decisions.</td><td>Adapts the process thoughtfully as evidence changes.</td></tr><tr><th>Quality of evidence</th><td>Claims lack relevant evidence.</td><td>Evidence is present but incomplete.</td><td>Evidence is relevant, sufficient, and traceable.</td><td>Evidence is critically evaluated for quality and limits.</td></tr><tr><th>Reflection and transfer</th><td>Reflection is descriptive only.</td><td>Identifies lessons with limited application.</td><td>Connects lessons to future engineering practice.</td><td>Defines specific, evidence-based improvements.</td></tr></table>
    <h2>Evaluator feedback</h2><div class="writing tall"></div><h2>Next step for learning</h2><div class="writing"></div>`;

  const heatExchangerWorksheetBody = `
    <h1>Double-Pipe Heat-Exchanger Laboratory Worksheet</h1><p class="subtitle">Thermodynamics and fluid mechanics · Undergraduate laboratory</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Team members</th><td></td></tr><tr><th>Date / apparatus ID</th><td></td></tr><tr><th>Instructor / technician</th><td></td></tr></table>
    <h2>1. Learning outcomes</h2><p>By completing this laboratory, students should be able to apply steady-flow energy balances, calculate heat-transfer rate and exchanger effectiveness, evaluate experimental uncertainty, and justify an operating or design improvement.</p>
    <h2>2. Pre-lab preparation and safety</h2><table><tr><th>Check</th><th>Verification / notes</th></tr><tr><td>Reviewed apparatus diagram and institutional laboratory procedure</td><td></td></tr><tr><td>Required PPE worn; hot-surface, water, electrical, and pressure hazards identified</td><td></td></tr><tr><td>Maximum temperature, pressure, and flow limits confirmed</td><td></td></tr><tr><td>Emergency shutdown, spill response, and safe shutdown procedure understood</td><td></td></tr></table>
    <h2>3. Equipment and instrumentation</h2><table><tr><th>Instrument / sensor</th><th>ID or range</th><th>Resolution / uncertainty</th><th>Check completed</th></tr><tr><td>Hot-side flow meter</td><td></td><td></td><td></td></tr><tr><td>Cold-side flow meter</td><td></td><td></td><td></td></tr><tr><td>Temperature sensors</td><td></td><td></td><td></td></tr><tr><td>Heat-exchanger apparatus</td><td></td><td></td><td></td></tr></table>
    <h2>4. Operating data</h2><table><tr><th>Run</th><th>Hot flow rate</th><th>Cold flow rate</th><th>T hot,in</th><th>T hot,out</th><th>T cold,in</th><th>T cold,out</th><th>Steady state / notes</th></tr><tr><td>1</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>2</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>3</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>4</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>5. Engineering analysis</h2><table><tr><th>Run</th><th>Q hot</th><th>Q cold</th><th>Energy imbalance</th><th>Q average</th><th>Effectiveness</th><th>Reynolds number / regime</th></tr><tr><td>1</td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>2</td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>3</td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>4</td><td></td><td></td><td></td><td></td><td></td><td></td></tr></table>
    <p>State equations, units, fluid properties, assumptions, and one sample calculation.</p><div class="writing tall"></div>
    <h2>6. Uncertainty and data quality</h2><p>Estimate uncertainty in the calculated heat-transfer rate and effectiveness. Identify the measurement or assumption that contributes most to uncertainty.</p><div class="writing tall"></div>
    <h2>7. Interpretation</h2><p>Compare the hot- and cold-side heat-transfer rates and theoretical predictions. Explain trends with flow rate, possible heat loss, sensor limitations, and whether steady state was achieved.</p><div class="writing tall"></div>
    <h2>8. Proposed improvement</h2><p>Recommend one operating or design change. Support it with evidence and identify a likely trade-off involving pressure drop, pumping demand, cost, safety, or controllability.</p><div class="writing tall"></div>
    <h2>9. Shutdown and completion</h2><table><tr><th>Check</th><th>Initials / notes</th></tr><tr><td>Heater isolated and system cooled according to procedure</td><td></td></tr><tr><td>Flow stopped, apparatus depressurized if applicable, and leaks checked</td><td></td></tr><tr><td>Workspace restored and data files saved with traceable names</td><td></td></tr></table>`;

  const heatExchangerRubricBody = `
    <h1>Heat-Exchanger Laboratory Performance Rubric</h1><p class="subtitle">Thermodynamics and fluid mechanics · Undergraduate laboratory</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Student / team</th><td></td></tr><tr><th>Evaluator</th><td></td></tr><tr><th>Date</th><td></td></tr></table>
    <table class="rubric"><tr><th>Criterion</th><th>Beginning</th><th>Developing</th><th>Proficient</th><th>Advanced</th></tr>
    <tr><th>Preparation and safety</th><td>Needs repeated direction; misses critical checks or limits.</td><td>Completes basic checks with prompting.</td><td>Works safely and independently within the procedure and operating limits.</td><td>Anticipates hazards, verifies controls, and supports team readiness.</td></tr>
    <tr><th>Experimental method</th><td>Setup or procedure prevents reliable measurement.</td><td>Follows the method with gaps in control or documentation.</td><td>Establishes steady conditions and documents a repeatable method.</td><td>Adapts the method thoughtfully while preserving validity and traceability.</td></tr>
    <tr><th>Data quality</th><td>Data are incomplete, inconsistent, or lack units.</td><td>Most data are present but checks and metadata are limited.</td><td>Data are complete, organized, unit-consistent, and checked for plausibility.</td><td>Uses repeat measurements and quality checks to identify anomalies.</td></tr>
    <tr><th>Engineering analysis</th><td>Energy balances or effectiveness calculations are incorrect or unsupported.</td><td>Applies relevant equations with some conceptual or unit errors.</td><td>Correctly applies energy balances, properties, and effectiveness calculations.</td><td>Integrates thermal and fluid reasoning to explain system behaviour.</td></tr>
    <tr><th>Uncertainty and limitations</th><td>Ignores uncertainty and experimental limitations.</td><td>Lists possible errors without estimating their influence.</td><td>Quantifies key uncertainty and connects it to result confidence.</td><td>Prioritizes uncertainty sources and proposes a defensible validation step.</td></tr>
    <tr><th>Interpretation and recommendation</th><td>Conclusions are unsupported or disconnected from results.</td><td>Identifies trends with limited evidence or trade-off analysis.</td><td>Uses evidence to explain trends and justify a feasible improvement.</td><td>Evaluates competing improvements and clearly communicates engineering trade-offs.</td></tr></table>
    <h2>Evaluator feedback</h2><div class="writing tall"></div><h2>Required next step</h2><div class="writing"></div>`;

  const heatExchangerChecklistBody = `
    <h1>Heat-Exchanger Laboratory Setup and Safety Checklist</h1><p class="subtitle">Instructor / technician readiness record</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Laboratory / apparatus ID</th><td></td></tr><tr><th>Date / time</th><td></td></tr><tr><th>Responsible person</th><td></td></tr></table>
    <p><strong>Use with the institution's approved laboratory procedure and risk assessment. This checklist does not replace local safety requirements.</strong></p>
    <h2>1. Before students arrive</h2><table><tr><th>Readiness check</th><th>Status / initials / notes</th></tr><tr><td>Current operating procedure and risk assessment are available</td><td></td></tr><tr><td>Hot-water reservoir, cold-water supply, drains, hoses, clamps, and couplings inspected</td><td></td></tr><tr><td>Temperature sensors and flow meters connected, identified, and checked</td><td></td></tr><tr><td>Maximum operating limits and instructor-set limits recorded</td><td></td></tr><tr><td>Emergency stop, electrical isolation, spill controls, and first-aid route verified</td><td></td></tr><tr><td>Required PPE and accessibility accommodations confirmed</td><td></td></tr></table>
    <h2>2. Team startup authorization</h2><table><tr><th>Student check</th><th>Status / initials / notes</th></tr><tr><td>Team can identify hot surfaces, water, electrical, pressure, and slip hazards</td><td></td></tr><tr><td>Valve positions and intended flow path checked before starting pumps</td><td></td></tr><tr><td>Reservoir levels and leak-free connections confirmed</td><td></td></tr><tr><td>Data sheet, units, run plan, and steady-state criterion reviewed</td><td></td></tr><tr><td>Instructor or technician authorizes operation</td><td></td></tr></table>
    <h2>3. During operation</h2><table><tr><th>Monitoring check</th><th>Status / initials / notes</th></tr><tr><td>Temperatures, flow rates, pressure if applicable, and leaks monitored</td><td></td></tr><tr><td>Operating limits maintained; changes made gradually and communicated</td><td></td></tr><tr><td>Steady-state criterion met before each recorded run</td><td></td></tr><tr><td>Abnormal condition, intervention, or excluded data documented</td><td></td></tr></table>
    <h2>4. Shutdown and closeout</h2><table><tr><th>Closeout check</th><th>Status / initials / notes</th></tr><tr><td>Heater isolated and system cooled according to procedure</td><td></td></tr><tr><td>Pumps stopped, valves returned to safe positions, and stored energy released if applicable</td><td></td></tr><tr><td>Leaks, damage, or maintenance needs reported and tagged</td><td></td></tr><tr><td>Workspace dry and orderly; data files stored and backed up</td><td></td></tr></table>
    <h2>Deviations, incidents, or follow-up actions</h2><div class="writing tall"></div>`;

  const conceptTestDesignBody = `
    <h1>Concept-Test and Quiz Design Worksheet</h1><p class="subtitle">Knowledge base for engineering · Heat-exchanger case study</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Instructor</th><td></td></tr><tr><th>Administration point</th><td>Pre-lab / during lab / post-lab / other:</td></tr><tr><th>Time and response method</th><td></td></tr></table>
    <h2>1. Assessment purpose and instructional decision</h2><p>What should the quiz reveal, and what will you do differently if students have not yet demonstrated the concept?</p><div class="writing tall"></div>
    <h2>2. Concept and misconception map</h2><table><tr><th>Target concept</th><th>Observable evidence</th><th>Likely misconception</th><th>Planned feedback or action</th></tr><tr><td>Steady-flow energy balance</td><td></td><td></td><td></td></tr><tr><td>Heat-transfer rate and properties</td><td></td><td></td><td></td></tr><tr><td>Flow rate, regime, and exchanger response</td><td></td><td></td><td></td></tr><tr><td>Effectiveness and maximum possible transfer</td><td></td><td></td><td></td></tr><tr><td>Uncertainty and energy imbalance</td><td></td><td></td><td></td></tr></table>
    <h2>3. Item blueprint</h2><table><tr><th>Item</th><th>Concept / outcome</th><th>Format</th><th>Reasoning demand</th><th>Misconception targeted</th><th>Points</th></tr><tr><td>1</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>2</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>3</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>4</td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>5</td><td></td><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>4. Diagnostic item drafting</h2><p>For each item, record the scenario or data, stem, response options, correct answer, rationale, misconception represented by each distractor, and feedback.</p><table><tr><th>Item element</th><th>Draft</th></tr><tr><td>Scenario / data</td><td></td></tr><tr><td>Stem</td><td></td></tr><tr><td>Options and correct answer</td><td></td></tr><tr><td>Distractor diagnoses</td><td></td></tr><tr><td>Feedback / follow-up</td><td></td></tr></table>
    <h2>5. Administration and accessibility</h2><p>Define timing, individual or peer-instruction sequence, confidence rating, permitted resources, units and notation, language load, alternative response method, and accommodations.</p><div class="writing tall"></div>
    <h2>6. Evidence-use plan</h2><table><tr><th>Response pattern / threshold</th><th>Interpretation</th><th>Immediate action</th><th>Recorded course or lab improvement</th></tr><tr><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td></tr></table>
    <h2>7. Post-administration review</h2><p>Review item difficulty, discrimination if available, distractor selection, omitted responses, confidence alignment, unexpected interpretations, and revisions required before reuse.</p><div class="writing tall"></div>`;

  const conceptTestRubricBody = `
    <h1>Concept-Test Evidence Review Rubric</h1><p class="subtitle">Concept tests and quizzes · Knowledge base for engineering</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Quiz / version</th><td></td></tr><tr><th>Reviewer</th><td></td></tr><tr><th>Date</th><td></td></tr></table>
    <table class="rubric"><tr><th>Criterion</th><th>Beginning</th><th>Developing</th><th>Proficient</th><th>Advanced</th></tr>
    <tr><th>Outcome alignment</th><td>Items are disconnected from stated concepts or decisions.</td><td>Some items align, but coverage or purpose is unclear.</td><td>Each item maps to a concept, observable evidence, and instructional decision.</td><td>Blueprint balances prerequisite knowledge, transfer, and decision usefulness.</td></tr>
    <tr><th>Conceptual demand</th><td>Items mainly test recall or arithmetic.</td><td>Some reasoning is required, but cues or computation dominate.</td><td>Items elicit prediction, interpretation, comparison, or explanation.</td><td>Items reveal how students connect thermal-fluid concepts across conditions.</td></tr>
    <tr><th>Distractor quality</th><td>Distractors are implausible, ambiguous, or unrelated.</td><td>Some distractors are plausible but not diagnostic.</td><td>Distractors represent documented misconceptions and have one defensible key.</td><td>Response patterns support targeted feedback and misconception analysis.</td></tr>
    <tr><th>Clarity and accessibility</th><td>Wording, notation, or format creates avoidable barriers.</td><td>Meaning is generally clear but language or visuals need revision.</td><td>Items are concise, unit-consistent, accessible, and free of irrelevant complexity.</td><td>Multiple response pathways preserve the same construct without lowering demand.</td></tr>
    <tr><th>Feedback and use</th><td>Scores are reported without actionable feedback.</td><td>Generic feedback is provided after completion.</td><td>Feedback addresses reasoning and results trigger a defined teaching action.</td><td>Students revise thinking and aggregate evidence informs course or laboratory improvement.</td></tr>
    <tr><th>Evidence quality</th><td>Conclusions exceed what the item set can support.</td><td>Results are summarized with limited item review.</td><td>Claims consider item performance, limitations, and alignment.</td><td>Evidence is triangulated with reasoning, confidence, or laboratory work and reviewed over time.</td></tr></table>
    <h2>Reviewer feedback</h2><div class="writing tall"></div><h2>Revision priorities before reuse</h2><div class="writing"></div>`;

  const conceptQuestionSetBody = `
    <h1>Heat-Exchanger Concept Question Set</h1><p class="subtitle">Instructor-ready diagnostic items with answer and misconception notes</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Administration point</th><td>Recommended: pre-lab items 1–3; post-lab items 4–5</td></tr><tr><th>Response method</th><td>Individual vote, confidence rating, brief peer discussion, revote</td></tr></table>
    <h2>Item 1 · Steady-state energy balance</h2><p>For an insulated heat exchanger operating at steady state with no work interaction, which statement is most defensible?</p><ol type="A"><li>The hot-stream heat loss and cold-stream heat gain should be approximately equal in magnitude.</li><li>The two outlet temperatures must be equal.</li><li>The stream with the larger flow rate must transfer more total energy.</li><li>Heat-transfer rate is independent of mass flow rate.</li></ol><p><strong>Key: A.</strong> B confuses equilibrium with heat exchange; C ignores temperature change and heat capacity; D ignores the energy-rate relation.</p>
    <h2>Item 2 · Required measurements</h2><p>Which minimum set is needed to estimate the hot-side heat-transfer rate when water properties are known?</p><ol type="A"><li>Hot-side inlet and outlet temperatures only</li><li>Hot-side mass flow rate and inlet and outlet temperatures</li><li>Both outlet temperatures and exchanger area</li><li>Cold-side flow rate and hot-side inlet temperature</li></ol><p><strong>Key: B.</strong> The calculation requires mass flow rate, specific heat, and the hot-side temperature change.</p>
    <h2>Item 3 · Energy imbalance</h2><p>Measured |Q hot| is consistently larger than Q cold. What is the best first interpretation?</p><ol type="A"><li>The first law does not apply to laboratory equipment.</li><li>The exchanger creates energy internally.</li><li>Heat exchange with the surroundings and measurement uncertainty should be investigated.</li><li>The cold-water specific heat must be zero.</li></ol><p><strong>Key: C.</strong> The distractors expose violations of conservation or misuse of material properties.</p>
    <h2>Item 4 · Flow-rate trend</h2><p>The cold-side mass flow rate increases while inlet temperatures and the hot-side condition remain similar. Which observation can be physically reasonable?</p><ol type="A"><li>The cold-stream temperature rise decreases while its heat-transfer rate stays similar or increases.</li><li>The cold outlet temperature must exceed the hot inlet temperature.</li><li>Pressure drop must decrease as flow rate increases.</li><li>Effectiveness must always equal one.</li></ol><p><strong>Key: A.</strong> A larger heat-capacity rate can produce a smaller temperature rise even when heat-transfer rate does not decrease.</p>
    <h2>Item 5 · Improvement and trade-off</h2><p>Which proposal most clearly states both a plausible improvement and an engineering trade-off?</p><ol type="A"><li>Increase flow indefinitely because higher flow has no disadvantages.</li><li>Reduce fouling or increase turbulence to improve transfer, while evaluating pressure drop and pumping demand.</li><li>Remove insulation so more heat reaches the cold stream.</li><li>Ignore sensor uncertainty and select the largest calculated value.</li></ol><p><strong>Key: B.</strong> It links a heat-transfer mechanism to a relevant fluid-system cost.</p>
    <h2>Response review</h2><table><tr><th>Item</th><th>% correct</th><th>Most selected distractor</th><th>Confidence pattern</th><th>Teaching response / item revision</th></tr><tr><td>1</td><td></td><td></td><td></td><td></td></tr><tr><td>2</td><td></td><td></td><td></td><td></td></tr><tr><td>3</td><td></td><td></td><td></td><td></td></tr><tr><td>4</td><td></td><td></td><td></td><td></td></tr><tr><td>5</td><td></td><td></td><td></td><td></td></tr></table>`;

  const cadDesignWorkbookBody = `
    <h1>CAD and Additive Design Challenge Workbook</h1><p class="subtitle">3D printing and CAD-based design challenges</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Team members</th><td></td></tr><tr><th>Project / client</th><td></td></tr><tr><th>Model version</th><td></td></tr></table>
    <h2>1. Need, user, and design challenge</h2><p>Describe the user or stakeholder, use environment, unmet need, and the specific decision or function the prototype must support.</p><div class="writing tall"></div>
    <h2>2. Requirements and constraints</h2><table><tr><th>ID</th><th>Requirement / constraint</th><th>Measure and target</th><th>Verification method</th><th>Source / rationale</th></tr><tr><td>R1</td><td></td><td></td><td></td><td></td></tr><tr><td>R2</td><td></td><td></td><td></td><td></td></tr><tr><td>R3</td><td></td><td></td><td></td><td></td></tr><tr><td>R4</td><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>3. Concept generation and selection</h2><table><tr><th>Concept</th><th>Working principle</th><th>Advantages</th><th>Risks / limitations</th><th>Decision score</th></tr><tr><td>A</td><td></td><td></td><td></td><td></td></tr><tr><td>B</td><td></td><td></td><td></td><td></td></tr><tr><td>C</td><td></td><td></td><td></td><td></td></tr></table><p>Document selection criteria, weighting, evidence, and why the chosen concept best meets the need.</p><div class="writing"></div>
    <h2>4. CAD design intent</h2><table><tr><th>Model feature / parameter</th><th>Design intent</th><th>Critical dimension or tolerance</th><th>Relationship / constraint</th><th>Revision note</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>5. Design for additive manufacturing</h2><table><tr><th>Decision</th><th>Selection</th><th>Engineering rationale</th></tr><tr><td>Process and machine</td><td></td><td></td></tr><tr><td>Material</td><td></td><td></td></tr><tr><td>Build orientation</td><td></td><td></td></tr><tr><td>Supports / overhang strategy</td><td></td><td></td></tr><tr><td>Wall thickness / infill</td><td></td><td></td></tr><tr><td>Clearance, tolerance, and post-processing</td><td></td><td></td></tr></table>
    <h2>6. Analysis and risk check</h2><p>Record expected loads, failure modes, safety factors or simplified analysis, material assumptions, interface risks, and any simulation or hand calculation used to justify the design.</p><div class="writing tall"></div>
    <h2>7. Prototype verification plan</h2><table><tr><th>Requirement</th><th>Test method</th><th>Acceptance criterion</th><th>Result</th><th>Pass / revise</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>8. Evidence-based iteration</h2><table><tr><th>Observed issue or feedback</th><th>Evidence</th><th>Root cause</th><th>CAD / process change</th><th>Expected effect</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>9. Final design release</h2><p>List submitted CAD files, drawings, STL/3MF files, slicer profile, build log, test evidence, version history, and known limitations.</p><div class="writing"></div>`;

  const cadPrototypeRubricBody = `
    <h1>CAD and Prototype Performance Rubric</h1><p class="subtitle">3D printing and CAD-based design challenges</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Student / team</th><td></td></tr><tr><th>Project / version</th><td></td></tr><tr><th>Evaluator</th><td></td></tr></table>
    <table class="rubric"><tr><th>Criterion</th><th>Beginning</th><th>Developing</th><th>Proficient</th><th>Advanced</th></tr>
    <tr><th>Need and requirements</th><td>Need is unclear and requirements are not measurable.</td><td>Identifies basic requirements with limited rationale or verification.</td><td>Translates stakeholder needs into measurable, traceable requirements.</td><td>Prioritizes competing requirements and validates them with stakeholder evidence.</td></tr>
    <tr><th>CAD model and design intent</th><td>Model is incomplete, fragile, or lacks meaningful constraints.</td><td>Geometry is usable but intent, parameters, or version control are inconsistent.</td><td>Model is fully constrained, parameterized, organized, and communicates design intent.</td><td>Model supports robust configuration, reuse, and controlled change across interfaces.</td></tr>
    <tr><th>Design for additive manufacturing</th><td>Print decisions ignore process limits or create avoidable failure.</td><td>Addresses basic orientation and support needs with limited rationale.</td><td>Justifies material, orientation, supports, tolerances, walls, and post-processing.</td><td>Optimizes quality, material, time, reliability, and environmental impact together.</td></tr>
    <tr><th>Engineering analysis and risk</th><td>Decisions are unsupported and critical risks are missed.</td><td>Uses partial calculations or qualitative checks.</td><td>Uses appropriate analysis, assumptions, and risk controls to justify decisions.</td><td>Validates assumptions and adapts analysis as prototype evidence emerges.</td></tr>
    <tr><th>Prototype testing</th><td>Testing is informal or disconnected from requirements.</td><td>Collects limited results without clear acceptance criteria.</td><td>Uses repeatable tests and measurable criteria to verify requirements.</td><td>Evaluates uncertainty, failure modes, and trade-offs using multiple evidence sources.</td></tr>
    <tr><th>Iteration and communication</th><td>Changes are undocumented or not evidence-based.</td><td>Describes changes with limited causal reasoning.</td><td>Traces evidence to revisions and communicates files, results, and limitations clearly.</td><td>Prioritizes revisions strategically and leaves a professional, reproducible design record.</td></tr></table>
    <h2>Evaluator feedback</h2><div class="writing tall"></div><h2>Required next iteration</h2><div class="writing"></div>`;

  const cadBuildLogBody = `
    <h1>3D Print Preparation and Build Log</h1><p class="subtitle">Additive manufacturing record for CAD design challenges</p>
    <table class="meta"><tr><th>Course / project</th><td></td></tr><tr><th>Student / team</th><td></td></tr><tr><th>CAD file / version</th><td></td></tr><tr><th>Printer / operator</th><td></td></tr><tr><th>Date</th><td></td></tr></table>
    <p><strong>Follow the approved machine procedure, material guidance, ventilation requirements, and local safety rules. This log does not replace equipment-specific training.</strong></p>
    <h2>1. File and geometry readiness</h2><table><tr><th>Check</th><th>Status / notes</th></tr><tr><td>Correct model version and units confirmed</td><td></td></tr><tr><td>Watertight geometry, normals, wall thickness, and clearances checked</td><td></td></tr><tr><td>Critical dimensions and datum surfaces identified</td><td></td></tr><tr><td>File exported and named using the required convention</td><td></td></tr></table>
    <h2>2. Slicing and build plan</h2><table><tr><th>Parameter</th><th>Selection</th><th>Rationale / expected effect</th></tr><tr><td>Machine / process</td><td></td><td></td></tr><tr><td>Material / batch / condition</td><td></td><td></td></tr><tr><td>Orientation</td><td></td><td></td></tr><tr><td>Layer height / nozzle</td><td></td><td></td></tr><tr><td>Walls / top and bottom layers</td><td></td><td></td></tr><tr><td>Infill pattern / density</td><td></td><td></td></tr><tr><td>Supports / adhesion</td><td></td><td></td></tr><tr><td>Temperatures / speed</td><td></td><td></td></tr><tr><td>Estimated time / material</td><td></td><td></td></tr></table>
    <h2>3. Pre-start authorization</h2><table><tr><th>Check</th><th>Status / initials</th></tr><tr><td>Machine condition, build surface, material path, ventilation, and emergency stop checked</td><td></td></tr><tr><td>Toolpath preview checked for supports, collisions, unsupported features, and first layer</td><td></td></tr><tr><td>Operator trained and build authorized</td><td></td></tr></table>
    <h2>4. Build observations</h2><table><tr><th>Time / layer</th><th>Observation or defect</th><th>Action taken</th><th>Effect on validity</th></tr><tr><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td></tr></table>
    <h2>5. Post-processing and inspection</h2><table><tr><th>Check</th><th>Method / tool</th><th>Result</th><th>Pass / revise</th></tr><tr><td>Support removal and surface condition</td><td></td><td></td><td></td></tr><tr><td>Critical dimensions and tolerances</td><td></td><td></td><td></td></tr><tr><td>Mass / material use</td><td></td><td></td><td></td></tr><tr><td>Fit, motion, or assembly</td><td></td><td></td><td></td></tr><tr><td>Functional test</td><td></td><td></td><td></td></tr></table>
    <h2>6. Failure analysis and next revision</h2><p>Identify the defect or unmet requirement, supporting evidence, likely root cause in geometry/material/process, and the exact CAD or slicing change planned for the next build.</p><div class="writing tall"></div>`;

  const softwareExamPlannerBody = `
    <h1>Engineering-Software Practical Exam Planner</h1><p class="subtitle">Practical lab exams using engineering software</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Software / version</th><td></td></tr><tr><th>Exam date / duration</th><td></td></tr><tr><th>Exam lead / technical lead</th><td></td></tr></table>
    <h2>1. Construct and evidence target</h2><p>Define the engineering knowledge, software performance, judgement, and verification evidence being assessed. Separate essential competence from speed or interface familiarity.</p><div class="writing tall"></div>
    <h2>2. Authentic task and change request</h2><table><tr><th>Task stage</th><th>Student action</th><th>Required output</th><th>Evidence captured</th><th>Time guide</th></tr><tr><td>Inspect and plan</td><td></td><td></td><td></td><td></td></tr><tr><td>Modify / model</td><td></td><td></td><td></td><td></td></tr><tr><td>Verify</td><td></td><td></td><td></td><td></td></tr><tr><td>Release / explain</td><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>3. Controlled exam package</h2><table><tr><th>File / resource</th><th>Version / checksum</th><th>Student access</th><th>Purpose</th><th>Validation completed</th></tr><tr><td>Starter CAD model</td><td></td><td></td><td></td><td></td></tr><tr><td>Task brief and dimensions</td><td></td><td></td><td></td><td></td></tr><tr><td>Material / process data</td><td></td><td></td><td></td><td></td></tr><tr><td>Submission folder / manifest</td><td></td><td></td><td></td><td></td></tr></table>
    <h2>4. Environment and readiness</h2><table><tr><th>Check</th><th>Requirement / status</th><th>Owner</th></tr><tr><td>Software version, license, add-ins, templates, units, and autosave</td><td></td><td></td></tr><tr><td>Workstation performance, peripherals, network, and backup workstation</td><td></td><td></td></tr><tr><td>Starter files open and save correctly; submission route tested</td><td></td><td></td></tr><tr><td>Accessibility arrangements and equivalent input methods</td><td></td><td></td></tr></table>
    <h2>5. Permitted support and integrity</h2><p>Define permitted references, built-in help, templates, internet or AI access, collaboration rules, invigilator assistance, file metadata review, and how process evidence will be captured.</p><div class="writing tall"></div>
    <h2>6. Technical incident and contingency protocol</h2><table><tr><th>Incident</th><th>Evidence required</th><th>Permitted response</th><th>Time adjustment</th><th>Record owner</th></tr><tr><td>Application crash / corrupted file</td><td></td><td></td><td></td><td></td></tr><tr><td>Workstation or license failure</td><td></td><td></td><td></td><td></td></tr><tr><td>Submission failure</td><td></td><td></td><td></td><td></td></tr><tr><td>Student modeling error</td><td></td><td></td><td></td><td></td></tr></table>
    <h2>7. Scoring and moderation plan</h2><p>Map criteria to evidence and weightings. Define acceptable alternate workflows, critical errors, partial credit, anchor submissions, double-marking or calibration, and the process for resolving discrepancies.</p><div class="writing tall"></div>
    <h2>8. Submission and evidence retention</h2><table><tr><th>Required artifact</th><th>Format / naming</th><th>Validation</th><th>Retention / privacy</th></tr><tr><td>Native model and dependencies</td><td></td><td></td><td></td></tr><tr><td>Neutral export / drawing / toolpath</td><td></td><td></td><td></td></tr><tr><td>Verification and decision note</td><td></td><td></td><td></td></tr><tr><td>Submission manifest</td><td></td><td></td><td></td></tr></table>
    <h2>9. Post-exam quality review</h2><p>Record task completion patterns, technical incidents, timing, scoring consistency, accessibility issues, evidence quality, and required changes before reuse.</p><div class="writing tall"></div>`;

  const softwareExamRubricBody = `
    <h1>Engineering-Software Practical Performance Rubric</h1><p class="subtitle">CAD and additive-manufacturing practical exam</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Student</th><td></td></tr><tr><th>Task / version</th><td></td></tr><tr><th>Evaluator</th><td></td></tr></table>
    <table class="rubric"><tr><th>Criterion</th><th>Beginning</th><th>Developing</th><th>Proficient</th><th>Advanced</th></tr>
    <tr><th>File and workflow management</th><td>Uses incorrect files, units, or versions; submission is incomplete.</td><td>Completes the workflow with avoidable file or dependency issues.</td><td>Maintains correct units, versions, references, naming, and a complete submission.</td><td>Uses a robust, efficient workflow with clear checkpoints and recovery.</td></tr>
    <tr><th>Model quality and design intent</th><td>Model is incomplete, unstable, or does not satisfy the change request.</td><td>Geometry is mostly correct but constraints or feature logic are inconsistent.</td><td>Produces a complete, constrained, editable model that preserves design intent.</td><td>Uses elegant parameterization and robust relationships that support future change.</td></tr>
    <tr><th>Engineering decisions</th><td>Choices are unsupported or conflict with requirements.</td><td>Uses relevant considerations with limited rationale or trade-off analysis.</td><td>Justifies dimensions, tolerances, materials, and process decisions using requirements.</td><td>Integrates competing requirements and anticipates downstream consequences.</td></tr>
    <tr><th>Verification and manufacturability</th><td>Does not check fit, dimensions, interference, or process limits.</td><td>Performs basic checks but misses important risks.</td><td>Verifies critical requirements, interfaces, and additive-manufacturing constraints.</td><td>Uses multiple checks to diagnose risk and validate a reproducible release.</td></tr>
    <tr><th>Outputs and technical communication</th><td>Outputs are missing, unreadable, or inconsistent with the model.</td><td>Outputs communicate the design with errors or omissions.</td><td>Provides accurate exports, views, notes, and a concise decision rationale.</td><td>Creates a professional evidence package that supports independent review and reuse.</td></tr>
    <tr><th>Professional practice</th><td>Requires repeated intervention or does not follow exam and integrity rules.</td><td>Works independently with inconsistent checking or documentation.</td><td>Works systematically, documents decisions, and follows controlled conditions.</td><td>Demonstrates efficient self-checking, transparent limitation reporting, and strong judgement.</td></tr></table>
    <h2>Evaluator feedback</h2><div class="writing tall"></div><h2>Critical correction or next learning step</h2><div class="writing"></div>`;

  const softwareExamPackBody = `
    <h1>CAD Practical Exam Task Pack</h1><p class="subtitle">Ready-to-adapt controlled design-change assessment</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Software / version</th><td></td></tr><tr><th>Duration</th><td></td></tr><tr><th>Task version</th><td></td></tr></table>
    <h2>Candidate scenario</h2><p>A supplied one-handed jar-opening aid must be revised for a new container range and additive-manufacturing process. Preserve the mounting interface while improving usability, print reliability, and traceability.</p>
    <h2>Controlled change request</h2><table><tr><th>Requirement</th><th>Target / constraint</th><th>Evidence required</th></tr><tr><td>Container interface</td><td>Adapt to the supplied diameter range without changing the mounting datum</td><td>Critical dimensions and configuration check</td></tr><tr><td>Grip and usability</td><td>Increase contact area while avoiding sharp edges</td><td>Annotated views and design rationale</td></tr><tr><td>Manufacturability</td><td>Use the approved material and printer profile; limit avoidable supports</td><td>STL/3MF and toolpath evidence</td></tr><tr><td>Structural intent</td><td>Preserve the intended load path and minimum wall requirement</td><td>Section view and simplified check</td></tr></table>
    <h2>Candidate tasks</h2><ol><li>Open and inspect the supplied model. Record units, version, unresolved references, and features affected by the change.</li><li>Plan the modification and identify the parameters, interfaces, and requirements that must be preserved.</li><li>Modify the model using a stable, editable feature strategy.</li><li>Verify critical dimensions, fit, interference, wall thickness, and additive-manufacturing constraints.</li><li>Create the required export and annotated views or drawing.</li><li>Submit a concise note explaining two decisions, one trade-off, one limitation, and the checks completed.</li></ol>
    <h2>Submission manifest</h2><table><tr><th>Artifact</th><th>Required format</th><th>Filename / version</th><th>Validation</th></tr><tr><td>Native CAD model and dependencies</td><td></td><td></td><td></td></tr><tr><td>STL or 3MF export</td><td></td><td></td><td></td></tr><tr><td>Drawing or annotated views</td><td></td><td></td><td></td></tr><tr><td>Decision and verification note</td><td></td><td></td><td></td></tr></table>
    <h2>Evaluator evidence guide</h2><table><tr><th>Evidence</th><th>Look for</th><th>Critical error</th><th>Acceptable alternate strategy</th></tr><tr><td>Feature history / model tree</td><td></td><td></td><td></td></tr><tr><td>Constraints and parameters</td><td></td><td></td><td></td></tr><tr><td>Verification checks</td><td></td><td></td><td></td></tr><tr><td>Released outputs</td><td></td><td></td><td></td></tr></table>
    <h2>Technical incident record</h2><table><tr><th>Time</th><th>Observed issue and evidence</th><th>Diagnosis</th><th>Support provided</th><th>Time adjustment</th><th>Authorized by</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>Post-exam moderation notes</h2><div class="writing tall"></div>`;

  const ethicsCaseWorkbookBody = `
    <h1>Engineering Ethics Case Analysis Workbook</h1><p class="subtitle">Engineering failures, dilemmas, and professional responsibility</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Student / team</th><td></td></tr><tr><th>Case title / source</th><td></td></tr><tr><th>Date</th><td></td></tr></table>
    <h2>1. Case framing and decision point</h2><p>State the decision that must be made, who has authority, the time horizon, and what remains uncertain. Separate the central ethical issue from the broader technical problem.</p><div class="writing tall"></div>
    <h2>2. Facts, assumptions, and timeline</h2><table><tr><th>Event / fact</th><th>Source and reliability</th><th>Known / assumed / disputed</th><th>Why it matters</th></tr><tr><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td></tr></table>
    <h2>3. Technical and organizational contributors</h2><table><tr><th>Contributor</th><th>Evidence</th><th>Individual / team / system level</th><th>Preventive or corrective control</th></tr><tr><td>Technical design or analysis</td><td></td><td></td><td></td></tr><tr><td>Testing, review, or quality assurance</td><td></td><td></td><td></td></tr><tr><td>Communication or documentation</td><td></td><td></td><td></td></tr><tr><td>Schedule, cost, incentives, or governance</td><td></td><td></td><td></td></tr></table>
    <h2>4. Affected parties, rights, and power</h2><table><tr><th>Affected party</th><th>Interests / rights / vulnerabilities</th><th>Potential benefits and harms</th><th>Voice, power, and inclusion</th><th>Engagement needed</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>5. Professional obligations and standards</h2><table><tr><th>Duty, code, law, policy, or standard</th><th>Applicable principle</th><th>Evidence of compliance / conflict</th><th>Priority and rationale</th></tr><tr><td>Protection of the public</td><td></td><td></td><td></td></tr><tr><td>Competence and due care</td><td></td><td></td><td></td></tr><tr><td>Honesty, disclosure, and conflicts of interest</td><td></td><td></td><td></td></tr><tr><td>Employer / client obligations</td><td></td><td></td><td></td></tr></table>
    <h2>6. Options and consequences</h2><table><tr><th>Option</th><th>Who benefits / bears risk</th><th>Short- and long-term consequences</th><th>Reversibility</th><th>Duty / principle supported or breached</th></tr><tr><td>A</td><td></td><td></td><td></td><td></td></tr><tr><td>B</td><td></td><td></td><td></td><td></td></tr><tr><td>C</td><td></td><td></td><td></td><td></td></tr></table>
    <h2>7. Ethical reasoning check</h2><p>Evaluate the strongest options using consequences, duties and rights, fairness and equity, professional character, care and relationships, and public-interest reasoning. Identify where the frameworks agree or conflict.</p><div class="writing tall"></div>
    <h2>8. Defensible decision and safeguards</h2><p>State the decision, supporting evidence, rejected alternatives, uncertainty, immediate safeguards, monitoring, and conditions that would require reconsideration.</p><div class="writing tall"></div>
    <h2>9. Communication and escalation plan</h2><table><tr><th>Audience / authority</th><th>Message and evidence</th><th>Channel / timing</th><th>Escalation trigger</th><th>Record retained</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>10. Reflection and transfer</h2><p>What warning signs, organizational conditions, or professional habits should influence your future engineering practice?</p><div class="writing tall"></div>`;

  const ethicsRubricBody = `
    <h1>Ethical Reasoning and Professionalism Rubric</h1><p class="subtitle">Engineering failures and dilemmas · GA 08</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Student / team</th><td></td></tr><tr><th>Case / assignment</th><td></td></tr><tr><th>Evaluator</th><td></td></tr></table>
    <table class="rubric"><tr><th>Criterion</th><th>Beginning</th><th>Developing</th><th>Proficient</th><th>Advanced</th></tr>
    <tr><th>Evidence and case framing</th><td>Misstates the decision or relies on unsupported claims.</td><td>Identifies key facts but mixes evidence, assumptions, and hindsight.</td><td>Frames the decision clearly and distinguishes facts, assumptions, uncertainty, and source quality.</td><td>Builds a nuanced timeline and tests competing interpretations against evidence.</td></tr>
    <tr><th>Affected parties and power</th><td>Considers only the engineer or organization.</td><td>Lists stakeholders with limited attention to vulnerability or voice.</td><td>Analyzes interests, rights, harms, benefits, power, and inclusion.</td><td>Centers overlooked parties and proposes respectful, proportionate engagement.</td></tr>
    <tr><th>Professional duties</th><td>Names rules without applying them.</td><td>Applies some duties but does not resolve conflicts.</td><td>Correctly applies public protection, competence, honesty, due care, and applicable standards.</td><td>Prioritizes conflicting obligations transparently and recognizes legal, ethical, and organizational limits.</td></tr>
    <tr><th>Ethical reasoning</th><td>States an opinion without evaluating alternatives.</td><td>Uses one framework or incomplete consequence analysis.</td><td>Compares feasible options using multiple ethical lenses and engineering evidence.</td><td>Integrates consequences, rights, equity, relationships, and professional character while addressing counterarguments.</td></tr>
    <tr><th>Decision and accountable action</th><td>Decision is vague, infeasible, or lacks safeguards.</td><td>Proposes an action with limited escalation or monitoring.</td><td>Justifies a feasible decision with safeguards, escalation, communication, and reconsideration triggers.</td><td>Creates a proportionate, traceable action plan that protects the public and anticipates retaliation, uncertainty, and systemic improvement.</td></tr>
    <tr><th>Reflection and communication</th><td>Reflection is descriptive and communication is unclear.</td><td>Identifies lessons with limited transfer to practice.</td><td>Communicates respectfully and connects lessons to future professional conduct.</td><td>Shows intellectual humility, identifies personal and system-level changes, and adapts communication to affected audiences.</td></tr></table>
    <h2>Evaluator feedback</h2><div class="writing tall"></div><h2>Required next step</h2><div class="writing"></div>`;

  const ethicsDecisionRecordBody = `
    <h1>Professional Duty, Escalation, and Decision Record</h1><p class="subtitle">Structured record for an engineering concern or dilemma</p>
    <table class="meta"><tr><th>Project / organization</th><td></td></tr><tr><th>Concern raised by</th><td></td></tr><tr><th>Date / urgency</th><td></td></tr><tr><th>Confidentiality / handling</th><td></td></tr></table>
    <p><strong>Use this educational template with applicable law, professional codes, organizational procedures, and qualified advice. It is not legal advice or an emergency-reporting system.</strong></p>
    <h2>1. Concern and immediate public-protection check</h2><table><tr><th>Question</th><th>Record</th></tr><tr><td>What decision, condition, omission, or request creates concern?</td><td></td></tr><tr><td>Is there an immediate threat to health, safety, environment, or public welfare?</td><td></td></tr><tr><td>What temporary safeguard or work pause is required now?</td><td></td></tr><tr><td>Who has authority to act immediately?</td><td></td></tr></table>
    <h2>2. Evidence and uncertainty log</h2><table><tr><th>Evidence / source</th><th>Reliability</th><th>What it supports</th><th>Gap / uncertainty</th><th>Next verification</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>3. Duties, affected parties, and conflicts</h2><table><tr><th>Party / obligation</th><th>Interest, right, or duty</th><th>Potential harm</th><th>Conflict / pressure</th><th>Priority rationale</th></tr><tr><td>Public / affected community</td><td></td><td></td><td></td><td></td></tr><tr><td>Employer / client</td><td></td><td></td><td></td><td></td></tr><tr><td>Profession / regulator</td><td></td><td></td><td></td><td></td></tr><tr><td>Engineering team</td><td></td><td></td><td></td><td></td></tr></table>
    <h2>4. Options and proportional response</h2><table><tr><th>Option</th><th>Expected benefit</th><th>Risk / burden</th><th>Duty supported</th><th>Safeguard</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>5. Escalation pathway</h2><table><tr><th>Step</th><th>Person / authority</th><th>Evidence communicated</th><th>Requested action</th><th>Response / deadline</th><th>Next trigger</th></tr><tr><td>1</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>2</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>3</td><td></td><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>6. Decision and justification</h2><p>Record the final decision, evidence, professional duties, rejected alternatives, uncertainty, proportionality, and why the action protects the public interest.</p><div class="writing tall"></div>
    <h2>7. Communication, monitoring, and follow-up</h2><table><tr><th>Action / message</th><th>Owner</th><th>Due date</th><th>Monitoring evidence</th><th>Reconsideration trigger</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>8. Record integrity and learning</h2><p>List retained records, access restrictions, factual corrections, lessons learned, and recommended system-level prevention.</p><div class="writing tall"></div>`;

  const ethicsEssayPlannerBody = `
    <h1>Ethical Dilemma Essay Assignment Planner</h1><p class="subtitle">GA 08 · Professionalism and accountable engineering judgement</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Case / essay title</th><td></td></tr><tr><th>Instructor</th><td></td></tr><tr><th>Length / due date</th><td></td></tr></table>
    <h2>1. Learning outcomes and evidence</h2><table><tr><th>Outcome</th><th>Observable essay evidence</th><th>Weight / priority</th></tr><tr><td>Frame an engineering ethical dilemma using reliable evidence</td><td></td><td></td></tr><tr><td>Analyze affected parties, power, rights, and professional duties</td><td></td><td></td></tr><tr><td>Compare options using ethical frameworks and engineering evidence</td><td></td><td></td></tr><tr><td>Defend an accountable action, safeguards, and escalation</td><td></td><td></td></tr></table>
    <h2>2. Case evidence packet</h2><table><tr><th>Source / artifact</th><th>Purpose</th><th>Reliability / limitation</th><th>Required or optional</th></tr><tr><td>Case narrative and timeline</td><td></td><td></td><td></td></tr><tr><td>Technical data, drawings, reports, or correspondence</td><td></td><td></td><td></td></tr><tr><td>Professional code, law, policy, or standard</td><td></td><td></td><td></td></tr><tr><td>Affected-party perspectives</td><td></td><td></td><td></td></tr></table>
    <h2>3. Essay question and decision role</h2><p>Define the writer's role, the decision point, authority, urgency, and required recommendation. Phrase the prompt so students must evaluate evidence and alternatives rather than only summarize the case.</p><div class="writing tall"></div>
    <h2>4. Required argument structure</h2><table><tr><th>Section</th><th>Required content</th><th>Suggested length</th></tr><tr><td>Introduction and thesis</td><td>Decision, position, and roadmap</td><td></td></tr><tr><td>Evidence and case framing</td><td>Facts, assumptions, uncertainty, and source quality</td><td></td></tr><tr><td>Affected parties and duties</td><td>Rights, harms, power, public interest, and professional obligations</td><td></td></tr><tr><td>Options and ethical analysis</td><td>At least three options and two ethical frameworks</td><td></td></tr><tr><td>Counterargument</td><td>Strongest objection and reasoned response</td><td></td></tr><tr><td>Recommendation</td><td>Action, safeguards, escalation, monitoring, and reconsideration</td><td></td></tr></table>
    <h2>5. Source, citation, and integrity conditions</h2><p>Specify citation style, minimum source types, handling of case evidence, collaboration, permitted tools or AI use, disclosure expectations, privacy, and how unsupported claims or fabricated sources will be addressed.</p><div class="writing tall"></div>
    <h2>6. Accessibility and choice</h2><p>Review language load, case sensitivity, access to source formats, alternative cases or roles, accommodations, and whether options preserve the same learning outcomes and reasoning demand.</p><div class="writing"></div>
    <h2>7. Feedback and drafting sequence</h2><table><tr><th>Checkpoint</th><th>Artifact</th><th>Feedback source</th><th>Feedback focus</th><th>Revision expected</th></tr><tr><td>Case map</td><td></td><td></td><td></td><td></td></tr><tr><td>Thesis and outline</td><td></td><td></td><td></td><td></td></tr><tr><td>Draft / peer review</td><td></td><td></td><td></td><td></td></tr><tr><td>Final reflection</td><td></td><td></td><td></td><td></td></tr></table>
    <h2>8. Scoring and moderation</h2><p>Define criterion weights, critical omissions, acceptable alternative conclusions, anchor essays, evaluator calibration, double-marking or review, and how disagreements will be resolved.</p><div class="writing tall"></div>
    <h2>9. Evidence-use and course improvement</h2><p>Specify how achievement will be summarized, what student work will be retained, privacy controls, and how patterns will inform ethics instruction or case design.</p><div class="writing"></div>`;

  const ethicsEssayRubricBody = `
    <h1>Ethical Dilemma Resolution Essay Rubric</h1><p class="subtitle">GA 08 · Professionalism</p>
    <table class="meta"><tr><th>Course / section</th><td></td></tr><tr><th>Student</th><td></td></tr><tr><th>Case / essay</th><td></td></tr><tr><th>Evaluator</th><td></td></tr></table>
    <table class="rubric"><tr><th>Criterion</th><th>Beginning</th><th>Developing</th><th>Proficient</th><th>Advanced</th></tr>
    <tr><th>Case framing and evidence</th><td>Misstates the dilemma or relies on unsupported claims.</td><td>Uses relevant facts but mixes evidence, assumptions, and hindsight.</td><td>Frames the decision clearly and evaluates evidence, uncertainty, and source reliability.</td><td>Synthesizes conflicting evidence and tests alternative interpretations.</td></tr>
    <tr><th>Affected parties and professional duties</th><td>Considers few parties and names duties without application.</td><td>Identifies stakeholders and some duties with limited conflict analysis.</td><td>Analyzes rights, harms, power, public interest, and applicable professional obligations.</td><td>Prioritizes conflicting duties transparently and centers overlooked or vulnerable parties.</td></tr>
    <tr><th>Ethical analysis of options</th><td>Offers one opinion with little comparison.</td><td>Compares options using one framework or incomplete consequence analysis.</td><td>Evaluates feasible options using multiple ethical frameworks and engineering evidence.</td><td>Integrates frameworks, uncertainty, systemic effects, and meaningful trade-offs.</td></tr>
    <tr><th>Thesis, counterargument, and judgement</th><td>Thesis is unclear and counterarguments are absent.</td><td>Position is stated but objections or rebuttal are weak.</td><td>Defends a clear thesis, addresses a strong counterargument, and justifies professional judgement.</td><td>Responds to the strongest competing interpretation with precision and intellectual humility.</td></tr>
    <tr><th>Recommendation and accountable action</th><td>Recommendation is vague, infeasible, or unsupported.</td><td>Proposes an action with limited safeguards or escalation.</td><td>Specifies feasible action, safeguards, communication, escalation, monitoring, and reconsideration.</td><td>Creates a proportionate, traceable plan addressing immediate protection and systemic prevention.</td></tr>
    <tr><th>Organization, style, and citation</th><td>Argument is difficult to follow or sources are missing or unreliable.</td><td>Structure is uneven and citation or professional style is inconsistent.</td><td>Uses coherent organization, precise professional language, and accurate source attribution.</td><td>Integrates technical and ethical evidence persuasively while maintaining concise, transparent scholarship.</td></tr></table>
    <h2>Evaluator feedback</h2><div class="writing tall"></div><h2>Required revision or next learning step</h2><div class="writing"></div>`;

  const ethicsEssayMapBody = `
    <h1>Ethics Evidence and Argument Map</h1><p class="subtitle">Planning tool for an ethical dilemma resolution essay</p>
    <table class="meta"><tr><th>Student</th><td></td></tr><tr><th>Case / role</th><td></td></tr><tr><th>Working thesis</th><td></td></tr><tr><th>Date / version</th><td></td></tr></table>
    <h2>1. Decision question and boundaries</h2><table><tr><th>Decision to be made</th><th>Decision-maker / authority</th><th>Urgency and time horizon</th><th>What is outside scope</th></tr><tr><td></td><td></td><td></td><td></td></tr></table>
    <h2>2. Evidence, assumptions, and uncertainty</h2><table><tr><th>Claim / fact</th><th>Source and citation</th><th>Reliability</th><th>Known / assumed / disputed</th><th>Use in argument</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>3. Affected parties and duties</h2><table><tr><th>Party</th><th>Interests / rights / vulnerability</th><th>Potential harm or benefit</th><th>Professional duty</th><th>Power / voice</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>4. Options and ethical lenses</h2><table><tr><th>Option</th><th>Consequences</th><th>Duties / rights</th><th>Fairness / equity</th><th>Care / relationships</th><th>Professional character</th></tr><tr><td>A</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>B</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>C</td><td></td><td></td><td></td><td></td><td></td></tr></table>
    <h2>5. Thesis and reasoning chain</h2><table><tr><th>Element</th><th>Draft</th></tr><tr><td>Thesis / recommended action</td><td></td></tr><tr><td>Reason 1 and supporting evidence</td><td></td></tr><tr><td>Reason 2 and supporting evidence</td><td></td></tr><tr><td>Reason 3 and supporting evidence</td><td></td></tr><tr><td>Safeguards, escalation, and monitoring</td><td></td></tr></table>
    <h2>6. Strongest counterargument and response</h2><table><tr><th>Strongest objection or alternative</th><th>Why a reasonable person might accept it</th><th>Evidence-based response</th><th>Concession or revision to thesis</th></tr><tr><td></td><td></td><td></td><td></td></tr></table>
    <h2>7. Essay outline</h2><table><tr><th>Paragraph / section</th><th>Purpose and claim</th><th>Evidence / citation</th><th>Link to thesis</th></tr><tr><td>Introduction</td><td></td><td></td><td></td></tr><tr><td>Case framing</td><td></td><td></td><td></td></tr><tr><td>Ethical analysis</td><td></td><td></td><td></td></tr><tr><td>Counterargument</td><td></td><td></td><td></td></tr><tr><td>Recommendation</td><td></td><td></td><td></td></tr></table>
    <h2>8. Citation and integrity log</h2><table><tr><th>Source</th><th>Key idea / evidence</th><th>Citation complete</th><th>Quotation / paraphrase checked</th><th>Tool or AI use disclosed</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>`;

  let content = type === 'rubric' ? rubricBody : (isAssessment ? assessmentPlannerBody : activityPlannerBody);
  let documentName = type === 'rubric' ? 'Assessment Rubric' : (isAssessment ? 'Assessment Design Worksheet' : 'Activity Planner');
  let filename = `${slug}-${type === 'rubric' ? 'assessment-rubric' : (isAssessment ? 'assessment-design' : 'activity-planner')}`;
  if (isHeatExchangerLab) {
    if (type === 'rubric') {
      content = heatExchangerRubricBody;
      documentName = 'Heat-Exchanger Laboratory Performance Rubric';
      filename = 'double-pipe-heat-exchanger-laboratory-rubric';
    } else if (type === 'lab-checklist') {
      content = heatExchangerChecklistBody;
      documentName = 'Heat-Exchanger Laboratory Setup and Safety Checklist';
      filename = 'double-pipe-heat-exchanger-setup-safety-checklist';
    } else {
      content = heatExchangerWorksheetBody;
      documentName = 'Double-Pipe Heat-Exchanger Laboratory Worksheet';
      filename = 'double-pipe-heat-exchanger-laboratory-worksheet';
    }
  } else if (isConceptTestQuiz) {
    if (type === 'rubric') {
      content = conceptTestRubricBody;
      documentName = 'Concept-Test Evidence Review Rubric';
      filename = 'concept-test-evidence-review-rubric';
    } else if (type === 'concept-question-set') {
      content = conceptQuestionSetBody;
      documentName = 'Heat-Exchanger Concept Question Set';
      filename = 'heat-exchanger-concept-question-set';
    } else {
      content = conceptTestDesignBody;
      documentName = 'Concept-Test and Quiz Design Worksheet';
      filename = 'concept-test-quiz-design-worksheet';
    }
  } else if (isCadPrintingChallenge) {
    if (type === 'rubric') {
      content = cadPrototypeRubricBody;
      documentName = 'CAD and Prototype Performance Rubric';
      filename = 'cad-additive-prototype-performance-rubric';
    } else if (type === 'cad-build-log') {
      content = cadBuildLogBody;
      documentName = '3D Print Preparation and Build Log';
      filename = '3d-print-preparation-build-log';
    } else {
      content = cadDesignWorkbookBody;
      documentName = 'CAD and Additive Design Challenge Workbook';
      filename = 'cad-additive-design-challenge-workbook';
    }
  } else if (isSoftwarePracticalExam) {
    if (type === 'rubric') {
      content = softwareExamRubricBody;
      documentName = 'Engineering-Software Practical Performance Rubric';
      filename = 'engineering-software-practical-performance-rubric';
    } else if (type === 'software-exam-pack') {
      content = softwareExamPackBody;
      documentName = 'CAD Practical Exam Task Pack';
      filename = 'cad-practical-exam-task-pack';
    } else {
      content = softwareExamPlannerBody;
      documentName = 'Engineering-Software Practical Exam Planner';
      filename = 'engineering-software-practical-exam-planner';
    }
  } else if (isEthicsCaseStudy) {
    if (type === 'rubric') {
      content = ethicsRubricBody;
      documentName = 'Ethical Reasoning and Professionalism Rubric';
      filename = 'ethical-reasoning-professionalism-rubric';
    } else if (type === 'ethics-decision-record') {
      content = ethicsDecisionRecordBody;
      documentName = 'Professional Duty, Escalation, and Decision Record';
      filename = 'professional-duty-escalation-decision-record';
    } else {
      content = ethicsCaseWorkbookBody;
      documentName = 'Engineering Ethics Case Analysis Workbook';
      filename = 'engineering-ethics-case-analysis-workbook';
    }
  } else if (isEthicalDilemmaEssay) {
    if (type === 'rubric') {
      content = ethicsEssayRubricBody;
      documentName = 'Ethical Dilemma Resolution Essay Rubric';
      filename = 'ethical-dilemma-resolution-essay-rubric';
    } else if (type === 'ethics-essay-map') {
      content = ethicsEssayMapBody;
      documentName = 'Ethics Evidence and Argument Map';
      filename = 'ethics-evidence-argument-map';
    } else {
      content = ethicsEssayPlannerBody;
      documentName = 'Ethical Dilemma Essay Assignment Planner';
      filename = 'ethical-dilemma-essay-assignment-planner';
    }
  }

  if (format === 'word') {
    const html = `<!doctype html><html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${documentName} — ${safeTitle}</title><style>body{max-width:900px;margin:40px auto;padding:0 30px;color:#14243a;font:14px Arial,sans-serif;line-height:1.5}h1{margin-bottom:4px;color:#0b2b4b;font-size:28px}.subtitle{margin-top:0;color:#1769e0;font-size:18px}h2{margin-top:30px;padding-bottom:7px;border-bottom:2px solid #1f77d0;font-size:17px}table{width:100%;border-collapse:collapse;margin:16px 0}th,td{height:34px;padding:10px;border:1px solid #aebdca;text-align:left;vertical-align:top}.meta th{width:180px;background:#edf4fa}.rubric th{background:#e7f0f8}.rubric th:first-child{width:150px}.writing{height:75px;border:1px solid #b9c6d2}.writing.tall{height:120px}</style></head><body>${content}</body></html>`;
    downloadBlob(new Blob(['\ufeff', html], {type: 'application/msword'}), `${filename}.doc`);
    return;
  }

  let commonMetadata = [
    {label: 'Graduate attribute', value: `GA ${String(currentCategoryId).padStart(2, '0')} - ${category.name}`},
    {label: type === 'rubric' ? 'Student / team' : 'Course / term'},
    {label: isAssessment || type === 'rubric' ? 'Evaluator' : 'Instructor'}
  ];
  if (isHeatExchangerLab) {
    commonMetadata = type === 'lab-checklist'
      ? [
          {label: 'Laboratory / apparatus ID'},
          {label: 'Date / time'},
          {label: 'Responsible person'}
        ]
      : [
          {label: 'Course / section'},
          {label: type === 'rubric' ? 'Student / team' : 'Team members'},
          {label: type === 'rubric' ? 'Evaluator' : 'Date / apparatus ID'}
        ];
  } else if (isConceptTestQuiz) {
    commonMetadata = [
      {label: 'Course / section'},
      {label: type === 'rubric' ? 'Quiz / version' : 'Instructor'},
      {label: type === 'rubric' ? 'Reviewer / date' : 'Administration point'}
    ];
  } else if (isCadPrintingChallenge) {
    commonMetadata = [
      {label: 'Course / project'},
      {label: type === 'rubric' ? 'Student / team' : 'Team members'},
      {label: type === 'cad-build-log' ? 'Printer / operator' : 'CAD file / version'}
    ];
  } else if (isSoftwarePracticalExam) {
    commonMetadata = [
      {label: 'Course / section'},
      {label: type === 'rubric' ? 'Student' : 'Software / version'},
      {label: type === 'rubric' ? 'Evaluator' : 'Task / exam version'}
    ];
  } else if (isEthicsCaseStudy) {
    commonMetadata = type === 'ethics-decision-record'
      ? [
          {label: 'Project / organization'},
          {label: 'Concern raised by'},
          {label: 'Date / urgency'}
        ]
      : [
          {label: 'Course / section'},
          {label: type === 'rubric' ? 'Student / team' : 'Case title / source'},
          {label: type === 'rubric' ? 'Evaluator' : 'Student / team'}
        ];
  } else if (isEthicalDilemmaEssay) {
    commonMetadata = [
      {label: 'Course / section'},
      {label: type === 'rubric' ? 'Student' : 'Case / essay title'},
      {label: type === 'rubric' ? 'Evaluator' : 'Student / instructor'}
    ];
  }
  const rubricSections = [
    {heading: 'Engineering knowledge', prompt: 'Beginning: inaccurate or unjustified; Developing: relevant with gaps; Proficient: accurate and appropriate; Advanced: insightful integration. Enter the level and comments.', height: 60},
    {heading: 'Process and decisions', prompt: 'Beginning: unclear or unsupported; Developing: partial process; Proficient: systematic and explained; Advanced: thoughtfully adapted. Enter the level and comments.', height: 60},
    {heading: 'Quality of evidence', prompt: 'Beginning: lacks evidence; Developing: incomplete; Proficient: relevant, sufficient, and traceable; Advanced: critically evaluated. Enter the level and comments.', height: 60},
    {heading: 'Reflection and transfer', prompt: 'Beginning: descriptive; Developing: limited application; Proficient: connected to future practice; Advanced: specific evidence-based improvements. Enter the level and comments.', height: 60},
    {heading: 'Evaluator feedback', prompt: 'Record strengths, areas for improvement, and supporting evidence.', height: 90},
    {heading: 'Next step for learning', prompt: 'Identify the next action the student or team should take.', height: 65}
  ];
  const activitySections = [
    {heading: 'Learning intention', prompt: 'What should students know or be able to demonstrate after this activity?', height: 78},
    {heading: 'Engineering context and constraints', prompt: 'Describe the authentic problem, stakeholders, constraints, and resources.', height: 100},
    {heading: 'Student workflow', prompt: 'Describe the prepare, apply, and reflect phases, including faculty support and timing.', height: 110},
    {heading: 'Evidence collection', prompt: `Suggested aligned methods: ${relatedItems.join('; ')}.`, height: 78},
    {heading: 'Inclusion, safety, and accessibility', prompt: 'Document the checks and accommodations required for this activity.', height: 78},
    {heading: 'Post-activity reflection', prompt: 'Record observations, student feedback, and improvements for the next offering.', height: 100}
  ];
  const assessmentSections = [
    {heading: 'Evidence target', prompt: 'What observable knowledge, skill, or professional judgement should this assessment reveal?', height: 90},
    {heading: 'Assessment description', prompt: ASSESSMENT_DESCRIPTIONS[Number(currentItemId.replace('assessment-', ''))], height: 78},
    {heading: 'Task, conditions, and instructions', prompt: 'Define the prompt, time and resources, individual or team conditions, and submission format.', height: 110},
    {heading: 'Criteria and scoring', prompt: 'Define criteria, performance levels, weighting, and minimum acceptable achievement.', height: 100},
    {heading: 'Feedback plan', prompt: 'When and how will students receive feedback, and what will they do with it?', height: 78},
    {heading: 'Validity, fairness, and accessibility check', prompt: 'Record the checks completed and any accommodations.', height: 90},
    {heading: 'Evidence management', prompt: `Aligned learning contexts: ${relatedItems.join('; ')}.`, height: 78}
  ];
  const heatExchangerWorksheetSections = [
    {heading: 'Pre-lab preparation and safety', prompt: 'Confirm the procedure, PPE, hazards, operating limits, emergency shutdown, and safe shutdown requirements. Record any questions or controls.', height: 90},
    {heading: 'Equipment and instrumentation', prompt: 'Record apparatus and sensor IDs, measurement ranges, resolution or uncertainty, calibration checks, and the planned steady-state criterion.', height: 105},
    {heading: 'Operating data', prompt: 'For each run, record hot- and cold-side flow rates; inlet and outlet temperatures; units; steady-state confirmation; and observations.', height: 125},
    {heading: 'Energy balance and effectiveness', prompt: 'Calculate Q hot, Q cold, energy imbalance, representative heat-transfer rate, exchanger effectiveness, and relevant Reynolds numbers. State properties, assumptions, equations, and units.', height: 130},
    {heading: 'Uncertainty and data quality', prompt: 'Estimate uncertainty in heat-transfer rate and effectiveness. Identify the dominant measurement or assumption and explain its effect on confidence.', height: 100},
    {heading: 'Interpretation', prompt: 'Compare hot- and cold-side results and theory. Explain trends with flow rate, heat loss, flow regime, sensor limitations, and steady-state quality.', height: 110},
    {heading: 'Evidence-based improvement', prompt: 'Recommend one operating or design improvement and evaluate a trade-off involving pressure drop, pumping demand, cost, safety, or controllability.', height: 105},
    {heading: 'Shutdown and completion', prompt: 'Confirm safe cooling and isolation, stopped flow, leak check, restored workspace, and traceable data-file storage.', height: 75}
  ];
  const heatExchangerRubricSections = [
    {heading: 'Preparation and safety', prompt: 'Rate readiness, hazard recognition, operating-limit awareness, procedural independence, and safe team practice. Enter the level and evidence.', height: 70},
    {heading: 'Experimental method', prompt: 'Rate setup quality, control of variables, steady-state confirmation, repeatability, and procedural documentation. Enter the level and evidence.', height: 70},
    {heading: 'Data quality', prompt: 'Rate completeness, units, traceability, plausibility checks, repeated measurements, and treatment of anomalies. Enter the level and evidence.', height: 70},
    {heading: 'Engineering analysis', prompt: 'Rate energy balances, property use, effectiveness calculations, thermal-fluid reasoning, and technical accuracy. Enter the level and evidence.', height: 75},
    {heading: 'Uncertainty and limitations', prompt: 'Rate quantification and prioritization of uncertainty, limitations, and confidence in conclusions. Enter the level and evidence.', height: 70},
    {heading: 'Interpretation and recommendation', prompt: 'Rate use of evidence, explanation of trends, feasibility of the improvement, and treatment of engineering trade-offs. Enter the level and evidence.', height: 80},
    {heading: 'Evaluator feedback', prompt: 'Record strengths, required corrections, and the next step for learning.', height: 95}
  ];
  const heatExchangerChecklistSections = [
    {heading: 'Before students arrive', prompt: 'Verify the current procedure and risk assessment; inspect reservoirs, supply, drains, hoses, clamps, and couplings; check sensors and meters; record operating limits; verify emergency controls, PPE, and accommodations.', height: 125},
    {heading: 'Team startup authorization', prompt: 'Confirm hazard recognition, valve positions, flow path, reservoir levels, leak-free connections, run plan, units, and steady-state criterion. Record authorization and conditions.', height: 110},
    {heading: 'During operation', prompt: 'Monitor temperatures, flow rates, pressure if applicable, and leaks. Confirm limits, gradual changes, steady state, and documentation of abnormal conditions or excluded data.', height: 110},
    {heading: 'Shutdown and closeout', prompt: 'Confirm heater isolation and cooling, stopped pumps, safe valve positions, release of stored energy if applicable, leak or damage reporting, dry workspace, and saved data.', height: 110},
    {heading: 'Deviations, incidents, and follow-up', prompt: 'Record deviations from procedure, incidents or near misses, maintenance needs, owner, and due date.', height: 100}
  ];
  const conceptTestDesignSections = [
    {heading: 'Purpose and instructional decision', prompt: 'Define what the concept test should reveal and the action you will take if students have not yet demonstrated readiness or understanding.', height: 90},
    {heading: 'Concept and misconception map', prompt: 'Map steady-flow energy balance, heat-transfer rate, flow response, effectiveness, and uncertainty to observable evidence, likely misconceptions, and planned feedback.', height: 115},
    {heading: 'Item blueprint', prompt: 'For each item, record the target outcome, format, reasoning demand, misconception targeted, points, and administration point.', height: 115},
    {heading: 'Diagnostic item drafts', prompt: 'Draft each scenario, stem, response options, correct answer and rationale, distractor diagnoses, confidence prompt, and feedback.', height: 135},
    {heading: 'Administration and accessibility', prompt: 'Specify timing, individual or peer-instruction sequence, permitted resources, units and notation, language load, response method, and accommodations.', height: 100},
    {heading: 'Evidence-use plan', prompt: 'Define response thresholds, interpretation rules, immediate teaching actions, and the course or laboratory improvement that will be recorded.', height: 105},
    {heading: 'Post-administration review', prompt: 'Review difficulty, discrimination if available, distractor performance, confidence alignment, unexpected interpretations, and revisions before reuse.', height: 100}
  ];
  const conceptTestRubricSections = [
    {heading: 'Outcome alignment', prompt: 'Rate the mapping between each item, target concept, observable evidence, and instructional decision. Record the level and evidence.', height: 75},
    {heading: 'Conceptual demand', prompt: 'Rate whether items elicit prediction, interpretation, comparison, explanation, and transfer rather than recall or routine arithmetic.', height: 75},
    {heading: 'Distractor quality', prompt: 'Rate plausibility, diagnostic value, misconception alignment, ambiguity, and whether one answer is clearly defensible.', height: 80},
    {heading: 'Clarity and accessibility', prompt: 'Rate concise wording, notation, units, visual and language load, construct relevance, and accessible response options.', height: 75},
    {heading: 'Feedback and instructional use', prompt: 'Rate the actionability of feedback and whether response patterns trigger a defined teaching or laboratory action.', height: 80},
    {heading: 'Evidence quality', prompt: 'Rate whether conclusions are supported by alignment, item performance, limitations, confidence or reasoning evidence, and repeated review.', height: 80},
    {heading: 'Revision priorities', prompt: 'Record required item changes, owner, evidence needed, and the next review point.', height: 90}
  ];
  const conceptQuestionSetSections = [
    {heading: 'Item 1 - Steady-state energy balance', prompt: 'For an insulated steady-state heat exchanger with no work interaction, select and justify the most defensible statement. Key concept: hot-stream heat loss and cold-stream heat gain should be approximately equal in magnitude.', height: 95},
    {heading: 'Item 2 - Required measurements', prompt: 'Identify the minimum measurements required to estimate hot-side heat-transfer rate when water properties are known. Key concept: mass flow rate and inlet and outlet temperatures are required.', height: 95},
    {heading: 'Item 3 - Energy imbalance', prompt: 'Interpret a consistent result where |Q hot| exceeds Q cold. Key concept: investigate environmental heat exchange and measurement uncertainty before rejecting conservation.', height: 95},
    {heading: 'Item 4 - Flow-rate trend', prompt: 'Predict a physically reasonable response when cold-side flow rate increases. Key concept: temperature rise can decrease while heat-transfer rate stays similar or increases.', height: 100},
    {heading: 'Item 5 - Improvement and trade-off', prompt: 'Select an improvement that links a heat-transfer mechanism to a fluid-system trade-off. Key concept: reduced fouling or increased turbulence may improve transfer while increasing pressure drop or pumping demand.', height: 105},
    {heading: 'Response review', prompt: 'For each item, record percent correct, most selected distractor, confidence pattern, misconception diagnosis, teaching response, and item revision.', height: 120}
  ];
  const cadDesignWorkbookSections = [
    {heading: 'Need, user, and design challenge', prompt: 'Describe the stakeholder, use environment, unmet need, and the specific function or decision the prototype must support.', height: 95},
    {heading: 'Requirements and constraints', prompt: 'Record measurable requirements, targets, constraints, verification methods, sources, and priorities. Include safety, accessibility, cost, material, and manufacturing limits where relevant.', height: 120},
    {heading: 'Concept generation and selection', prompt: 'Compare at least three concepts using working principles, advantages, risks, weighted criteria, evidence, and a documented selection rationale.', height: 115},
    {heading: 'CAD design intent', prompt: 'Record key features, parameters, relationships, interfaces, critical dimensions, tolerances, naming, version control, and how the model should respond to change.', height: 125},
    {heading: 'Design for additive manufacturing', prompt: 'Justify process, material, orientation, supports, wall thickness, infill, clearances, tolerances, post-processing, build time, and material use.', height: 125},
    {heading: 'Analysis and risk check', prompt: 'Document expected loads, failure modes, safety factors or simplified analysis, assumptions, interface risks, and simulation or hand calculations.', height: 105},
    {heading: 'Prototype verification plan', prompt: 'Map each requirement to a repeatable test, acceptance criterion, measurement method, result, and pass or revise decision.', height: 115},
    {heading: 'Evidence-based iteration', prompt: 'Trace observed issues and feedback to evidence, root cause, exact CAD or process change, expected effect, and the next verification step.', height: 110},
    {heading: 'Final design release', prompt: 'List released CAD, drawing, mesh, slicer, build-log, and test files with versions, known limitations, and reproduction notes.', height: 90}
  ];
  const cadPrototypeRubricSections = [
    {heading: 'Need and requirements', prompt: 'Rate stakeholder grounding, measurable and traceable requirements, constraints, prioritization, and verification planning. Enter the level and evidence.', height: 75},
    {heading: 'CAD model and design intent', prompt: 'Rate completeness, constraints, parameterization, feature organization, interfaces, tolerance control, robustness, and version traceability.', height: 80},
    {heading: 'Design for additive manufacturing', prompt: 'Rate justification of process, material, orientation, supports, walls, infill, tolerances, post-processing, time, and material use.', height: 80},
    {heading: 'Engineering analysis and risk', prompt: 'Rate assumptions, calculations or simulation, failure modes, safety factors, interface risks, and the validity of design decisions.', height: 80},
    {heading: 'Prototype testing', prompt: 'Rate repeatability, acceptance criteria, measurements, uncertainty, failure analysis, and traceability to requirements.', height: 80},
    {heading: 'Iteration and communication', prompt: 'Rate evidence-based revisions, file quality, version history, technical communication, reproducibility, and disclosure of limitations.', height: 85},
    {heading: 'Evaluator feedback', prompt: 'Record strengths, required corrections, and the highest-priority next iteration.', height: 95}
  ];
  const cadBuildLogSections = [
    {heading: 'File and geometry readiness', prompt: 'Confirm model version and units, watertight geometry, normals, wall thickness, clearances, critical dimensions, datum surfaces, export format, and file naming.', height: 110},
    {heading: 'Slicing and build plan', prompt: 'Record machine, process, material, orientation, layer height, nozzle, walls, infill, supports, adhesion, temperatures, speed, estimated time, and material with rationale.', height: 140},
    {heading: 'Pre-start authorization', prompt: 'Confirm machine condition, build surface, material path, ventilation, emergency stop, toolpath preview, collision and first-layer checks, operator training, and authorization.', height: 105},
    {heading: 'Build observations', prompt: 'Record time or layer, observations, defects, interventions, parameter changes, and effects on the validity of the prototype.', height: 115},
    {heading: 'Post-processing and inspection', prompt: 'Record support removal, surface condition, dimensions, tolerances, mass, material use, fit, motion, assembly, functional test, and pass or revise decisions.', height: 125},
    {heading: 'Failure analysis and next revision', prompt: 'Identify unmet requirements, evidence, likely root cause in geometry, material, or process, and the exact CAD or slicing change for the next build.', height: 110}
  ];
  const softwareExamPlannerSections = [
    {heading: 'Construct and evidence target', prompt: 'Define the engineering knowledge, software performance, judgement, and verification evidence being assessed. Separate essential competence from speed or interface familiarity.', height: 100},
    {heading: 'Authentic task and change request', prompt: 'Describe the inspect, plan, modify, verify, release, and explain stages with required outputs, captured process evidence, and time guidance.', height: 120},
    {heading: 'Controlled exam package', prompt: 'List starter files, task brief, dimensions, data, templates, versions, checksums, access rules, and submission locations. Record validation results.', height: 110},
    {heading: 'Environment and readiness', prompt: 'Verify software, version, license, add-ins, units, templates, autosave, workstations, peripherals, network, backup equipment, submission route, and accessibility arrangements.', height: 125},
    {heading: 'Permitted support and integrity', prompt: 'Define permitted references, built-in help, templates, internet or AI access, collaboration rules, invigilator assistance, metadata review, and process-evidence capture.', height: 105},
    {heading: 'Technical incident and contingency protocol', prompt: 'Define evidence, response, time adjustment, and authorization for crashes, corrupted files, workstation or license failure, submission failure, and student modeling errors.', height: 125},
    {heading: 'Scoring and moderation', prompt: 'Map criteria to evidence and weightings. Define alternate valid workflows, critical errors, partial credit, anchor submissions, evaluator calibration, and discrepancy resolution.', height: 115},
    {heading: 'Submission and evidence retention', prompt: 'Specify required native and neutral files, drawings or views, verification note, manifest, naming, validation, retention, privacy, and reproducibility requirements.', height: 110},
    {heading: 'Post-exam quality review', prompt: 'Record completion patterns, incidents, timing, scoring consistency, accessibility, evidence quality, student feedback, and required changes before reuse.', height: 100}
  ];
  const softwareExamRubricSections = [
    {heading: 'File and workflow management', prompt: 'Rate units, versions, references, naming, dependencies, checkpoints, recovery, and submission completeness. Enter the level and evidence.', height: 75},
    {heading: 'Model quality and design intent', prompt: 'Rate completeness, constraints, feature logic, parameterization, editability, robustness, and satisfaction of the change request.', height: 80},
    {heading: 'Engineering decisions', prompt: 'Rate interpretation of requirements and justification of dimensions, tolerances, materials, process decisions, and trade-offs.', height: 80},
    {heading: 'Verification and manufacturability', prompt: 'Rate dimensional, fit, interference, wall, process-limit, and release checks and whether evidence supports manufacturability.', height: 85},
    {heading: 'Outputs and technical communication', prompt: 'Rate accuracy and consistency of exports, drawings or views, notes, rationale, limitations, and independent review readiness.', height: 80},
    {heading: 'Professional practice', prompt: 'Rate systematic work, self-checking, documentation, controlled-condition compliance, integrity, and transparent limitation reporting.', height: 80},
    {heading: 'Evaluator feedback', prompt: 'Record strengths, critical corrections, and the next learning step.', height: 95}
  ];
  const softwareExamPackSections = [
    {heading: 'Candidate scenario and change request', prompt: 'Adapt the supplied assistive-device CAD model to a new container range while preserving the mounting datum, improving grip, meeting additive constraints, and maintaining the intended load path.', height: 115},
    {heading: 'Candidate task sequence', prompt: 'Inspect files and references; plan parameters and interfaces; modify the model; verify dimensions, fit, wall thickness, and printability; create outputs; explain decisions, trade-offs, limitations, and checks.', height: 130},
    {heading: 'Submission manifest', prompt: 'Record and validate the native model and dependencies, STL or 3MF export, drawing or annotated views, decision and verification note, filenames, and versions.', height: 115},
    {heading: 'Evaluator evidence guide', prompt: 'For feature history, constraints, parameters, verification checks, and released outputs, record expected evidence, critical errors, and acceptable alternate strategies.', height: 125},
    {heading: 'Technical incident record', prompt: 'Record time, observed issue and evidence, diagnosis, support provided, time adjustment, authorization, and whether the incident changes the validity of evidence.', height: 120},
    {heading: 'Post-exam moderation', prompt: 'Record scoring decisions, alternate workflows, anchor comparisons, discrepancies, technical issues, and task revisions before reuse.', height: 105}
  ];
  const ethicsCaseWorkbookSections = [
    {heading: 'Case framing and decision point', prompt: 'State the decision, authority, urgency, time horizon, uncertainty, and central ethical issue. Separate it from the broader technical problem.', height: 100},
    {heading: 'Facts, assumptions, and timeline', prompt: 'Record events, evidence sources, reliability, what is known, assumed, or disputed, and why each fact matters to the decision.', height: 120},
    {heading: 'Technical and organizational contributors', prompt: 'Analyze design, testing, review, quality, communication, documentation, incentives, schedule, cost, governance, and controls at individual, team, and system levels.', height: 125},
    {heading: 'Affected parties, rights, and power', prompt: 'Map interests, rights, vulnerabilities, benefits, harms, voice, power, inclusion, and the engagement required for each affected party.', height: 120},
    {heading: 'Professional obligations and standards', prompt: 'Apply public protection, competence, due care, honesty, disclosure, conflicts of interest, employer and client duties, professional codes, law, policy, and standards.', height: 125},
    {heading: 'Options and consequences', prompt: 'Compare at least three feasible options, who benefits or bears risk, short- and long-term effects, reversibility, and duties supported or breached.', height: 120},
    {heading: 'Ethical reasoning check', prompt: 'Evaluate options using consequences, duties and rights, fairness and equity, character, care and relationships, and public-interest reasoning. Identify agreement and conflict.', height: 115},
    {heading: 'Defensible decision and safeguards', prompt: 'State the decision, evidence, rejected alternatives, uncertainty, immediate safeguards, monitoring, and conditions for reconsideration.', height: 110},
    {heading: 'Communication and escalation', prompt: 'Plan audiences, authorities, evidence, messages, channels, timing, escalation triggers, confidentiality, and retained records.', height: 115},
    {heading: 'Reflection and transfer', prompt: 'Identify warning signs, organizational conditions, professional habits, and system changes that should influence future engineering practice.', height: 95}
  ];
  const ethicsRubricSections = [
    {heading: 'Evidence and case framing', prompt: 'Rate decision framing, evidence quality, source reliability, timeline, assumptions, uncertainty, and avoidance of hindsight. Enter the level and evidence.', height: 80},
    {heading: 'Affected parties and power', prompt: 'Rate analysis of interests, rights, vulnerability, harms, benefits, voice, power, inclusion, and engagement.', height: 80},
    {heading: 'Professional duties', prompt: 'Rate application and prioritization of public protection, competence, honesty, due care, standards, law, and organizational obligations.', height: 85},
    {heading: 'Ethical reasoning', prompt: 'Rate comparison of feasible options using consequences, rights and duties, equity, relationships, character, engineering evidence, and counterarguments.', height: 90},
    {heading: 'Decision and accountable action', prompt: 'Rate feasibility, justification, safeguards, escalation, communication, monitoring, reconsideration triggers, and public-interest protection.', height: 90},
    {heading: 'Reflection and communication', prompt: 'Rate respectful communication, intellectual humility, transfer to professional conduct, and individual and system-level learning.', height: 80},
    {heading: 'Evaluator feedback', prompt: 'Record strengths, required corrections, and the next learning step.', height: 95}
  ];
  const ethicsDecisionRecordSections = [
    {heading: 'Concern and immediate public-protection check', prompt: 'Record the decision, condition, omission, or request; immediate risks; temporary safeguards or work pause; and who has authority to act now.', height: 115},
    {heading: 'Evidence and uncertainty log', prompt: 'Record evidence, source reliability, what it supports, gaps, uncertainty, and the next verification action.', height: 115},
    {heading: 'Duties, affected parties, and conflicts', prompt: 'Map public, community, employer, client, regulator, profession, and team interests, rights, duties, potential harms, pressures, and priority rationale.', height: 125},
    {heading: 'Options and proportional response', prompt: 'Compare options, expected benefits, risks and burdens, duties supported, safeguards, reversibility, and proportionality.', height: 110},
    {heading: 'Escalation pathway', prompt: 'Record each person or authority, evidence communicated, requested action, response deadline, next trigger, confidentiality, and retained record.', height: 125},
    {heading: 'Decision and justification', prompt: 'Document the final decision, evidence, duties, rejected alternatives, uncertainty, proportionality, and public-interest rationale.', height: 110},
    {heading: 'Communication, monitoring, and follow-up', prompt: 'Record actions, owners, due dates, monitoring evidence, reconsideration triggers, and system-level prevention.', height: 115},
    {heading: 'Record integrity and learning', prompt: 'List retained records, access restrictions, factual corrections, lessons learned, and recommended procedural or governance changes.', height: 95}
  ];
  const ethicsEssayPlannerSections = [
    {heading: 'Learning outcomes and evidence', prompt: 'Map case framing, stakeholder and duty analysis, ethical reasoning, professional judgement, and accountable action to observable essay evidence and criterion weights.', height: 115},
    {heading: 'Case evidence packet', prompt: 'List the narrative, timeline, technical artifacts, correspondence, affected-party perspectives, professional codes, laws, policies, and standards with purpose, reliability, and limitations.', height: 125},
    {heading: 'Essay question and decision role', prompt: 'Define the writer role, decision point, authority, urgency, required recommendation, and a prompt that requires evaluation rather than summary.', height: 100},
    {heading: 'Required argument structure', prompt: 'Specify thesis, case framing, affected parties and duties, at least three options, multiple ethical frameworks, strongest counterargument, recommendation, safeguards, escalation, monitoring, and reconsideration.', height: 135},
    {heading: 'Source, citation, and integrity conditions', prompt: 'Define citation style, source expectations, case-evidence handling, collaboration, permitted tools or AI use, disclosure, privacy, and consequences for unsupported or fabricated claims.', height: 110},
    {heading: 'Accessibility and choice', prompt: 'Review language load, sensitive content, source formats, alternative roles or cases, accommodations, and equivalence of reasoning demand.', height: 95},
    {heading: 'Feedback and drafting sequence', prompt: 'Plan checkpoints for evidence map, thesis, outline, draft, peer or instructor feedback, revision, and final reflection.', height: 105},
    {heading: 'Scoring and moderation', prompt: 'Define criterion weights, critical omissions, acceptable alternative conclusions, anchor essays, calibration, review, and discrepancy resolution.', height: 105},
    {heading: 'Evidence use and course improvement', prompt: 'Specify achievement summaries, retained work, privacy controls, and how patterns will improve ethics instruction or future cases.', height: 90}
  ];
  const ethicsEssayRubricSections = [
    {heading: 'Case framing and evidence', prompt: 'Rate decision framing, evidence accuracy, assumptions, uncertainty, source reliability, timeline, and avoidance of hindsight. Enter the level and evidence.', height: 80},
    {heading: 'Affected parties and professional duties', prompt: 'Rate analysis of rights, harms, vulnerability, power, public interest, professional obligations, and conflicts among duties.', height: 85},
    {heading: 'Ethical analysis of options', prompt: 'Rate comparison of feasible options using multiple ethical frameworks, engineering evidence, uncertainty, systemic effects, and trade-offs.', height: 90},
    {heading: 'Thesis, counterargument, and judgement', prompt: 'Rate thesis clarity, reasoning chain, strongest counterargument, rebuttal, concessions, and defensibility of professional judgement.', height: 90},
    {heading: 'Recommendation and accountable action', prompt: 'Rate feasibility, safeguards, communication, escalation, monitoring, reconsideration triggers, and system-level prevention.', height: 90},
    {heading: 'Organization, style, and citation', prompt: 'Rate structure, coherence, professional language, source quality, attribution, citation accuracy, and transparent tool-use disclosure.', height: 85},
    {heading: 'Evaluator feedback', prompt: 'Record strengths, required revision, and the next learning step.', height: 95}
  ];
  const ethicsEssayMapSections = [
    {heading: 'Decision question and boundaries', prompt: 'Record the decision, decision-maker, authority, urgency, time horizon, scope, and what remains outside the analysis.', height: 95},
    {heading: 'Evidence, assumptions, and uncertainty', prompt: 'Map claims and facts to sources, citations, reliability, known, assumed, or disputed status, uncertainty, and use in the argument.', height: 120},
    {heading: 'Affected parties and duties', prompt: 'Map interests, rights, vulnerability, harms, benefits, power, voice, public interest, and professional obligations.', height: 120},
    {heading: 'Options and ethical lenses', prompt: 'Compare at least three options using consequences, duties and rights, fairness and equity, care and relationships, and professional character.', height: 130},
    {heading: 'Thesis and reasoning chain', prompt: 'Draft the recommended action, supporting reasons and evidence, safeguards, escalation, monitoring, uncertainty, and limitations.', height: 115},
    {heading: 'Strongest counterargument and response', prompt: 'State the strongest objection, why a reasonable person might accept it, the evidence-based response, and any concession or thesis revision.', height: 110},
    {heading: 'Essay outline', prompt: 'Plan the introduction, case framing, ethical analysis, counterargument, recommendation, evidence and citations, and links back to the thesis.', height: 120},
    {heading: 'Citation and integrity log', prompt: 'Record each source, key evidence, citation status, quotation or paraphrase check, and disclosure of permitted tools or AI use.', height: 110}
  ];
  let pdfSections = type === 'rubric' ? rubricSections : (isAssessment ? assessmentSections : activitySections);
  if (isHeatExchangerLab) {
    pdfSections = type === 'rubric'
      ? heatExchangerRubricSections
      : type === 'lab-checklist'
        ? heatExchangerChecklistSections
        : heatExchangerWorksheetSections;
  } else if (isConceptTestQuiz) {
    pdfSections = type === 'rubric'
      ? conceptTestRubricSections
      : type === 'concept-question-set'
        ? conceptQuestionSetSections
        : conceptTestDesignSections;
  } else if (isCadPrintingChallenge) {
    pdfSections = type === 'rubric'
      ? cadPrototypeRubricSections
      : type === 'cad-build-log'
        ? cadBuildLogSections
        : cadDesignWorkbookSections;
  } else if (isSoftwarePracticalExam) {
    pdfSections = type === 'rubric'
      ? softwareExamRubricSections
      : type === 'software-exam-pack'
        ? softwareExamPackSections
        : softwareExamPlannerSections;
  } else if (isEthicsCaseStudy) {
    pdfSections = type === 'rubric'
      ? ethicsRubricSections
      : type === 'ethics-decision-record'
        ? ethicsDecisionRecordSections
        : ethicsCaseWorkbookSections;
  } else if (isEthicalDilemmaEssay) {
    pdfSections = type === 'rubric'
      ? ethicsEssayRubricSections
      : type === 'ethics-essay-map'
        ? ethicsEssayMapSections
        : ethicsEssayPlannerSections;
  }
  const pdfTemplate = {
    title: documentName,
    subtitle: itemTitle,
    metadata: commonMetadata,
    sections: pdfSections
  };
  downloadBlob(createFillablePdf(pdfTemplate), `${filename}.pdf`);
}

function closePopup() {
  popup.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocusedElement) lastFocusedElement.focus();
}

resourceNavButtons.forEach(button => {
  button.addEventListener('click', () => showResource(button.dataset.resource));
});
backToCases.addEventListener('click', () => {
  document.getElementById('resource-cases').classList.remove('reading');
  caseStudyReader.hidden = true;
  caseStudyList.hidden = false;
  caseStudyList.querySelector('.case-study-card')?.focus();
});
// ==========================================
// TEMPLATE DOWNLOAD HANDLER
// Works for both learning activities and assessment methods
// ==========================================

document.addEventListener('click', function(event) {

  // Identify the clicked download button.
  const button = event.target.closest('.download-button[data-template]');

  if (!button) return;

  event.preventDefault();

  // Find the activity or assessment currently selected.
  const selectedItem = document.querySelector('.rectangle.selected');

  if (selectedItem) {

    currentItemId = selectedItem.id;

    currentResourceType = selectedItem.classList.contains('white')
      ? 'assessment'
      : 'activity';

    currentCategoryId = categoryForItem(
      currentItemId,
      currentResourceType === 'assessment' ? 'assessment' : 'learning',
      currentResourceType
    );
  }

  // Make sure the selected item exists.
  if (
    !currentItemId ||
    !currentCategoryId ||
    !document.getElementById(currentItemId)
  ) {
    console.error(
      'Template download stopped: no activity or assessment is selected.'
    );
    alert('Please close this window and select an activity or assessment again.');
    return;
  }

  // Get the requested template and format.
  const templateType = button.dataset.template || 'planner';

  const fileFormat = (
    button.dataset.format || 'word'
  ).toLowerCase();

  // Generate and download the requested file.
  try {

    downloadTemplate(templateType, fileFormat);

  } catch (error) {

    console.error('Template download failed:', {
      item: currentItemId,
      template: templateType,
      format: fileFormat,
      error: error
    });

    alert(
      'The template could not be generated. Please open the browser console and check the error.'
    );

  }

});

//WORK IN PROGRESS


// Make every activity and assessment guide clickable.
document.querySelectorAll('.rectangle').forEach(rect => {

  // Make clickable boxes accessible using a keyboard.
  rect.setAttribute('role', 'button');
  rect.setAttribute('tabindex', '0');

  // This function opens the selected activity or assessment.
  const openPopup = () => {

    document.querySelectorAll('.rectangle').forEach(element =>
      element.classList.remove('selected')
    );

    rect.classList.add('selected');

    if (rect.classList.contains('grey')) {
      renderActivityResources(rect.id);
    } else {
      renderAssessmentResources(rect.id);
    }

    lastFocusedElement = document.activeElement;
    popup.hidden = false;
    document.body.classList.add('modal-open');
    closeBtn.focus();
  };

  // Open the pop-up when clicked.
  rect.addEventListener('click', openPopup);

  // Allow keyboard users to open the pop-up with Enter or Space.
  rect.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openPopup();
    }
  });
});


closeBtn.addEventListener('click', closePopup);
popup.addEventListener('click', event => {
  if (event.target === popup) closePopup();
});
window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !popup.hidden) closePopup();
});
