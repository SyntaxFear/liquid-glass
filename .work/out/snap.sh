# commits what stands in a builder's tree (src only) to refs/heads/snap-<n>, without touching the tree or its index
cd /home/user/liquid-glass/.work/trees/$1 || exit 1
P=$(git rev-parse -q --verify refs/heads/snap-$1 || git rev-parse HEAD)
export GIT_INDEX_FILE=/tmp/idx-$1; rm -f $GIT_INDEX_FILE; git read-tree $P; git add -A src; git ls-files src/docs/demos | grep -E '(^|[/-])zz-' | xargs -r git rm -q --cached; T=$(git write-tree)
[ "$T" = "$(git rev-parse $P^{tree})" ] && { echo "$1 nothing new"; exit; }
C=$(printf 'Repairs of the %s family\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01UuDfqeUeuZByHcfp1jpZoo\n' $1 | git commit-tree $T -p $P); git update-ref refs/heads/snap-$1 $C; echo "$1 $(git diff --shortstat $P $C)"
