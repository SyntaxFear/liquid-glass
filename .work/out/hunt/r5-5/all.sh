cd $(dirname $0)
PATCH= bash go.sh chat.tsx s.cjs f-main.txt main
PATCH=1 bash go.sh chat.tsx s.cjs f-patch.txt main
PATCH=1 bash go.sh chat.tsx o.cjs o-patch.txt main
PATCH= bash go.sh chat.tsx s.cjs f-before.txt before
PATCH=alt bash go.sh chat.tsx s.cjs f-alt.txt main
PATCH=alt bash go.sh chat.tsx o.cjs o-alt.txt main
PATCH= bash go.sh misc.tsx misc.cjs m-main.txt main
PATCH= bash go.sh misc.tsx misc.cjs m-before.txt before
PATCH= bash go.sh chat.tsx k.cjs k-main.txt main
PATCH= bash go.sh chat.tsx k.cjs k-before.txt before
IDS=glass-attachment-basic,glass-attachment-message,glass-attachment-states,glass-audio-player-basic,glass-audio-player-card,glass-code-block-basic,glass-code-block-diff,glass-code-block-fold,glass-code-block-tabs,glass-compare-slider-basic,glass-compare-slider-follow,glass-compare-slider-vertical,glass-copy-button-basic,glass-copy-button-places,glass-file-upload-avatar,glass-file-upload-basic,glass-file-upload-button,glass-file-upload-form,glass-image-cropper-aspects,glass-image-cropper-basic,glass-image-cropper-dialog,glass-lightbox-actions,glass-lightbox-basic,glass-lightbox-video,glass-marker-basic,glass-marker-sticky,glass-message-answer,glass-message-basic,glass-message-scroller-answer,glass-message-scroller-basic,glass-message-status,glass-prompt-input-basic,glass-prompt-input-draft,glass-prompt-input-lists,glass-prompt-input-suggestions,glass-questionnaire-basic,glass-questionnaire-single,glass-trace-basic,glass-trace-citations,glass-trace-tools,glass-typography-article,glass-typography-basic,glass-typography-parts,glass-video-player-basic,glass-video-player-live PROD= bash go.sh misc.tsx d.cjs d.txt main
PATCH= bash go.sh chat.tsx pic.cjs pic-main.txt main
PATCH= bash go.sh chat.tsx pic.cjs pic-before.txt before
PATCH=alt bash go.sh chat.tsx s.cjs f-alt2.txt main
PATCH=alt bash go.sh chat.tsx k.cjs k-alt.txt main
S=copy PATCH= bash go.sh misc.tsx misc.cjs m2-main.txt main
S=copy PATCH=copy bash go.sh misc.tsx misc.cjs m2-patch.txt main
PATCH= bash go.sh chat.tsx fl.cjs fl-main.txt main
PATCH= bash go.sh chat.tsx fl.cjs fl-before.txt before
