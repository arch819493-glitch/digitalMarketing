(function () {
            "use strict";

            // -----------------------------------------------------------------
            // 1. Mobile Navigation Toggle
            // -----------------------------------------------------------------
            const mobileMenuBtn = document.getElementById("mobileMenuBtn");
            const mobileMenu = document.getElementById("mobileMenu");
            const menuIconOpen = document.getElementById("menuIconOpen");
            const menuIconClose = document.getElementById("menuIconClose");

            if (mobileMenuBtn && mobileMenu) {
                mobileMenuBtn.addEventListener("click", function () {
                    const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
                    mobileMenuBtn.setAttribute("aria-expanded", String(!isExpanded));
                    mobileMenu.classList.toggle("hidden");
                    menuIconOpen.classList.toggle("hidden");
                    menuIconClose.classList.toggle("hidden");
                });

                document.querySelectorAll(".mobile-nav-link").forEach(function (link) {
                    link.addEventListener("click", function () {
                        mobileMenu.classList.add("hidden");
                        mobileMenuBtn.setAttribute("aria-expanded", "false");
                        menuIconOpen.classList.remove("hidden");
                        menuIconClose.classList.add("hidden");
                    });
                });
            }

            // -----------------------------------------------------------------
            // 2. Interactive Services Tabs Data & Renderer
            // -----------------------------------------------------------------
            const SERVICES_DATA = {
                seo: {
                    badge: "Organic Search & Authority",
                    title: "SEO & Content Strategy",
                    summary: "Build compounding organic visibility across high-intent commercial keywords, local search, and problem-aware content clusters without relying solely on ad spend.",
                    deliverables: [
                        "Technical SEO audit, indexation fixes & Core Web Vitals optimization",
                        "Search-intent keyword mapping across TOFU, MOFU & BOFU pages",
                        "Topic cluster briefs, on-page optimization & internal link architecture",
                        "Monthly Search Console ranking, CTR & organic conversion tracking"
                    ],
                    outcome: "Typical Impact: Sustainable non-branded organic growth and lower blended customer acquisition cost."
                },
                paid: {
                    badge: "High-Intent Demand & Scaling",
                    title: "Paid Ads (Google & Meta Ads)",
                    summary: "Capture ready-to-buy search demand on Google and scale thumb-stopping creative funnels across Instagram and Facebook with strict ROAS guardrails.",
                    deliverables: [
                        "Google Search, Performance Max & high-intent campaign structuring",
                        "Meta Ads hook testing, audience segmentation & retargeting flows",
                        "Negative keyword hygiene, budget pacing & wasted-spend elimination",
                        "Conversion tracking alignment & weekly ROAS / CPA optimization"
                    ],
                    outcome: "Typical Impact: Faster lead generation and profitable paid acquisition across key markets."
                },
                social: {
                    badge: "Audience Trust & Share of Voice",
                    title: "Social Media & Brand Growth",
                    summary: "Turn social channels from passive feeds into recognizable brand touchpoints through structured content pillars, short-form video hooks, and founder/brand positioning.",
                    deliverables: [
                        "Monthly content calendar aligned with product launches & campaigns",
                        "Short-form video & carousel hook frameworks for Instagram & LinkedIn",
                        "Audience engagement playbooks & creator collaboration alignment",
                        "Reach, watch-time retention & profile-to-website click tracking"
                    ],
                    outcome: "Typical Impact: Stronger brand recall, warmer inbound leads, and higher organic engagement."
                },
                cro: {
                    badge: "Funnel Efficiency & Revenue Lift",
                    title: "Conversion Rate Optimization (CRO)",
                    summary: "Maximize the value of every visitor already landing on your site by removing friction in messaging, trust signals, forms, and checkout or inquiry flows.",
                    deliverables: [
                        "Landing page hierarchy, value-proposition & CTA clarity audits",
                        "User journey drop-off analysis & form/checkout friction reduction",
                        "Social proof, comparison tables & objection-handling blocks",
                        "Structured A/B test hypotheses prioritized by impact & effort"
                    ],
                    outcome: "Typical Impact: Higher lead or sales conversion rates from the same traffic volume."
                }
            };

            const serviceTabs = document.querySelectorAll(".service-tab-btn");
            const serviceDetailPanel = document.getElementById("serviceDetailPanel");

            function renderServicePanel(key) {
                const item = SERVICES_DATA[key] || SERVICES_DATA.seo;
                if (!serviceDetailPanel) return;

                const listHtml = item.deliverables.map(function (point) {
                    return `<li class="flex items-start gap-2.5 text-sm text-slate-700">
                        <span class="mt-1 w-2 h-2 rounded-full bg-teal-500 shrink-0"></span>
                        <span>${point}</span>
                    </li>`;
                }).join("");

                serviceDetailPanel.innerHTML = `
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div class="lg:col-span-6 space-y-3">
                            <span class="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider">
                                ${item.badge}
                            </span>
                            <h3 class="text-2xl font-extrabold text-slate-900">${item.title}</h3>
                            <p class="text-slate-600 leading-relaxed">${item.summary}</p>
                            <div class="p-4 rounded-xl bg-white border border-teal-200 text-sm font-semibold text-teal-800">
                                ${item.outcome}
                            </div>
                        </div>
                        <div class="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
                            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">Key Deliverables</h4>
                            <ul class="space-y-3">${listHtml}</ul>
                        </div>
                    </div>
                `;
            }

            serviceTabs.forEach(function (btn) {
                btn.addEventListener("click", function () {
                    const selectedKey = btn.getAttribute("data-service-tab");
                    serviceTabs.forEach(function (tab) {
                        const active = tab === btn;
                        tab.setAttribute("aria-selected", String(active));
                        if (active) {
                            tab.className = "service-tab-btn px-4 py-2.5 sm:px-5 sm:py-3 rounded-lg text-sm font-semibold bg-indigo-600 text-white shadow-sm transition-all";
                        } else {
                            tab.className = "service-tab-btn px-4 py-2.5 sm:px-5 sm:py-3 rounded-lg text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all";
                        }
                    });
                    renderServicePanel(selectedKey);
                });
            });

            renderServicePanel("seo");

            // -----------------------------------------------------------------
            // 3. Filterable Case Studies Data & Renderer
            // -----------------------------------------------------------------
            const CASE_STUDIES = [
                {
                    category: "SEO",
                    client: "KayaBotanicals India (D2C Skincare)",
                    title: "Scaling Non-Branded Organic Search Traffic",
                    challenge: "High reliance on paid ads with stagnant organic blog traffic and unoptimized ingredient/routine pages.",
                    strategy: "Built search-intent product guides, fixed technical crawl bloat, and strengthened internal links to money pages.",
                    outcome: "+192% organic sessions in 5 months & 2.4x organic revenue share"
                },
                {
                    category: "Paid Ads",
                    client: "UrbanNest Home & Living",
                    title: "Profitable Google & Meta Funnel Restructuring",
                    challenge: "Rising cost per acquisition (CPA) and fragmented ad sets splitting learning budgets across similar audiences.",
                    strategy: "Consolidated Meta campaign structure with fresh problem-led video hooks and tightened Google Search exact/phrase match.",
                    outcome: "4.6x blended ROAS and -31% reduction in cost per qualified order"
                },
                {
                    category: "Social Growth",
                    client: "FinLedger SMB Advisory",
                    title: "LinkedIn & Short-Form Authority Engine",
                    challenge: "Low inbound brand recall among founder and finance decision-makers despite strong product retention.",
                    strategy: "Launched weekly practical tax/cash-flow breakdowns, crisp carousels, and clear CTA lead magnets.",
                    outcome: "3.2x monthly inbound demo inquiries & +8,400 targeted followers"
                },
                {
                    category: "Paid Ads",
                    client: "SkillForge Career Cohort",
                    title: "High-Intent Lead Funnel & Retargeting Lift",
                    challenge: "High ad click volume but low syllabus-download and discovery-call booking completion rates.",
                    strategy: "Segmented campaign messaging by career stage and deployed 7-day proof-heavy retargeting sequences.",
                    outcome: "-38% cost per booked call with higher call-to-enrollment show rate"
                },
                {
                    category: "SEO",
                    client: "MedBridge Diagnostics Network",
                    title: "Local & Service Page Search Dominance",
                    challenge: "Key diagnostic test pages ranked outside top 10 in target city searches due to thin, duplicate copy.",
                    strategy: "Created structured test-preparation pages, FAQ schema-ready answers, and local landing clusters.",
                    outcome: "24 high-intent keywords moved into Top 3 SERP positions"
                },
                {
                    category: "Social Growth",
                    client: "RoastCraft Specialty Coffee",
                    title: "Community & Reel Retention Growth Loop",
                    challenge: "Short videos earned views but failed to drive repeat brewing-guide engagement or store visits.",
                    strategy: "Introduced 3-second brewing hook templates, relatable morning routines, and pinned collection highlights.",
                    outcome: "+54% average reel watch completion & +46% social referral traffic"
                }
            ];

            const caseStudiesGrid = document.getElementById("caseStudiesGrid");
            const filterButtons = document.querySelectorAll(".case-filter-btn");

            function renderCaseStudies(filterCategory) {
                if (!caseStudiesGrid) return;
                const filtered = filterCategory === "All"
                    ? CASE_STUDIES
                    : CASE_STUDIES.filter(function (c) { return c.category === filterCategory; });

                caseStudiesGrid.innerHTML = filtered.map(function (study) {
                    const badgeStyle = study.category === "SEO"
                        ? "bg-indigo-100 text-indigo-700"
                        : study.category === "Paid Ads"
                            ? "bg-teal-100 text-teal-800"
                            : "bg-slate-200 text-slate-800";

                    return `
                        <article class="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-card hover:border-indigo-300 transition-all">
                            <div>
                                <div class="flex items-center justify-between gap-2 mb-3">
                                    <span class="px-3 py-1 rounded-full text-xs font-bold ${badgeStyle}">
                                        ${study.category}
                                    </span>
                                    <span class="text-xs font-medium text-slate-500">${study.client}</span>
                                </div>
                                <h3 class="text-lg font-extrabold text-slate-900 mb-3">${study.title}</h3>
                                <div class="space-y-2.5 text-sm text-slate-600">
                                    <p><strong class="text-slate-800">Challenge:</strong> ${study.challenge}</p>
                                    <p><strong class="text-slate-800">Strategy:</strong> ${study.strategy}</p>
                                </div>
                            </div>
                            <div class="mt-5 pt-4 border-t border-slate-100">
                                <p class="text-xs font-bold uppercase tracking-wider text-teal-700 mb-1">Outcome</p>
                                <p class="text-sm font-bold text-slate-900">${study.outcome}</p>
                            </div>
                        </article>
                    `;
                }).join("");
            }

            filterButtons.forEach(function (btn) {
                btn.addEventListener("click", function () {
                    const category = btn.getAttribute("data-filter");
                    filterButtons.forEach(function (b) {
                        const isSelected = b === btn;
                        if (isSelected) {
                            b.className = "case-filter-btn px-4 py-2 rounded-lg text-sm font-semibold bg-slate-900 text-white transition-all";
                        } else {
                            b.className = "case-filter-btn px-4 py-2 rounded-lg text-sm font-semibold bg-white border border-slate-200 text-slate-700 hover:border-indigo-400 transition-all";
                        }
                    });
                    renderCaseStudies(category);
                });
            });

            renderCaseStudies("All");

            // -----------------------------------------------------------------
            // 4. Interactive Campaign ROI / Budget Estimator
            // -----------------------------------------------------------------
            const budgetRange = document.getElementById("budgetRange");
            const cvrRange = document.getElementById("cvrRange");
            const valueRange = document.getElementById("valueRange");

            const budgetDisplay = document.getElementById("budgetDisplay");
            const cvrDisplay = document.getElementById("cvrDisplay");
            const valueDisplay = document.getElementById("valueDisplay");

            const estTraffic = document.getElementById("estTraffic");
            const estLeads = document.getElementById("estLeads");
            const estReturn = document.getElementById("estReturn");
            const estRoasBadge = document.getElementById("estRoasBadge");

            function formatINR(num) {
                return "₹" + Math.round(num).toLocaleString("en-IN");
            }

            function updateEstimator() {
                if (!budgetRange || !cvrRange || !valueRange) return;

                const budget = parseFloat(budgetRange.value) || 150000;
                const cvr = parseFloat(cvrRange.value) || 3.5;
                const avgValue = parseFloat(valueRange.value) || 3200;

                // Baseline illustrative cost-per-visit of ₹12 for planning simulation
                const blendedCostPerVisit = 12;
                const traffic = Math.round(budget / blendedCostPerVisit);
                const leads = Math.max(1, Math.round(traffic * (cvr / 100)));
                const grossReturn = leads * avgValue;
                const estimatedMultiple = budget > 0 ? (grossReturn / budget).toFixed(2) : "0.00";

                budgetDisplay.textContent = formatINR(budget);
                cvrDisplay.textContent = cvr.toFixed(1) + "%";
                valueDisplay.textContent = formatINR(avgValue);

                estTraffic.textContent = traffic.toLocaleString("en-IN");
                estLeads.textContent = leads.toLocaleString("en-IN");
                estReturn.textContent = formatINR(grossReturn);
                estRoasBadge.textContent = "Est. Return: " + estimatedMultiple + "x";
            }

            [budgetRange, cvrRange, valueRange].forEach(function (input) {
                if (input) {
                    input.addEventListener("input", updateEstimator);
                }
            });

            updateEstimator();

            // -----------------------------------------------------------------
            // 5. Contact / Inquiry Form Validation & Confirmation Feedback
            // -----------------------------------------------------------------
            const inquiryForm = document.getElementById("inquiryForm");
            const fullNameInput = document.getElementById("fullName");
            const emailInput = document.getElementById("emailAddress");
            const serviceSelect = document.getElementById("serviceInterest");
            const budgetSelect = document.getElementById("monthlyBudgetSelect");
            const messageInput = document.getElementById("projectMessage");

            const nameError = document.getElementById("nameError");
            const emailError = document.getElementById("emailError");
            const messageError = document.getElementById("messageError");
            const formConfirmation = document.getElementById("formConfirmation");
            const confirmationSummary = document.getElementById("confirmationSummary");

            if (inquiryForm) {
                inquiryForm.addEventListener("submit", function (event) {
                    event.preventDefault();

                    const nameVal = fullNameInput.value.trim();
                    const emailVal = emailInput.value.trim();
                    const messageVal = messageInput.value.trim();
                    const serviceVal = serviceSelect.value;
                    const budgetVal = budgetSelect.value;

                    const isNameValid = nameVal.length >= 2;
                    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
                    const isMessageValid = messageVal.length >= 10;

                    nameError.classList.toggle("hidden", isNameValid);
                    emailError.classList.toggle("hidden", isEmailValid);
                    messageError.classList.toggle("hidden", isMessageValid);

                    if (!isNameValid || !isEmailValid || !isMessageValid) {
                        formConfirmation.classList.add("hidden");
                        return;
                    }

                    confirmationSummary.textContent =
                        `Received inquiry from ${nameVal} (${emailVal}) for ${serviceVal} (${budgetVal}). Archana Kumari's consulting workflow will follow up with audit availability.`;
                    formConfirmation.classList.remove("hidden");
                    inquiryForm.reset();
                });
            }

            // Keep footer year current
            const yearEl = document.getElementById("currentYear");
            if (yearEl) {
                yearEl.textContent = String(new Date().getFullYear());
            }
        })();
