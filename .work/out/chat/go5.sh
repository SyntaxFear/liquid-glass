cd /home/user/liquid-glass
node .work/tools/try.cjs chat /home/user/liquid-glass/.work/out/chat/t5.cjs > /home/user/liquid-glass/.work/out/chat/t5.log 2>&1
node .work/tools/try.cjs chat /home/user/liquid-glass/.work/out/chat/t4.cjs > /home/user/liquid-glass/.work/out/chat/t4.log 2>&1
node .work/tools/shoot.cjs chat glass-message-basic glass-message-answer glass-attachment-states glass-voice-input-hold glass-prompt-input-basic glass-trace-basic > /home/user/liquid-glass/.work/out/chat/shoot2.log 2>&1; echo END >> /home/user/liquid-glass/.work/out/chat/shoot2.log
