/* About page: intro video. Put a YouTube, Vimeo or .mp4 link in data-video on #introVideo (index.html); optional data-poster = image shown before play.
   With no link the placeholder ("Introduction video coming soon") stays visible and the button does nothing. */
(function(){var b=document.getElementById("introVideo");if(!b)return;var src=(b.dataset.video||"").trim(),btn=b.querySelector(".vplay");
 if(!src){b.classList.add("off");btn.disabled=true;btn.setAttribute("aria-label","Introduction video coming soon");return}
 b.querySelector("#vcap").textContent="Watch the introduction";
 var po=(b.dataset.poster||"").trim();if(po){b.classList.add("has-poster");b.style.backgroundImage='url("'+po.replace(/["\\]/g,"")+'")'}
 btn.onclick=function(){var yt=src.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/),vm=src.match(/vimeo\.com\/(\d+)/),h;
  if(yt)h='<iframe src="https://www.youtube-nocookie.com/embed/'+yt[1]+'?autoplay=1&rel=0" title="Introduction video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  else if(vm)h='<iframe src="https://player.vimeo.com/video/'+vm[1]+'?autoplay=1" title="Introduction video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
  else h='<video src="'+src.replace(/"/g,"")+'" controls autoplay playsinline preload="auto"'+(po?' poster="'+po.replace(/"/g,"")+'"':"")+'></video>';
  b.innerHTML=h}})();

/* Fit the hero text to the TV screen: the title always stays on one line, the paragraph fills the rest. Works with any font. */
(function(){var s=document.querySelector(".crt-scr");if(!s)return;var p=s.querySelector("p"),h=s.querySelector("h1");if(!p||!h)return;
 function fit(){var t=9.5;h.style.fontSize=t+"cqw";while(t>3&&h.scrollWidth>h.clientWidth+1){t-=.2;h.style.fontSize=t+"cqw"}
  var z=5.4;p.style.fontSize=z+"cqw";
  var cs=getComputedStyle(s),inner=s.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
  while(z>2.4&&(h.offsetHeight+p.offsetHeight+p.offsetTop-h.offsetTop-h.offsetHeight)>inner){z-=.2;p.style.fontSize=z+"cqw"}}
 fit();addEventListener("resize",fit);addEventListener("hashchange",function(){setTimeout(fit,30)});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit)})();
