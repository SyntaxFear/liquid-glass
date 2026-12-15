import sys
L='fx/src/components/liquid-glass/'
def r(f,a,b,n=1):
    s=open(L+f).read(); assert s.count(a)==n,(f,a,s.count(a)); open(L+f,'w').write(s.replace(a,b))
r('glass-dialog.tsx',"${PANE_LAYOUT}`)} overflow-visible!","${PANE_LAYOUT}`)} ${noWider(className, 'max-w-[calc(100%-2rem)]')} overflow-visible!")
r('glass-dialog.tsx',"heedlessClick, useClicks","heedlessClick, noWider, useClicks")
r('glass-sheet.tsx',"${EDGE[side]} ${grabs","${noWider(className, axis === 'vertical' ? 'max-w-[calc(100%-1rem)]' : 'max-w-[calc(100%-3rem)]')} ${EDGE[side]} ${grabs")
r('glass-sheet.tsx',"heedlessClick, useGoesAlong","heedlessClick, noWider, useGoesAlong")
r('glass-command.tsx',"${width} overflow-visible! p-0","${width} ${noWider(className, 'max-w-[calc(100%-2rem)]')} overflow-visible! p-0")
r('glass-command.tsx',"heedlessClick, useValue","heedlessClick, noWider, useValue")
r('glass-carousel.tsx',"`flex w-full min-w-0 gap-4 [container-type:size] ${className}` : `@container grid w-full min-w-0","`flex ${ownWidth(className) ? '' : 'w-full'} min-w-0 gap-4 [container-type:size] ${className}` : `@container grid ${ownWidth(className) ? '' : 'w-full'} min-w-0")
r('glass-carousel.tsx',"import { NO_BARS }","import { ownWidth } from './glass-parts'\nimport { NO_BARS }")
r('glass-toast.tsx',"closest('button,a') &&","closest('button,a,[role=button]') &&")
r('glass-questionnaire.tsx',"el.matches('button:not([role]), a')","el.matches('button:not([role]), a, [role=button]')")
