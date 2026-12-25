cd /home/user/liquid-glass
S=$(ls .work/trees/nav/src/docs/demos | grep -E '^glass-(navbar|sidebar|navigation-menu|breadcrumb|pagination|stepper|table-of-contents|toolbar|action-bar)-' | sed 's/.tsx//')
echo $S | xargs -n 4 node .work/tools/shoot.cjs nav
