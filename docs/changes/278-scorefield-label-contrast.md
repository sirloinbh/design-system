# #278 ScoreField value labels: keep the text colour on the chosen value

Release: none

The new `valueLabels` text (#271) kept a grey colour on the chosen value, which has a dark background, so it was hard to read. The text now inherits the option's colour (`text-inherit`), so it follows the selected state. `valueLabels` is new in the unreleased 1.7.0, so no release of its own is needed: tag v1.7.0 on the merge commit of this change. The showcase baselines for the new `ValueLabels` story, `FeedbackButton` and `FileField` `ShowFileName` stories (#269, #270, #271) are added in the same change.
