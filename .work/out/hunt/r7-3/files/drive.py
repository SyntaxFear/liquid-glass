import pty,os,sys,select,time,re,fcntl,termios,struct
cmd=sys.argv[1:]; pid,fd=pty.fork()
if pid==0: os.execvp(cmd[0],cmd)
fcntl.ioctl(fd,termios.TIOCSWINSZ,struct.pack('HHHH',50,160,0,0))
out='';t0=time.time();lastans=t0;n=0
clean=lambda s:re.sub(r'\x1b\[[0-9;?]*[a-zA-Z]','',s)
while time.time()-t0<float(os.environ.get('T','90')):
    r,_,_=select.select([fd],[],[],.5)
    if r:
        try:d=os.read(fd,65536)
        except OSError:break
        if not d:break
        out+=d.decode('utf8','replace')
    if time.time()-lastans>5 and '?' in clean(out[-400:]) and n<15:
        n+=1; lastans=time.time(); os.write(fd,b'\r')
os.close(fd)
seen=[]
for l in re.split(r'[\r\n]+',clean(out)):
    if l.strip() and (not seen or seen[-1]!=l): seen.append(l)
print(len(out)); print('\n'.join(x[:300] for x in seen[-60:]))
