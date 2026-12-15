/* =====================================================================
   EXAM CONTENT: this is the ONLY file that changes for a new exam.
   Unit 6/12 – Principles of Management · Rutherford Farm Park
   ===================================================================== */
window.EXAM = {
  id: "unit6-12-rutherford-farm-park",      // progress is saved per id, so a new exam starts fresh
  title: "Principles of Management",
  subtitle: "Unit 6/12 · Rutherford Farm Park",
  examDate: "2027-01-15",                     // Friday 15 January 2027: players see a countdown and daily target
  timing: { mockN: 44, mockMin: 35 },        // Mock Test: 44 questions (one per mark of an activity) in 35 minutes

  categories: [
    { id: "goals",  name: "Exam & Goals",                  desc: "Format, marks, the brief, the four goals" },
    { id: "figs",   name: "The Figures",                   desc: "2024–2026 numbers, margins, gaps" },
    { id: "a1",     name: "Activity 1: Management",        desc: "Daniel, decisions, mistakes, strategy" },
    { id: "a2",     name: "Activity 2: HR",                desc: "Motivation, retention, agency staff, planning" },
    { id: "theory", name: "Theories & Terms",              desc: "Herzberg, Maslow, leadership styles, TNA" },
    { id: "recs",   name: "Recommendations & Drawbacks",   desc: "Fixes, the competing farm park, trade-offs" },
    { id: "tech",   name: "Exam Technique",                desc: "Structure, evidence, application" },
    { id: "fake",   name: "Spot the Fake",                 desc: "Find the tampered statement" }
  ],

  /* ---------- FIGURES TABLE (questions are generated automatically) ----------
     pre/suf = prefix/suffix, dec = decimals, step = size of invented wrong answers,
     max = cap (100 for percentages), key = one of the "memorise these" figures */
  table: {
    years: [2024, 2025, 2026],
    rows: [
      { id: "turn", label: "labour turnover",        vals: [35, 52, 71],                 suf: "%", step: 4, max: 100, key: true },
      { id: "lsat", label: "labour satisfaction",    vals: [65, 42, 23],                 suf: "%", step: 4, max: 100, key: true },
      { id: "abs",  label: "labour absenteeism",     vals: [10, 13, 18],                 suf: "%", step: 2, max: 100, key: true },
      { id: "rev",  label: "sales revenue",          vals: [334311, 302429, 295421],     pre: "£", step: 6000, key: true },
      { id: "prof", label: "profit",                 vals: [32321, 26582, 15385],        pre: "£", step: 2000, key: true },
      { id: "csat", label: "customer satisfaction",  vals: [95, 89, 70],                 suf: "%", step: 4, max: 100, key: true }
    ]
  },

  /* ---------- MULTIPLE CHOICE: [question, correct, [3 wrong], explanation, hint, level 1–4] ---------- */
  mcq: {
    goals: [
      ["How long is the exam?", "3 hours", ["2 hours", "90 minutes", "4 hours"], "Three hours, 88 marks, two activities.", "Longer than two hours, shorter than four.", 1],
      ["How many marks is the whole exam worth?", "88", ["44", "80", "100"], "Two activities at 44 marks each.", "Double the marks of one activity.", 1],
      ["How many marks is each activity worth?", "44", ["22", "40", "88"], "44 + 44 = 88.", "Half of the total.", 1],
      ["What do you produce for Activity 1?", "A business report about management and leadership", ["A presentation about HR management", "An essay about farming", "A sales spreadsheet"], "Activity 1 is a report; Activity 2 is a presentation.", "It is a written document, not slides.", 1],
      ["What do you produce for Activity 2?", "A presentation with speaker notes about human resource management", ["A business report about management", "A one-page memo about visitor numbers", "A poster about the competing farm park"], "Detailed explanation goes in the speaker notes.", "It has slides and notes.", 1],
      ["In the set task brief, who are you?", "A researcher for a management consultancy company contracted by Rutherford Farm Park", ["An assistant to Daniel Smith at the farm park", "A member of the Rutherford family", "An agency worker at the farm park"], "Your line manager has asked you to help prepare for a meeting with Rutherford Farm Park.", "You work for an outside company, not the farm park.", 1],
      ["How many hours does your line manager advise you to spend preparing?", "Six hours", ["Two hours", "Three hours", "Ten hours"], "Three hours is the length of the exam, not the preparation time.", "More than the exam, fewer than ten.", 1],
      ["What does the brief say about the actual tasks?", "Your line manager will contact you in the next few weeks once they finalise them", ["They are printed in the Part A booklet", "You choose your own tasks", "They are the same as last year’s"], "Part A is the information you familiarise yourself with beforehand.", "The tasks are not in Part A.", 2],
      ["Who is your work ultimately for?", "Rutherford Farm Park (via your line manager)", ["Daniel’s employees", "The competing farm park", "The farm park’s visitors"], "The brief says your line manager is preparing for a meeting with Rutherford Farm Park.", "The client of the consultancy.", 2],
      ["Which of these is one of Rutherford Farm Park’s four goals?", "Achieve at least 70% employee satisfaction", ["Open a second farm park", "Achieve a 15% net profit margin", "Achieve 100% customer satisfaction"], "Goals: above 90% customer satisfaction, at least 70% employee satisfaction, labour turnover of 20% at most, 10% net profit margin.", "It is about how happy the staff are.", 1],
      ["Which of these is NOT one of the four goals?", "Introduce a staff shuttle from the train station", ["Above 90% customer satisfaction", "Labour turnover of 20% at most", "A 10% net profit margin"], "A shuttle is a possible recommendation, not a goal.", "One option is a way of reaching a goal, not a goal.", 2],
      ["What customer satisfaction is the farm park aiming for?", "Above 90%", ["At least 70%", "Exactly 95%", "Above 80%"], "It reached 95% in 2024 but only 70% in 2026.", "A high figure, higher than the employee target.", 1],
      ["What employee satisfaction is the farm park aiming for?", "At least 70%", ["Above 90%", "At least 50%", "100%"], "Labour satisfaction was 65% in 2024, so even then it was below target.", "The lowest of the percentage goals.", 1],
      ["What is the maximum labour turnover the farm park wants?", "20%", ["10%", "35%", "71%"], "Turnover was 35% in 2024 and 71% in 2026.", "A low figure, but not 10%.", 1],
      ["What net profit margin is the farm park aiming for?", "10%", ["5.2%", "9.7%", "20%"], "The 2024 margin was about 9.7% and the 2026 margin about 5.2%.", "A round number.", 1],
      ["Who was hired to manage the farm park?", "Daniel Smith", ["A local agency", "A member of the Rutherford family", "A manager from a competing farm park"], "He has a background in managing local tourist attractions.", "A tourism manager.", 1],
      ["What did the Rutherfords decide to do once Daniel was hired?", "Focus on farming the land and leave all farm park decisions to Daniel", ["Approve every farm park decision themselves", "Sell the farm", "Run the cafe themselves"], "This gave Daniel complete control over the farm park.", "They stepped back from the farm park.", 2],
      ["Why did the Rutherfords diversify the farm?", "Rising costs had put the farm under financial pressure", ["The farm was brand new", "Daniel told them to", "A competitor offered to buy it"], "They converted the farm into a family farm park three years ago.", "Money.", 1],
      ["What does the farm park offer visitors?", "A soft play area, a cafe and a petting farm, plus school trips and children’s parties", ["A hotel, a spa and a golf course", "A farm shop and tractor repairs", "Rides and a cinema"], "It combines entertainment with educational experiences.", "A family attraction.", 1],
      ["How many slides does your teacher recommend for Activity 2?", "5", ["3", "7", "10"], "Introduction, three HR issues, conclusion.", "1 + 3 + 1.", 1],
      ["Which slides should cover the three HR issues?", "Slides 2, 3 and 4", ["Slides 1, 2 and 3", "Slides 3, 4 and 5", "Slide 2 only"], "Slide 1 = introduction, slide 5 = conclusion.", "They sit between the intro and conclusion.", 1],
      ["Where do the detailed explanations belong in Activity 2?", "In the speaker notes", ["Crowded onto the slides", "In an appendix slide", "Only in the introduction slide"], "Keep the slides clean; the speaker notes carry the detail.", "Not on the slides.", 1],
      ["How many main issues does the Activity 1 report examine?", "3", ["2", "4", "5"], "Each gets problem, theory, application, impact, recommendation and drawback.", "One fewer than the number of goals.", 1],
      ["What should everything you write relate to?", "Rutherford Farm Park: its employees, visitors, figures and four goals", ["Any business in the tourism industry", "General management theory", "The competing farm park"], "It is not a general business essay.", "It is a case study exam.", 1],
      ["What should the Activity 1 conclusion do?", "Summarise the three recommendations and say which changes matter most", ["Introduce a fourth issue", "Repeat the case study word for word", "Only list the theories"], "End by linking the changes to the four business goals.", "Summarise, then prioritise.", 2]
    ],

    figs: [
      ["What was the approximate 2024 profit margin?", "9.7%", ["10.0%", "8.8%", "5.2%"], "£32,321 ÷ £334,311 ≈ 9.7%, just below the 10% target. This is a calculation, not a figure given in the case study.", "Profit divided by sales revenue.", 2],
      ["What was the approximate 2026 profit margin?", "5.2%", ["9.7%", "8.8%", "15.4%"], "£15,385 ÷ £295,421 ≈ 5.2%.", "Profit divided by sales revenue.", 2],
      ["Is the farm park meeting its profit margin target in 2026?", "No: about 5.2% against a 10% target", ["Yes: about 15% against 10%", "Yes: exactly 10%", "No: about 9.7% against 10%"], "The margin has fallen every year: about 9.7%, 8.8%, then 5.2%.", "Compare 5.2% with 10%.", 1],
      ["Which was the only goal met in 2024?", "Customer satisfaction (95% against above 90%)", ["Employee satisfaction", "Labour turnover", "Net profit margin"], "Turnover was 35% (max 20%), labour satisfaction 65% (min 70%) and the margin about 9.7% (target 10%).", "Think of the one 2024 figure that was above its target.", 3],
      ["In which year did customer satisfaction first fall below the 90% target?", "2025 (89%)", ["2024", "2026", "It never did"], "95% → 89% → 70%.", "Just under the target, one year after it was met.", 2],
      ["By how many percentage points is 2026 labour turnover above the 20% maximum?", "51", ["15", "35", "49"], "71 − 20 = 51.", "Subtract the target from 71.", 2],
      ["By how many percentage points is 2026 labour satisfaction below the 70% target?", "47", ["42", "23", "53"], "70 − 23 = 47. (42 is the fall since 2024, not the gap to the target.)", "Subtract 23 from 70.", 2],
      ["How far is 2026 customer satisfaction from the 90% target?", "20 percentage points", ["5 percentage points", "25 percentage points", "30 percentage points"], "90 − 70 = 20.", "Subtract 70 from 90.", 1],
      ["By how many percentage points did customer satisfaction fall between 2024 and 2026?", "25", ["20", "5", "19"], "95% → 70%. (20 is the gap to the target, not the fall.)", "Start from 95, not from 90.", 2],
      ["By how many percentage points did labour turnover rise between 2024 and 2026?", "36", ["19", "16", "51"], "35% → 71%. (51 is the gap to the 20% maximum.)", "Subtract the 2024 figure from the 2026 figure.", 2],
      ["By how many percentage points did labour satisfaction fall between 2024 and 2026?", "42", ["19", "47", "23"], "65% → 23%. (47 is the gap to the 70% target.)", "Start from 65.", 2],
      ["By how many percentage points did absenteeism rise between 2024 and 2026?", "8", ["5", "10", "18"], "10% → 18%.", "Subtract the 2024 figure from the 2026 figure.", 2],
      ["By how much did sales revenue fall between 2024 and 2026?", "£38,890", ["£7,008", "£31,882", "£295,421"], "£334,311 − £295,421 = £38,890. (£31,882 is the fall to 2025 only.)", "Compare the first and last years.", 3],
      ["By how much did profit fall between 2024 and 2026?", "£16,936", ["£5,739", "£11,197", "£32,321"], "£32,321 − £15,385 = £16,936.", "Subtract 15,385 from 32,321.", 3],
      ["Which statement about revenue and profit between 2024 and 2026 is correct?", "Profit fell by about half (≈52%) while revenue fell by only about 12%", ["Revenue fell faster than profit", "Both fell by about the same percentage", "Profit rose while revenue fell"], "Revenue fell £38,890 (≈11.6%) but profit fell £16,936 (≈52.4%), which suggests costs have not fallen in line with sales. The case study mentions rising costs.", "Work out each fall as a percentage of its 2024 figure.", 4],
      ["Which pair of 2026 figures best shows employees becoming dissatisfied and less reliable?", "23% labour satisfaction and 18% absenteeism", ["65% labour satisfaction and 10% absenteeism", "42% labour satisfaction and 13% absenteeism", "71% turnover and 70% customer satisfaction"], "Learn these two together.", "The two worst, most recent employee figures.", 1],
      ["Which 2026 figures show the visitor experience declining?", "Customer satisfaction 70% (from 95%) and sales revenue £295,421 (from £334,311)", ["Customer satisfaction 95% and sales revenue £334,311", "Customer satisfaction 89% and profit £26,582", "Labour turnover 71% and absenteeism 18%"], "Both are down from their 2024 levels.", "The most recent customer and sales figures.", 2],
      ["Customer satisfaction fell from 95% in 2024 to 70% in 2026. Roughly what percentage decrease is that?", "About 26%", ["25%", "About 21%", "About 36%"], "25 ÷ 95 ≈ 26.3%. The fall is 25 percentage points, but as a percentage of the 2024 figure it is about 26%.", "Divide the fall by the starting figure.", 4],
      ["By roughly what percentage did labour turnover increase between 2024 and 2026?", "About 103%", ["36%", "51%", "About 49%"], "(71 − 35) ÷ 35 ≈ 103%, so turnover roughly doubled. (36 is the rise in percentage points; 51 is the gap to the 20% maximum.)", "Divide the rise by the 2024 figure.", 4],
      ["Labour satisfaction fell from 65% in 2024 to 23% in 2026. Roughly what percentage decrease is that?", "About 65%", ["42%", "About 35%", "About 47%"], "42 ÷ 65 ≈ 64.6%. (42 is the fall in percentage points; 47 is the gap to the 70% target.)", "Divide the fall by the starting figure.", 4],
      ["By roughly how many percentage points did the profit margin fall between 2024 and 2026?", "About 4.5 percentage points", ["About 4.8 percentage points", "About 0.3 percentage points", "About 52 percentage points"], "9.67% → 5.21%, a fall of about 4.5 points. (About 4.8 points is the gap between 5.2% and the 10% target in 2026.)", "Work out both margins first, then subtract.", 4],
      ["Roughly how far did 2026 profit fall short of the profit needed for a 10% margin?", "About £14,200", ["About £29,500", "About £4,800", "About £16,900"], "10% of £295,421 ≈ £29,542, and £29,542 − £15,385 ≈ £14,157. (£16,936 is the fall in profit since 2024.)", "Find 10% of sales revenue, then subtract actual profit.", 4],
      ["How many times higher than the 20% maximum was labour turnover in 2026?", "About 3.6 times", ["About 2 times", "About 51 times", "About 0.3 times"], "71 ÷ 20 = 3.55, so roughly three and a half times the maximum.", "Divide, do not subtract.", 4]
    ],

    a1: [
      ["Which management style does Daniel use?", "Autocratic: a top-down style where he makes all the decisions without consulting staff", ["Democratic", "Laissez-faire", "Charismatic"], "He decides without consulting employees who are directly involved in daily operations.", "He decides; they follow.", 1],
      ["What did Daniel decide without consulting his team when planning for Christmas?", "Staffing levels, event schedules and promotional activities", ["Only the cafe menu", "Staff wages and bonuses", "Which school trips to cancel"], "This made employees feel excluded and affected their work and motivation.", "Three things about running the busy season.", 1],
      ["What was the effect of Daniel not consulting staff?", "Employees felt excluded from decision-making, which affected their work and motivation", ["Employees felt empowered", "Sales increased immediately", "Employees asked for more meetings"], "It links to the falling labour satisfaction figures.", "Staff felt left out.", 1],
      ["How does Daniel respond when an employee makes a mistake?", "He reprimands them, even if colleagues and visitors are present", ["He treats it as a learning opportunity", "He ignores it", "He only speaks to them in private"], "He has a low tolerance for mistakes.", "Publicly.", 1],
      ["What effect have Daniel’s reprimands had on employees?", "Fear and anxiety, and reluctance to take the initiative or suggest improvements", ["Better performance", "More ideas from staff", "Higher satisfaction"], "They are scared of being severely reprimanded.", "Staff are afraid.", 1],
      ["What is Daniel’s main concern?", "Making sure all jobs are completed efficiently and within the set guidelines", ["Achieving the farm park’s long-term strategic goals", "Building friendships between staff", "Raising employee satisfaction"], "He prefers a controlled work environment and follows procedures and policies.", "Tasks and rules, not people.", 1],
      ["What is the weakness of Daniel’s narrow focus on short-term goals?", "He does not consider the farm park’s larger, strategic goals", ["He sets goals that are too ambitious", "He ignores procedures", "He never completes tasks"], "The four goals are all strategic: satisfaction, turnover and profit.", "Short-term versus long-term.", 2],
      ["Why did the Rutherfords hire Daniel?", "They lacked the expertise to run a farm park, and he had a background in managing local tourist attractions", ["He was a family friend with farming experience", "He had run a competing farm park", "He was recommended by an agency"], "They believed his visitor management and customer service experience would help.", "Experience they did not have.", 1],
      ["Why has hiring Daniel not fully solved the farm park’s problems?", "His management style is hurting employees, and all decisions were left to him", ["He has no tourism experience", "He refuses to follow procedures", "He spends too much on staff"], "Satisfaction, turnover, absenteeism and customer satisfaction have all got worse.", "A good CV does not guarantee good people management.", 3],
      ["What is the Issue 1 recommendation for Daniel’s decision making?", "A more democratic, consultative style: involve employees in decisions such as seasonal planning", ["Let the Rutherfords make all decisions", "Stop planning for Christmas", "Hold longer daily meetings"], "The competing farm park showed collaborative working between management and employees.", "Ask the people doing the work.", 1],
      ["What is the drawback of a more consultative style?", "Consulting takes time, and Daniel may find it hard to give up control", ["It reduces visitor numbers", "It always increases costs", "It stops decisions being made"], "It should still improve decisions, employee support and motivation.", "Asking people takes longer than telling them.", 1],
      ["What is the Issue 2 recommendation for how Daniel handles mistakes?", "Give constructive feedback in private and treat mistakes as chances to learn", ["Increase the number of public reprimands", "Remove all procedures", "Stop staff making suggestions"], "This should rebuild confidence and encourage initiative and improvement ideas.", "The opposite of public reprimands.", 1],
      ["What is the drawback of changing how Daniel gives feedback?", "He may need coaching or training, and standards could slip if it is handled badly", ["Staff will become more fearful", "It will cost nothing", "It will increase turnover immediately"], "The benefit is staff who feel safe to take the initiative.", "Daniel has to change too.", 2],
      ["What is the Issue 3 recommendation for Daniel’s short-term focus?", "Link day-to-day management to the four goals, with targets and regular reviews", ["Remove all targets", "Focus only on completing tasks", "Stop following procedures"], "The Rutherfords could review progress against the goals with Daniel.", "Connect daily work to the strategy.", 2],
      ["What is the drawback of linking management to the four goals?", "It takes management time to set up and Daniel may resist leaving his routine", ["It reduces customer satisfaction", "It breaks employment law", "It stops tasks being completed"], "But it keeps decisions pointing towards long-term success.", "Time and resistance.", 2],
      ["Which goals does Daniel’s style most directly threaten?", "Employee satisfaction (at least 70%) and labour turnover (20% at most)", ["Customer satisfaction and profit margin only", "Profit margin only", "None: they depend only on visitor numbers"], "Staff feel excluded, scared and undervalued, so they leave. The effects then reach customers and profit.", "Think of how his decisions and reprimands affect staff first.", 2],
      ["What should the Activity 1 conclusion say Daniel must improve?", "How he makes decisions, how he handles mistakes and how he keeps the strategic goals in view", ["Only the farm park’s marketing", "Only staff wages", "Only the staffroom"], "These should improve satisfaction, visitor experience and profitability.", "Three areas, matching the three issues.", 2],
      ["Which statement best links Daniel’s style to a business goal?", "Public reprimands create fear, which helps explain labour turnover rising from 35% to 71% against a 20% maximum", ["Public reprimands improve discipline, so turnover has fallen", "Daniel is autocratic, which is a problem for the farm park", "Daniel dislikes mistakes, so the profit margin has reached 10%"], "A strong link names the behaviour, the effect on staff, and a figure compared with a goal.", "Behaviour, effect, figure, goal.", 4]
    ],

    a2: [
      ["What happened to labour turnover from 2024 to 2026?", "35% → 52% → 71%", ["71% → 52% → 35%", "35% → 71% → 52%", "10% → 13% → 18%"], "It doubled, against a goal of 20% at most.", "Rising every year.", 1],
      ["What happened to labour satisfaction from 2024 to 2026?", "65% → 42% → 23%", ["23% → 42% → 65%", "65% → 23% → 42%", "95% → 89% → 70%"], "A steady decline, against a goal of at least 70%.", "Falling every year.", 1],
      ["How are employees at the farm park paid?", "The National Minimum Wage", ["Above-market wages plus bonuses", "Commission based on visitor numbers", "Performance-related pay"], "Additional incentives stopped when Daniel was appointed.", "The lowest legal pay.", 1],
      ["What happened to staff incentives when Daniel was appointed?", "Any additional incentives for staff stopped", ["They were doubled", "They were replaced by bonuses", "They were never offered"], "Young staff who love farming and animal care lost an extra reason to stay.", "They disappeared.", 1],
      ["What do employees say they want in the staffroom?", "A fridge, a microwave and a toaster", ["A games room, a sofa and a TV", "A gym and showers", "A coffee machine, a kettle and a dishwasher"], "They can only take breaks in an ill-equipped staffroom.", "Three kitchen items.", 1],
      ["What does the job not offer, according to the case study?", "Opportunities for advancement or additional benefits", ["Regular full-time hours", "Work with animals", "Any pay at all"], "The work is regular with full-time hours, but there is no advancement and there are no extra benefits.", "Prospects.", 1],
      ["What is missing that younger staff would welcome?", "Social events and team-building activities", ["More compulsory overtime", "A uniform", "Longer shifts"], "They would help build friendships and enhance experience at work.", "Staff relationships.", 1],
      ["Why is commuting difficult for employees?", "The park is remote, public transport is limited and there is no shuttle from the nearest train station", ["Daniel has banned car parking", "The staff all live far away on purpose", "The farm park shuts too early"], "This hits early and late shifts hardest and is a recruitment challenge.", "Location and transport.", 1],
      ["How have employees dealt with the commuting problem themselves?", "By creating an informal car share scheme", ["By asking Daniel for a staff minibus", "By living on the farm", "By only working early shifts"], "They arrange to pick each other up.", "Staff helping staff.", 1],
      ["Why did the farm park use agency staff?", "To manage increased bookings in busy periods such as school holidays and Christmas", ["To save money on permanent staff wages permanently", "Because Daniel wanted to fire permanent staff", "Because the Rutherfords insisted"], "It provided manpower but caused new problems.", "Busy periods.", 1],
      ["What problem did agency staff cause?", "They had little training and little customer service experience, so engagement quality declined", ["They demanded higher pay", "They refused to work at Christmas", "They stole from the farm park"], "There was a noticeable decline in the quality of customer engagement at peak times.", "Skills and training.", 1],
      ["How did Daniel treat permanent staff in busy periods?", "He asked them to work longer hours without telling them in advance and did not consider their personal lives", ["He gave them extra time off", "He gave them weeks of notice", "He hired agency staff to cover all their hours"], "Workload, crowds and under-trained temporary staff left them exhausted.", "No notice.", 1],
      ["What did visitors complain about?", "Poor communication, unprofessional behaviour and a lack of knowledge among employees", ["High ticket prices", "Too few animals", "Long queues for the cafe only"], "The complaints damaged the farm park’s reputation.", "Staff behaviour and knowledge.", 1],
      ["What did the visitor complaints show?", "A growing difference between the Rutherfords’ ambitions and their ability to deliver a high-quality visitor experience", ["That the farm park was too cheap", "That the cafe needs a new menu", "That the Rutherfords should sell the farm"], "The farm park wants over 90% customer satisfaction but achieved 70% in 2026.", "Ambition versus delivery.", 2],
      ["What is the Activity 2 Issue 1 recommendation (motivation and retention)?", "Introduce motivators: development opportunities, a career path, recognition, social events and a better equipped staffroom", ["Cut wages to save money", "Stop all incentives", "Hire only agency staff"], "The competing farm park has several motivators in place to support retention.", "Give staff reasons to stay.", 1],
      ["What is the drawback of introducing more motivators and incentives?", "It costs money while profit is falling, and benefits may take time to show", ["It reduces satisfaction", "It increases absenteeism by law", "It reduces visitor numbers"], "It should reduce turnover and the cost of constantly recruiting and training new staff.", "Money and time.", 1],
      ["What is the Activity 2 Issue 2 recommendation (recruitment, agency staff and training)?", "A clear training plan and induction, and recruiting and training seasonal staff directly rather than relying on untrained agency staff", ["Hire more agency staff", "Stop using any seasonal staff", "Train only managers"], "The competing farm park has worker development opportunities and a clear training plan.", "Skills before peak times.", 1],
      ["What is the drawback of training seasonal staff directly?", "It takes time and money before peak periods, and some seasonal staff may not stay", ["It makes customers complain", "It breaks Herzberg’s theory", "It increases absenteeism by law"], "Better-trained staff should improve customer engagement and satisfaction.", "Cost and time.", 2],
      ["What is the Activity 2 Issue 3 recommendation (planning, shifts and travel)?", "HR planning: forecast busy periods, give advance notice of rotas and overtime, and improve travel to work", ["Ban holiday requests", "Reduce opening hours", "Make all overtime compulsory"], "For example a formal car share, a shuttle from the train station, or shifts matched to transport.", "Plan staffing, then support staff getting there.", 1],
      ["What are the drawbacks of the HR planning recommendation?", "Planning takes time, a shuttle or travel support costs money and not all staff will use it", ["It reduces visitor numbers", "It would increase complaints", "It would stop the car share"], "Fewer exhausted staff and easier recruitment should help retention and service quality.", "Time and cost.", 2],
      ["Why is relying on agency staff at peak times risky for the farm park’s goals?", "Under-trained agency staff lower the quality of customer engagement, which threatens the above 90% customer satisfaction goal (already down to 70%)", ["Agency staff are cheaper, so the profit margin will definitely reach 10%", "Agency staff will raise satisfaction among permanent staff", "It is not risky: complaints came only from permanent staff"], "The case study says agency staff had little training and customer service experience, and engagement declined at peak times.", "Link the cause, the effect on visitors and a goal.", 4],
      ["Which statement is the best use of figures to show employee problems are affecting visitors?", "Labour satisfaction fell from 65% to 23% and turnover rose from 35% to 71% while customer satisfaction fell from 95% to 70%; visitors complained about staff knowledge and behaviour", ["Revenue fell while absenteeism fell", "Customer satisfaction rose as turnover rose", "Profit rose in 2025"], "The figures move together and the complaints name staff behaviour and knowledge, which supports the link.", "Use the staff figures, the customer figure and the complaints.", 4]
    ],

    theory: [
      ["Which Herzberg factors prevent dissatisfaction?", "Hygiene factors", ["Motivators", "Taylor factors", "Charismatic factors"], "Hygiene factors prevent dissatisfaction but do not motivate by themselves.", "The name suggests keeping things clean.", 1],
      ["Which of these is a Herzberg motivator?", "Opportunities for advancement", ["Pay", "Working conditions", "Company policy"], "Motivators: achievement, recognition, responsibility, advancement.", "Something that helps people grow.", 1],
      ["Which of these is a Herzberg hygiene factor?", "Working conditions", ["Recognition", "Advancement", "Achievement"], "Others include pay, company policy and job security.", "It is about the environment, not growth.", 2],
      ["Using Herzberg, how would you describe the lack of advancement at the farm park?", "A missing motivator", ["A missing hygiene factor", "A Taylor incentive", "A strength of the job"], "Without motivators, staff are not motivated to stay.", "Advancement is about growth.", 2],
      ["Using Herzberg, how would you describe the ill-equipped staffroom?", "A hygiene factor (working conditions)", ["A motivator (recognition)", "A motivator (achievement)", "Not covered by Herzberg"], "It prevents dissatisfaction if good, and causes it if poor.", "Think environment.", 2],
      ["Using Herzberg, how would you describe paying only the National Minimum Wage?", "A hygiene factor (pay) that is only the bare minimum", ["A motivator", "A Maslow need", "An example of democratic leadership"], "Pay prevents dissatisfaction if adequate but does not motivate on its own.", "Pay is not a motivator.", 3],
      ["Which Maslow level is affected by the lack of social events and team-building?", "Social (belonging) needs", ["Physiological needs", "Safety needs", "Self-actualisation"], "Staff cannot build friendships at work.", "Friendship and belonging.", 2],
      ["Which Maslow level relates to employees feeling unhappy and undervalued?", "Esteem needs", ["Physiological needs", "Safety needs", "Social needs"], "Recognition and respect are esteem needs.", "Feeling valued.", 2],
      ["Which leadership style involves making all decisions without consulting employees?", "Autocratic", ["Democratic", "Laissez-faire", "Paternalistic"], "This is Daniel’s style.", "One person decides.", 1],
      ["Which leadership style involves consulting employees in decisions?", "Democratic", ["Autocratic", "Laissez-faire", "Scientific"], "Daniel should use it, but with clear structure.", "‘Demos’ means people.", 1],
      ["Which style leaves employees to make decisions with very little direction?", "Laissez-faire", ["Autocratic", "Democratic", "Scientific"], "The Rutherfords handing everything to Daniel is closer to this, from their side.", "‘Let it be.’", 2],
      ["What does a top-down communication style mean?", "Managers make decisions and pass them down without consulting employees", ["Employees make decisions and managers follow", "Only written communication is used", "Staff only communicate with each other"], "Daniel’s Christmas planning is an example.", "Direction of travel: downwards.", 1],
      ["Daniel’s focus on set procedures and efficient task completion is closest to which approach?", "Taylor’s Scientific Management", ["Herzberg’s Two-Factor Theory", "Maslow’s Hierarchy of Needs", "Laissez-faire leadership"], "It stresses efficiency, close control and set methods. It pays little attention to how employees feel.", "A classic ‘controlled’ approach.", 3],
      ["What does a Training Needs Analysis identify?", "The gap between employees’ existing skills and the skills the business requires", ["Which employees to dismiss", "The best location for the farm park", "How much to charge visitors"], "Then provide appropriate training.", "A skills gap.", 1],
      ["What is on-the-job training?", "Employees learn while working", ["Employees attend external courses", "Employees train only at home", "Employees watch videos only"], "Compare off-the-job training.", "Learning in the workplace.", 1],
      ["What is off-the-job training?", "Employees attend external training courses", ["Employees learn while working", "Employees train managers", "Employees job-share"], "It takes staff away from their normal work.", "Away from the farm park.", 1],
      ["What does human resource planning mean?", "The correct number of employees, with the correct skills, available at the correct times", ["Hiring as many staff as possible", "Setting visitor targets", "Controlling prices"], "Staffing, skills, timing.", "Three corrects.", 1],
      ["What does labour turnover measure?", "The percentage of employees who leave and need replacing over a period", ["How often employees are absent", "How much each employee earns", "How many visitors each employee serves"], "A 71% turnover means staff are leaving at a very high rate.", "People leaving.", 1],
      ["What does labour absenteeism measure?", "How much employees are absent from work when they should be there", ["How many employees leave each year", "How satisfied employees are", "How many hours employees work"], "It rose from 10% to 18%.", "Not turning up.", 1],
      ["What is net profit margin?", "Net profit as a percentage of sales revenue", ["Sales revenue as a percentage of costs", "Profit per employee", "Profit per visitor"], "Net profit ÷ sales revenue × 100.", "A percentage of sales.", 2],
      ["What is diversification?", "Expanding into new products, services or activities", ["Cutting costs", "Selling the business", "Reducing the number of staff"], "The Rutherfords turned a working farm into a family farm park.", "Doing something additional.", 1],
      ["Many staff love farming and animal care but still leave. Which explanation best uses a theory?", "Herzberg: the work itself motivates them, but poor hygiene factors (minimum wage, ill-equipped staffroom) and missing motivators (advancement, recognition) leave them dissatisfied", ["Taylor: staff are paid too much for their output", "Democratic leadership: staff have too much say in decisions", "Laissez-faire leadership: nobody is leading the farm park"], "Herzberg separates what prevents dissatisfaction from what motivates, which fits both the pay and conditions and the missing advancement.", "Apply the theory to specific evidence from the case.", 4],
      ["According to Herzberg, why would a pay rise alone not fix retention at the farm park?", "Pay is a hygiene factor: it can prevent dissatisfaction but does not motivate, and staff also lack advancement, recognition and good conditions", ["Pay is the strongest motivator, so a rise would fix everything", "Herzberg says pay does not matter at all", "Staff are not affected by pay, only by Daniel’s style"], "Staff need motivators such as advancement and recognition as well as adequate hygiene factors.", "Think about which category pay belongs to.", 4]
    ],

    recs: [
      ["Which recommendation follows the competing farm park’s collaborative working?", "Regular consultation between managers and employees before key decisions", ["Daily sales targets", "Public praise for top sellers only", "Fewer team meetings"], "It would address the exclusion staff felt over the Christmas planning.", "Management and employees together.", 2],
      ["Which recommendation follows the competing farm park’s motivators for retention?", "Introduce incentives, benefits and recognition", ["Freeze pay at the National Minimum Wage", "Stop all social events", "Reduce staff breaks"], "It targets turnover and satisfaction.", "Reasons to stay.", 2],
      ["Which recommendation follows the competing farm park’s worker development opportunities?", "Create a career path with opportunities for advancement and development", ["Hire more agency staff", "Cut all training", "Remove staff responsibilities"], "Advancement is a Herzberg motivator.", "Chances to grow.", 2],
      ["Which recommendation follows the competing farm park’s clear training plan?", "A training plan covering induction and customer service for all staff, including seasonal workers", ["Training only for managers", "No training for temporary staff", "One-off training for Daniel"], "It would raise the quality of customer engagement at peak times.", "A plan for skills.", 2],
      ["Which recommendation would help staff who struggle to get to early or late shifts?", "A shuttle or formal car share from the train station, or shifts matched to transport", ["More agency staff", "A compulsory overtime policy", "A lower wage"], "Drawback: it costs money and not all staff would use it.", "Travel.", 2],
      ["Which recommendation would reduce staff exhaustion in busy periods?", "Forecast demand and give advance notice of rotas and overtime", ["Ask staff to work longer hours at short notice", "Reduce permanent staff", "Hire untrained agency staff"], "It supports proper HR planning.", "Plan and warn.", 2],
      ["Which recommendation would reduce the agency staff problem?", "Recruit and train seasonal staff early, with a proper induction", ["Hire the same agency staff with no training", "Remove all seasonal staff", "Only use permanent staff at Christmas"], "Better-trained staff should improve engagement and customer satisfaction.", "Skills before the rush.", 2],
      ["How would more consultation and recognition help the goals?", "Staff feel valued, supporting at least 70% employee satisfaction and lower turnover", ["Visitor numbers rise automatically", "Wages fall", "Absenteeism is no longer measured"], "Satisfied staff deliver better service, which supports customer satisfaction and profit.", "Look at the staff goals first.", 2],
      ["How would a clear training plan help the goals?", "Better-trained staff improve customer engagement, supporting above 90% customer satisfaction", ["It removes the need for a profit margin", "It guarantees turnover below 20%", "It makes staff work for free"], "It also reduces complaints that damage reputation.", "Skills lead to service.", 2],
      ["Which recommendation is best supported by evidence in the case study?", "A clear training plan and induction, because agency staff were under-trained and the competing farm park has a clear training plan", ["More agency staff, because the competing farm park uses them", "A stricter reprimand policy, because the competing farm park reprimands publicly", "Closing the cafe, because the competing farm park has no cafe"], "The case study gives no evidence the competing farm park does any of the other things.", "Match the problem to what the competitor actually does.", 4],
      ["Which is the best evaluation of introducing motivators and incentives?", "It should cut turnover and lift satisfaction, but costs money while profit is falling, so start with low-cost steps such as social events and the staffroom equipment", ["It will definitely solve every problem immediately", "It is pointless because staff only care about wages", "It should not be done because it costs money"], "A good evaluation weighs benefit against cost and gives a sensible way forward.", "Benefit, cost, judgement.", 4]
    ],

    tech: [
      ["Which is the overall answer structure to remember?", "Problem, evidence, theory, business impact, recommendation, drawback", ["Theory, problem, drawback, recommendation, impact, evidence", "Recommendation, theory, problem, evidence, drawback, impact", "Evidence, drawback, theory, problem, recommendation, impact"], "Problem. Evidence. Theory. Business impact. Recommendation. Drawback.", "It starts with the problem and ends with the drawback.", 1],
      ["What must every recommendation include?", "How it would work, why it would help and a potential drawback", ["A new theory", "A list of every employee", "A picture of the farm park"], "A recommendation without a drawback is incomplete.", "Three parts.", 1],
      ["Instead of saying ‘performance has decreased’, what should you do?", "Give the exact figures and how much it decreased", ["Add more adjectives", "Mention the competing farm park", "Repeat it twice"], "Use actual figures.", "Be precise.", 1],
      ["What should you always link your explanation back to?", "One of the four business goals", ["The exam board", "A different case study", "Daniel’s hobbies"], "That turns a general answer into a strong answer.", "Goals.", 1],
      ["What is the wrong way to use a theory?", "Describing Herzberg without applying it to Rutherford Farm Park", ["Linking Herzberg to the lack of advancement", "Applying Herzberg to the staffroom and pay", "Using Herzberg to support a recommendation"], "Apply it: how advancement, recognition and better conditions could improve satisfaction.", "Theory alone gains few marks.", 1],
      ["What is the first piece of exam technique?", "Read every word of the case study", ["Write the conclusion first", "Memorise only the figures", "Ignore the competing farm park"], "Details about employees, visitors, decisions and the competitor all matter.", "Start with reading.", 1],
      ["Which sentence is the strongest exam sentence?", "Labour turnover rose from 35% in 2024 to 71% in 2026, 51 points above the 20% maximum", ["Labour turnover has gone up a lot", "Staff are leaving more", "Turnover is bad because Daniel is bad"], "Specific figures, a comparison and a link to a goal.", "Look for numbers and the target.", 2],
      ["How many key pieces of technique does this revision list?", "5", ["3", "4", "7"], "Read everything, use figures, link to goals, explain recommendations fully, apply theories.", "Count the ‘first… second…’.", 2],
      ["Where should you look for ideas for recommendations?", "At what the competing farm park does well", ["At a different business", "In the Rutherfords’ family history", "At visitor numbers only"], "Its collaboration, motivators, development opportunities and training plan are the model.", "The case study gives you a benchmark.", 2],
      ["Which should be the focus of Activity 2?", "Human resource management: motivation, retention, training and planning", ["Leadership styles and decision making only", "Pricing and marketing", "Premises and equipment"], "Activity 1 = management and leadership; Activity 2 = HR.", "HR topics.", 1],
      ["Which should be the focus of Activity 1?", "Management and leadership", ["Training and planning only", "Marketing campaigns", "Finance and tax"], "Daniel’s leadership style, decisions and focus.", "The style of managing.", 1]
    ]
  },

  /* ---------- TRUE / FALSE: [statement, true?, explanation, hint, level] ---------- */
  tf: {
    goals: [
      ["The exam asks for a general business essay about management.", false, "Everything must relate to Rutherford Farm Park."],
      ["Activity 1 is worth the same number of marks as Activity 2.", true, "44 marks each."],
      ["Rutherford Farm Park’s target net profit margin is 10%.", true, "The margin was about 5.2% in 2026."],
      ["Rutherford Farm Park’s target is to keep labour turnover to a maximum of 20%.", true, "It was 71% in 2026."],
      ["Rutherford Farm Park’s target employee satisfaction is above 90%.", false, "It is at least 70%. Above 90% is the customer satisfaction goal."],
      ["In Activity 2, the detailed explanations go on the slides.", false, "They belong in the speaker notes."],
      ["The set task brief tells you exactly which tasks you will complete.", false, "Your line manager will contact you once they finalise the tasks."]
    ],
    figs: [
      ["Profit in 2026 was £15,385.", true, "Down from £32,321 in 2024."],
      ["Sales revenue in 2026 was £302,429.", false, "£295,421; £302,429 was 2025."],
      ["Customer satisfaction in 2026 was 70%.", true, "Down from 95% in 2024."],
      ["Labour absenteeism fell between 2024 and 2026.", false, "It rose from 10% to 18%."],
      ["The 2026 profit margin is above the 10% target.", false, "It is about 5.2%."],
      ["Labour satisfaction in 2026 was 23%.", true, "Down from 65% in 2024."],
      ["Labour turnover rose every year between 2024 and 2026.", true, "35% → 52% → 71%."],
      ["The 2024 profit margin met the 10% target.", false, "About 9.7%, just below."],
      ["Customer satisfaction in 2025 was 89%.", true, "95% → 89% → 70%."]
    ],
    a1: [
      ["Daniel consults employees before making major decisions.", false, "He makes all decisions without consulting the employees involved in daily operations."],
      ["Daniel reprimands employees for mistakes even in front of visitors.", true, "This causes fear and anxiety."],
      ["Daniel focuses on the farm park’s long-term strategic goals.", false, "He focuses on short-term goals and procedures."],
      ["Daniel’s background is in managing local tourist attractions.", true, "That is why the Rutherfords hired him."],
      ["Employees feel confident suggesting improvements to Daniel.", false, "They are scared of being severely reprimanded."],
      ["The Rutherfords decided to leave all decisions about the farm park to Daniel.", true, "They focus on farming the land."],
      ["A recommendation for Issue 1 is a more democratic, consultative style.", true, "The competing farm park shows collaborative working."]
    ],
    a2: [
      ["Employees at the farm park are paid more than the National Minimum Wage.", false, "They are paid the National Minimum Wage."],
      ["The farm park offers opportunities for advancement.", false, "The work is regular, but it offers no advancement or additional benefits."],
      ["The farm park runs regular social and team-building events.", false, "There are none."],
      ["The farm park provides a shuttle from the nearest train station.", false, "No shuttle or transport is provided, so employees created an informal car share."],
      ["Agency staff were often given little training.", true, "They also had little customer service experience."],
      ["Daniel gave permanent staff plenty of notice about longer hours.", false, "He often asked them to work longer hours without letting them know in advance."],
      ["The competing farm park has several motivators to support employee retention.", true, "It also has development opportunities and a clear training plan."],
      ["Training has no drawbacks.", false, "It costs money and takes time."]
    ],
    theory: [
      ["Herzberg says hygiene factors prevent dissatisfaction.", true, "Motivators encourage motivation."],
      ["Advancement and recognition are Herzberg motivators.", true, "So are achievement and responsibility."],
      ["Pay and working conditions are Herzberg motivators.", false, "They are hygiene factors."],
      ["Off-the-job training means learning while working.", false, "That is on-the-job training."],
      ["A Training Needs Analysis finds the gap between existing and required skills.", true, "TNA."],
      ["An autocratic leader consults employees before deciding.", false, "That is a democratic leader."],
      ["Lack of social events is a Maslow social (belonging) need issue.", true, "Staff cannot build friendships at work."]
    ],
    tech: [
      ["You can score well by describing theories without applying them.", false, "Apply them to Rutherford Farm Park."],
      ["Every recommendation needs a drawback.", true, "Plus how it works and why it helps."],
      ["You should use actual figures rather than just saying things decreased.", true, "Say exactly how much."],
      ["You only need to link to the business goals in the conclusion.", false, "Link throughout."]
    ]
  },

  /* ---------- MATCHING GROUPS (auto-made into both directions) ---------- */
  pairs: [
    { cat: "a1", ask: "Which Activity 1 issue is this?", back: "Which description matches <b>{name}</b>?",
      items: [
        ["Issue 1: Top-down decision making", "Daniel decides staffing levels, event schedules and promotions for Christmas without consulting his team, so employees feel excluded", "Recommend a more democratic, consultative style.", "Think of who is asked before decisions are made."],
        ["Issue 2: Low tolerance for mistakes", "Daniel reprimands employees in front of colleagues and visitors, so staff fear taking the initiative or suggesting improvements", "Recommend private, constructive feedback and a learning culture.", "Think of how staff are corrected."],
        ["Issue 3: Short-term, procedure-led focus", "Daniel concentrates on tasks, procedures and short-term goals and ignores the strategic goals while satisfaction and profit fall", "Recommend linking management to the four goals.", "Tasks over strategy."]
      ] },
    { cat: "a2", ask: "Which Activity 2 HR issue is this?", back: "Which description matches <b>{name}</b>?",
      items: [
        ["Motivation and retention", "National Minimum Wage, no advancement, no social events and an ill-equipped staffroom, with turnover at 71% and satisfaction at 23%", "Recommend motivators, development and better facilities.", "Why staff are leaving."],
        ["Recruitment, agency staff and training", "Under-trained agency staff with little customer service experience in busy periods, leading to visitor complaints", "Recommend a clear training plan and induction.", "Skills at peak times."],
        ["Workforce planning, shifts and travel", "Longer hours with no notice, exhausted permanent staff and a remote site with no shuttle from the train station", "Recommend HR planning, advance notice and travel support.", "Right people, right time, able to get there."]
      ] },
    { cat: "theory", ask: "Which theory or style does this describe?", back: "Which description matches <b>{name}</b>?",
      items: [
        ["Autocratic leadership (Daniel)", "The leader makes all the decisions without consulting employees", "Daniel’s style.", "One person decides."],
        ["Democratic leadership (recommended for Daniel)", "Employees are consulted and involved in decisions, as at the competing farm park", "The Issue 1 recommendation.", "Involving people in decisions."],
        ["Taylor’s Scientific Management", "Emphasis on efficiency, set procedures, close control and financial rewards to raise productivity", "Resembles Daniel’s focus on procedures.", "Controlled and procedural."],
        ["Herzberg’s Two-Factor Theory", "Hygiene factors prevent dissatisfaction; motivators such as achievement, recognition and advancement drive motivation", "Use for pay, staffroom, incentives and advancement.", "Two kinds of factor."],
        ["Maslow’s Hierarchy of Needs", "Needs rise from physiological and safety to social, esteem and self-actualisation; unmet social and esteem needs leave staff unhappy", "Use for social events and feeling undervalued.", "A pyramid of needs."]
      ] },
    { cat: "theory", ask: "Which HR term is this?", back: "Which definition matches <b>{name}</b>?",
      items: [
        ["Training Needs Analysis (TNA)", "Identifies the gap between employees’ existing skills and the skills the business needs", "Do this before training.", "Skills gap."],
        ["On-the-job training", "Employees learn while working", "", "Learning at work."],
        ["Off-the-job training", "Employees attend external training courses", "", "Learning elsewhere."],
        ["Human resource planning", "Making sure the business has the right number of employees, with the right skills, available at the right times", "", "Three rights."],
        ["Labour turnover", "The percentage of employees who leave and have to be replaced", "", "Staff leaving."]
      ] },
    { cat: "recs", ask: "Which recommendation has this drawback?", back: "What is the drawback of <b>{name}</b>?",
      items: [
        ["More democratic, consultative decision making (Activity 1)", "Consulting takes time and Daniel may find it hard to give up control, though decisions and employee support should improve", "", "Time and control."],
        ["Private, constructive feedback instead of public reprimands (Activity 1)", "Daniel needs coaching to change and standards could slip if feedback is not handled well, though staff confidence and initiative should grow", "", "Daniel must change."],
        ["Linking management to the four goals (Activity 1)", "It takes management time to set up and Daniel may resist leaving his routine, though decisions will support long-term success", "", "Time and resistance."],
        ["Motivators, incentives and development (Activity 2)", "It costs money while profit is falling, though it should raise satisfaction and cut turnover", "", "Money."],
        ["A training plan and trained seasonal staff (Activity 2)", "It costs time and money before peak periods and some seasonal staff may not stay, though service quality should improve", "", "Cost and time."],
        ["HR planning, advance notice and travel support (Activity 2)", "Planning takes time and a shuttle costs money and not all staff would use it, though exhaustion and recruitment problems should ease", "", "Time and cost."]
      ] },
    { cat: "recs", ask: "Which recommendation, inspired by the competing farm park, solves this problem?", back: "Which problem does <b>{name}</b> solve?",
      items: [
        ["Collaborative working between management and employees", "Employees excluded from decisions such as the Christmas planning", "Seen at the competing farm park.", "Decisions."],
        ["Several motivators to support retention", "National Minimum Wage, no incentives or benefits and turnover of 71%", "Seen at the competing farm park.", "Retention."],
        ["Worker development opportunities and a clear training plan", "No advancement for staff and under-trained agency staff delivering poor customer engagement", "Seen at the competing farm park.", "Development and skills."]
      ] }
  ],

  /* ---------- SPOT THE FAKE ---------- */
  fake: [
    { topic: "Rutherford Farm Park’s business goals",
      true: ["Achieve above 90% customer satisfaction", "Achieve at least 70% employee satisfaction", "Keep labour turnover to a maximum of 20%", "Achieve a 10% net profit margin"],
      false: ["Achieve 100% customer satisfaction", "Achieve at least 90% employee satisfaction", "Keep labour turnover to a maximum of 35%", "Achieve a 15% net profit margin", "Open a second farm park"] },
    { topic: "Daniel Smith",
      true: ["He was hired as the farm park manager", "His background is in managing local tourist attractions", "He makes all decisions without consulting employees", "He reprimands employees even in front of visitors"],
      false: ["He was hired as a farm hand", "His background is in farming", "He consults employees on all decisions", "He reprimands employees only in private"] },
    { topic: "working conditions at the farm park",
      true: ["Employees are paid the National Minimum Wage", "There are no social events or team-building activities", "Employees have asked for a fridge, a microwave and a toaster", "Employees have created an informal car share scheme"],
      false: ["Employees are paid above the National Minimum Wage", "There are regular social events", "Employees have been given a fridge, a microwave and a toaster", "The farm park provides a shuttle from the nearest train station"] },
    { topic: "busy periods at the farm park",
      true: ["Agency staff were used during school holidays and Christmas", "Agency staff received little training", "Permanent staff were asked to work longer hours without notice", "Visitors complained about poor communication"],
      false: ["Agency staff received extensive training", "Permanent staff were given weeks of notice for longer hours", "Visitors complained about high ticket prices", "Agency staff were used only in the summer"] },
    { topic: "the competing farm park",
      true: ["It has collaborative working between management and employees", "It has several motivators to support employee retention", "It has worker development opportunities", "It has a clear training plan"],
      false: ["It has a strict top-down communication style", "It has no incentives for employees", "It provides training only for managers", "It has lower visitor satisfaction than Rutherford Farm Park"] },
    { topic: "Herzberg’s Two-Factor Theory",
      true: ["Hygiene factors prevent dissatisfaction", "Recognition is a motivator", "Advancement is a motivator", "Achievement is a motivator"],
      false: ["Hygiene factors create motivation", "Financial rewards are the only motivator", "Motivators prevent dissatisfaction", "It was designed for farming only"] },
    { topic: "the 2026 figures",
      true: ["Labour turnover was 71%", "Labour satisfaction was 23%", "Labour absenteeism was 18%", "Sales revenue was £295,421", "Profit was £15,385", "Customer satisfaction was 70%"],
      false: ["Labour turnover was 52%", "Labour satisfaction was 42%", "Labour absenteeism was 13%", "Profit was £26,582", "Customer satisfaction was 89%"] },
    { topic: "the 2024 figures",
      true: ["Labour turnover was 35%", "Labour satisfaction was 65%", "Labour absenteeism was 10%", "Sales revenue was £334,311", "Profit was £32,321", "Customer satisfaction was 95%"],
      false: ["Labour turnover was 52%", "Labour satisfaction was 42%", "Labour absenteeism was 18%", "Sales revenue was £302,429", "Customer satisfaction was 89%"], lv: 3 },
    { topic: "recommendations for the farm park",
      true: ["Offer development opportunities and a clear training plan", "Give staff advance notice of longer hours", "Consider a shuttle or a formal car share", "Provide the staffroom equipment staff asked for"],
      false: ["Replace all permanent staff with agency workers", "Reprimand mistakes publicly", "Remove all social events", "Stop all training for seasonal staff"] },
    { topic: "exam technique",
      true: ["Use actual figures", "Link back to a business goal", "Apply theories to Rutherford Farm Park", "Give a drawback for every recommendation"],
      false: ["Only describe the theory", "Write a general business essay", "Skip the drawbacks", "Avoid using figures"] }
  ],

  /* ---------- REVISION NOTES (shown on the Notes page) ---------- */
  notes: [
    { title: "The exam", items: ["3 hours · 88 marks · two activities of 44 marks each", "Set task brief: you are a researcher for a management consultancy contracted by Rutherford Farm Park. Your line manager advises about six hours of preparation and will contact you with the tasks", "Activity 1: <b>report</b> on management and leadership", "Activity 2: <b>presentation with speaker notes</b> on HR management: 5 slides (intro, 3 issues, conclusion)", "Goals: above 90% customer satisfaction · at least 70% employee satisfaction · labour turnover at most 20% · 10% net profit margin"] },
    { title: "The story in brief", items: ["Working farm in the North East of England, established over 100 years ago by the Rutherfords. Rising costs caused financial pressure, so three years ago they diversified into a family farm park (soft play, cafe, petting farm, school trips, children’s parties) with large capital investment", "Lacking expertise, they hired <b>Daniel Smith</b> (tourist attraction management background) and left all farm park decisions to him", "Since then: turnover up from 35% to 71%, labour satisfaction down from 65% to 23%, absenteeism up from 10% to 18%, customer satisfaction down from 95% to 70%, profit down from £32,321 to £15,385", "A visit to a competing farm park showed collaborative working, motivators for retention, development opportunities and a clear training plan"] },
    { title: "Activity 1 – three management issues (suggested)", items: [
      "<b>1. Top-down decision making</b> – Daniel decided Christmas staffing, events and promotions without consulting staff. Autocratic style. → <b>more democratic, consultative style</b>. Drawback: consulting takes time and Daniel may resist giving up control.",
      "<b>2. Low tolerance for mistakes</b> – public reprimands cause fear, so staff avoid initiative and suggestions. → private, constructive feedback and a learning culture. Drawback: Daniel needs coaching and standards could slip if handled badly.",
      "<b>3. Short-term, procedure-led focus</b> – tasks and policies matter more than the four strategic goals (compare <b>Taylor</b>). → link management to the goals with targets and reviews. Drawback: takes management time and Daniel may resist."] },
    { title: "Activity 2 – three HR issues (suggested)", items: [
      "<b>1. Motivation and retention</b> – National Minimum Wage, incentives stopped, no advancement, no social events, poor staffroom; turnover 71%, satisfaction 23%. Theory: <b>Herzberg</b> (hygiene and motivators) and <b>Maslow</b> (social and esteem). → motivators, development, recognition, social events, staffroom equipment. Drawback: cost while profit is falling.",
      "<b>2. Recruitment, agency staff and training</b> – agency staff with little training and customer service experience, complaints about communication, behaviour and knowledge. → training plan, induction, recruit and train seasonal staff early (<b>TNA</b>, on and off-the-job). Drawback: cost and time before peak periods.",
      "<b>3. Workforce planning, shifts and travel</b> – longer hours with no notice, exhausted staff, remote site, no shuttle. → HR planning, advance notice, travel support (formal car share, shuttle, shifts matched to transport). Drawback: planning time and cost."] },
    { title: "Answer formula", items: ["Problem → Evidence → Theory → Business impact → Recommendation → Drawback", "Use exact figures · link to a goal · apply theory to Rutherford Farm Park · every recommendation: how it works, why it helps, drawback", "The issues and recommendations above are suggestions built from the case study, not a mark scheme. Check them against the wording of the actual tasks when they arrive"] }
  ]
};
