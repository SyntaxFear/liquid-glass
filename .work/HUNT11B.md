# Hunt, round 11, second half
Read `.work/HUNT.md` to `.work/HUNT11.md` first: all hold here too, with these changes.
- The first half was stopped after 25 minutes. Its findings are repaired (list: `.work/out/hunt/round11.md`; commits `git log fd97f33..HEAD`; `git diff fd97f33 HEAD -- src`; cases at the end of `r9-2/ways.cjs`). Do not report them again.
- Trees: `main` = now. `docs3` = before these repairs (fd97f33). `o8` = before round 10. `old` = the original.
- Use what the first half left in `r11-<n>/` (scenes, labs, scripts), but write to a folder of your own, `.work/out/hunt/r11b-<your number>/`: copy what you need. Scripts take the tools by the absolute path `/home/user/liquid-glass/.work/...`; `lab.cjs` runs from its folder.
- Five of you share four cores: one browser at a time each, `timeout 170` in front, scripts of about a minute. `nogl: true` wherever the glass itself is not the question. Prefer reading the source to running.
- Do not edit the source, commit, push, install, or start agents. Stop only what you started, by its process id. No sound, no real microphone, no page that reaches the outside.
- An A: run twice in `main`, with one sentence saying who meets it in which normal use. B: five at the most, each with a tried one-line repair. "No A finding" is the answer we hope for, and the honest one if it is so.
- Hand back under 60 lines: findings first with the exact repair (file, from, to; tried how) and the script that shows it; then what you covered and what not; then "seen, left" in one line.
