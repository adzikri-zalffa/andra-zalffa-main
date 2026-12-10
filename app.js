const $=id=>document.getElementById(id);
const audio=$('audio');let musicOn=false;
function music(on){musicOn=on;if(on){audio.volume=.36;audio.play().catch(()=>{musicOn=false;musicUI()})}else audio.pause();musicUI()}
function musicUI(){$('music-label').textContent=musicOn?'SOUND ON':'SOUND OFF';$('music').classList.toggle('on',musicOn)}
$('music').addEventListener('click',()=>music(!musicOn));
$('enter').addEventListener('click',()=>{$('intro').classList.add('hidden');$('app').classList.remove('hidden');music(true);burst(28);});
$('menu-toggle').addEventListener('click',()=>{$('menu').classList.toggle('open');$('menu-toggle').classList.toggle('open')});
function jump(id){$('menu').classList.remove('open');$('menu-toggle').classList.remove('open');if(id==='home'){$('home').style.display='flex';document.querySelectorAll('.subpage').forEach(x=>x.classList.remove('active'));}else{$('home').style.display='none';document.querySelectorAll('.subpage').forEach(x=>x.classList.toggle('active',x.id===id));}window.scrollTo({top:0,behavior:'smooth'});document.querySelectorAll('.dock-item').forEach(x=>x.classList.toggle('active',x.dataset.jump===id));}
document.querySelectorAll('[data-jump]').forEach(b=>b.addEventListener('click',()=>jump(b.dataset.jump)));
const start=new Date(2026,9,5,19,0,0);function timer(){let d=Math.max(0,Date.now()-start.getTime());const vals=[Math.floor(d/86400000),Math.floor(d/3600000)%24,Math.floor(d/60000)%60,Math.floor(d/1000)%60];['days','hours','minutes','seconds'].forEach((id,i)=>$(id).textContent=String(vals[i]).padStart(i===0?3:2,'0'))}timer();setInterval(timer,1000);
function burst(n=14){const layer=$('confetti');for(let i=0;i<n;i++){const e=document.createElement('span');e.className='confetti-bit';e.textContent=['♡','✳','✦','✿'][Math.floor(Math.random()*4)];e.style.left=Math.random()*100+'%';e.style.setProperty('--x',(Math.random()*220-110)+'px');e.style.setProperty('--duration',(3+Math.random()*4)+'s');e.style.setProperty('--size',(10+Math.random()*16)+'px');layer.append(e);setTimeout(()=>e.remove(),7500)}}

document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{const n=Number(b.dataset.photo);$('lightbox-img').src='assets/gallery-0'+(n+1)+'.jpg';$('lightbox-caption').textContent=['01 / THE TWO OF US','02 / A RANDOM DAY','03 / MY FAVOURITE','04 / LITTLE FOREVER'][n];$('lightbox').classList.add('open')}));
$('lightbox-close').addEventListener('click',()=>$('lightbox').classList.remove('open'));$('lightbox').addEventListener('click',e=>{if(e.target===$('lightbox'))$('lightbox').classList.remove('open')});
document.querySelectorAll('.game-tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.game-tab').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('.game-panel').forEach(x=>x.classList.toggle('active',x.id==='game-'+b.dataset.game))}));
let catchTimer=null,catchSpawn=null,catchScore=0,catchLeft=15,catchLive=false;
function endCatch(){catchLive=false;clearInterval(catchTimer);clearInterval(catchSpawn);document.querySelectorAll('.catch-heart').forEach(x=>x.remove());$('catch-result').textContent='Time! You caught '+catchScore+' hearts. '+(catchScore>=20?'legendary couple energy ♡':'one more round?');$('catch-arena').querySelector('.arena-intro')?.remove();const box=document.createElement('div');box.className='arena-intro';box.innerHTML='<span>♡</span><b>ROUND COMPLETE</b><small>'+catchScore+' HEARTS CAUGHT</small><button id="catch-again">PLAY AGAIN ↗</button>';$('catch-arena').append(box);$('catch-again').onclick=startCatch}
function startCatch(){catchScore=0;catchLeft=15;catchLive=true;$('catch-score').textContent='0';$('catch-time').textContent='15';$('catch-result').textContent='Go go go!';$('catch-arena').querySelector('.arena-intro')?.remove();document.querySelectorAll('.catch-heart').forEach(x=>x.remove());clearInterval(catchTimer);clearInterval(catchSpawn);catchTimer=setInterval(()=>{catchLeft--;$('catch-time').textContent=catchLeft;if(catchLeft<=0)endCatch()},1000);catchSpawn=setInterval(()=>{if(!catchLive)return;const h=document.createElement('button');h.className='catch-heart';h.textContent=['♡','♥','✿'][Math.floor(Math.random()*3)];h.style.left=(3+Math.random()*88)+'%';h.style.top=(12+Math.random()*72)+'%';h.style.fontSize=(24+Math.random()*22)+'px';h.onclick=()=>{if(!catchLive)return;catchScore++;$('catch-score').textContent=catchScore;h.remove()};$('catch-arena').append(h);setTimeout(()=>h.remove(),1200)},430)}
$('catch-start').addEventListener('click',startCatch);
const icons=['♡','✿','♫','☾','✦','∞'];let flipFirst=null,flipLock=false,flipMoves=0,flipPairs=0;
function setupFlip(){const grid=$('memory-grid');grid.innerHTML='';flipFirst=null;flipLock=false;flipMoves=0;flipPairs=0;$('memory-moves').textContent='0';$('memory-result').textContent='Find all 6 pairs.';[...icons,...icons].sort(()=>Math.random()-.5).forEach(symbol=>{const b=document.createElement('button');b.className='flip-card';b.textContent='?';b.dataset.symbol=symbol;b.onclick=()=>{if(flipLock||b.classList.contains('revealed')||b.classList.contains('matched'))return;b.classList.add('revealed');b.textContent=symbol;if(!flipFirst){flipFirst=b;return}flipMoves++;$('memory-moves').textContent=flipMoves;if(flipFirst.dataset.symbol===b.dataset.symbol){flipFirst.classList.add('matched');b.classList.add('matched');flipFirst=null;if(++flipPairs===6){$('memory-result').textContent='Perfect match! Finished in '+flipMoves+' moves ♡';burst(16)}}else{flipLock=true;const old=flipFirst;flipFirst=null;setTimeout(()=>{[old,b].forEach(x=>{x.classList.remove('revealed');x.textContent='?'});flipLock=false},750)}};grid.append(b)})}
$('memory-reset').addEventListener('click',setupFlip);setupFlip();
let board=Array(9).fill(''),tttDone=false;function winner(b){for(const [a,c,d] of [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]])if(b[a]&&b[a]===b[c]&&b[a]===b[d])return b[a];return b.every(Boolean)?'draw':null}
function drawTtt(){const el=$('ttt-board');el.innerHTML='';board.forEach((v,i)=>{const b=document.createElement('button');b.textContent=v;b.disabled=!!v||tttDone;b.onclick=()=>moveTtt(i);el.append(b)})}
function finishTtt(w){tttDone=true;$('ttt-result').textContent=w==='X'?'You win! suspiciously good at this ♡':w==='O'?'The code won. We will never speak of this.':'Draw! equally matched.';$('ttt-turn').textContent='✓';drawTtt();if(w==='X')burst(12)}
function moveTtt(i){if(board[i]||tttDone)return;board[i]='X';let w=winner(board);if(w){finishTtt(w);return}const empty=board.map((v,n)=>v?'':n).filter(v=>v!=='');if(!empty.length){finishTtt('draw');return}let pick;if(board[4]==='')pick=4;else pick=empty[Math.floor(Math.random()*empty.length)];board[pick]='O';w=winner(board);if(w)finishTtt(w);else{$('ttt-turn').textContent='X';$('ttt-result').textContent='Your turn, player X.';drawTtt()}}
function resetTtt(){board=Array(9).fill('');tttDone=false;$('ttt-turn').textContent='X';$('ttt-result').textContent='Make your move, player X.';drawTtt()}$('ttt-reset').addEventListener('click',resetTtt);resetTtt();
const missions=['Kirim satu pesan manis tanpa alasan.','Pilih satu foto favorit kalian dan ceritakan kenapa.','Luangkan 10 menit ngobrol tanpa distraksi.','Putar lagu yang mengingatkan kamu pada dia.','Bilang satu hal kecil yang kamu syukuri hari ini.','Buat rencana sederhana untuk dilakukan bareng.','Kirim satu meme yang pasti bikin dia ketawa.','Ucapkan terima kasih untuk hal kecil hari ini.'];let spinning=false;
$('spin').addEventListener('click',()=>{if(spinning)return;spinning=true;$('wheel').classList.remove('spinning');void $('wheel').offsetWidth;$('wheel').classList.add('spinning');$('wheel-result').textContent='The universe is thinking...';setTimeout(()=>{const mission=missions[Math.floor(Math.random()*missions.length)];$('wheel-result').textContent='YOUR LITTLE MISSION: '+mission;spinning=false;burst(8)},2500)});
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.section-wrap').forEach(e=>e.classList.add('reveal'));document.querySelectorAll('.section-wrap').forEach(e=>io.observe(e));

/* Little quiz */
const quizData=[
 {q:"Di mana kita pertama kali mulai saling kenal?",a:["Di kelas","Di mall","Di turnamen game","Di media sosial"],correct:0,why:"Semuanya bermula dari bercanda di kelas."},
 {q:"Apa yang bikin kita makin dekat?",a:["Nonton film","Main game online","Belanja bareng","Belajar kelompok"],correct:1,why:"Mabar jadi rutinitas kecil kita."},
 {q:"Siapa yang lebih dulu mendekati?",a:["Zalffa","Andra","Sama-sama","Tidak ingat"],correct:1,why:"Andra yang mulai memberanikan diri."},
 {q:"Siapa yang lebih dulu menyatakan perasaan?",a:["Zalffa","Andra","Teman kita","Rahasia"],correct:1,why:"Andra juga yang lebih dulu confess."},
 {q:"Kapan cerita kita resmi dimulai?",a:["5 Oktober 2026","10 Oktober 2026","5 September 2026","1 Januari 2026"],correct:0,why:"5 Oktober 2026, pukul 19.00 WIB. ♡"}
];
let quizIndex=0,quizScore=0,quizChosen=false;
function renderQuiz(){const q=quizData[quizIndex];$('quiz-step').textContent='QUESTION '+String(quizIndex+1).padStart(2,'0')+' / 05';$('quiz-question').textContent=q.q;$('quiz-count').textContent=quizScore+'/5';$('quiz-progress').style.width=((quizIndex+1)*20)+'%';$('quiz-feedback').textContent='Pick the answer that feels right.';$('quiz-next').disabled=true;$('quiz-next').textContent=quizIndex===4?'SEE RESULT →':'NEXT QUESTION →';quizChosen=false;$('quiz-options').innerHTML='';q.a.forEach((answer,i)=>{const b=document.createElement('button');b.className='quiz-option';b.textContent=answer;b.onclick=()=>{if(quizChosen)return;quizChosen=true;const good=i===q.correct;if(good)quizScore++;b.classList.add(good?'correct':'wrong');$('quiz-count').textContent=quizScore+'/5';$('quiz-feedback').textContent=q.why;if(!good)$('quiz-options').children[q.correct].classList.add('correct');$('quiz-next').disabled=false};$('quiz-options').append(b)})}
$('quiz-next').addEventListener('click',()=>{if(!quizChosen)return;if(quizIndex===4){$('quiz-question').textContent=quizScore===5?'Perfect memory. You know our story by heart!':'That was sweet. Now you know our story even better.';$('quiz-options').innerHTML='';$('quiz-feedback').textContent='Your score: '+quizScore+' out of 5. ♡';$('quiz-next').textContent='PLAY AGAIN ↻';$('quiz-next').onclick=()=>{quizIndex=0;quizScore=0;renderQuiz()};$('quiz-next').disabled=false;return}quizIndex++;renderQuiz()});
renderQuiz();

/* Daily reminder: fresh small prompts */
const dailyIdeas=[
"Hal kecil hari ini juga bisa jadi kenangan yang nanti kita rindukan.",
"Kirim satu foto random dari harimu. Biar tetap ikut hadir di hari satu sama lain.",
"Nggak perlu acara besar. Kadang ngobrol sebentar sudah cukup.",
"Ingat satu hal lucu yang pernah kalian alami, lalu ceritakan lagi.",
"Luangkan waktu tanpa buru-buru. Hadir sepenuhnya itu hadiah kecil."
];
$('daily-shuffle')?.addEventListener('click',()=>{const current=$('daily-line').textContent;let next=dailyIdeas[Math.floor(Math.random()*dailyIdeas.length)];if(next===current)next=dailyIdeas[(dailyIdeas.indexOf(next)+1)%dailyIdeas.length];$('daily-line').textContent=next;});
/* This-or-that mini game */
const eitherQuestions=[
["Sunset date or midnight drive?","SUNSET DATE","MIDNIGHT DRIVE"],
["Movie night or playing games?","MOVIE NIGHT","PLAYING GAMES"],
["Sweet messages or surprise calls?","SWEET MESSAGES","SURPRISE CALLS"],
["Beach walk or cozy cafe?","BEACH WALK","COZY CAFE"],
["Matching outfits or matching playlists?","MATCHING OUTFITS","MATCHING PLAYLISTS"],
["Take photos or live in the moment?","TAKE PHOTOS","LIVE THE MOMENT"],
["Cook something or order your favourite food?","COOK TOGETHER","ORDER FOOD"],
["Plan everything or go spontaneous?","MAKE A PLAN","BE SPONTANEOUS"]
];
let eitherIndex=0,eitherChoice='';
function showEither(){const q=eitherQuestions[eitherIndex];$('either-count').textContent='PICK '+String(eitherIndex+1).padStart(2,'0')+' / 08';$('either-question').textContent=q[0];$('either-a').textContent=q[1];$('either-b').textContent=q[2];$('either-result').textContent='Pilih satu, lalu bandingkan jawaban kalian.';eitherChoice='';}
function chooseEither(choice){eitherChoice=choice;$('either-result').textContent='Pilihanmu: '+(choice===0?eitherQuestions[eitherIndex][1]:eitherQuestions[eitherIndex][2])+'. Coba tanyakan pilihan Zalffa juga ♡';}
$('either-a')?.addEventListener('click',()=>chooseEither(0));$('either-b')?.addEventListener('click',()=>chooseEither(1));
$('either-next')?.addEventListener('click',()=>{eitherIndex=(eitherIndex+1)%eitherQuestions.length;showEither()});showEither();
/* Random date planner */
const dateIdeas=[
["☾","Night drive & playlist","Putar lagu favorit, cari suasana malam yang tenang, lalu ngobrol tanpa buru-buru."],
["✿","Mini photo walk","Jalan santai dan ambil tiga foto kecil yang ingin kalian simpan."],
["♡","Favourite snack date","Beli camilan favorit, duduk bareng, dan cerita soal hari masing-masing."],
["♫","Two-song exchange","Pilih dua lagu untuk satu sama lain dan ceritakan alasan memilihnya."],
["☕","Cafe corner","Cari minuman favorit dan ngobrol tentang hal-hal random."],
["✦","Memory rewind","Lihat foto lama, pilih yang paling lucu, lalu ceritakan ulang momennya."],
["∞","Plan a tiny adventure","Pilih satu tempat sederhana yang belum pernah kalian datangi bersama."]
];
let lastDate=-1;
function newDateIdea(){let n=Math.floor(Math.random()*dateIdeas.length);if(n===lastDate)n=(n+1)%dateIdeas.length;lastDate=n;const d=dateIdeas[n];$('date-idea-icon').textContent=d[0];$('date-idea-title').textContent=d[1];$('date-idea-desc').textContent=d[2]}
$('date-next')?.addEventListener('click',newDateIdea);newDateIdea();
