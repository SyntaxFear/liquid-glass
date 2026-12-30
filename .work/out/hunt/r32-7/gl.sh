for P in "$@"; do for TH in light dark; do N=st M=stand GL=1 TH=$TH P=$P PL=page,sheet,popover,tabs TG=G$TH SH=380 WAIT=1800 ./run.sh; done; done
