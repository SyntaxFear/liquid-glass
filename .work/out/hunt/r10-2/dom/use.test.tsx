import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { afterEach, expect, test, vi } from 'vitest'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
afterEach(cleanup)
const o = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }]
const u = () => userEvent.setup()
test('button, action button', async () => { const f = vi.fn(), g = vi.fn(async () => {}); render(<><GlassButton onClick={f}>Go</GlassButton><GlassActionButton onAction={g} pendingLabel="Saving" successLabel="Saved">Save</GlassActionButton></>); await u().click(screen.getByRole('button', { name: 'Go' })); await u().click(screen.getByRole('button', { name: 'Save' })); expect(f).toHaveBeenCalledTimes(1); expect(g).toHaveBeenCalledTimes(1) })
test('select', async () => { const f = vi.fn(); render(<GlassSelect label="Role" options={o} onValueChange={f} />); await u().click(screen.getByRole('combobox', { name: /Role/ })); await u().click(await screen.findByRole('option', { name: 'Beta' })); expect(f).toHaveBeenCalledWith('b') })
test('combobox', async () => { const f = vi.fn(); render(<GlassCombobox aria-label="City" options={o} onValueChange={f} />); await u().type(screen.getByRole('combobox', { name: 'City' }), 'bet'); await u().click(await screen.findByRole('option', { name: 'Beta' })); expect(f.mock.calls.at(-1)?.[0]).toBe('b') })
test('typed', async () => { const s: any = {}; function A() { const [v, set] = useState(''); s.v = v; return <><GlassInput aria-label="i" value={v} onValueChange={set} /><GlassPhoneInput aria-label="p" onValueChange={(x: any) => { s.p = x }} /><GlassNumberInput aria-label="n" onValueChange={(x) => { s.n = x }} /><GlassOtpInput aria-label="o" length={4} onValueChange={(x: any) => { s.o = x }} /><GlassTagsInput aria-label="t" onValueChange={(x) => { s.t = x }} /></> } render(<A />); const e = u(); await e.type(screen.getByLabelText('i'), 'hello'); await e.type(screen.getByRole('textbox', { name: 'p' }), '2015550123'); await e.type(screen.getByLabelText('n'), '42'); await e.tab(); await e.type(screen.getByLabelText('o'), '1234'); await e.type(screen.getByLabelText('t'), 'x{Enter}'); expect(s).toEqual({ v: 'hello', p: '+12015550123', n: 42, o: '1234', t: ['x'] }) })
test('date', async () => { const f = vi.fn(); render(<GlassDatePicker aria-label="Day" defaultValue="2026-10-16" onValueChange={f} />); await u().click(screen.getByRole('button', { name: /choose/i })); const c = await screen.findAllByRole('gridcell'); await u().click(c.find((x) => x.textContent === '20')!); expect(f).toHaveBeenCalledWith('2026-10-20') })
test('dialog', async () => { render(<GlassDialog><GlassDialogTrigger>open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Hi</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>); await u().click(screen.getByRole('button', { name: 'open' })); expect(await screen.findByRole('dialog', { name: 'Hi' })).toBeTruthy(); await u().click(screen.getByRole('button', { name: 'Close' })); await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull(), { timeout: 3000 }) })
test('menus', async () => { const f = vi.fn(); render(<><GlassMenu><GlassMenuTrigger>one</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => f(1)}>A</GlassMenuItem></GlassMenuContent></GlassMenu><GlassDropdownMenu><GlassDropdownMenuTrigger>two</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={() => f(2)}>B</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu></>); await u().click(screen.getByRole('button', { name: 'one' })); await u().click(await screen.findByRole('menuitem', { name: 'A' })); await u().click(await screen.findByRole('button', { name: 'two' })); await u().click(await screen.findByRole('menuitem', { name: 'B' })); expect(f.mock.calls.flat()).toEqual([1, 2]) })
test('popover, tooltip', async () => { render(<><GlassPopover><GlassPopoverTrigger>pop</GlassPopoverTrigger><GlassPopoverContent aria-label="P">inside</GlassPopoverContent></GlassPopover><GlassTooltip><GlassTooltipTrigger>tip</GlassTooltipTrigger><GlassTooltipContent>Hint</GlassTooltipContent></GlassTooltip></>); await u().click(screen.getByRole('button', { name: 'pop' })); expect(await screen.findByText('inside')).toBeTruthy(); await u().keyboard('{Escape}'); await u().hover(screen.getByRole('button', { name: 'tip' })); expect((await screen.findAllByText('Hint', {}, { timeout: 3000 })).length).toBeGreaterThan(0) })
test('tabs, accordion', async () => { const f = vi.fn(); render(<><GlassTabs aria-label="t" options={o} onValueChange={f} /><GlassAccordion><GlassAccordionItem value="x"><GlassAccordionTrigger>Q</GlassAccordionTrigger><GlassAccordionContent>Answer</GlassAccordionContent></GlassAccordionItem></GlassAccordion></>); await u().click(screen.getByRole('radio', { name: 'Beta' })); expect(f).toHaveBeenCalledWith('b'); await u().click(screen.getByRole('button', { name: 'Q' })); expect(await screen.findByText('Answer')).toBeTruthy() })
test('controls', async () => { const f = vi.fn(); render(<><Switch label="S" onChange={f} /><Checkbox label="C" checked={false} onChange={f} /><RadioGroup label="R" options={o} value="a" onChange={f} /></>); await u().click(screen.getByRole('switch', { name: 'S' })); await u().click(screen.getByRole('checkbox', { name: 'C' })); await u().click(screen.getByRole('radio', { name: 'Beta' })); expect(f).toHaveBeenCalledTimes(3) })
test('toast', async () => { render(<GlassToaster />); toast('Saved'); expect((await screen.findAllByText('Saved')).length).toBeGreaterThan(0) })
test('form', async () => { const f = vi.fn(async () => undefined); render(<GlassForm onSubmit={f as any}><GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required /><GlassFieldError match="valueMissing">Needed.</GlassFieldError></GlassField><GlassFormSubmit>Join</GlassFormSubmit></GlassForm>); await u().click(screen.getByRole('button', { name: 'Join' })); expect((await screen.findAllByText('Needed.')).length).toBeGreaterThan(0); await u().type(screen.getByLabelText('Email'), 'a@b.co'); await u().click(screen.getByRole('button', { name: 'Join' })); await waitFor(() => expect(f).toHaveBeenCalledTimes(1)) })
