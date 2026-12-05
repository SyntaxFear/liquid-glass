import { useState } from 'react'

import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassQuestionnaire, type GlassAnswers, type GlassQuestion } from '@/components/liquid-glass/glass-questionnaire'

const question: GlassQuestion = {
  id: 'when',
  title: 'Which weekend do you mean?',
  description: 'The jeep is free on two of them.',
  options: [
    { value: 'the 10th', label: '10 and 11 April' },
    { value: 'the 24th', label: '24 and 25 April', description: 'Snow is likely above 2,000 m' },
  ],
  other: true,
}

// An assistant that needs to know one thing before it goes on. With one question there is no progress and
// no list of answers at the end: choose, and Done sends it. Skip is an answer too (`null`). The card stays
// as a record of what was said, and the assistant goes on under it.
export default function Demo() {
  const [answers, setAnswers] = useState<GlassAnswers>()
  return (
    <div className="flex min-h-[28rem] w-full max-w-[28rem] flex-col gap-4 text-[15px] leading-5.5 text-neutral-900 dark:text-white">
      <GlassMessage from="me">Book the jeep for the weekend in April</GlassMessage>
      <GlassQuestionnaire aria-label="One question" questions={[question]} labels={{ summary: 'You said', skipped: 'Either is fine' }} onComplete={setAnswers} />
      {answers && <p className="px-2 transition-opacity duration-200 starting:opacity-0">{answers.when ? `Booked for ${answers.when}. Ana drives, and leaves at six.` : 'I took the 10th: the road is dry by then.'}</p>}
    </div>
  )
}
