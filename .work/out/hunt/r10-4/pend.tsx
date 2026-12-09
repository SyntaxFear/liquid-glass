// @ts-nocheck
import * as React from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassToolbar, GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const q = new URLSearchParams(location.search), bad = q.get('at') === 'bad'
window.runs = {}
const go = (id) => () => { window.runs[id] = (window.runs[id] ?? 0) + 1; return new Promise((r, no) => setTimeout(() => (bad ? no(new Error('no')) : r()), 2500)) }
const A = {
  Button: <GlassButton onClick={go('Button')}>Send</GlassButton>,
  Soft: <GlassSoftButton onClick={go('Soft')}>Send</GlassSoftButton>,
  Group: <GlassButtonGroup aria-label="g"><GlassButtonGroupItem onClick={go('Group')}>Send</GlassButtonGroupItem><GlassButtonGroupItem>Back</GlassButtonGroupItem></GlassButtonGroup>,
  Toolbar: <GlassToolbar aria-label="g"><GlassToolbarButton label="Send" onClick={go('Toolbar')}>Send</GlassToolbarButton><GlassToolbarButton label="Back">Back</GlassToolbarButton></GlassToolbar>,
  AlertAction: <GlassAlert title="Words"><GlassAlertAction onClick={go('AlertAction')}>Send</GlassAlertAction></GlassAlert>,
  Action: <GlassActionButton onAction={go('Action')} pendingLabel="Sending" successLabel="Sent" errorLabel="Try again">Send</GlassActionButton>,
  Split: <GlassSplitButton aria-label="s" onAction={go('Split')} pendingLabel="Sending" actions={[{ value: 'a', label: 'Send' }, { value: 'b', label: 'Later' }]} />,
  Copy: <GlassCopyButton value={() => go('Copy')().then(() => 'x')} label="Send" />,
  Form: <GlassForm onSubmit={go('Form')}><GlassFormSubmit>Send</GlassFormSubmit></GlassForm>,
  Slide: <GlassSlideToConfirm onConfirm={go('Slide')} pendingLabel="Sending" successLabel="Sent" errorLabel="Try again">Slide</GlassSlideToConfirm>,
  Popconfirm: <GlassPopconfirm title="Sure?" confirmLabel="Send" onConfirm={go('Popconfirm')}>Remove</GlassPopconfirm>,
  Dialog: <GlassDialog defaultOpen={q.get("theme") === "dark"} modal={false}><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle><GlassDialogClose action={go('Dialog')}>Send</GlassDialogClose></GlassDialogContent></GlassDialog>,
  Editable: <GlassEditableText label="Name" defaultValue="Lisbon" onSave={go('Editable')} />,
  Prompt: <GlassPromptInput aria-label="p" defaultValue="Hello" onSend={go('Prompt')} />,
  Question: <GlassQuestionnaire aria-label="q" questions={[{ id: 'a', title: 'Why?', type: 'text' }]} defaultAnswers={{ a: 'so' }} onComplete={go('Question')} />,
}
class Safe extends React.Component { state = {}; static getDerivedStateFromError(e) { return { e } } render() { return this.state.e ? <p>{String(this.state.e)}</p> : this.props.children } }
export const Pend = () => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,340px)', gap: 30, padding: 24, alignItems: 'start' }} className="text-neutral-900 dark:text-white">{Object.entries(A).map(([id, el]) => <div key={id} data-cell={id} style={{ position: 'relative' }}><p style={{ font: '10px sans-serif', color: '#e0e' }}>{id}</p><Safe>{el}</Safe></div>)}</div>
