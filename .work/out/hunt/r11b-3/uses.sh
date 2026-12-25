#!/bin/sh
cd "$(dirname "$0")"
export ONLY=select.combobox.multi-select.date-picker.color-picker.phone-input.time-picker.dropdown-menu.menu.popover.popconfirm.dialog.sheet.menubar.split-button.toolbar.button.toggle-group.tabs.slider.switch.checkbox.radio-group.choice-card.rating.knob.input.textarea.number-input.otp-input.tags-input.search.listbox.tree-view.item.sortable-list.accordion.collapsible.calendar.pagination.context-menu.editable-text.compare-slider.audio-player.video-player.signature-pad.file-upload.lightbox.slide-to-confirm.action-button.chip.scroll-area.resizable-panels.attachment.native-select.prompt-input.rich-text-editor.hover-card
for b in "$@"; do PROD=1 B=$b LIMIT=300 sh run.sh use.cjs; done
