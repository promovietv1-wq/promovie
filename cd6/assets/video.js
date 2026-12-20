(()=>{'use strict';
const panel=document.getElementById('video-principal');
if(!panel)return;
const cover=document.getElementById('playVideo'),status=document.getElementById('videoStatus'),frame=panel.querySelector('.frame');
const videoId=panel.dataset.videoId,startSecond=Number(panel.dataset.start)||0;
let player=null,iframe=null,active=false,apiLoading=false,generation=0;
function say(text){status.textContent=text;status.hidden=!text}
function restore(message=''){generation++;active=false;try{if(player&&player.destroy)player.destroy()}catch(_){}if(iframe)iframe.remove();player=null;iframe=null;cover.hidden=false;say(message)}
function attach(){
 if(!active||!iframe||player||!window.YT||!YT.Player)return;
 const g=generation;
 try{player=new YT.Player(iframe,{events:{
 onReady(e){if(g!==generation||!active)return;try{e.target.playVideo()}catch(_){}},
 onStateChange(e){if(g!==generation||!active)return;if(e.data===YT.PlayerState.ENDED)restore();else if(e.data===YT.PlayerState.PLAYING)say('')},
 onError(){if(g===generation&&active)restore('Não foi possível reproduzir o vídeo. Consulte a publicação original nas referências.')}
 }})}catch(_){}
}
function loadApi(){
 if(window.YT&&YT.Player){attach();return}
 if(apiLoading)return;
 apiLoading=true;
 window.onYouTubeIframeAPIReady=()=>{apiLoading=false;attach()};
 const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.async=true;
 script.onerror=()=>{apiLoading=false;script.remove()};document.head.appendChild(script)
}
cover.addEventListener('click',()=>{
 if(active)return;generation++;active=true;cover.hidden=true;say('');
 const f=document.createElement('iframe');iframe=f;f.id='ytFrame';f.title=panel.dataset.videoTitle;f.width='640';f.height='360';
 f.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';f.referrerPolicy='strict-origin-when-cross-origin';
 const params=new URLSearchParams({start:String(startSecond),autoplay:'1',playsinline:'1',enablejsapi:'1',rel:'0',cc_load_policy:'0',iv_load_policy:'3',fs:'0',hl:'pt-BR',origin:location.origin});
 f.src='https://www.youtube.com/embed/'+videoId+'?'+params.toString();
 f.addEventListener('load',attach,{once:true});frame.appendChild(f);loadApi();attach();
});
loadApi();
})();
