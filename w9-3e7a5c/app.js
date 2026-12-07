/* POLS0007 Week 9: research ethics walkthrough (self-paced, runs fully in the browser).
   Progress and marks are saved in this browser only (localStorage). No logging. */
(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS='pols0007_w9_v1';
let S;try{S=JSON.parse(localStorage.getItem(LS))||{}}catch(e){S={}}
S.rev=S.rev||{};S.tick=S.tick||{};S.qz=S.qz||{};S.cur=S.cur||'start';
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}};

/* ---------------- glossary (module glossary wording, plus a few helper terms) ---------------- */
const T={
'Informed consent':'A person’s voluntary agreement to take part in a study after they understand what participation involves, the foreseeable risks and how their data will be used.',
'Ethical review board':'An independent committee that reviews a proposed study before it begins. It considers whether the risks to participants are justified and whether the researchers have made adequate arrangements for consent and confidentiality.',
'Publication bias':'A distortion in the published evidence that arises when journals are more likely to accept submitted studies with certain results. For example, a paper reporting a surprising effect may be easier to publish than one finding little difference.',
'Reproducibility':'Can others obtain the same results from the same data? Another researcher checks this by repeating the original analysis, ideally with access to the code and documentation. Not the same as replicability: here the data stay the same.',
'Replicability':'Does the finding hold up with new data? Researchers repeat a study with a new sample to see whether the evidence supports the original conclusion. Not the same as reproducibility: here the data are new.',
'Pre-registration':'A dated record of a study’s questions, methods and planned analyses made before the researchers examine the outcomes. It lets readers distinguish planned tests from ideas that emerged after seeing the data.',
'Conflicts of interest':'Circumstances in which a financial or personal interest could influence a researcher’s judgement. For example, an author may own shares in the company whose product the study evaluates.',
'Selective reporting':'Choosing which results to report within a study based on what they show. A team might measure ten outcomes and report only the one that improved.',
'The file drawer':'Researchers may leave an entire study unsubmitted because they found little or no effect. Its findings then remain out of view even before editors or reviewers have a say.',
'Peer review':'The process by which other researchers with relevant expertise assess a manuscript’s methods, evidence and conclusions to help an editor decide whether to publish it.',
'Retraction':'A formal notice withdrawing a published paper from the scientific record, for example because a serious error or misconduct makes its findings unreliable. The paper usually remains available and is marked as retracted.',
'Mechanism':'The steps by which a treatment is supposed to cause an effect. A good mechanism is specific enough to be tested.',
'RCT':'Randomised controlled trial: people (or animals) are assigned to the treatment or comparison group by chance, so the groups are alike on average.',
'Random assignment':'Deciding who gets the treatment by chance (like a coin toss). “Equally divided” only tells you the group sizes, not how the groups were chosen.',
'Placebo':'A fake treatment that looks like the real one, so the groups differ only in the treatment itself.',
'Blinding':'Not knowing who received the treatment. It can apply to participants and to the people who measure the outcomes.',
'Baseline':'Measurements taken before the treatment starts, used to check that the groups were alike at the start.',
'Follow-up':'How long people (or animals) are tracked after the treatment.',
'Plausible':'Believable given what we already know. Bigger claims need stronger evidence.',
'Limitations':'Weaknesses of a study that the authors say could affect how far its findings can be trusted or generalised.'
};


/* ---------------- original cartoon sprites ---------------- */
const HEN=`<svg viewBox="0 0 120 110" width="96" height="88" role="img" aria-label="A cartoon hen in a cowboy hat"><ellipse cx="60" cy="68" rx="38" ry="30" fill="#B5532B"/><path d="M92,60 q22,-8 20,-30 q-14,10 -26,12z" fill="#8E3F1F"/><ellipse cx="52" cy="72" rx="20" ry="14" fill="#C8683A"/><circle cx="46" cy="46" r="17" fill="#B5532B"/><path d="M38,32 q4,-12 9,-2 q4,-11 9,-1 q6,-8 7,4z" fill="#D62828"/><path d="M29,46 l-14,5 l14,5z" fill="#F4B400"/><path d="M33,58 q-2,10 3,12 q4,-6 1,-13z" fill="#D62828"/><circle cx="41" cy="44" r="3.2" fill="#1B2340"/><circle cx="42" cy="43" r="1" fill="#fff"/><path d="M26,30 q20,-8 40,-2 l-3,-9 q-17,-6 -34,2z" fill="#E6C27A" stroke="#1B2340" stroke-width="2"/><path d="M20,31 q26,6 52,-2" fill="none" stroke="#1B2340" stroke-width="3" stroke-linecap="round"/><path d="M52,98 v10 M46,108 h12 M70,98 v10 M64,108 h12" stroke="#F4B400" stroke-width="4" stroke-linecap="round"/></svg>`;
const EGG=`<svg viewBox="0 0 40 50" width="34" height="42" aria-hidden="true"><ellipse cx="20" cy="28" rx="15" ry="19" fill="#F3DFC1" stroke="#1B2340" stroke-width="2.5"/><ellipse cx="14" cy="20" rx="4" ry="6" fill="#fff" opacity=".7"/></svg>`;
const TX=`<svg viewBox="0 0 100 100" width="84" height="84" role="img" aria-label="A rough outline of Texas with a star"><path d="M28,6 H56 V23 H70 L73,31 L81,39 L83,56 L76,70 L66,84 L55,96 L47,88 L40,71 L29,63 L19,59 L8,53 L9,48 L26,48 L28,40Z" fill="#2E8B57" stroke="#1B2340" stroke-width="3" stroke-linejoin="round"/><path d="M56,50 l3,8 h8 l-6.500,5 l2.500,8 l-7,-5 l-7,5 l2.500,-8 l-6.500,-5 h8z" fill="#FFE08A" stroke="#1B2340" stroke-width="1.500"/></svg>`;
const mascot=q=>`<div class="mascot"><div class="spr">${HEN}</div><div class="bub">${q}</div><div class="spr2">${TX}${EGG}</div></div>`;
const QUIP={start:'Welcome to the farm. Today we read a paper about me.',q1:'An “energy channel”? Show me the source.',q2:'13 of 39 references are the authors citing themselves. Cluck.',q3:'Nobody told me which shed I was going to be in.',q4:'Ten weeks. Four minutes of blessing. Sure.',q5:'Nobody asked the tasters.',q6:'Who pays for the blessing, and who gains?',q7:'Limitations: small, short, Texas. Not on the list: everything else.',last:'Peer-reviewed does not mean proven.'};

/* ---------------- helpers ---------------- */
const KT=['Informed consent','Ethical review board','Publication bias','Replicability','Pre-registration'];
const askH=t=>esc(t).replace(/\[\[(.+?)\]\]/g,'<u class="kwu">$1</u>');
const fig=(img,cap,wide)=>`<figure class="fig${wide?' wide':''}"><img src="img/${img}.png" alt="${esc(cap)}"><figcaption>${esc(cap)}</figcaption></figure>`;
const O=(t,ok,why)=>({t,ok:!!ok,why});

/* ---------------- practice questions in the style of the real quiz (all different from the real ones) ---------------- */
const QP={
r1:{stem:'Another team repeats the hen experiment with a new flock, following the same procedure, and finds no difference between the groups. Which statement is most accurate?',opts:[
 O('The original study is automatically retracted.',0,'No. A retraction is a formal notice from a journal, usually after a serious error or misconduct. A failed replication does not trigger one automatically.'),
 O('The original finding failed to replicate.',1,'Right: new data, same procedure, much weaker result. That is a failed replication. It does not mean fraud; chance and design problems are more common explanations.'),
 O('The original authors must have committed fraud.',0,'No. A failed replication usually does not point to fraud. A finding can look strong by chance or because of a weak design.'),
 O('The original study was not reproducible.',0,'No. Reproducibility means getting the same results from the same data and code. Here the new team collected new data, so the test is of replicability.')]},
r2:{stem:'A researcher downloads another team’s data and code, runs them again and gets exactly the same results. What has she checked?',opts:[
 O('Replicability',0,'Not quite. Replicability means a new study with new data. She re-ran the same data and code, so she checked reproducibility.'),
 O('Informed consent',0,'No. Informed consent is about participants agreeing to take part.'),
 O('Publication bias',0,'No. Publication bias is about which results get published.'),
 O('Reproducibility',1,'Right: same data and code, same results. That is reproducibility. Replicability is the other one: a new sample, to see whether the finding holds up. Same data = reproducible; new data = replicable.')]},
r3:{stem:'A team publishes a <u class="kwu">pre-registration</u>: a dated record of its hypotheses, sample size and analysis plan, made before it collects any data. What does <u class="kwu">pre-registration</u> help readers to do?',opts:[
 O('Tell planned tests apart from ideas that emerged after seeing the data',1,'Right. That is the point of pre-registration: the plan is on record before the results exist, so readers can see what was planned and what was added after seeing the data.'),
 O('Skip ethical review',0,'No. Pre-registration does not replace ethical review; it is a separate step.'),
 O('Be sure the results will be positive',0,'No. Pre-registration says nothing about what the results will be.'),
 O('Know the names of the participants',0,'No. Pre-registration is about the research plan, not identifying participants.')]},
r4:{stem:'Which of these is the best example of informed consent?',opts:[
 O('A head teacher agrees on behalf of all pupils without telling them.',0,'No. Consent must come from the participants themselves (or someone responsible for them where that is appropriate), with full information.'),
 O('Participants are told the study is about something other than its real aim.',0,'No. That is deception, which undermines informed consent.'),
 O('Participants are paid, then told what to do.',0,'No. Payment is not consent, and they were not told what taking part involves.'),
 O('Participants are told what the study involves, the risks, how data will be used and that they can withdraw, and then agree.',1,'Right. They understand and agree voluntarily.')]},
r5:{stem:'Which question is an ethical review board most likely to ask about a proposed study?',opts:[
 O('Will the findings be published in a top journal?',0,'No. Journal prestige is not the board’s concern.'),
 O('Are the possible risks to participants justified, and how will consent and confidentiality be handled?',1,'Right. The board checks risks versus benefits, consent and data protection before the study starts.'),
 O('Are the results statistically significant?',0,'No. The board reviews a proposal before there are any results.'),
 O('Has the finding already been replicated?',0,'No. Replication happens after a study; the board reviews it before.')]},
r6:{stem:'Which is the clearest example of a conflict of interest?',opts:[
 O('Two authors disagree about the best method.',0,'No. Disagreeing about methods is normal; it is not a financial or personal interest.'),
 O('An author uses secondary data collected by someone else.',0,'No. Using secondary data is normal practice and is not itself a conflict of interest.'),
 O('An author evaluating a company’s product owns shares in that company.',1,'Right. A financial interest in the result could influence the author’s judgement.'),
 O('An author reports a result that is not statistically significant.',0,'No. Reporting a null result is good practice.')]},
r7:{stem:'A review of published studies concludes a tutoring programme works well, but many unpublished studies found no effect. Which problem best explains the gap?',opts:[
 O('Publication bias',1,'Right. Studies with positive results are more likely to get published, so the published evidence looks better than the full picture.'),
 O('Informed consent',0,'No. Informed consent is about how participants are treated, not which studies appear.'),
 O('Pre-registration',0,'No. Pre-registration is a remedy, not the problem described.'),
 O('Reproducibility',0,'No. Reproducibility is about re-running the same analysis on the same data.')]},
r8:{stem:'A team finds no effect, decides no journal would be interested and never submits the study. Which term fits best?',opts:[
 O('Retraction',0,'No. A retraction withdraws a published paper. This study was never published.'),
 O('Peer review',0,'No. The study never reached peer review.'),
 O('Conflict of interest',0,'No. Nothing here involves a financial or personal interest.'),
 O('The file drawer',1,'Right. The finding stays out of view even before editors or reviewers see it.')]},
r9:{stem:'A team measures twelve outcomes and writes up only the three that improved. What is this called?',opts:[
 O('Replication',0,'No. Replication means repeating a study with new data.'),
 O('Selective reporting',1,'Right. The team chose what to report based on what the results showed.'),
 O('Informed consent',0,'No. That is about participants, not reporting.'),
 O('Secondary data analysis',0,'No. That means reusing data collected for another purpose.')]},
r10:{stem:'Why can peer review not be relied on to catch every flawed study?',opts:[
 O('Reviewers are usually unpaid academics with limited time to check claims.',1,'Right. Editors and reviewers do this alongside other work, so they cannot track down every claim.'),
 O('Reviewers repeat every experiment themselves.',0,'No. They almost never do; they read the manuscript.'),
 O('Journals only send papers to reviewers at the authors’ own university.',0,'No. Reviewers are chosen for relevant expertise, usually anonymously.'),
 O('Peer review only checks that ethical approval was obtained.',0,'No. Reviewers assess methods, evidence and conclusions.')]},
r11:{stem:'A journal formally withdraws a published paper because a serious error makes its findings unreliable. What is this called?',opts:[
 O('A replication',0,'No. A replication is a new study that repeats an earlier one.'),
 O('A pre-registration',0,'No. A pre-registration is a plan written before the study.'),
 O('Peer review',0,'No. Peer review happens before publication.'),
 O('A retraction',1,'Right. The paper usually stays available but is marked as retracted.')]}
};

/* ---------------- stations ---------------- */
const ST=[];
const add=o=>ST.push(o);

add({id:'q1',nav:'Q1',badge:'Question 1 · Scientific evidence',title:'Follow the citation',
 ask:'What [[mechanism]] do the authors [[propose]]? How is the [[blessing]] supposed to [[affect the hens]]?',
 skill:'You are practising: checking whether the sources a paper cites actually support its claim.',
 terms:['Mechanism','Peer review'],
 looks:[fig('q1_mech','Paper p. 7, left column: the proposed mechanism'),fig('q1_support','Paper p. 6, left column: evidence offered for blessings and prayer'),fig('q1_carrol','Paper p. 10, reference list: Carrol 2012'),fig('q1_maltby','Paper p. 10, reference list: Maltby et al. 1999'),fig('q1_masters','Paper p. 11, reference list: Masters 2005')],
 checks:[
  {id:'q1a',stem:'Which source is cited for “thought transmission with the universal consciousness energy”?',opts:[O('Masters (2005)',0,'Masters is cited for the claim that prayer has been studied in randomised trials, not for this.'),O('Maltby et al. (1999)',0,'Maltby is cited for psychological and biological changes linked to prayer, not for this phrase.'),O('Carrol (2012)',1,'Yes: “(Carrol 2012)” appears straight after the phrase on p. 7.'),O('Teut et al. (2014)',0,'Teut is cited earlier, as one of two “randomised controlled clinical trials”.')]},
  {id:'q1b',stem:'Look at the reference entry for Carrol (2012). What kind of source is it?',opts:[O('A peer-reviewed experiment testing thought transmission',0,'No. Look at the title: it is not an experiment.'),O('A popular-science book about the hunt for the Higgs boson',1,'Yes. The title is The Particle at the End of the Universe: How the Hunt for the Higgs Boson Leads Us to the Edge of a New World. It is not evidence about thought transmission or hens.'),O('A randomised trial of prayer',0,'No. A trial would not have this title or publisher.'),O('An interview study with healers',0,'No. That is Teut et al. (2014), a different source.')]},
  {id:'q1c',stem:'Maltby et al. (1999) is cited for biological and psychological changes from blessings and prayer. From its title, what does it study?',opts:[O('Whether praying for someone else changes that person’s health',0,'No. Look at the title again: it is about the person’s own prayer.'),O('How a person’s own frequency of prayer relates to their own psychological well-being',1,'Yes. That is not evidence that one person’s blessing changes another person or animal.'),O('Whether blessings change what hens lay',0,'No. It has nothing to do with hens.'),O('How to design randomised trials',0,'No. Its title is about religious orientation and well-being.')]}
 ],
 stems:[['mechanism','The proposed mechanism is …'],['propose','The evidence they cite is …, which is actually …'],['affect the hens','So there is no … for how …']],
 marks:['States the proposed mechanism: an “energy channel” or “thought transmission” from the practitioner to the hens','Shows that a cited source does not support it (names the source and what it really is)','Concludes there is no testable mechanism or credible evidence for it'],
 model:`<p>The authors propose that the blessing may work through “an energy channel transmitted to the hens”, or “thought transmission with the universal consciousness energy” (p. 7)<mark class="m">1</mark>.</p>
<p>But the sources do not support this. “Universal consciousness” is referenced to Carrol (2012), a popular-science book about the Higgs boson. Maltby et al. (1999) is about how a person’s own prayer relates to their own well-being, not about effects on someone else<mark class="m">2</mark>.</p>
<p>So the paper gives no testable, evidenced mechanism for how a four-minute blessing could change the hens, their eggs or their meat<mark class="m">3</mark>.</p>`,
 slip:'Common slip: describing the “energy” idea without saying the evidence offered for it does not back it up. That is 1 mark at most.',
 quiz:[]});

add({id:'q2',nav:'Q2',badge:'Question 2 · Scientific evidence',title:'Who else has tested this?',
 ask:'Has the method been [[independently evaluated]]? Have other research groups [[replicated]] it? Do [[randomised trials]] support it?',
 skill:'You are practising: telling independent evidence from the authors citing themselves, and reading a study’s design from its title.',
 terms:['Replicability','Reproducibility','RCT','Peer review'],
 looks:[fig('q2_efficacy','Paper p. 2, left column: where the paper says the method “has been published”'),fig('q1_support','Paper p. 6, left column: the “randomised controlled clinical trials”'),fig('q1_masters','Paper p. 11, reference list: Masters 2005'),fig('q1_teut','Paper p. 11, reference list: Teut et al. 2014'),
  '__REFGRID__'],
 checks:[
  {id:'q2a',stem:'The paper says the method’s efficacy has been published in “numerous peer-reviewed science journals”. Who wrote the papers cited for this?',opts:[O('Many independent research groups',0,'No. Look at the names: Trivedi, Branton and others recur.'),O('Mostly the same authors, the Trivedi group',1,'Yes. Across the whole reference list, 13 of the 39 entries are by the authors’ own group. They are citing themselves, which is not independent evidence.'),O('Authors who tried and failed to replicate it',0,'No. None of the cited papers is an independent replication.'),O('The journal’s editors',0,'No.')]},
  {id:'q2b',stem:'Look at the two sources described as “randomised controlled clinical trials” (Masters 2005; Teut et al. 2014). What are they?',opts:[O('Two randomised trials of prayer on hens',0,'No. Neither is a trial, and neither involves hens.'),O('Two meta-analyses of randomised trials',0,'No. Check the titles again.'),O('A paper on how to interpret prayer studies, and an interview study of healers and their clients',1,'Yes. Masters 2005 is “Disconnect Between Science and Faith”; Teut et al. 2014 is “A Qualitative Study on the Perspectives of German Healers and Their Clients”. Neither is a randomised trial.'),O('Two retracted papers',0,'There is nothing in the paper to say this.')]}
 ],
 stems:[['independently evaluated','It has not been independently evaluated: the papers cited are by …'],['replicated','It has not been replicated by …'],['randomised trials','The two cited “randomised trials” are really …']],
 marks:['Says the support comes from the authors’ own group (self-citation), not independent researchers','Says the two cited “randomised trials” are not randomised trials (names what they are)','Concludes the method has not been independently replicated, so the claim is unproven'],
 model:`<p>No independent group has evaluated the method. The “Trivedi Effect” papers cited are by the same team: 13 of the paper’s 39 references are by the authors’ own group<mark class="m">1</mark>.</p>
<p>The two sources described as “randomised controlled clinical trials” are not trials. Masters (2005) is about how to interpret prayer studies, and Teut et al. (2014) is an interview study of German healers and their clients<mark class="m">2</mark>.</p>
<p>So the method has not been replicated by independent researchers and no randomised evidence is offered. The claim is unproven<mark class="m">3</mark>.</p>`,
 slip:'Common slip: saying “no replication” without evidence. Name the self-citations or the two mislabelled sources.',
 quiz:['r1','r2']});

add({id:'q3',nav:'Q3',badge:'Question 3 · Scientific evidence',title:'Were the groups alike at the start?',
 ask:'What [[evidence]] is there that the two groups of hens were [[comparable]] [[before treatment]]?',
 skill:'You are practising: spotting what a study design does not tell you. Absence of evidence matters here.',
 terms:['Random assignment','Placebo','Blinding','Baseline','Pre-registration'],
 looks:[fig('q3_design','Paper p. 2, right column: how the hens were divided'),fig('q3_sheds','Paper p. 2, right column: where the hens were kept'),fig('q3_measure','Paper p. 3, right column: when hens were weighed')],
 note:'<div class="tip"><b>Try it: search the PDF.</b> Open the paper and press <b>Ctrl + F</b> (Windows) or <b>Cmd + F</b> (Mac) to search it. Type <b>random</b>, then <b>blind</b>, then <b>placebo</b>, and read each hit. “Random” appears only for choosing which eggs or pieces of meat to test. “Blind” and “placebo” appear only in titles of the authors’ earlier papers. A missing design feature is something you can show by searching for it.</div>',
 checks:[
  {id:'q3a',stem:'Which sentence shows the two groups of hens were similar before the blessing?',opts:[O('“Fifty hens were equally divided into two groups.”',0,'Not quite. Equal numbers tell you the group sizes, not that the hens were alike or how they were chosen.'),O('“Hens were weighed at the end of the experiment.”',0,'That is an end-point measurement. It cannot show what the groups looked like at the start.'),O('“Two different sheds or areas … were designated.”',0,'This is a reason to doubt comparability: the treatment is mixed up with the shed.'),O('None of them: the paper reports no baseline comparison.',1,'Yes. There are no starting weights or other baseline checks.')]},
  {id:'q3b',stem:'Where does the paper say something was chosen at random?',opts:[O('When assigning the hens to the two groups',0,'No. It only says the hens were “equally divided”.'),O('When selecting eggs and pieces of meat to test',1,'Yes. Random selection of what to measure is not random assignment of who gets the treatment.'),O('When choosing the practitioner',0,'No.'),O('Nowhere',0,'It does appear, but only for selecting eggs and meat samples.')]}
 ],
 stems:[['evidence','There is no evidence of random …'],['comparable','The groups may not be comparable because …'],['before treatment','There is no baseline: hens were weighed …']],
 marks:['Says there is no evidence of random assignment (“equally divided” only describes group size)','Says there is no placebo and no mention that the people measuring outcomes were blind to group','Says there are no baseline measurements: hens were weighed at the end and the tables compare end-points only','Notes the groups were kept in separate sheds, so shed differences are mixed up with the treatment'],
 model:`<p>The paper says the 50 hens were “equally divided” into two groups (p. 2), but it never says they were randomly assigned, so we should not assume it<mark class="m">1</mark>.</p>
<p>There is no placebo (for example a visit without a blessing), and no mention that the people who weighed and measured the hens and eggs were blind to group<mark class="m">2</mark>.</p>
<p>No baseline measures are reported: the hens were weighed “at the end of the experiment” and every table compares end-points, so a gap between the groups could already have existed<mark class="m">3</mark>.</p>
<p>The groups were also kept in “two different sheds or areas”, so differences between the sheds are mixed up with the treatment<mark class="m">4</mark>. Without evidence that the groups were comparable, the differences cannot be read as an effect of the blessing.</p>`,
 slip:'Common slip: saying the groups were “equal” because both had 25 hens. Equal size is not equal starting point.',
 quiz:['r3']});

add({id:'q4',nav:'Q4',badge:'Question 4 · Scientific evidence',title:'Is that believable in ten weeks?',
 ask:'How [[long]] were the hens [[followed]]? Are the reported [[effects plausible]] over that period and in light of the [[treatment]]?',
 skill:'You are practising: pulling numbers out of a paper and asking whether the size of the effect is believable.',
 terms:['Follow-up','Plausible','Baseline'],
 note:'<div class="tip"><b>Percentage reminder.</b> To say how much bigger A is than B: <b>(A − B) ÷ B × 100</b>. Example: 12 eggs versus 10 eggs is (12 − 10) ÷ 10 = 0.2, so 20% more. Divide by the control group, because that is what you are comparing against.</div>',
 looks:[fig('q4_abstract','Paper p. 1: abstract (age at the start)',true),fig('q3_treat','Paper p. 2, right column: the treatment'),fig('q4_concl','Paper p. 10, left column: the conclusion (age at the end)'),fig('q4_table3','Paper p. 6: Table 3',true)],
 checks:[
  {id:'q4a',stem:'The hens were 18 weeks old when recruited. Table 3 reports their weight “at 28th week”. About how long was the follow-up?',opts:[O('4 weeks',0,'No. Subtract the ages.'),O('10 weeks',1,'Yes: 28 − 18 = 10 weeks.'),O('28 weeks',0,'28 is their age at the end, not the follow-up.'),O('46 weeks',0,'No.')]},
  {id:'q4b',stem:'<span class="fine"><b>Reminder: % difference</b> = (difference ÷ the comparison group’s value) × 100. First subtract, then divide by the control group’s number, then multiply by 100.</span><br>In Table 3, blessed hens weighed 2.37 kg and control hens 1.76 kg at 28 weeks. Roughly how much heavier were the blessed hens?',opts:[O('About 3% heavier',0,'Too small. Follow the three steps in the reminder above.'),O('About 13% heavier',0,'Not quite. Use the control hens’ weight (1.76) as the thing you divide by.'),O('About 35% heavier',1,'Yes. Step 1: 2.37 − 1.76 = 0.61 kg more. Step 2: 0.61 ÷ 1.76 ≈ 0.35. Step 3: × 100 = about 35%. That is roughly the “34.66%” the paper reports.'),O('About 70% heavier',0,'Too large. Check you divided the difference (0.61) by 1.76, not the other way round.')]},
  {id:'q4c',stem:'Both groups were measured at about 28 weeks. What can an end-point comparison NOT tell us?',opts:[O('Which group is heavier at 28 weeks',0,'It can tell us that.'),O('How much each group changed over the ten weeks',1,'Yes. Without baseline measures, we cannot say how much either group changed.'),O('How many hens were in each group',0,'It can tell us that.'),O('Whether the difference is statistically significant',0,'It can; the paper reports tests.')]}
 ],
 stems:[['long / followed','The hens were followed for … weeks.'],['effects','The effect was …% vs …%, after only … minutes.'],['plausible','This is not plausible because …']],
 marks:['Gives the follow-up: about 10 weeks (18 to 28 weeks old)','Quotes the size of an effect (e.g. laying rate 98.13% vs 76.44%, or weight 2.37 kg vs 1.76 kg) and contrasts it with a blessing of about four minutes','Explains why this is hard to believe: huge effect from a tiny treatment with no mechanism, and end-point comparisons cannot show change'],
 model:`<p>The hens were 18 weeks old at recruitment and slaughter weights are given “at 28th week”, so they were followed for about ten weeks<mark class="m">1</mark>.</p>
<p>The treatment was a blessing of about four minutes (section 2.3), yet the treated group’s laying rate is 98.13% versus 76.44%, and its mean weight 2.37 kg versus 1.76 kg (Table 3)<mark class="m">2</mark>.</p>
<p>These are very large differences from a very small “dose”, with no credible mechanism (Q1). Also, because the groups are compared only at the end, we cannot tell how much either changed over the ten weeks. Extraordinary claims need strong evidence, and this design is weak<mark class="m">3</mark>.</p>`,
 slip:'Common slip: saying “the effects are big” without giving a number from the paper. Quote at least one.',
 quiz:[]});

add({id:'q5',nav:'Q5',badge:'Question 5 · Reporting standards',title:'Who checked the ethics?',
 ask:'What [[ethical checks]] and [[approvals]] does the paper [[report]]?',
 skill:'You are practising: reading an ethics statement critically. Who took part, and who agreed?',
 terms:['Informed consent','Ethical review board'],
 looks:[fig('q5_ethics','Paper p. 10, left column: Ethics Statement'),fig('q5_tasters','Paper p. 4, left column: the people who tasted the meat and eggs'),fig('q5_mood','Paper p. 6, right column: feedback from the tasters')],
 checks:[
  {id:'q5a',stem:'According to the Ethics Statement, who gave informed consent?',opts:[O('The 50 hens',0,'No. Hens cannot give informed consent.'),O('The 20 consumers who tasted the meat and eggs',0,'No. The Ethics Statement does not mention them.'),O('The owner of the hens',1,'Yes: “The owner of the Rhode Island Red laying hens … provided informed consent”.'),O('The local ethics committee',0,'No. The paper says review was not obtained.')]},
  {id:'q5b',stem:'Which people took part in the study but have no consent or ethics approval reported?',opts:[O('The 20 consumers who tasted the meat and eggs',1,'Yes. The paper also reports their feedback on “mood and digestion”, which is information about people.'),O('The owner of the hens',0,'The owner’s consent is reported.'),O('The journal’s editor',0,'Not a participant.'),O('The funder',0,'Not a participant.')]}
 ],
 stems:[['ethical checks','The paper reports no …, because …'],['approvals','The only consent reported is from …, but …'],['then add the concept','An ethical review board would …']],
 marks:['States that no ethics review or approval was obtained, because the study “did not reach the threshold” (which the paper does not explain)','Points out that the only consent reported is from the hens’ owner, while 20 consumers tasted the food (and gave feedback on mood and digestion) with no consent or approval reported','Links to the concept: an ethical review board checks risks, consent and data protection before a study starts; informed consent means participants understand and agree'],
 model:`<p>The paper says ethical review and approval were not obtained because the study “did not reach the threshold” for submission to the local committee, but it does not say what the threshold is<mark class="m">1</mark>.</p>
<p>The only consent reported is from the owner of the hens. Twenty members of the public tasted the meat and eggs, and the discussion reports their feedback on “mood and digestion”, yet no consent or ethics approval for these people is reported<mark class="m">2</mark>.</p>
<p>An ethical review board checks risks, consent and data protection before a study begins, and informed consent means participants understand what is involved and agree. Neither is reported for the people involved here<mark class="m">3</mark>.</p>`,
 slip:'Common slip: writing only “no ethical approval”. Say who was affected (the 20 tasters) and name the concepts.',
 quiz:['r4','r5']});

add({id:'q6',nav:'Q6',badge:'Question 6 · Reporting standards',title:'Who gains if this is true?',
 ask:'Do the authors have [[financial or material interests]] in the research? How clearly do they [[disclose]] potential [[conflicts]]?',
 skill:'You are practising: comparing author affiliations with the conflicts-of-interest statement.',
 terms:['Conflicts of interest'],
 looks:[fig('q6_affil','Paper p. 1: authors and affiliations',true),fig('q6_coi','Paper p. 10, left column: Conflicts of Interest'),fig('q6_fund','Paper p. 10, left column: Funding'),fig('q4_concl','Paper p. 10, left column: the first sentence of the conclusion')],
 checks:[
  {id:'q6a',stem:'How many of the six authors are employed by organisations with “Trivedi” in their name?',opts:[O('2',0,'More than that.'),O('3',0,'Three work for Trivedi Global, but two more work for Trivedi Science Research Laboratory.'),O('5',1,'Yes: three at Trivedi Global, two at Trivedi Science Research Laboratory. The sixth is at Divine Connection International.'),O('6',0,'One author is at Divine Connection International.')]},
  {id:'q6b',stem:'What does the Conflicts of Interest statement say about the authors’ relationships?',opts:[O('That several authors own shares in the companies',0,'No. It says the opposite.'),O('That the research was conducted without any commercial or financial relationships that could be a potential conflict',1,'Yes, even though the affiliations show the authors work for organisations linked to the treatment.'),O('That the funder controlled the analysis',0,'It does not say this.'),O('That no author works for a company',0,'No: it lists the authors’ employers.')]}
 ],
 stems:[['interests','Five authors work for …'],['disclose','The paper declares …, but …'],['conflicts','This is a conflict of interest because …']],
 marks:['Says the authors are employed by organisations tied to the treatment (five by Trivedi-named organisations; “Trivedi Effect” is the treatment)','Points out the paper declares no commercial or financial relationships even though this appears inconsistent (and mentions the private funder)','Explains why it matters: the organisations could gain if the treatment looks effective (e.g. the conclusion calls it “cost-effective”), so readers need the full picture to judge'],
 model:`<p>Five of the six authors are employed by organisations that carry the treatment’s name (three by Trivedi Global, two by Trivedi Science Research Laboratory), and the sixth by Divine Connection International. The treatment is called the “Trivedi Effect”<mark class="m">1</mark>.</p>
<p>Yet the paper declares that the work was conducted “in the absence of any commercial or financial relationships”. The study was paid for by a private individual, Mr James Jeffery Peoples of Grow Group LP<mark class="m">2</mark>.</p>
<p>This matters because these organisations could gain if the treatment looks effective. The conclusion even calls it an “efficient, cost-effective alternative strategy”. Readers need to know the interests to judge the findings, so the declaration is not convincing<mark class="m">3</mark>.</p>`,
 slip:'Common slip: saying “they might be biased” without pointing to the affiliations or the declaration.',
 quiz:['r6']});

add({id:'q7',nav:'Q7',badge:'Question 7 · Reporting standards',title:'What did the authors leave out?',
 ask:'Which [[limitations]] do the authors [[discuss]]? Are there [[others that matter]] for interpreting the findings?',
 skill:'You are practising: comparing a limitations paragraph with the problems you found in Q1–Q6.',
 terms:['Limitations','Selective reporting'],
 looks:[fig('q7_limits','Paper p. 7, right column: Limitations')],
 sort:{id:'q7s',instr:'For each issue, did the authors mention it in their Limitations paragraph?',cats:['Authors admit it','Not mentioned'],items:[
  {t:'Small sample size',ans:0,why:'Yes: “a small sample size” is in the paragraph.'},
  {t:'No random assignment',ans:1,why:'Not mentioned. This is a fundamental flaw.'},
  {t:'Short duration of data collection',ans:0,why:'Yes: “a short duration of data collection period”.'},
  {t:'No placebo or blinding',ans:1,why:'Not mentioned. Without them, expectations can shape results.'},
  {t:'Single geographical location',ans:0,why:'Yes: “a single geographical location Texas, USA”.'},
  {t:'No baseline measurements',ans:1,why:'Not mentioned. We cannot check that the groups started alike.'},
  {t:'Groups kept in separate sheds',ans:1,why:'Not mentioned. The shed is mixed up with the treatment.'}]},
 checks:[],
 stems:[['discuss','The authors admit …'],['others that matter','They do not mention …, which matters because …']],
 marks:['Says what the authors admit: small sample, short duration, single location','Names at least two more serious flaws the authors do not mention (e.g. no random assignment, no placebo or blinding, no baseline, separate sheds, ethics, undeclared interests)','Judges that the limitations paragraph understates the problem: the omitted flaws mean the groups cannot be compared reliably'],
 model:`<p>The authors admit a small sample size, a short duration of data collection and a single location, which they say limit generalisability (p. 7)<mark class="m">1</mark>.</p>
<p>They do not mention more serious problems: no random assignment, no placebo or blinding, no baseline measures and groups kept in separate sheds. Ethics and conflicts of interest are also missing from the limitations<mark class="m">2</mark>.</p>
<p>These are not minor. They mean the comparison between the groups is unreliable, so the paragraph understates the problem by treating a flawed design as a matter of “needing more data”<mark class="m">3</mark>.</p>`,
 slip:'Common slip: repeating only the authors’ own list. The question asks for “others that matter”.',
 quiz:[]});

add({id:'last',nav:'Last',badge:'The last question · Putting it together',title:'Why did this get published?',
 ask:'Has this exercise changed the [[trust]] you are willing to put in [[peer-reviewed]], published research? What can we do to [[safeguard]] ourselves from relying on wrong or misleading research findings?',
 skill:'You are practising: linking one paper’s flaws to the wider system, and naming the safeguards.',
 terms:['Peer review','Publication bias','The file drawer','Selective reporting','Pre-registration','Replicability','Reproducibility','Retraction'],
 looks:[],
 note:'<div class="tip"><b>Think.</b> This paper is real and sits in a peer-reviewed journal from a major publisher. From the lecture: editors and reviewers are academics doing this alongside other work, and publishers earn money from the number of articles they publish. What does that mean for how much checking happens?</div>',
 checks:[],
 stems:[['trust / peer-reviewed','Peer review is not a guarantee because …'],['safeguard','We can protect ourselves by checking …']],
 marks:['Explains that peer review and publication do not guarantee quality (e.g. unpaid reviewers with limited time)','Names at least two safeguards (e.g. check the design and citations, declared interests and ethics approval; look for pre-registration, replication, shared data)'],
 model:`<p>Peer review and a well-known publisher are not guarantees of quality. Editors and reviewers are academics working unpaid with limited time to track down claims, so a flawed study can get through<mark class="m">1</mark>.</p>
<p>We can protect ourselves by checking the design (random assignment, baseline, blinding), whether cited sources say what is claimed, the declared interests and the ethics approval. We can also look for pre-registration, independent replication, and shared data and code<mark class="m">2</mark>.</p>`,
 slip:'Common slip: saying “don’t trust journals”. The better answer is what to check.',
 quiz:['r7','r8','r9','r10','r11']});

const MAXM=ST.reduce((a,s)=>a+s.marks.length,0);
const MAXQ=ST.reduce((a,s)=>a+s.quiz.length,0);

/* ---------------- score + nav ---------------- */
function totals(){let m=0,q=0,qa=0;ST.forEach(s=>{(S.tick[s.id]||[]).forEach(v=>{if(v)m++});s.quiz.forEach(id=>{if(id in S.qz){qa++;if(S.qz[id])q++}})});return{m,q,qa}}
function drawTop(){
 const items=[{id:'start',nav:'Start'}].concat(ST).concat([{id:'score',nav:'Score'}]);
 $('#nav').innerHTML=items.map(s=>`<button class="chip${S.cur===s.id?' on':''}${S.rev[s.id]?' done':''}" data-go="${s.id}">${s.nav}</button>`).join('');
 const t=totals();
 $('#score').innerHTML=`<span>Written answers: <b>${t.m} / ${MAXM}</b> marks</span><span>Practice questions: <b>${t.q} / ${MAXQ}</b> correct (${t.qa} attempted)</span>`;
 $('#nav').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
}
function go(id){S.cur=id;save();render();window.scrollTo({top:0,behavior:'smooth'})}

/* ---------------- widgets ---------------- */
const L='ABCD';
function mcq(host,q,mode){
 const done=mode==='quiz'?(q.id in S.qz):false;
 host.innerHTML=`<div class="stem">${q.stem}</div><div class="os">${q.opts.map((o,i)=>`<button class="opt" data-i="${i}"><span class="L">${mode==='quiz'?L[i]+'.':''}</span>${esc(o.t)}</button>`).join('')}</div><div class="fb"></div>`;
 const fb=host.querySelector('.fb');let fin=false;
 const btns=host.querySelectorAll('.opt');
 const lock=()=>btns.forEach(b=>b.disabled=true);
 if(mode==='quiz'&&done){lock();btns.forEach((b,i)=>{if(q.opts[i].ok)b.classList.add('right')});fb.innerHTML=`<div class="why ${S.qz[q.id]?'good':'bad'}">${S.qz[q.id]?'✓ You got this one. ':'✗ You missed this one. '}${q.opts.find(o=>o.ok).why}</div>`;return}
 btns.forEach(b=>b.onclick=()=>{if(fin)return;const o=q.opts[+b.dataset.i];
  if(mode==='quiz'){fin=true;lock();S.qz[q.id]=o.ok?1:0;save();drawTop();
   btns.forEach((x,i)=>{if(q.opts[i].ok)x.classList.add('right')});if(!o.ok)b.classList.add('wrong');
   fb.innerHTML=`<div class="why ${o.ok?'good':'bad'}">${o.ok?'✓ ':'✗ '}${o.why}${o.ok?'':'<br><b>Correct answer:</b> '+esc(q.opts.find(z=>z.ok).t)}</div>`;
   return}
  if(o.ok){fin=true;lock();b.classList.add('right');fb.innerHTML=`<div class="why good">✓ ${o.why}</div>`}
  else{b.disabled=true;b.classList.add('wrong');fb.innerHTML=`<div class="why bad">✗ ${o.why}<br><i>Have another go.</i></div>`}});
}
function sortRows(host,o){
 host.innerHTML=`<div class="stem">${o.instr}</div>${o.items.map((it,i)=>`<div class="rowq" data-i="${i}"><div class="q">${esc(it.t)}</div><div class="cats">${o.cats.map((c,j)=>`<button class="cat" data-j="${j}">${esc(c)}</button>`).join('')}</div><div class="rf"></div></div>`).join('')}`;
 host.querySelectorAll('.rowq').forEach(r=>{const it=o.items[+r.dataset.i];
  r.querySelectorAll('.cat').forEach(b=>b.onclick=()=>{if(r.dataset.done)return;const j=+b.dataset.j,rf=r.querySelector('.rf');
   if(j===it.ans){r.dataset.done=1;r.querySelectorAll('.cat').forEach(z=>z.disabled=true);b.classList.add('right');rf.innerHTML=`<div class="why good">✓ ${it.why}</div>`}
   else{b.disabled=true;b.classList.add('wrong');rf.innerHTML='<div class="why bad">✗ Have another look at the Limitations paragraph.</div>'}})})}
function terms(host,names){
 host.innerHTML=`<div class="terms">${names.map(n=>`<button class="term" data-t="${esc(n)}">${esc(n)}</button>`).join('')}</div><div class="defs"></div>`;
 const d=host.querySelector('.defs');
 host.querySelectorAll('.term').forEach(b=>b.onclick=()=>{const on=b.classList.toggle('on');
  const id='d_'+b.dataset.t.replace(/\W/g,'');const ex=d.querySelector('#'+id);
  if(on&&!ex){d.insertAdjacentHTML('beforeend',`<div class="def" id="${id}"><b>${esc(b.dataset.t)}</b>${esc(T[b.dataset.t])}</div>`)}else if(ex&&!on){ex.remove()}})}
function refGrid(){const own=[3,11,15,17,19,21,23,24,25,35,36,37,38];return `<figure class="fig wide"><div class="refgrid">${Array.from({length:39},(_,i)=>`<i class="${own.includes(i)?'own':''}"></i>`).join('')}</div><figcaption>The paper’s 39 references. Orange squares: 13 by the authors’ own group (Trivedi, Branton, Jana, Patil and co-authors), shown in the order they appear in the reference list.</figcaption></figure>`}

/* ---------------- start page ---------------- */
function flow(){return `<svg viewBox="0 0 920 632" width="100%" role="img" aria-label="Study design flowchart">
<defs><marker id="ar" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><path d="M0,0 L10,4 L0,8 z" fill="#1B2340"/></marker></defs>
<g class="fade" style="animation-delay:.2s"><rect x="300" y="10" width="320" height="56" rx="12" fill="#EFE7D3" stroke="#1B2340" stroke-width="3"/><text x="460" y="36" text-anchor="middle" font-size="22" font-weight="800" fill="#1B2340">50 laying hens</text><text x="460" y="58" text-anchor="middle" font-size="17" fill="#1B2340">all 18 weeks old</text></g>
<path class="fade" style="animation-delay:.9s" d="M460,66 L460,104" stroke="#1B2340" stroke-width="3" marker-end="url(#ar)"/>
<g class="fade" style="animation-delay:1.2s"><rect x="210" y="106" width="500" height="64" rx="12" fill="#FFE9B8" stroke="#F28C28" stroke-width="3" stroke-dasharray="8 5"/><text x="460" y="134" text-anchor="middle" font-size="21" font-weight="800" fill="#1B2340">Split into 2 groups of 25: “equally divided”</text><text x="460" y="158" text-anchor="middle" font-size="18" fill="#C0392B" font-weight="800">By chance? The paper does not say.</text></g>
<path class="fade" style="animation-delay:2s" d="M330,170 L230,214" stroke="#1B2340" stroke-width="3" marker-end="url(#ar)" fill="none"/>
<path class="fade" style="animation-delay:2s" d="M590,170 L690,214" stroke="#1B2340" stroke-width="3" marker-end="url(#ar)" fill="none"/>
<g class="fade" style="animation-delay:2.3s"><rect x="30" y="216" width="400" height="100" rx="12" fill="#fff" stroke="#1B2340" stroke-width="3"/><text x="230" y="248" text-anchor="middle" font-size="22" font-weight="800" fill="#1B2340">CONTROL  (X = not blessed)</text><text x="230" y="276" text-anchor="middle" font-size="18" fill="#1B2340">25 hens · own shed</text><text x="230" y="300" text-anchor="middle" font-size="18" fill="#1B2340">no blessing</text></g>
<g class="fade" style="animation-delay:2.3s"><rect x="490" y="216" width="400" height="100" rx="12" fill="#DCE6FF" stroke="#1B2340" stroke-width="3"/><text x="690" y="248" text-anchor="middle" font-size="22" font-weight="800" fill="#1B2340">TREATMENT  (X = blessed)</text><text x="690" y="276" text-anchor="middle" font-size="18" fill="#1B2340">25 hens · own shed</text><text x="690" y="300" text-anchor="middle" font-size="18" fill="#1B2340">about 4 minutes of in-person blessing</text></g>
<g class="fade" style="animation-delay:3.4s"><rect x="30" y="340" width="860" height="46" rx="12" fill="#FADBD8" stroke="#C0392B" stroke-width="3" stroke-dasharray="8 5"/><text x="460" y="370" text-anchor="middle" font-size="20" font-weight="800" fill="#C0392B">START (18 weeks old): outcome Y measured?  NOT REPORTED</text></g>
<g class="fade" style="animation-delay:4.4s"><path d="M230,386 L230,414" stroke="#1B2340" stroke-width="3" marker-end="url(#ar)"/><path d="M690,386 L690,414" stroke="#1B2340" stroke-width="3" marker-end="url(#ar)"/>
<rect x="30" y="416" width="400" height="64" rx="12" fill="#D6F0E0" stroke="#2E8B57" stroke-width="3"/><text x="230" y="442" text-anchor="middle" font-size="20" font-weight="800" fill="#1B2340">END (28 weeks old): outcome Y</text><text x="230" y="466" text-anchor="middle" font-size="16" fill="#1B2340">Y = how well the hens did: laying, weight, nutrients, taste</text>
<rect x="490" y="416" width="400" height="64" rx="12" fill="#D6F0E0" stroke="#2E8B57" stroke-width="3"/><text x="690" y="442" text-anchor="middle" font-size="20" font-weight="800" fill="#1B2340">END (28 weeks old): outcome Y</text><text x="690" y="466" text-anchor="middle" font-size="16" fill="#1B2340">Y = how well the hens did: laying, weight, nutrients, taste</text>
<text x="460" y="500" text-anchor="middle" font-size="15" fill="#5A6385" font-weight="700">Measured on: 6 hens · 24 eggs · 20 tasters</text></g>
<g class="fade" style="animation-delay:5.6s"><rect x="30" y="514" width="860" height="104" rx="12" fill="#1B2340"/><text x="460" y="544" text-anchor="middle" font-size="20" font-weight="800" fill="#FFE08A">The paper compares average Y: treatment group vs control group at the END = “effect of the blessing”</text><text x="460" y="574" text-anchor="middle" font-size="17" fill="#fff">That only works if the groups were alike at the START:</text><text x="460" y="599" text-anchor="middle" font-size="17" fill="#fff">the control hens must show what the blessed hens would have done without the blessing.</text></g>
</svg>`}
function renderStart(){
 const app=$('#app');
 app.innerHTML=`<span class="badge">Week 9 · Research ethics</span><h2>Reading a real paper critically</h2>${mascot(QUIP.start)}
<div class="tip"><b>How this works.</b> One device per pair. For each question: read the key words, look at the excerpts from the paper, try the quick checks, write your answer on your sheet, then <b>reveal the model answer and mark yourself</b>. Go at your own pace. Do the practice questions last if you are short of time.</div>
<div class="card"><span class="badge kw">The study in one minute</span>
<ul><li><b>Who:</b> 50 laying hens, 18 weeks old.</li><li><b>Treatment:</b> a spiritual practitioner gave about four minutes of in-person “blessing” to 25 hens. The other 25 got nothing.</li><li><b>Outcomes:</b> measured at 28 weeks old: egg laying, weight, nutrients in eggs and meat, taste scores.</li><li><b>Claim:</b> blessed hens did better on almost everything.</li></ul>
<p class="fine">The paper is real: published in January 2026 in <i>Veterinary Medicine and Science</i> (Wiley), a peer-reviewed journal.</p></div>
<div class="card"><span class="badge kw">The design, step by step</span><div id="flow">${flow()}</div><p><button class="btn alt sm" id="replay">▶ Replay animation</button></p>
<p>Words used: <b>X</b> is the group a hen is in (<b>treatment</b> = blessed, <b>control</b> = not blessed). <b>Y</b> is the outcome: how well the hen did (laying rate, weight, nutrients, taste). The question for any study is whether differences in Y are caused by X. The control hens stand in for what the treatment hens would have done without the blessing, which is only fair if both groups started out alike.</p>
<details><summary><b>The paper’s own Figure 1 (p. 3)</b>: notice what it does not show</summary>${fig('fig1','Paper p. 3: Figure 1, “The schematic details of the test system allocation and study design”',true)}<p>It shows two groups, but not how the hens were split, nor any measurement before the blessing.</p></details></div>
<div class="card"><span class="badge wr">How to build an answer from the question</span>
<ol><li><b>Underline the key words in the question.</b> They are already underlined for you on each page.</li><li><b>Start each sentence with one of those words.</b> Example: the question says “Have other research groups <u class="kwu">replicated</u> it?”, so your sentence starts “It has not been <u class="kwu">replicated</u> by …”.</li><li><b>Finish with evidence from the paper</b> (a quote or a number) and say why it matters.</li></ol>
<p><b>1 mark = 1 clear point with evidence.</b> If the question says <i>“What evidence …?”</i>, point to a sentence or number. <i>“Are the effects plausible?”</i>: compare numbers. <i>“Do the authors …?”</i>: say yes or no first. Use the glossary words where they fit.</p></div>
<div class="card"><span class="badge kw">Five words to take away</span><p class="fine">Tap a word for its definition. Key concepts from the lecture and glossary.</p><div id="kt"></div></div>
<p class="nextrow"><span></span><button class="btn go" data-go="q1">Start Question 1 →</button></p>`;
 terms(app.querySelector('#kt'),KT);
 app.querySelector('#replay').onclick=()=>{$('#flow').innerHTML=flow()};
 app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
}

/* ---------------- question station ---------------- */
function renderStation(st){
 const app=$('#app');const idx=ST.indexOf(st);
 app.innerHTML=`<span class="badge">${st.badge}</span><h2>${st.title}</h2>${mascot(QUIP[st.id])}
 <div class="ask">${askH(st.ask)}</div><p class="skill">${st.skill}</p>
 <div class="card" id="kw"><span class="badge kw">Key words</span><div id="kwh"></div></div>
 ${st.looks.length?`<div class="card"><span class="badge">Look here</span> <span class="fine">Tap an excerpt to enlarge it.</span><div class="figs">${st.looks.map(x=>x==='__REFGRID__'?refGrid():x).join('')}</div>${st.note||''}</div>`:(st.note?`<div class="card">${st.note}</div>`:'')}
 ${st.checks.length||st.sort?`<div class="card"><span class="badge chk">Quick checks</span><div id="chk"></div></div>`:''}
 <div class="card" id="wr"><span class="badge wr">Write it</span>
  <div class="ask sm">${askH(st.ask)}</div>
  <p>Write your answer on your sheet. Aim for <b>${st.marks.length} marks</b>. Start each sentence with one of the underlined words:</p>
  <div class="stems"><table class="stemt">${st.stems.map(x=>`<tr><td class="k">${esc(x[0])}</td><td class="ar">→</td><td><b>${esc(x[1])}</b></td></tr>`).join('')}</table></div>
  <p id="revwrap"><button class="btn go" id="rev">I have written my answer: show the model answer</button></p>
  <div id="ma"></div></div>
 ${st.quiz.length?`<div class="card"><span class="badge qz">Practice questions</span><p class="fine">Pick the one best answer. You get one go at each.</p><div id="qz"></div></div>`:''}
 <div class="nextrow">${idx>=0?`<button class="btn alt" data-go="${idx===0?'start':ST[idx-1].id}">← Back</button>`:'<span></span>'}<button class="btn go" data-go="${idx===ST.length-1?'score':ST[idx+1].id}">${idx===ST.length-1?'See my score →':'Next: '+ST[idx+1].nav+' →'}</button></div>`;
 terms(app.querySelector('#kwh'),st.terms);
 const ch=app.querySelector('#chk');
 if(ch){st.checks.forEach(c=>{const h=document.createElement('div');h.className='rowq';ch.append(h);mcq(h,c,'check')});
  if(st.sort){const h=document.createElement('div');ch.append(h);sortRows(h,st.sort)}}
 const showModel=()=>{
  app.querySelector('#revwrap').style.display='none';
  const tick=S.tick[st.id]||(S.tick[st.id]=st.marks.map(()=>false));
  app.querySelector('#ma').innerHTML=`<div class="model"><b>Model answer</b>${st.model}<div class="fine">The yellow numbers show where each mark is earned.</div></div>
  <div class="marks"><b>Mark yourself.</b> Tick each point you made, in any wording:${st.marks.map((m,i)=>`<label><input type="checkbox" data-i="${i}" ${tick[i]?'checked':''}><span>${esc(m)}</span></label>`).join('')}
  <p class="tot" id="tot"></p></div><div class="slip">${esc(st.slip)}</div>`;
  const upd=()=>{const n=tick.filter(Boolean).length;app.querySelector('#tot').textContent=`You scored ${n} / ${st.marks.length}`;drawTop()};
  app.querySelectorAll('.marks input').forEach(cb=>cb.onchange=()=>{tick[+cb.dataset.i]=cb.checked;save();upd()});upd()};
 app.querySelector('#rev').onclick=()=>{S.rev[st.id]=true;S.tick[st.id]=S.tick[st.id]||st.marks.map(()=>false);save();drawTop();showModel()};
 if(S.rev[st.id])showModel();
 const qz=app.querySelector('#qz');
 if(qz)st.quiz.forEach((id,i)=>{const h=document.createElement('div');h.className='rowq';qz.append(h);mcq(h,Object.assign({id},QP[id],{stem:`${i+1}. ${QP[id].stem}`}),'quiz')});
  app.querySelectorAll('.fig img').forEach(i=>{i.title='Tap to enlarge';i.onclick=()=>i.closest('.fig').classList.toggle('zoomed')});
 app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
}

/* ---------------- score page ---------------- */
function renderScore(){
 const t=totals();
 $('#app').innerHTML=`<span class="badge">Your score</span><h2>How did you do?</h2>
 <div class="card"><table class="sc"><tr><th>Question</th><th>Marks</th><th>Practice questions</th></tr>
 ${ST.map(s=>{const m=(S.tick[s.id]||[]).filter(Boolean).length;const q=s.quiz.filter(id=>S.qz[id]).length;return `<tr><td>${s.nav==='Last'?'Last question':s.nav}: ${esc(s.title)}</td><td>${S.rev[s.id]?m+' / '+s.marks.length:'not yet'}</td><td>${s.quiz.length?q+' / '+s.quiz.length:'–'}</td></tr>`}).join('')}
 <tr><th>Total</th><th>${t.m} / ${MAXM}</th><th>${t.q} / ${MAXQ}</th></tr></table></div>
 <div class="tip"><b>What to do next.</b> If a question scored low, reread its model answer and try the starters again from memory. If you missed practice questions, reread the key words for that question.</div>
 <div class="card"><span class="badge kw">Five words to take away</span><p class="fine">Tap a word for its definition. Key concepts from the lecture and glossary.</p><div id="kt"></div></div>
 <p><button class="btn alt sm" id="reset">Clear my marks on this device</button></p>
 <div class="nextrow"><button class="btn alt" data-go="last">← Back</button><span></span></div>`;
 terms(document.querySelector('#kt'),KT);
 let armed=false;$('#reset').onclick=()=>{const b=$('#reset');if(!armed){armed=true;b.textContent='Click again to clear everything';return}S={rev:{},tick:{},qz:{},cur:'start'};save();render()};
 document.querySelectorAll('#app [data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
}

function render(){drawTop();const c=S.cur;if(c==='start')renderStart();else if(c==='score')renderScore();else{const st=ST.find(s=>s.id===c);if(st)renderStation(st);else{S.cur='start';renderStart()}}}
render();
})();
