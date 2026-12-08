# Synthesizes a subtle sound-effect bed (no music) timed to the reel's animation.
import numpy as np, wave, json, sys
SR=48000; TOTAL=float(sys.argv[1]); out=sys.argv[2]
rng=np.random.default_rng(7)
buf=np.zeros(int(SR*(TOTAL+1)))
def put(sig,t,g):
    i=int(t*SR); buf[i:i+len(sig)]+=sig[:len(buf)-i]*g
def whoosh(d=0.45):
    n=int(SR*d); x=rng.standard_normal(n)
    # sweep a one-pole lowpass cutoff up then down
    env=np.sin(np.linspace(0,np.pi,n))**2
    fc=300+2600*np.sin(np.linspace(0,np.pi,n))
    y=np.zeros(n); a=0
    for i in range(n):
        k=1-np.exp(-2*np.pi*fc[i]/SR); a+=k*(x[i]-a); y[i]=a
    y=y-np.convolve(y,np.ones(40)/40,'same')*0.6
    return y*env/np.max(np.abs(y))
def pop(f0=700,f1=320,d=0.09):
    n=int(SR*d); t=np.arange(n)/SR
    f=np.geomspace(f0,f1,n); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-t*38)*np.minimum(1,t*800)
def chime(d=1.6):
    n=int(SR*d); t=np.arange(n)/SR; s=0
    for f,a in [(880,1),(1320,.5),(1760,.3),(2640,.15)]:
        s=s+a*np.sin(2*np.pi*f*t)*np.exp(-t*(3+f/900))
    return s*np.minimum(1,t*400)/1.9
ev=json.load(open(sys.argv[3]))
for t in ev['whoosh']: put(whoosh(),t-0.15,0.16)
for t in ev['pop']: put(pop(),t,0.18)
for t in ev['chime']: put(chime(),t,0.22)
buf=np.clip(buf,-1,1)
pcm=(buf*32767).astype('<i2')
with wave.open(out,'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
