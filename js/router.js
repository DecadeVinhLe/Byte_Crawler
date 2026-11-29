/* Hash router: shows one page at a time and starts page-specific code. */
/* router */
var PG=["home","about","course","lesson","boss","contact","dashboard","community","login"];
/* Pause every video that lives on a page that is hidden (Home intro, About video) and leave fullscreen if it was open. */
function stopVideos(){document.querySelectorAll(".pg:not(.show) video").forEach(function(v){try{v.pause()}catch(e){}});
 var fs=document.fullscreenElement||document.webkitFullscreenElement;
 if(fs&&fs.tagName=="VIDEO"&&!fs.closest(".pg.show")){try{(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}}}
function route(){var h=(location.hash||"#home").slice(1),all=h=="all";if(h=="problem-solving")h="boss";if(h=="lesson"&&!matchMedia("(max-width:760px)").matches)h="course";if(!all&&PG.indexOf(h)<0)h="home";
 document.querySelectorAll(".pg").forEach(function(p){p.classList.toggle("show",all||p.id==h)});stopVideos();
 if(all||h=="boss")arena();if(all||h=="dashboard")dash();window.scrollTo(0,0)}
if(location.hash&&location.hash!="#all")history.replaceState(null,"",location.pathname+location.search);addEventListener("hashchange",route);clsUi();hud();lesson(Math.min(nDone(),L.length-1));dash();route();

/* Fullscreen safeguard: whichever <video> goes fullscreen is always letterboxed (whole frame visible, never cropped),
   even if an older cached stylesheet is still served. */
["fullscreenchange","webkitfullscreenchange"].forEach(function(ev){document.addEventListener(ev,function(){
 var fs=document.fullscreenElement||document.webkitFullscreenElement;
 if(fs&&fs.tagName=="VIDEO"){fs.style.setProperty("object-fit","contain","important");fs.style.setProperty("background","#000","important")}})});
