# Prompts

> Whole screens, ready to paste into any coding agent.

Copy one, change what it says about your app, and paste it. They work best once your agent is set up, and also without: each names the place where the agent can read on. For a single component, take the prompt on its page.

[For AI agents](https://liquidglasskit.vercel.app/docs/ai)

## A settings page

```text
Build the settings page of my app.

What matters:
- Profile: picture, name and email, with one Save button that shows it is saving and that it has saved.
- Notifications: a switch for each kind, which saves at once.
- Appearance: light, dark or like the system.
- Delete account, last and apart, which asks before it does.

Use the components of Liquid Glass UI for the controls. They are installed as real files: do not write glass of your own.

Likely the right ones: `GlassPanel`, `GlassForm`, `GlassField`, `GlassInput`, `GlassAvatar`, `Switch`, `GlassTabs`, `GlassActionButton`, `GlassDialog` and `GlassToast`. Take others where they fit better.

Before you write anything, read https://liquidglasskit.vercel.app/docs/layout.md (or `get_guide` "layout" of the liquid-glass MCP server), and the page of each component you use: https://liquidglasskit.vercel.app/docs/<component>.md (or `get_component`). All of them are listed in https://liquidglasskit.vercel.app/llms.txt.

- Install with the command on the page, `--overwrite` at its end, all in one run.
- Never edit the files in `components/liquid-glass/`.
- Glass is for the controls. Content rests on one quiet panel, and glass never lies on glass.
- One height in a row of controls. 8 px or more between two glass buttons.
- Use my data, routes and words. Where one is missing, ask me instead of inventing it.
- Show what is seen while something loads, when there is nothing, and when it fails.

You are done when the project type-checks and builds, everything can be reached and used with the keyboard, and it looks right in light and dark, and 390 px wide. Then tell me in a few lines what you did.
```

## A dashboard

```text
Build the first screen of my dashboard.

What matters:
- Four figures of this month, each against the last.
- One chart, with tabs for its range.
- The ten newest orders, each opening its own page.
- A sidebar with my pages, which is a sheet on a phone.

Use the components of Liquid Glass UI for the controls. They are installed as real files: do not write glass of your own.

Likely the right ones: `GlassSidebar`, `GlassStat`, `GlassChart`, `GlassTabs`, `GlassTable`, `GlassSkeleton` and `GlassEmptyState`. Take others where they fit better.

Before you write anything, read https://liquidglasskit.vercel.app/docs/layout.md (or `get_guide` "layout" of the liquid-glass MCP server), and the page of each component you use: https://liquidglasskit.vercel.app/docs/<component>.md (or `get_component`). All of them are listed in https://liquidglasskit.vercel.app/llms.txt.

- Install with the command on the page, `--overwrite` at its end, all in one run.
- Never edit the files in `components/liquid-glass/`.
- Glass is for the controls. Content rests on one quiet panel, and glass never lies on glass.
- One height in a row of controls. 8 px or more between two glass buttons.
- Use my data, routes and words. Where one is missing, ask me instead of inventing it.
- Show what is seen while something loads, when there is nothing, and when it fails.

You are done when the project type-checks and builds, everything can be reached and used with the keyboard, and it looks right in light and dark, and 390 px wide. Then tell me in a few lines what you did.
```

## Sign-in

```text
Build the sign-in and sign-up of my app.

What matters:
- Email and password, with the message of an error under its field.
- For a new account, my rules for the password and how strong it is.
- Then a code of 6 digits from the email, which can be sent again after 30 seconds.
- Continue with Google, parted from the rest.

Use the components of Liquid Glass UI for the controls. They are installed as real files: do not write glass of your own.

Likely the right ones: `GlassPanel`, `GlassForm`, `GlassField`, `GlassInput`, `GlassPasswordInput`, `GlassOtpInput`, `GlassSeparator` and `GlassButton`. Take others where they fit better.

Before you write anything, read https://liquidglasskit.vercel.app/docs/layout.md (or `get_guide` "layout" of the liquid-glass MCP server), and the page of each component you use: https://liquidglasskit.vercel.app/docs/<component>.md (or `get_component`). All of them are listed in https://liquidglasskit.vercel.app/llms.txt.

- Install with the command on the page, `--overwrite` at its end, all in one run.
- Never edit the files in `components/liquid-glass/`.
- Glass is for the controls. Content rests on one quiet panel, and glass never lies on glass.
- One height in a row of controls. 8 px or more between two glass buttons.
- Use my data, routes and words. Where one is missing, ask me instead of inventing it.
- Show what is seen while something loads, when there is nothing, and when it fails.

You are done when the project type-checks and builds, everything can be reached and used with the keyboard, and it looks right in light and dark, and 390 px wide. Then tell me in a few lines what you did.
```

## A list of records

```text
Build the page with all my orders.

What matters:
- A table that sorts, with 25 rows on a page.
- Filters for status, amount and date, kept in the address, so that a view can be shared.
- With rows chosen: export them, or mark them as sent.
- One order opens at the side, without leaving the list.

Use the components of Liquid Glass UI for the controls. They are installed as real files: do not write glass of your own.

Likely the right ones: `GlassDataTable`, `GlassFilters`, `GlassActionBar`, `GlassSheet`, `GlassDescriptionList`, `GlassStatusDot` and `GlassEmptyState`. Take others where they fit better.

Before you write anything, read https://liquidglasskit.vercel.app/docs/layout.md (or `get_guide` "layout" of the liquid-glass MCP server), and the page of each component you use: https://liquidglasskit.vercel.app/docs/<component>.md (or `get_component`). All of them are listed in https://liquidglasskit.vercel.app/llms.txt.

- Install with the command on the page, `--overwrite` at its end, all in one run.
- Never edit the files in `components/liquid-glass/`.
- Glass is for the controls. Content rests on one quiet panel, and glass never lies on glass.
- One height in a row of controls. 8 px or more between two glass buttons.
- Use my data, routes and words. Where one is missing, ask me instead of inventing it.
- Show what is seen while something loads, when there is nothing, and when it fails.

You are done when the project type-checks and builds, everything can be reached and used with the keyboard, and it looks right in light and dark, and 390 px wide. Then tell me in a few lines what you did.
```

## A checkout

```text
Build the checkout of my shop.

What matters:
- Three steps: address, delivery, payment. A step is checked before the next one opens.
- Delivery is chosen from cards with a price and a day.
- The total stays in view and follows every choice.
- Paying is a slide, and says when it failed and why.

Use the components of Liquid Glass UI for the controls. They are installed as real files: do not write glass of your own.

Likely the right ones: `GlassStepper`, `GlassForm`, `GlassField`, `GlassInput`, `GlassPhoneInput`, `GlassNativeSelect`, `GlassChoiceCard`, `GlassDescriptionList`, `GlassSlideToConfirm` and `GlassAlert`. Take others where they fit better.

Before you write anything, read https://liquidglasskit.vercel.app/docs/layout.md (or `get_guide` "layout" of the liquid-glass MCP server), and the page of each component you use: https://liquidglasskit.vercel.app/docs/<component>.md (or `get_component`). All of them are listed in https://liquidglasskit.vercel.app/llms.txt.

- Install with the command on the page, `--overwrite` at its end, all in one run.
- Never edit the files in `components/liquid-glass/`.
- Glass is for the controls. Content rests on one quiet panel, and glass never lies on glass.
- One height in a row of controls. 8 px or more between two glass buttons.
- Use my data, routes and words. Where one is missing, ask me instead of inventing it.
- Show what is seen while something loads, when there is nothing, and when it fails.

You are done when the project type-checks and builds, everything can be reached and used with the keyboard, and it looks right in light and dark, and 390 px wide. Then tell me in a few lines what you did.
```

## A chat with an assistant

```text
Build the chat of my AI assistant.

What matters:
- My questions as bubbles, its answers as plain text that appears while it is written.
- What it did before it answered, folded into one line.
- A message box with files, a choice of models, and Stop while it answers.
- The list follows the answer, and stays where I am when I scroll up.

Use the components of Liquid Glass UI for the controls. They are installed as real files: do not write glass of your own.

Likely the right ones: `GlassMessageScroller`, `GlassMessage`, `GlassProse`, `GlassCodeBlock`, `GlassTrace`, `GlassPromptInput`, `GlassAttachment` and `GlassMarker`. Take others where they fit better.

Before you write anything, read https://liquidglasskit.vercel.app/docs/layout.md (or `get_guide` "layout" of the liquid-glass MCP server), and the page of each component you use: https://liquidglasskit.vercel.app/docs/<component>.md (or `get_component`). All of them are listed in https://liquidglasskit.vercel.app/llms.txt.

- Install with the command on the page, `--overwrite` at its end, all in one run.
- Never edit the files in `components/liquid-glass/`.
- Glass is for the controls. Content rests on one quiet panel, and glass never lies on glass.
- One height in a row of controls. 8 px or more between two glass buttons.
- Use my data, routes and words. Where one is missing, ask me instead of inventing it.
- Show what is seen while something loads, when there is nothing, and when it fails.

You are done when the project type-checks and builds, everything can be reached and used with the keyboard, and it looks right in light and dark, and 390 px wide. Then tell me in a few lines what you did.
```

## A landing page

```text
Build the landing page of my product.

What matters:
- A top bar with my logo, three links and one button.
- One sentence that says what it is, one button, and a picture of it behind the glass.
- Three things it does, each with a picture; no icons in circles.
- Prices, questions and a footer.

Use the components of Liquid Glass UI for the controls. They are installed as real files: do not write glass of your own.

Likely the right ones: `GlassNavbar`, `GlassButton`, `GlassImage`, `GlassChoiceCard`, `GlassAccordion` and `GlassMarquee`. Take others where they fit better.

Before you write anything, read https://liquidglasskit.vercel.app/docs/layout.md (or `get_guide` "layout" of the liquid-glass MCP server), and the page of each component you use: https://liquidglasskit.vercel.app/docs/<component>.md (or `get_component`). All of them are listed in https://liquidglasskit.vercel.app/llms.txt.

- Install with the command on the page, `--overwrite` at its end, all in one run.
- Never edit the files in `components/liquid-glass/`.
- Glass is for the controls. Content rests on one quiet panel, and glass never lies on glass.
- One height in a row of controls. 8 px or more between two glass buttons.
- Use my data, routes and words. Where one is missing, ask me instead of inventing it.
- Show what is seen while something loads, when there is nothing, and when it fails.

You are done when the project type-checks and builds, everything can be reached and used with the keyboard, and it looks right in light and dark, and 390 px wide. Then tell me in a few lines what you did.
```

## Glass for the controls you have

```text
Replace the controls on one of my pages with Liquid Glass ones. The page is: (its file or address).

What matters:
- First list what is there and what takes its place, and show me the list before you change anything.
- What a control does, its names and its tests stay as they are.
- Panels and texts stay plain; not everything has to be glass.

Use the components of Liquid Glass UI for the controls. They are installed as real files: do not write glass of your own.

Before you write anything, read https://liquidglasskit.vercel.app/docs/layout.md (or `get_guide` "layout" of the liquid-glass MCP server), and the page of each component you use: https://liquidglasskit.vercel.app/docs/<component>.md (or `get_component`). All of them are listed in https://liquidglasskit.vercel.app/llms.txt.

- Install with the command on the page, `--overwrite` at its end, all in one run.
- Never edit the files in `components/liquid-glass/`.
- Glass is for the controls. Content rests on one quiet panel, and glass never lies on glass.
- One height in a row of controls. 8 px or more between two glass buttons.
- Use my data, routes and words. Where one is missing, ask me instead of inventing it.
- Show what is seen while something loads, when there is nothing, and when it fails.

You are done when the project type-checks and builds, everything can be reached and used with the keyboard, and it looks right in light and dark, and 390 px wide. Then tell me in a few lines what you did.
```

## A second look

```text
Look over how my app uses Liquid Glass UI, and tell me what to change. Change nothing yet.

What matters:
- Files in `components/liquid-glass/` that are no longer as they were installed.
- Controls written by hand that the kit has.
- Glass on glass, two heights in one row, icons without a name, buttons closer than 8 px.
- What fails with the keyboard, in dark mode, or 390 px wide.

Use the components of Liquid Glass UI for the controls. They are installed as real files: do not write glass of your own.

Before you write anything, read https://liquidglasskit.vercel.app/docs/layout.md (or `get_guide` "layout" of the liquid-glass MCP server), and the page of each component you use: https://liquidglasskit.vercel.app/docs/<component>.md (or `get_component`). All of them are listed in https://liquidglasskit.vercel.app/llms.txt.

- Install with the command on the page, `--overwrite` at its end, all in one run.
- Never edit the files in `components/liquid-glass/`.
- Glass is for the controls. Content rests on one quiet panel, and glass never lies on glass.
- One height in a row of controls. 8 px or more between two glass buttons.
- Use my data, routes and words. Where one is missing, ask me instead of inventing it.
- Show what is seen while something loads, when there is nothing, and when it fails.

You are done when the project type-checks and builds, everything can be reached and used with the keyboard, and it looks right in light and dark, and 390 px wide. Then tell me in a few lines what you did.
```

## Your own

- What the screen is for, in a sentence, and who uses it.
- What is on it, in the order of its importance.
- Where its data comes from, and what happens while it loads, when there is none and when it fails.
- What must not change.

## All components

[All components](https://liquidglasskit.vercel.app/docs/components)

Source: https://liquidglasskit.vercel.app/docs/prompts
