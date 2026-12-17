"use strict";
const SPECIES=[
{id:"anemonia-indica",name:"Anemonia indica",bn:"অ্যানিমোনিয়া ইন্ডিকা",group:"rocky",habitat:"Rocky shore / reef",note:"Listed for the Bangladeshi EEZ in WoRMS (as Anemonia indicus Parulekar, 1968)."},
{id:"bunodosoma",name:"Bunodosoma granuliferum",bn:"বুনোডোসোমা",group:"rocky",habitat:"Rocky / sandy shore",note:"Listed for the Bangladeshi EEZ in WoRMS; warty column is a Bunodosoma trait."},
{id:"cerianthus",name:"Cerianthus membranaceus",bn:"সেরিয়ান্থাস (টিউব অ্যানিমোন)",group:"tube",habitat:"Soft sediment, tube-dwelling",note:"Tube anemone listed for the Bangladeshi EEZ in WoRMS; lives in a self-made tube in sediment."},
{id:"diadumene",name:"Diadumene schilleriana",bn:"ডায়াডুমেনি",group:"estuary",habitat:"Estuary / brackish hard surfaces",note:"Listed for the Bangladeshi EEZ in WoRMS (Stoliczka, 1869); Diadumene species tolerate brackish water."},
{id:"paracondylactis",name:"Paracondylactis sinensis",bn:"প্যারাকন্ডিল্যাক্টিস",group:"sandy",habitat:"Sand / mud, buried column",note:"Listed for the Bangladeshi EEZ in WoRMS (as Paracondylactis indicus)."},
{id:"phytocoetes",name:"Phytocoetes gangeticus",bn:"ফাইটোকোয়েটিস গ্যাঞ্জেটিকাস",group:"estuary",habitat:"Gangetic delta / estuary",note:"Described by Annandale, 1915; listed for the Bangladeshi EEZ in WoRMS — a delta/estuary anemone."},
{id:"actinothoe",name:"Actinothoe modesta",bn:"অ্যাক্টিনোথো",group:"rocky",habitat:"Rock / shell surfaces",note:"Listed in WoRMS source as Sagartia modesta Verrill, 1866, accepted as Actinothoe modesta."}];
const FACTS=[
{en:"Sea anemones are animals, not plants — cnidarians, kin to jellyfish and corals.",bn:"সি অ্যানিমোন উদ্ভিদ নয়, প্রাণী — জেলিফিশ ও কোরালের আত্মীয় (Cnidaria)।",src:"General cnidarian biology"},
{en:"WoRMS lists at least seven anemone names for the Bangladeshi Exclusive Economic Zone.",bn:"WoRMS-এ বাংলাদেশের EEZ-এর জন্য অন্তত সাতটি অ্যানিমোনের নাম আছে।",src:"WoRMS, Bangladeshi EEZ source list"},
{en:"Saint Martin's Island is Bangladesh's only coral island; its rocky habitats support sea anemones.",bn:"সেন্টমার্টিন বাংলাদেশের একমাত্র কোরাল দ্বীপ; এর পাথুরে আবাসে সি অ্যানিমোন থাকে।",src:"Marine Biodiversity Portal via EyeNews; Wikipedia"},
{en:"Tentacles carry stinging cells (nematocysts) used to catch small prey — look, do not touch.",bn:"শুঁড়ে দংশনকোষ (nematocyst) থাকে শিকার ধরতে — দেখুন, ছুঁবেন না।",src:"General cnidarian biology"},
{en:"An anemone has no skeleton and no brain; a nerve net coordinates its responses.",bn:"অ্যানিমোনের কঙ্কাল বা মস্তিষ্ক নেই; স্নায়ুজাল (nerve net) সাড়া নিয়ন্ত্রণ করে।",src:"General cnidarian biology"},
{en:"Saint Martin's has been an Ecologically Critical Area since 1999 — collecting marine life is restricted.",bn:"সেন্টমার্টিন ১৯৯৯ সাল থেকে Ecologically Critical Area — সামুদ্রিক প্রাণী সংগ্রহ সীমিত।",src:"Unseen Bangladesh coral guide, 2026"}];
const CLUES=[
{q:"It lives inside a tube buried in soft sediment",a:"cerianthus"},
{q:"Found in the Gangetic delta / estuary, described in 1915",a:"phytocoetes"},
{q:"Column buried in sand or mud, tentacles spread on the surface",a:"paracondylactis"},
{q:"Brackish estuary surfaces, Stoliczka 1869",a:"diadumene"},
{q:"Warty (granular) column on rocky shore",a:"bunodosoma"},
{q:"Rocky reef anemone, Parulekar 1968",a:"anemonia-indica"},
{q:"Small anemone on rock/shell, once called Sagartia modesta",a:"actinothoe"}];
const QUIZ=[
{q:"Sea anemones are…",o:["Plants","Animals (cnidarians)","Rocks"],a:1},
{q:"Bangladesh's only coral island is…",o:["Saint Martin's","Hatiya","Sandwip"],a:0},
{q:"Stinging cells in tentacles are called…",o:["Nematocysts","Chloroplasts","Scales"],a:0},
{q:"Phytocoetes gangeticus is linked to…",o:["Deep ocean","Gangetic delta/estuary","Mountains"],a:1},
{q:"A tube anemone lives in…",o:["A self-made tube in sediment","A shell","A tree"],a:0},
{q:"An anemone's coordination uses…",o:["A brain","A nerve net","Bones"],a:1},
{q:"WoRMS lists how many anemone names here for BD EEZ?",o:["At least seven","Zero","Exactly one"],a:0},
{q:"At Saint Martin's you should…",o:["Collect anemones","Look, do not touch or collect","Feed them bread"],a:1}];
function searchSpecies(q,group){q=(q||"").toLowerCase();return SPECIES.filter(s=>(!group||group==="all"||s.group===group)&&(!q||s.name.toLowerCase().includes(q)||s.habitat.toLowerCase().includes(q)||s.bn.includes(q)));}
function habitatCheck(place){const m={rocky:"Rocky shore / reef (e.g. Saint Martin's): Anemonia indica, Bunodosoma, Actinothoe are the listed rocky-shore names.",sandy:"Sand/mud: Paracondylactis sinensis (buried column) and tube anemone Cerianthus fit soft sediment.",estuary:"Estuary/delta: Phytocoetes gangeticus and Diadumene schilleriana are the brackish-water names.",fresh:"Freshwater river far inland: no sea anemone expected — these are marine/brackish animals."};return m[place]||"Pick a habitat.";}
function validateLog(e){const errs=[];if(!e||!e.date||!/^\d{4}-\d{2}-\d{2}$/.test(e.date))errs.push("date YYYY-MM-DD required");if(!e||!e.place||e.place.trim().length<2)errs.push("place required");if(e&&e.count!==undefined&&e.count!==""&&(!Number.isInteger(+e.count)||+e.count<1||+e.count>10000))errs.push("count must be 1-10000");return errs;}
function scoreQuiz(ans){let s=0;QUIZ.forEach((q,i)=>{if(ans[i]===q.a)s++;});return s;}
if(typeof module!=="undefined")module.exports={SPECIES,FACTS,CLUES,QUIZ,searchSpecies,habitatCheck,validateLog,scoreQuiz};
