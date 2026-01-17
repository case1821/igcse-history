{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 let current = null;\
\
function getDueCards() \{\
  return cards.filter(c => c.nextReview <= Date.now());\
\}\
\
function showCard() \{\
  const due = getDueCards();\
\
  if (due.length === 0) \{\
    document.getElementById("question").innerText = "\uc0\u55356 \u57225  No cards due today!";\
    document.getElementById("answer").classList.add("hidden");\
    return;\
  \}\
\
  current = due[Math.floor(Math.random() * due.length)];\
\
  document.getElementById("question").innerText = current.question;\
  document.getElementById("answer").innerText = current.answer;\
  document.getElementById("answer").classList.add("hidden");\
\
  document.getElementById("show").classList.remove("hidden");\
  document.getElementById("knew").classList.add("hidden");\
  document.getElementById("forgot").classList.add("hidden");\
\
  updateProgress();\
\}\
\
function updateProgress() \{\
  const due = getDueCards().length;\
  document.getElementById("progress").innerText =\
    `Cards due today: $\{due\}`;\
\}\
\
document.getElementById("show").onclick = () => \{\
  document.getElementById("answer").classList.remove("hidden");\
  document.getElementById("show").classList.add("hidden");\
  document.getElementById("knew").classList.remove("hidden");\
  document.getElementById("forgot").classList.remove("hidden");\
\};\
\
document.getElementById("knew").onclick = () => \{\
  current.interval *= 2;\
  current.nextReview = Date.now() + current.interval * 86400000;\
  showCard();\
\};\
\
document.getElementById("forgot").onclick = () => \{\
  current.interval = 1;\
  current.nextReview = Date.now() + 86400000;\
  showCard();\
\};\
\
showCard();}