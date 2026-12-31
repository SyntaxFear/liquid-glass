cd /home/user/liquid-glass
awk -v s="    slug: '$1'," '$0==s{p=1} p{print} p&&/^  }(,|\))?$/{exit}' src/docs/content.ts
