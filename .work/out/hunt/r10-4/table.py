import re
k=open('/home/user/liquid-glass/src/docs/kinds.ts').read()
ids=[x for m in re.findall(r"pages: \[(.*?)\]",k,re.S) for x in re.findall(r"'([\w-]+)'",m)]
S=['rest','hover','press','focus','off','readonly','invalid','pending','empty','chosen','chosen+off','refuse','reset','taken-away','one','many']
T={i:dict.fromkeys(S,'.') for i in ids}
def put(names,states,v='R'):
    for n in names.split():
        for s in states.split(): T[n][s]=v
VAL='input input-group textarea password-input number-input phone-input otp-input tags-input rich-text-editor editable-text prompt-input select native-select combobox multi-select date-picker date-range-picker time-picker date-reel calendar color-picker signature-pad file-upload checkbox switch radio-group slider choice-card knob rating listbox tree-view toggle toggle-group chip tabs tab-bar pagination stepper compare-slider accordion collapsible emoji-picker sortable-list'
put(VAL,'rest hover press focus off refuse reset empty')
FORM='input input-group textarea password-input number-input phone-input otp-input tags-input rich-text-editor prompt-input select native-select combobox multi-select date-picker date-range-picker time-picker date-reel color-picker signature-pad file-upload checkbox switch radio-group slider choice-card knob rating listbox tabs'
put(FORM+' field','invalid')
put('input input-group textarea password-input number-input phone-input otp-input tags-input rich-text-editor combobox multi-select date-picker date-range-picker time-picker date-reel calendar color-picker signature-pad choice-card knob rating listbox','readonly')
put('checkbox switch radio-group choice-card rating listbox tree-view toggle toggle-group chip tabs tab-bar pagination stepper calendar select native-select combobox multi-select date-picker','chosen chosen+off')
put('select phone-input combobox multi-select date-picker date-range-picker time-picker color-picker emoji-picker editable-text dialog sheet popover menu dropdown-menu menubar hover-card popconfirm command floating-window tour lightbox','taken-away')
put('slider knob compare-slider switch date-reel signature-pad rating sortable-list tabs tab-bar','taken-away','r')
OV='dialog sheet popover menu dropdown-menu menubar hover-card popconfirm command'
put(OV,'rest focus off refuse'); put('tooltip lightbox','off taken-away rest'); put('floating-window tour','refuse')
L='table data-table item timeline description-list chart stat avatar-group attachment breadcrumb marquee message-scroller event-calendar kanban trace questionnaire sortable-list listbox tree-view command filters search tabs tab-bar toggle-group button-group pagination stepper accordion chip code-block radio-group choice-card select native-select combobox multi-select menu dropdown-menu'
put(L,'rest empty one many')
put('button action-button button-group toolbar split-button copy-button form slide-to-confirm popconfirm editable-text questionnaire prompt-input alert data-table','pending'); put('button action-button button-group toolbar split-button copy-button form slide-to-confirm alert questionnaire','rest focus')
put('field form','off'); put('field','rest')
put('floating-action-button action-bar navbar navigation-menu sidebar table-of-contents image-cropper toast banner empty-state progress progress-circle top-loading-bar spinner skeleton status-dot badge number-ticker card avatar kbd separator typography qr-code scroll-area resizable-panels aspect-ratio video-player audio-player voice-input message marker context-menu','rest')
put('floating-action-button action-bar navbar navigation-menu sidebar table-of-contents image-cropper toast banner empty-state scroll-area resizable-panels video-player audio-player voice-input message context-menu','focus')
put('floating-action-button action-bar navbar navigation-menu sidebar table-of-contents image-cropper toast banner empty-state resizable-panels video-player audio-player voice-input message button action-button button-group split-button copy-button toolbar menubar','hover press')
put('button action-button button-group split-button copy-button toolbar menubar floating-action-button voice-input','off')
# what a component does not have
VALUED=set(VAL.split())
for i in ids:
    if i not in VALUED:
        for s in ['readonly','invalid','reset']:
            if T[i][s]=='.': T[i][s]='-'
    if i not in L.split():
        for s in ['one','many']:
            if T[i][s]=='.': T[i][s]='-'
for i in 'card avatar kbd separator typography qr-code aspect-ratio spinner skeleton status-dot badge progress progress-circle top-loading-bar stat number-ticker chart description-list marker empty-state sweep marquee'.split():
    for s in ['press','focus','off','chosen','chosen+off','refuse']: T[i][s]='-'
w=max(map(len,ids))+1
o=['R run in this round, by hand of a script in tree main; r run, but the script did not prove that the hand had taken it; . not run in this round (r5-8, r7-6, r9-5 had pictures of rest, hover, press, focus, off for buttons and fields); - no such state','',' '*w+' '.join(s[:10].ljust(10) for s in S)]
for i in ids:o.append(i.ljust(w)+' '.join(T[i][s].ljust(10) for s in S))
n=sum(v in 'Rr' for i in ids for v in T[i].values());d=sum(v=='.' for i in ids for v in T[i].values());full=[i for i in ids if not any(v in 'Rr' for v in T[i].values())]
o+=['',f'{len(ids)} components, {n} cells run, {d} not run. No cell run: '+', '.join(full)]
open('table.txt','w').write('\n'.join(o));print(o[-1])
