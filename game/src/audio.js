let audio,mute=false
function beep(f){
 if(!audio||mute)return
 let o=audio.createOscillator(),g=audio.createGain()
 o.frequency.value=f;o.connect(g);g.connect(audio.destination)
 g.gain.value=.07;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.22)
 o.start();o.stop(audio.currentTime+.23)
}
