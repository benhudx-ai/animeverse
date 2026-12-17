const animeData = [
 {id:"code-geass",title:"Code Geass: Lelouch of the Rebellion",year:2006,genre:"Psychological",type:"TV • 2 seasons",symbol:"反",cover:"cover-code",score:9.8,description:"Một ván cờ chính trị nghẹt thở về quyền lực, lý tưởng và cái giá của sự thay đổi."},
 {id:"death-note",title:"Death Note",year:2006,genre:"Psychological",type:"TV • 37 episodes",symbol:"月",cover:"cover-death",score:9.7,description:"Cuộc đấu trí căng thẳng giữa hai thiên tài với định nghĩa công lý đối lập."},
 {id:"attack-on-titan",title:"Attack on Titan",year:2013,genre:"Action",type:"TV • 4 seasons",symbol:"進",cover:"cover-aot",score:9.6,description:"Bí mật, tự do và những lựa chọn đạo đức trong một thế giới bị bao vây."},
 {id:"steins-gate",title:"Steins;Gate",year:2011,genre:"Drama",type:"TV • 24 episodes",symbol:"時",cover:"cover-steins",score:9.5,description:"Hành trình xuyên thời gian đầy cảm xúc, nơi mỗi quyết định đều có hệ quả."},
 {id:"violet-evergarden",title:"Violet Evergarden",year:2018,genre:"Drama",type:"TV • 13 episodes",symbol:"愛",cover:"cover-violet",score:9.4,description:"Một câu chuyện tinh tế về cảm xúc, mất mát và ý nghĩa của những lời yêu thương."},
 {id:"hunter-x-hunter",title:"Hunter x Hunter",year:2011,genre:"Fantasy",type:"TV • 148 episodes",symbol:"狩",cover:"cover-hxh",score:9.3,description:"Thế giới phiêu lưu rộng lớn với hệ thống năng lực và chiến thuật giàu chiều sâu."}
];
const STORAGE = {reviews:"animeverse-reviews-v1",votes:"animeverse-votes-v1",scores:"animeverse-scores-v1"};
const $ = (selector,root=document) => root.querySelector(selector);
const $$ = (selector,root=document) => [...root.querySelectorAll(selector)];
const safeRead = (key,fallback) => { try { const v=JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; } };
const getReviews = () => safeRead(STORAGE.reviews,[]);
const getVotes = () => safeRead(STORAGE.votes,{Lelouch:0,Light:0});
let activeGenre="all";
let selectedRating=8;
let toastTimer;
function showToast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2500);}
function getUserScore(id){const scores=safeRead(STORAGE.scores,{});const own=scores[id];const reviews=getReviews().filter(r=>r.animeId===id);if(!reviews.length&&!own)return null;const all=reviews.map(r=>r.rating);if(own)all.push(...own);return all.reduce((a,b)=>a+b,0)/all.length;}
function displayScore(anime){const score=getUserScore(anime.id);return score===null?anime.score.toFixed(1):score.toFixed(1);}
function renderAnime(){
 const query=$("#searchInput").value.trim().toLocaleLowerCase("vi");
 const filtered=animeData.filter(a=>(activeGenre==="all"||a.genre===activeGenre)&&(!query||a.title.toLocaleLowerCase("vi").includes(query)));
 $("#resultCount").textContent=filtered.length+" kết quả";
 $("#animeGrid").innerHTML=filtered.length?filtered.map(a=>`<article class="anime-card"><div class="anime-cover ${a.cover}"><span class="cover-symbol">${a.symbol}</span></div><div class="anime-card-content"><div class="card-topline"><span class="genre-tag">${a.genre}</span><span class="score">★ ${displayScore(a)}</span></div><h3>${a.title}</h3><div class="anime-meta">${a.year} · ${a.type}</div><p class="anime-desc">${a.description}</p><div class="card-bottom"><span>ANIMEVERSE PICK</span><button class="text-link" data-review-for="${a.id}">Đánh giá ↗</button></div></div></article>`).join(""):'<div class="empty-state">Không tìm thấy anime phù hợp. Thử từ khóa khác nhé.</div>';
 renderRanking();
}
function renderRanking(){
 const ranked=[...animeData].sort((a,b)=>Number(displayScore(b))-Number(displayScore(a)));
 $("#rankingList").innerHTML=ranked.map((a,i)=>`<div class="ranking-row"><span class="rank-number">${String(i+1).padStart(2,"0")}</span><div><div class="rank-name">${a.title}</div><div class="rank-sub">${a.year} · ${a.type}</div></div><span class="rank-genre">${a.genre}</span><span class="rank-score">★ ${displayScore(a)}</span></div>`).join("");
}
function renderRatingPicker(){ $("#ratingPicker").innerHTML=Array.from({length:10},(_,i)=>i+1).map(n=>`<button type="button" data-rating="${n}" class="${n<=selectedRating?"selected":""}" aria-label="${n} điểm" aria-pressed="${n===selectedRating}">${n}</button>`).join("");$("#ratingValue").value=selectedRating;}
function renderReviews(){
 const reviews=getReviews().slice().reverse();
 $("#reviewCount").textContent=reviews.length+" đánh giá";
 $("#communityReviews").innerHTML=reviews.length?reviews.map(r=>`<article class="review-item"><div class="review-item-head"><span class="review-author">${escapeHTML(r.author)}</span><span class="review-score">★ ${r.rating}/10</span></div><div class="review-title">${escapeHTML(r.animeTitle)} · ${new Date(r.createdAt).toLocaleDateString("vi-VN")}</div><p class="review-body">${escapeHTML(r.body)}</p></article>`).join(""):'<div class="empty-state">Chưa có đánh giá nào. Hãy là người đầu tiên chia sẻ cảm nhận!</div>';
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function populateAnimeSelect(){ $("#reviewAnime").innerHTML=animeData.map(a=>`<option value="${a.id}">${a.title}</option>`).join("");}
function renderVotes(){const v=getVotes();const total=v.Lelouch+v.Light;$("#voteResult").textContent=total? `Lelouch ${Math.round(v.Lelouch/total*100)}% (${v.Lelouch}) · Light ${Math.round(v.Light/total*100)}% (${v.Light}) · ${total} lượt bình chọn`:"Chưa có lượt bình chọn nào.";}
$("#genreFilters").addEventListener("click",e=>{const btn=e.target.closest("[data-genre]");if(!btn)return;activeGenre=btn.dataset.genre;$$(".chip").forEach(c=>c.classList.toggle("active",c===btn));renderAnime();});
$("#searchInput").addEventListener("input",renderAnime);
$("#animeGrid").addEventListener("click",e=>{const btn=e.target.closest("[data-review-for]");if(!btn)return;$("#reviewAnime").value=btn.dataset.reviewFor;$("#write-review").scrollIntoView({behavior:"smooth"});});
$("#ratingPicker").addEventListener("click",e=>{const btn=e.target.closest("[data-rating]");if(!btn)return;selectedRating=Number(btn.dataset.rating);renderRatingPicker();});
$("#reviewForm").addEventListener("submit",e=>{
 e.preventDefault();const form=e.currentTarget;const data=new FormData(form);const anime=animeData.find(a=>a.id===data.get("anime"));const review={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),author:String(data.get("author")).trim(),animeId:anime.id,animeTitle:anime.title,rating:selectedRating,body:String(data.get("body")).trim(),createdAt:new Date().toISOString()};
 const reviews=getReviews();reviews.push(review);localStorage.setItem(STORAGE.reviews,JSON.stringify(reviews));
 renderReviews();renderAnime();form.reset();selectedRating=8;renderRatingPicker();showToast("Đánh giá của bạn đã được đăng! ✦");
});
$$("[data-vote]").forEach(btn=>btn.addEventListener("click",()=>{const votes=getVotes();votes[btn.dataset.vote]=(votes[btn.dataset.vote]||0)+1;localStorage.setItem(STORAGE.votes,JSON.stringify(votes));renderVotes();showToast("Đã ghi nhận lựa chọn của bạn!");}));
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$$(".nav-link").forEach(link=>link.addEventListener("click",()=>$("#mainNav").classList.remove("open")));
populateAnimeSelect();renderRatingPicker();renderAnime();renderReviews();renderVotes();
