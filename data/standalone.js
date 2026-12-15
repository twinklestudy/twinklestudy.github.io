/* Standalone mode: replaces the Claude runtime with browser features */
(function(){
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 function makeDict(){
  var L={final:[],partial:[],state:[]},rec=null;
  function on(k,f){L[k].push(f);return function(){L[k]=L[k].filter(function(x){return x!==f})}}
  function emit(k,v){L[k].slice().forEach(function(f){try{f(v)}catch(e){}})}
  return {onFinal:function(f){return on("final",f)},onPartial:function(f){return on("partial",f)},onState:function(f){return on("state",f)},
   start:function(){return new Promise(function(res,rej){try{rec=new SR();rec.lang="en-US";rec.interimResults=true;rec.continuous=true;
    rec.onresult=function(e){for(var i=e.resultIndex;i<e.results.length;i++){var t=e.results[i][0].transcript.trim();if(e.results[i].isFinal)emit("final",{text:t});else emit("partial",{text:t})}};
    rec.onerror=function(e){emit("state",{state:"idle"})};rec.onend=function(){emit("state",{state:"idle"})};
    rec.onstart=function(){emit("state",{state:"listening"});res()};rec.start()}catch(e){rej({code:"unsupported",message:String(e)})}})},
   stop:function(){try{rec&&rec.stop()}catch(e){}}};
 }
 window.claude={use:function(n){if(n==="dictation"&&SR)return Promise.resolve(makeDict());return Promise.reject({code:"not_available"})}};
})();
