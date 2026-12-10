import re,sys
done=set(re.findall(r'^### (\S+)',open(sys.argv[2]).read(),re.M)); print(' '.join(x for x in open(sys.argv[1]).read().split() if x not in done))
