// Forward mono audio to the current tab only. The output stays silent.
class Capture extends AudioWorkletProcessor {
  constructor(){super();this.a=new Float32Array(2048);this.n=0}
  process(inputs){
    let samples=inputs[0]?.[0]
    if(samples)for(const v of samples){
      this.a[this.n++]=v
      if(this.n===this.a.length){this.port.postMessage(this.a);this.n=0}
    }
    return true
  }
}
registerProcessor('capture',Capture)

