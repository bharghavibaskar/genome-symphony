(() => {
  "use strict";
  const {SAMPLE, analyzeSequence, codonToNote} = window.GenomeSymphony;
  const $ = id => document.getElementById(id);
  const colors = {A:"#53ceb1",T:"#e47da3",G:"#af8af8",C:"#70a8ee"};
  let analysis, audioContext, timer = null, activeNodes = [];
  for(let i=0;i<57;i++){const rung=document.createElement("div");rung.className="rung";rung.style.cssText=`--h:${18+Math.abs(Math.sin(i*.22))*104}px;--r:${Math.sin(i*.22)*14}deg;--o:${.4+Math.abs(Math.sin(i*.22))*.6}`;$("helix").appendChild(rung);}
  function render(input){
    try{
      stop();
      const result=analyzeSequence(input);analysis=result;
      $("message").textContent=result.trailingBases?`Note: ${result.trailingBases} trailing nucleotide(s) do not form a complete codon and are ignored for audio.`:"";
      $("length").innerHTML=`${result.length} <small>bp</small>`;
      $("gc").innerHTML=`${result.gc.toFixed(1)}<small>%</small>`;
      $("codons").textContent=result.codons.length;
      $("counts-label").textContent="A · T · G · C";
      $("bars").replaceChildren();
      for (const base of "ATGC"){const wrap=document.createElement("div");wrap.className="bar-wrap";const bar=document.createElement("div");bar.className="bar";bar.style.height=`${Math.max(2,result.counts[base]/result.length*44)}px`;bar.style.background=colors[base];wrap.append(bar);const label=document.createElement("span");label.textContent=`${base}: ${result.counts[base]}`;wrap.append(label);$("bars").append(wrap);}
      $("notes").replaceChildren();
      result.codons.slice(0,48).forEach((codon,i)=>{const note=document.createElement("div");note.className="note";note.dataset.index=i;note.textContent=codon;$("notes").append(note)});
      $("note-count").textContent=`${result.codons.length} notes${result.codons.length>48?" (first 48 shown)":""}`;
      $("play").disabled=result.codons.length===0;
      $("player-subtitle").textContent=result.codons.length?"Original codon-based melody · 110 BPM":"Enter at least three nucleotides to generate notes";
    }catch(err){$("message").textContent=err.message;}
  }
  function stop(){
    if(timer!==null){clearTimeout(timer);timer=null}
    activeNodes.forEach(x=>{try{x.stop()}catch(_){}});
    activeNodes=[];$("play").textContent="▶";$("play").setAttribute("aria-label","Play melody");$("play-status").textContent="READY";
    [...$("notes").children].forEach(n=>n.classList.remove("active"));
  }
  async function play(){
    if(timer!==null){stop();return}
    if(!analysis||analysis.codons.length===0)return;
    const Context=window.AudioContext||window.webkitAudioContext;
    if(!Context){$("message").textContent="Web Audio is not supported in this browser.";return}
    try{
      audioContext ||= new Context();await audioContext.resume();
      $("message").textContent="";$("play").textContent="■";$("play").setAttribute("aria-label","Stop melody");$("play-status").textContent="PLAYING";
      const codons=analysis.codons.slice(0,64), duration=60/110;
      let index=0;
      function step(){
        if(index>=codons.length){stop();return}
        const oscillator=audioContext.createOscillator(), gain=audioContext.createGain(), now=audioContext.currentTime;
        oscillator.type="sine";oscillator.frequency.value=codonToNote(codons[index]).frequency;
        gain.gain.setValueAtTime(0.0001,now);gain.gain.exponentialRampToValueAtTime(0.14,now+0.03);gain.gain.exponentialRampToValueAtTime(0.0001,now+duration*.88);
        oscillator.connect(gain);gain.connect(audioContext.destination);oscillator.start(now);oscillator.stop(now+duration*.9);activeNodes.push(oscillator);
        [...$("notes").children].forEach(n=>n.classList.toggle("active",Number(n.dataset.index)===index));
        index++;timer=setTimeout(step,duration*1000);
      }
      step();
    }catch(err){stop();$("message").textContent="Audio playback failed. Try interacting with the page again."}
  }
  $("analyze").addEventListener("click",()=>render($("sequence").value));
  $("sample").addEventListener("click",()=>{$("sequence").value=SAMPLE;render(SAMPLE)});
  $("play").addEventListener("click",play);
  render($("sequence").value);
})();
