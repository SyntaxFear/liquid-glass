# For AI agents

> Set your coding agent up once, then ask for what you want.

An agent that does not know the kit writes glass of its own. Two things tell it better: a **skill**, which it reads when a task is about the interface, and an **MCP server**, which it asks while it works. The skill alone is enough to begin with; the server finds, installs and checks more surely.

Run the commands, or save the file, in the folder of your project.

## Claude Code

```bash
npx skills add SyntaxFear/liquid-glass --skill liquid-glass --agent claude-code --yes
```

```bash
claude mcp add --scope project liquid-glass -- npx -y https://liquidglasskit.vercel.app/mcp.tgz
```

Start `claude` in the project and type `/mcp`: liquid-glass is in the list. The first time, it asks whether the project's server may run.

## Codex

```bash
npx skills add SyntaxFear/liquid-glass --skill liquid-glass --agent codex --yes
```

```bash
codex mcp add liquid-glass -- npx -y https://liquidglasskit.vercel.app/mcp.tgz
```

Type `/mcp` for the server and `/skills` for the skill.

## OpenCode

```bash
npx skills add SyntaxFear/liquid-glass --skill liquid-glass --agent opencode --yes
```

`opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "liquid-glass": {
      "type": "local",
      "command": ["npx", "-y", "https://liquidglasskit.vercel.app/mcp.tgz"],
      "enabled": true
    }
  }
}
```

Run `opencode mcp list`: liquid-glass is connected.

## Grok Build (Cursor)

```bash
npx skills add SyntaxFear/liquid-glass --skill liquid-glass --agent cursor --yes
```

`.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "liquid-glass": {
      "command": "npx",
      "args": ["-y", "https://liquidglasskit.vercel.app/mcp.tgz"]
    }
  }
}
```

Start it again after saving the file. In the terminal version, `grok inspect` lists what it has loaded.

## GitHub Copilot

```bash
npx skills add SyntaxFear/liquid-glass --skill liquid-glass --agent github-copilot --yes
```

`.mcp.json`:

```json
{
  "mcpServers": {
    "liquid-glass": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "https://liquidglasskit.vercel.app/mcp.tgz"],
      "tools": ["*"]
    }
  }
}
```

Type `/` in the chat: liquid-glass is among the skills.

## Antigravity (Gemini CLI)

```bash
npx skills add SyntaxFear/liquid-glass --skill liquid-glass --agent antigravity-cli --yes
```

`.agents/mcp_config.json`:

```json
{
  "mcpServers": {
    "liquid-glass": {
      "command": "npx",
      "args": ["-y", "https://liquidglasskit.vercel.app/mcp.tgz"]
    }
  }
}
```

Still on Gemini CLI? The same skill works, and the same lines go into `.gemini/settings.json`.

## Any other agent

The first command finds the agents you have and asks which of them to give the skill to. The second goes into the MCP settings of the tool; most of them read this form.

```bash
npx skills add SyntaxFear/liquid-glass --skill liquid-glass
```

`mcp.json`:

```json
{
  "mcpServers": {
    "liquid-glass": {
      "command": "npx",
      "args": ["-y", "https://liquidglasskit.vercel.app/mcp.tgz"]
    }
  }
}
```

An agent that can only read the web needs neither: give it `https://liquidglasskit.vercel.app/llms.txt`.

## Ask for what you want

- Say what people do with it, not which component it is: "let people pick their delivery", and the agent finds the right one.
- Name the data and the file it goes into: "the orders from `/api/orders`, on `app/orders/page.tsx`".
- Ask for one screen, or one part of it, at a time.
- For one component, copy the prompt on its page. For a whole screen, begin with one of those on the page Prompts.

```text
Add a delivery step to app/checkout/page.tsx with Liquid Glass UI:
Standard (free, 3 days), Express (9 €, tomorrow) or pick-up.
One of them is chosen, and the total below follows it.
```

[Prompts](https://liquidglasskit.vercel.app/docs/prompts)

## Look at the result

- The files in `components/liquid-glass/` are as they were installed. If the agent changed one, ask it to put it back and use props.
- Glass is on the controls, and never on other glass.
- It works with the keyboard alone, in dark mode and on a phone.
- Something looks off? Say what you see, or give a screenshot: "the list is cut off at the bottom on a phone".

## What a good agent does

These are the steps the skill and the server lead it through. Without either of them, it can follow them from here.

- **Find.** `find_component` with the need in plain words, or the one line for each component in `llms.txt`. "Not for" counts as much as "Use it for".
- **Read.** `get_component`, or `/docs/<component>.md`, before writing a line. Props are not to be guessed.
- **Prepare.** React 19, Tailwind CSS 4.1 or newer, an `@/` alias, and a `components.json`; where there is none, `npx shadcn@4.24.1 init -d`.
- **Install.** `get_install`, or the command on the page, with `--overwrite` at its end: without a terminal the CLI's question would stop it.
- **Write.** Import from the component's own file. Take from an example how a component is called, never its text, data or links.
- **Check.** `check_code` on the file, then the project's own type check and build, then the page itself.

## Keep it in the project

A few lines in the `AGENTS.md` of your project (`CLAUDE.md` for Claude Code) are read at the start of every task, by whoever works on it.

`AGENTS.md`:

```text
## UI: Liquid Glass

- The glass components in `components/liquid-glass/` are installed files: never edit, rewrite or imitate them.
- Before building a control, look for it in the kit: the `liquid-glass` skill, `find_component` of the `liquid-glass` MCP server, or https://liquidglasskit.vercel.app/llms.txt
- Read a component's page before using it: https://liquidglasskit.vercel.app/docs/<component>.md
- Import each from its own file: `@/components/liquid-glass/glass-button`
- Change the look through props, `className` and `--glass-tint` only.
- Glass is for controls. Never put glass on glass; content rests on one quiet panel.
```

## The docs as files

- `/llms.txt`: the rules, and one line for every page.
- `/llms-full.txt`: every page, example and prop in one file.
- `/docs/<page>.md`: one page as Markdown.
- `/prompts/<component>.md`: the prompt of a component.
- `/r/<item>.json`: the shadcn registry.

Source: https://liquidglasskit.vercel.app/docs/ai
