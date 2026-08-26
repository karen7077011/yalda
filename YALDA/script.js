
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const body=document.body, themeBtn=$("#themeBtn"), menuBtn=$("#menuBtn"), nav=$("#nav");
if(localStorage.getItem("yalda-theme")==="dark"){body.classList.add("dark"); if(themeBtn)themeBtn.textContent="☀";}
themeBtn?.addEventListener("click",()=>{body.classList.toggle("dark");localStorage.setItem("yalda-theme",body.classList.contains("dark")?"dark":"light");themeBtn.textContent=body.classList.contains("dark")?"☀":"☾"});
menuBtn?.addEventListener("click",()=>nav?.classList.toggle("open"));
$$(".nav a").forEach(a=>a.addEventListener("click",()=>nav?.classList.remove("open")));
const toast=$("#toast"); function showToast(t="✨ انجام شد!"){if(!toast)return;toast.textContent=t;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2200)}
$$(".reveal").forEach(el=>{new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("show")}),{threshold:.08}).observe(el)});
$$(".task input").forEach(i=>i.addEventListener("change",()=>showToast(i.checked?"💗 عالیه! یک کار دیگه هم انجام شد.":"باشه، هر وقت آماده بودی برگرد.")));
$$(".course-btn").forEach(b=>b.addEventListener("click",()=>showToast("✨ این درس به برنامه یادگیریت اضافه شد.")));
$$(".filter").forEach(f=>f.addEventListener("click",()=>{$$(".filter").forEach(x=>x.classList.remove("active"));f.classList.add("active");const type=f.dataset.filter;$$(".course-card").forEach(c=>c.style.display=type==="all"||c.dataset.type===type?"":"none")}));
const questions=[
 {q:"پایتخت ایران کدام شهر است؟",a:["تهران","شیراز","تبریز","اصفهان"],c:0},
 {q:"حاصل ۷ × ۸ چند است؟",a:["۴۸","۵۶","۶۴","۵۴"],c:1},
 {q:"کدام مورد یک سیاره است؟",a:["ماه","خورشید","مریخ","ستاره قطبی"],c:2},
 {q:"معنی واژه «شاد» کدام است؟",a:["غمگین","خوشحال","خسته","آرام"],c:1},
 {q:"HTML بیشتر برای چه کاری استفاده می‌شود؟",a:["ساختار صفحه وب","ویرایش عکس","محاسبات ریاضی","ساخت موسیقی"],c:0}
];
let qi=0,score=0,selected=false;
function renderQuiz(){
 const q=$("#question"); if(!q)return;
 const x=questions[qi]; q.textContent=x.q; $("#questionNumber").textContent=`سؤال ${qi+1} از ${questions.length}`; $("#scoreBadge").textContent=`امتیاز: ${score}`;
 $("#quizProgress").style.width=`${((qi+1)/questions.length)*100}%`; $("#nextBtn").disabled=true; $("#nextBtn").classList.remove("ready"); selected=false;
 const box=$("#answers"); box.innerHTML="";
 x.a.forEach((ans,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=ans;b.onclick=()=>{if(selected)return;selected=true;$$(".answer").forEach((z,j)=>{if(j===x.c)z.classList.add("correct")});if(i!==x.c)b.classList.add("wrong");else{score++;$("#scoreBadge").textContent=`امتیاز: ${score}`}$("#nextBtn").disabled=false;$("#nextBtn").classList.add("ready")};box.appendChild(b)})
}
if($("#question")){renderQuiz();$("#nextBtn").addEventListener("click",()=>{if(qi<questions.length-1){qi++;renderQuiz()}else{showToast(`🎉 آزمون تمام شد! امتیازت ${score} از ${questions.length} شد.`);qi=0;score=0;setTimeout(renderQuiz,1200)}})}
