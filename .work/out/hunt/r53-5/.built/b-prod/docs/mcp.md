# MCP server

> The docs, the installs and a check of the code, as tools for your agent.

It runs on your computer, started by your agent, with the whole of the docs inside: no account, no key, and nothing of yours is sent anywhere. It never reads your project; it sees the text your agent hands it and nothing else.

## Connect it

How each agent takes it is on the page For AI agents. What all of them start is this command (Node.js 20 or newer):

```bash
npx -y https://liquidglasskit.vercel.app/mcp.tgz
```

[For AI agents](https://liquidglasskit.vercel.app/docs/ai)

## Tools

- `find_component`: Finds the component for a need said in plain words, and says what each one is not for.
- `list_components`: Every component by kind, one line each.
- `get_component`: One component whole: when to use it, how it is called, examples, every prop, accessibility.
- `get_install`: The exact commands that install one or several components.
- `get_guide`: The rules of the kit, how a project is set up, and how a whole screen is built.
- `check_code`: Reads code that uses the kit and names wrong imports, what is not installed yet and the usual mistakes.

It also brings two prompts, `add_component` and `build_screen`, which many agents show as commands, and every page of the docs as a resource, `liquid-glass://docs/<page>`.

## Try it

```text
Use the liquid-glass tools: what would you take for a list of files people can put in order by hand?
```

## When it does not start

- Run the command above in a terminal. If it says it is waiting for an agent, the server is fine and the settings of the agent are not: look at the file's place and name.
- `npx` not found: the agent was started without Node.js in its path. Start it from a terminal, or give the full path of `npx`.
- On Windows some agents cannot start `npx` by itself: use `cmd` as the command, with `/c` and `npx` before the rest.

## Update it

It keeps itself new: as it starts it asks this site which version is out, and when there is a newer one your agent has it from the next start on. A server connected before 4.30.9 does not do this yet: delete the folder `_npx` in npm's cache once (`npm config get cache` says where that is). `get_guide` says which version is running.

Source: https://liquidglasskit.vercel.app/docs/mcp
