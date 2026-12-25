cd /home/user/liquid-glass
E="node .work/tools/eye.cjs" O=.work/out/files
$E main $O/0a.png 4 480 glass-file-upload-basic glass-file-upload-avatar glass-signature-pad-basic glass-rich-text-editor-basic glass-emoji-picker-panel glass-color-picker-panel glass-filters-views glass-filters-fields
$E files $O/1a.png 4 480 glass-file-upload-basic glass-file-upload-basic:dark glass-file-upload-avatar glass-file-upload-avatar:dark glass-file-upload-button glass-file-upload-form:dark glass-file-upload-basic:phone glass-toast-basic
$E files $O/1c.png 4 480 glass-signature-pad-kept glass-signature-pad-basic:dark glass-image-cropper-basic glass-image-cropper-aspects:dark glass-rich-text-editor-page:dark glass-rich-text-editor-comment glass-input-basic glass-button-group-basic
S="node .work/tools/shoot.cjs files"
$S glass-file-upload-avatar glass-file-upload-basic glass-file-upload-button glass-file-upload-form
$S glass-filters-basic glass-filters-fields glass-filters-views glass-editable-text-basic
$S glass-editable-text-rename glass-editable-text-save glass-signature-pad-basic glass-signature-pad-form
$S glass-signature-pad-kept glass-rich-text-editor-basic glass-rich-text-editor-comment glass-rich-text-editor-page
$S glass-emoji-picker-basic glass-emoji-picker-panel glass-emoji-picker-reactions glass-color-picker-basic
$S glass-color-picker-form glass-color-picker-panel glass-image-cropper-aspects glass-image-cropper-basic glass-image-cropper-dialog
echo DONE
