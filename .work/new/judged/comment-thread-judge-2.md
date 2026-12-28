# Comment Thread, second time: judge-2, 94 (at c295ece9). Goes back.

The first judging (97, at 5d11932f) is in the history of this file. Its two small ones are repaired; the way it keeps what is on its way is new, and brought this.

| | |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 6 of 10 (A1) |
| opening, closing, moving | 13 of 15 (A1) |
| demos and page | 5 of 5 |

## A
1. `Comment`, `onCancel` of both fields: a change that failed and is given up with Cancel leaves "Could not send. Try again." under the comment for good, though there is nothing left to try: `drafts` forgets the words and `sent` keeps `failed`. From: `drafts.current.delete(asEdit); close(more)`. To: with `tell(asEdit, 'idle')` before it. For an answer the words are kept, so there the line may stay, but not once its field was left empty. A case: Edit, fail, Cancel: no message.

## Ran
The change read; `check` and `scenes` pass. Mine: a change that fails and is cancelled (A1), an answer that fails and is left with Escape, opened again and emptied.
