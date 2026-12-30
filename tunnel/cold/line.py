# the opening line in the channel's voice -> cold/line.wav
import os,sys; D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D+'/../tools'); import puck,soundfile as sf
if __name__=='__main__': a=puck.rec(['You were trying to get to work.'])[0]; sf.write(D+'/line.wav',a,24000); print(len(a)/24000)
