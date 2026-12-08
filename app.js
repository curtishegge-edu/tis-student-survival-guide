import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';
import { getFunctions, httpsCallable } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-functions.js';
import { firebaseConfig, functionsRegion } from './firebase-config.js';
const settings=window.TIS_SETTINGS||{};
const topics=[
{id:'connect',title:'Get connected',subtitle:'School account and Wi-Fi',outcome:'identify your school account and find approved Wi-Fi instructions',steps:['Find the school account TIS gave you. '+(settings.schoolAccountHelp||'Ask your teacher how to identify it.'),'Open the account or profile menu in Google and check which account is active. Switch to your school account if needed.','Follow the approved TIS Wi-Fi instructions. '+(settings.wifiInstructionsUrl?`<a href="${esc(settings.wifiInstructionsUrl)}">${esc(settings.wifiInstructionsLabel||'TIS Wi-Fi instructions')}</a>`:'Ask your teacher for the TIS Wi-Fi instructions.'),'If sign-in still fails, check spelling and ask for help. Never share your password. '+(settings.signInHelp||'Ask a teacher or IT support in person.')],tryIt:'Find the account/profile control without entering a password. Say which account is active and who you would ask if it is not your school account.',alt:'Annotated screenshot placeholder: show the account profile control and where approved Wi-Fi instructions are found. Add only a TIS-approved screenshot.',qs:[['A Google page opens, but you are unsure which account is active. What should you do first?',['Enter your password again','Open the account/profile menu and check the active account','Connect to any nearby Wi-Fi']],['You cannot sign in after checking the account. What is safest?',['Ask a teacher or IT support; never send your password','Ask a classmate to sign in for you','Post your password in class chat']],['You need school Wi-Fi but do not know the network details. What should you do?',['Guess a network name','Ask for approved TIS connection instructions','Use a friend’s account']]]},
{id:'classroom',title:'Find and submit classwork',subtitle:'Google Classroom',outcome:'find an assignment, attach work, turn it in and check its status',steps:['Open Classroom using your school account and choose the correct class. If it is missing, ask your teacher to check access.','Open “Classwork”, choose the assignment and read its instructions and due date.','Complete the work. If asked, use “Add or create” (or the attachment control) to add your file. Check it is the correct file. Attaching adds work but does not necessarily submit it.','When ready, select “Turn in” and confirm if asked. Reopen the assignment to check its status. If it still says “Assigned”, check whether you completed Turn in or ask your teacher.'],tryIt:'Open a Classwork item and find its instructions and due date, if shown. Locate Your work. For a practice assignment, point to where you would attach a file and turn it in. Stop before submitting.',alt:'Annotated screenshot placeholder: label class list, Classwork, instructions, attachment area, Turn in and status. Use an approved demo account.',qs:[
  [
    "Classroom looks empty, and your profile shows a personal account. What should you try first?",
    [
      "Ask for a new class code",
      "Switch to your TIS account",
      "Create a second account"
    ]
  ],
  [
    "You attached your essay but its status is Assigned. What comes next?",
    [
      "Close the tab",
      "Share the file with the whole class",
      "Check the file, select Turn in and confirm"
    ]
  ],
  [
    "What tells you the submission went through?",
    [
      "The assignment shows Turned in",
      "Your name appears in the filename",
      "The file opens in Drive"
    ]
  ]
]},
{id:'printing',title:'Print a document',subtitle:'School printing',outcome:'check print settings and send only the pages you need to the right school printer',steps:['Before your first print, take your Chromebook or MacBook to the IT Department. IT sets up the printer software for your building. Ask which printer to select and where to collect your pages. Ask your homeroom teacher for directions to IT.','Open the document’s Print command and check the preview. Cancel if the preview is wrong.','Choose the page range and copies. To print only page 3 of 12, enter “3” in the custom range.','Check colour or black-and-white where available and confirm the selected printer. Names: '+(settings.printer?.names||'ask your teacher for the printer name.'),'Chromebook: press Ctrl-P and check preview and destination. MacBook: choose File > Print or press Command-P, then check the dialog.','Follow the collection instructions for your building. '+(settings.printer?.setupUrl?`<a href="${esc(settings.printer.setupUrl)}">Printer setup</a>`:'If the printer is missing, take your device back to IT.')+' Location: '+(settings.printer?.locations||'ask IT where to go.' )+' Collection: '+(settings.printer?.collection||'follow the collection steps IT showed you.')],tryIt:'Open Print preview for a document you may use, find page range, copies, colour and printer, then cancel without printing.',alt:'Annotated screenshot placeholder: approved print dialog labelled printer, page range, copies, colour and preview. No student documents.',qs:[
  [
    "You bring a new laptop to TIS. Who sets up printing for your building?",
    [
      "Your classmate",
      "The IT Department",
      "The school office"
    ]
  ],
  [
    "You need one copy of page 3. Which settings work?",
    [
      "All pages, three copies",
      "Pages 1–3, one copy",
      "Page 3, one copy"
    ]
  ],
  [
    "The preview looks right but the printer is in another building. What next?",
    [
      "Select your building’s printer or ask IT if it is missing",
      "Print and walk to the nearest printer",
      "Send the document twice"
    ]
  ]
]},
{id:'managebac',title:'Find IB course information',subtitle:'ManageBac',outcome:'find a course and locate a teacher-posted task or deadline',steps:['Ask whether ManageBac applies to your grade or programme. '+(settings.manageBac?.applicable||''),'Use TIS-approved sign-in instructions. '+(settings.manageBac?.signIn||''),'Open your class list, choose the subject, and look for the task your teacher named. Open its details and check the instructions, due date, and where your teacher wants the work submitted. '+(settings.manageBac?.navigation||''),'Fictional example: in “Science 8,” a teacher posts “Lab reflection” due Friday. Read the actual task details and date; this example is not a real assignment.','Ask the teacher if a course, task or date is missing or confusing.'],tryIt:'Open one teacher-posted task. Find the course, title and due date. Tell a partner what you would need to prepare. If your grade does not use ManageBac, practise with the Science 8 example above.',alt:'Annotated screenshot placeholder: approved demo course list and fictional task with deadline. Clearly mark it as a demo.',qs:[
  [
    "Your teacher mentions a Biology task. Which entry should you open?",
    [
      "The first event this week",
      "The task inside your Biology class",
      "Any task with the same due date"
    ]
  ],
  [
    "A classmate remembers Friday, but the task shows Thursday. What should you do?",
    [
      "Wait until Friday",
      "Use another class’s deadline",
      "Read the posted date and confirm the difference with your teacher"
    ]
  ],
  [
    "Your class is missing after you sign in. What helps your teacher check?",
    [
      "Tell them the course name and which school account you used",
      "Send your password",
      "Join a different subject"
    ]
  ]
]},
{id:'powerschool',title:'Check your school information',subtitle:'PowerSchool',outcome:'use approved portal instructions and know how to check student information',steps:['Use TIS-confirmed portal sign-in instructions. '+(settings.powerSchool?.portal||''),'Schedules: '+(settings.powerSchool?.scheduleConfirmed?settings.powerSchool.schedule:'Ask the school office where to find your current schedule.'),'Attendance: '+(settings.powerSchool?.attendanceConfirmed?settings.powerSchool.attendance:'Ask the school office how to view attendance.'),'Grades: '+(settings.powerSchool?.gradesConfirmed?settings.powerSchool.grades:'Ask your teacher which grade information is available.'),'If a record looks wrong, ask the school office or your teacher. Do not edit or guess.'],tryIt:'Find your next class on your current timetable if available. Then imagine an attendance entry looks wrong: practise giving the office the date and class period without sharing anyone else’s record.',alt:'Annotated screenshot placeholder: school-approved demo portal with fictional records and only staff-confirmed sections labelled.',qs:[
  [
    "Your timetable appears to show the wrong class. What should you do?",
    [
      "Follow a friend’s timetable",
      "Ask the office to check your schedule",
      "Choose any class in that subject"
    ]
  ],
  [
    "An attendance entry seems wrong. What information helps staff check?",
    [
      "Your password",
      "Another student’s record",
      "The date and class period"
    ]
  ],
  [
    "A grade field is blank. What does that tell you?",
    [
      "Ask your teacher what has been posted",
      "You scored zero",
      "The assignment was cancelled"
    ]
  ]
]},
{id:'ai',title:'Can I use AI on this assignment?',subtitle:'Flint and Gemini',outcome:'decide when AI may help and how to follow TIS expectations',steps:['Flint is the school AI learning platform. Gemini is a Google Workspace tool for permitted brainstorming and organization. Links: '+(settings.ai?.flintUrl?`<a href="${esc(settings.ai.flintUrl)}">Flint</a>`:'ask for the approved Flint link')+'; '+(settings.ai?.geminiUrl?`<a href="${esc(settings.ai.geminiUrl)}">Gemini</a>`:'ask for the approved Gemini link')+'.',"Check which tool and steps your teacher allows. In Middle School, explicitly permitted means you may use the named tools in the ways listed. Partially permitted means only the specified support is allowed. Prohibited means no AI for any part, including work at home. If unsure, ask first.",
"In Grades 10–12, use only teacher-authorized support. Develop your own analysis, interpretation, synthesis, evaluation, reflection, arguments and subject-specific reasoning. Keep drafts and notes so you can explain your decisions.",
"For IB coursework, ask about subject-specific rules. Limited early planning may be authorized for an Extended Essay. Develop your own TOK arguments and follow your subject’s Internal Assessment rules. In IB language acquisition, avoid AI rewriting and grammar tools that change sentence construction. Follow approved access arrangements. AI is prohibited during IB and Alberta provincial diploma examinations.",
"Check facts and references against credible original sources. Watch for bias. Keep personal details out of prompts and never upload personal or confidential information to an unapproved system.",
"Name the tool and explain how it helped. A note can acknowledge brainstorming or feedback. Identify and cite any generated material you include, such as an image, quotation or paraphrase, in the required format. Appendix 2 of the April 2026 TIS AI Policy gives MLA examples.",'Current guidance: '+(settings.ai?.guidelinesUrl?`<a href="${esc(settings.ai.guidelinesUrl)}">TIS AI guidelines</a>`:'ask your teacher where to find current TIS AI guidelines.')],
tryIt:'Your teacher allows Flint to brainstorm questions for a lamp user. Decide which step you can use it for, then practise writing a note such as “I used Flint to brainstorm interview questions. I selected the questions and wrote the design brief myself.”',
alt:'Example prompt for brainstorming interview questions without personal details.',
qs:[
['AI is prohibited for a reflection. Can you use Gemini at home to suggest an ending?', ['Yes, once the draft is finished','No, the restriction also applies at home','Yes, if you name Gemini']],
['You include a permitted AI-generated image on a slide. What should you do?', ['Identify it and cite it in the required format','Write that technology helped','Cite only realistic images']],
['Your Grade 11 teacher permits feedback on organization. Which request is allowed?', ['Explain what my results prove','Rewrite my discussion and argument','Which heading in my outline is hardest to follow?']]
]},
{
  "id": "gemini",
  "title": "Plan with Gemini",
  "subtitle": "Google Workspace",
  "outcome": "organize your own ideas within the limits of an assignment",
  "steps": [
    "Read the task and check that your teacher allows Gemini for this step.",
    "Use the TIS-approved Gemini link with your school Google account. If access is unavailable, ask your teacher." + (settings.ai?.geminiUrl ? ' <a href="' + esc(settings.ai.geminiUrl) + '">Open Gemini</a>' : ''),
    "Write three ideas of your own. Try: “Suggest two ways to group these ideas. Leave the final writing to me.” Use general or fictional details.",
    "Review the suggestions and decide what to keep. Check factual claims against a reliable source.",
    "Explain how Gemini helped you. Identify and cite generated material you include using the format your teacher requires."
  ],
  "tryIt": "Using the fictional notes “measure wood, sketch a lamp, test brightness,” draft a prompt for organizing the project. If your teacher permits Gemini, compare its plan with your own.",
  "alt": "Example of a teacher-approved practice prompt."
, "qs":[
  [
    "Your teacher allows Gemini for planning only. Which prompt fits?",
    [
      "Write my final reflection",
      "Suggest two ways to organize my own notes",
      "Invent sources for my essay"
    ]
  ],
  [
    "Your notes include a classmate’s name and grades. What should you enter?",
    [
      "Upload the full spreadsheet",
      "Paste it and delete it later",
      "Use a fictional example without personal information"
    ]
  ],
  [
    "You used a Gemini outline but wrote the text yourself. What should you do?",
    [
      "Explain how Gemini helped you plan",
      "Say you worked without assistance",
      "List Gemini as the author of your essay"
    ]
  ]
]},
{
  "id": "flint",
  "title": "Practise with Flint K12",
  "subtitle": "Teacher-assigned AI activities",
  "outcome": "open a Flint activity, request a useful hint and evaluate feedback",
  "steps": [
    "Open the Flint activity link your teacher shared. Choose your TIS Google account and check the activity title.",
    "Read the activity goal and teacher instructions. Make your own first attempt." + (settings.ai?.flintUrl ? ' <a href="' + esc(settings.ai.flintUrl) + '">Open Flint</a>' : ''),
    "If hints are allowed, ask: “Which step should I check first? Give me one hint.” Try the step and explain your reasoning.",
    "Compare feedback with your class notes. You can ask a follow-up question or bring a disagreement to your teacher. Your teacher can review activity conversations. Keep private details out.",
    "Follow your teacher’s finish or submission instructions. If you use the feedback in other work, disclose how Flint helped and follow the task’s citation rules."
  ],
  "tryIt": "Imagine a classmate says a heavier model car always rolls farther. Write a first prediction, then draft a request for one hint about how to test it fairly. Use Flint only when your teacher permits it.",
  "alt": "Example of a teacher-approved practice prompt."
, "qs":[
  [
    "Which activity should you open for class?",
    [
      "Any activity with a similar name",
      "The Flint activity your teacher assigned to your TIS account",
      "A friend’s completed chat"
    ]
  ],
  [
    "You are stuck and the teacher allows hints. What should you ask Flint?",
    [
      "Give me the final answer",
      "Write a response for my teacher",
      "Give me one hint, then let me try again"
    ]
  ],
  [
    "Flint’s feedback conflicts with your class notes. What should you do?",
    [
      "Check the evidence and ask your teacher if still unsure",
      "Copy Flint because it sounds confident",
      "Delete your notes"
    ]
  ]
]},
{id:'help',title:'Solve a problem or ask for help',subtitle:'Choose the right person',outcome:'choose who to ask and describe a problem without sharing private information',steps:['Ask your teacher about class tasks, course access, assignment instructions or expectations.','Ask school IT support about device, account, Wi-Fi or printing. '+(settings.help?.it||''),'Ask the school office about records, schedules, attendance or office procedures. '+(settings.help?.office||''),'Use this template: “I was trying to ____. I expected ____, but ____. I am using a [Chromebook/MacBook/other]. I tried ____.” Leave out passwords and private information.','If you cannot log in or message, ask a teacher or trusted staff member in person. '+(settings.help?.inPerson||'')],tryIt:'Practise the template for a made-up page-loading problem. Name the device, but do not include a password or real private details.',alt:'Annotated screenshot placeholder: fictional request template labelled what you tried, what happened and device used. No personal data.',qs:[['Account will not sign in and you cannot message. What should you do?',['Tell a teacher or trusted staff member in person','Share your password with a friend','Keep guessing passwords']],['Which detail belongs in a help request?',['What you tried, what happened and device','Your password and private details','Only “it is broken”']],['An assignment instruction is unclear. Who should you ask first?',['Your teacher','Office about a student record','A stranger online']]]}
];
let app,auth,functions,currentUser=null,profile=null,progressData={};
const call=(name,data={})=>httpsCallable(functions,name)(data);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function init(){app=document.getElementById('app');if(firebaseConfig.projectId==='REPLACE_ME'){app.innerHTML='<section class="hero"><h1>Setup required</h1><p>TIS IT must configure the school-owned Firebase project. See the README.</p></section>';return;}const f=initializeApp(firebaseConfig);auth=getAuth(f);functions=getFunctions(f,functionsRegion);onAuthStateChanged(auth,async user=>{currentUser=user;profile=null;document.getElementById('account-actions').innerHTML=user?`<span>${esc(user.displayName||user.email)}</span> <button class="quiet" id="logout">Sign out</button>`:'';if(user){try{const r=await call('syncStudentProfile');profile=r.data;progressData=(await call('getMyProgress')).data.progress||{};}catch(e){profile={error:e.message};}}route();});window.addEventListener('hashchange',route);document.addEventListener('click',e=>{if(e.target.id==='logout')signOut(auth);if(e.target.id==='signin')login();if(e.target.id==='reset-local')resetLocal();});}
async function login(){try{const provider=new GoogleAuthProvider();const domain=settings.approvedWorkspaceDomain||'';if(domain&&!domain.startsWith('REPLACE_'))provider.setCustomParameters({hd:domain});await signInWithPopup(auth,provider);}catch(e){alert('Sign-in was not completed. Use your TIS Google account. If the problem continues, ask a teacher for help.');}}
function signedOut(){const target=location.hash||'#/';app.innerHTML=`<section class="hero"><p class="eyebrow">A friendly guide for Grades 6–12</p><h1>What do you need help with?</h1><p>Sign in with your TIS Google account to open tutorials and save progress across devices. Your Classroom link will return you to the same tutorial after sign-in.</p><button id="signin" class="primary">Sign in with your TIS Google account</button><p class="muted">${esc(settings.approvedWorkspaceDomain||'')}</p></section><h2>Choose a topic</h2><div class="cards">${topics.map((t,i)=>`<a class="card" href="#/tutorial/${t.id}"><span class="eyebrow">Topic ${i+1}</span><h3>${t.title}</h3><p>${t.subtitle}</p><span class="card-action">Open tutorial →</span></a>`).join('')}</div>`;}
function route(){if(!app)return;if(!currentUser){signedOut();return;}if(profile?.error){app.innerHTML=`<div class="error"><h1>Sign-in needs attention</h1><p>${esc(profile.error)}</p><p>Only TIS-approved school accounts can use this guide. Sign out and choose your TIS account, or ask school IT for help.</p></div>`;return;}const m=location.hash.match(/^#\/tutorial\/([a-z0-9-]+)$/);if(m){renderTopic(m[1]);return;}if(location.hash==='#/progress'){renderProgress();return;}if(location.hash==='#/staff'){renderStaff();return;}home();}
function home(){app.innerHTML=`<section class="hero"><p class="eyebrow">A friendly guide for Grades 6–12</p><h1>What do you need help with?</h1><p>Choose any topic, or start at the beginning. Your saved progress follows your TIS account.</p><a class="primary" href="#/tutorial/${topics[0].id}">I’m new. Start here</a><p><a href="#/progress">My progress</a> · ${profile?.role==='teacher'||profile?.role==='admin'?'<a href="#/staff">Staff dashboard</a>':''}</p></section><h2>Choose a topic</h2><div class="cards">${topics.map((t,i)=>`<a class="card" href="#/tutorial/${t.id}"><span class="eyebrow">Topic ${i+1} · ${stateFor(t.id)}</span><h3>${t.title}</h3><p>${t.subtitle}</p><span class="card-action">Open tutorial →</span></a>`).join('')}</div>`;}
function stateFor(id){return progressData[id]?.status==='completed'?'Completed':progressData[id]?.status==='in_progress'?'In progress':'Not started';}
async function renderTopic(id){const t=topics.find(x=>x.id===id);if(!t){home();return;}try{await call('startTutorial',{tutorialId:id});progressData[id]={...(progressData[id]||{}),status:progressData[id]?.status==='completed'?'completed':'in_progress'};}catch(e){app.innerHTML=`<div class="error">Could not save progress: ${esc(e.message)}</div>`;return;}const i=topics.indexOf(t);app.innerHTML=`<p class="breadcrumb"><a href="#/">← All topics</a></p><p class="eyebrow">Tutorial ${i+1} of ${topics.length} · ${t.subtitle} · ${stateFor(id)}</p><h1>${t.title}</h1><p class="outcome"><strong>By the end, you can…</strong> ${t.outcome}.</p><h2>Steps</h2><ol class="steps">${t.steps.map(s=>`<li>${s}</li>`).join('')}</ol><figure class="screenshot"><div role="img" aria-label="${esc(t.alt)}"><strong>Screenshot space</strong><p>${esc(t.alt)}</p></div><figcaption>Staff: insert only a TIS-approved annotated image. Do not show personal information.</figcaption></figure><section class="try"><h2>Try it</h2><p>${esc(t.tryIt)}</p></section><section class="quiz"><h2>Check your knowledge</h2><p>Answer all three. Your score is saved to your account and visible to authorized staff.</p><form id="quiz">${t.qs.map((q,n)=>`<fieldset class="question"><legend>${n+1}. ${esc(q[0])}</legend>${q[1].map((o,j)=>`<label class="option"><input type="radio" name="q${n}" value="${j}"><span>${esc(o)}</span></label>`).join('')}</fieldset>`).join('')}<div class="toolbar"><button class="primary" type="submit">Check my answers</button><button class="secondary" type="reset">Clear answers</button></div><div id="result" class="result" aria-live="polite" hidden></div></form></section><nav class="nav"><a href="#/">Back to all topics</a>${i<topics.length-1?`<a href="#/tutorial/${topics[i+1].id}">Next tutorial: ${topics[i+1].title} →</a>`:'<a href="#/progress">My progress</a>'}</nav>`;document.getElementById('quiz').addEventListener('submit',e=>submitQuiz(e,t));document.getElementById('quiz').addEventListener('reset',()=>{setTimeout(()=>{const r=document.getElementById('result');r.hidden=true;r.innerHTML='';},0);});}
async function submitQuiz(e,t){e.preventDefault();const form=e.currentTarget,answers=t.qs.map((_,i)=>form.querySelector(`input[name="q${i}"]:checked`));const missing=answers.findIndex(x=>!x);const box=document.getElementById('result');box.hidden=false;if(missing>=0){box.innerHTML=`<p>Answer question ${missing+1} before checking your score.</p>`;form.querySelector(`input[name="q${missing}"]`).focus();return;}try{const r=await call('submitQuiz',{tutorialId:t.id,answers:answers.map(x=>Number(x.value))});const d=r.data;progressData[t.id]={status:'completed',score:d.latestScore,bestScore:d.bestScore,attemptCount:d.attemptCount,completedAt:d.completedAt};box.innerHTML=`<h3>Your score: ${d.latestScore} out of 3</h3><p>${d.latestScore===3?'Great work—you made all three decisions correctly.':'Review the explanations, revisit the steps, and retry when ready.'}</p>${d.feedback.map((f,i)=>`<div class="review ${f.correct?'correct':'incorrect'}"><p><strong>${f.correct?'Correct.':'Not quite.'}</strong> ${esc(f.explanation)}</p><p>Best answer: ${esc(t.qs[i][1][f.correctIndex])}</p><p><a href="#" data-step="${i+1}">Revisit tutorial steps</a></p></div>`).join('')}<p>Best score: ${d.bestScore}/3 · Attempts: ${d.attemptCount}</p><button class="secondary" id="retry">Retry quiz</button>`;box.querySelectorAll('[data-step]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.querySelector('.steps').scrollIntoView();document.querySelector('.steps').focus?.();}));document.getElementById('retry').addEventListener('click',()=>{form.reset();form.querySelector('input').focus();});}catch(err){box.innerHTML=`<p class="error">Could not submit your answers: ${esc(err.message)}. Check your connection and try again.</p>`;}}
function renderProgress(){app.innerHTML=`<p class="breadcrumb"><a href="#/">← Home</a></p><h1>My progress</h1><p>You and authorized school staff can see your progress and quiz scores.</p><div class="panel"><p><strong>Continue learning</strong></p><p>${(()=>{const next=topics.find(t=>stateFor(t.id)!=='Completed')||topics[0];return `<a class="primary" href="#/tutorial/${next.id}">Continue: ${next.title}</a>`})()}</p></div><div class="table-wrap"><table><caption class="eyebrow">Your tutorials</caption><thead><tr><th>Tutorial</th><th>Status</th><th>Latest score</th><th>Best score</th><th>Attempts</th><th>Action</th></tr></thead><tbody>${topics.map(t=>{const p=progressData[t.id]||{};return `<tr><th scope="row">${t.title}</th><td>${stateFor(t.id)}</td><td>${p.latestScore===undefined?'—':p.latestScore+'/3'}</td><td>${p.bestScore===undefined?'—':p.bestScore+'/3'}</td><td>${p.attemptCount||0}</td><td><a href="#/tutorial/${t.id}">Open</a></td></tr>`}).join('')}</tbody></table></div>`;}
async function renderStaff(){if(!['teacher','admin'].includes(profile?.role)){app.innerHTML='<h1>Staff dashboard</h1><p>This page is only available to authorized staff.</p>';return;}app.innerHTML='<h1>Staff dashboard</h1><p>Loading assigned homerooms…</p>';try{const r=await call('teacherDashboard');const data=r.data;const groupIds=data.groups.map(g=>g.id);app.innerHTML=`<h1>Staff dashboard</h1><p>Student progress for your assigned groups. Quiz scores are separate from completion.</p><div class="filters"><label>Homeroom <select id="group-filter"><option value="">All assigned groups</option>${data.groups.map(g=>`<option value="${esc(g.id)}">${esc(g.name)}</option>`).join('')}</select></label><label>Tutorial <select id="topic-filter"><option value="">All tutorials</option>${topics.map(t=>`<option value="${t.id}">${t.title}</option>`).join('')}</select></label><label>Status <select id="status-filter"><option value="">All statuses</option><option>Not started</option><option>In progress</option><option>Completed</option></select></label></div><div id="staff-table"></div>${profile.role==='admin'?'<section class="panel"><h2>Administrator tools</h2><p>Manage staff roles and homeroom roster records. Use verified school email addresses.</p><form id="roster-form"><label>Homeroom ID <input name="groupId" required></label> <label>Homeroom name <input name="groupName" required></label> <label>Student school email addresses (one per line) <textarea name="emails" rows="4" required></textarea></label> <button class="primary">Save roster</button></form><form id="role-form"><h3>Set staff permissions</h3><label>Verified school email <input name="email" type="email" required></label> <label>Role <select name="role"><option value="teacher">Teacher</option><option value="admin">Administrator</option><option value="student">Student</option></select></label> <label>Assigned group IDs (comma-separated, teachers only) <input name="groups"></label> <button class="secondary">Save permissions</button></form><div id="admin-result" aria-live="polite"></div></section>':''}`;const renderTable=()=>{const group=document.getElementById('group-filter').value,topic=document.getElementById('topic-filter').value,status=document.getElementById('status-filter').value;let students=data.groups.filter(g=>!group||g.id===group).flatMap(g=>g.students.map(s=>({...s,group:g.name})));if(topic||status){students=students.filter(s=>{const p=s.progress?.[topic||Object.keys(s.progress||{})[0]];if(topic){const st=p?.status==='completed'?'Completed':p?.status==='in_progress'?'In progress':'Not started';return !status||st===status;}return topics.some(t=>{const x=s.progress?.[t.id],st=x?.status==='completed'?'Completed':x?.status==='in_progress'?'In progress':'Not started';return st===status;});});}document.getElementById('staff-table').innerHTML=`<p>${students.length} rostered student(s), including students who have never signed in.</p><div class="table-wrap"><table><thead><tr><th>Student</th><th>Homeroom</th>${topics.map(t=>`<th>${t.title}</th>`).join('')}</tr></thead><tbody>${students.map(s=>`<tr><th>${esc(s.name||s.email)}</th><td>${esc(s.group)}</td>${topics.map(t=>{const p=s.progress?.[t.id],st=p?.status==='completed'?'Completed':p?.status==='in_progress'?'In progress':'Not started';return `<td>${st}${p?.latestScore!==undefined?`<br>Score ${p.latestScore}/3 · best ${p.bestScore}/3 · ${p.attemptCount} attempt(s)`:''}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>`;};['group-filter','topic-filter','status-filter'].forEach(id=>document.getElementById(id).addEventListener('change',renderTable));renderTable();if(profile.role==='admin'){document.getElementById('roster-form').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.target);try{await call('adminSetRoster',{groupId:f.get('groupId'),groupName:f.get('groupName'),emails:f.get('emails').split(/[\n,]+/).map(x=>x.trim()).filter(Boolean)});document.getElementById('admin-result').textContent='Roster saved. Reload the dashboard to see changes.';}catch(err){document.getElementById('admin-result').textContent=err.message;}});document.getElementById('role-form').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.target);try{await call('adminSetUser',{email:f.get('email'),role:f.get('role'),assignedGroups:f.get('groups').split(',').map(x=>x.trim()).filter(Boolean)});document.getElementById('admin-result').textContent='Permissions saved.';}catch(err){document.getElementById('admin-result').textContent=err.message;}});}}catch(e){app.innerHTML=`<div class="error"><h2>Dashboard unavailable</h2><p>${esc(e.message)}</p></div>`;}}
function resetLocal(){/* Progress is account-managed; deliberately no local score cache to clear. */}
init();
