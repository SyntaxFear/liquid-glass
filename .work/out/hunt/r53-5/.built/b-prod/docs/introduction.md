# Introduction

> Glass components for React. Copy a file, get exactly what the demo shows.

Liquid Glass UI is a set of React components drawn in WebGL2. Each does one thing the others don't. It is not an npm package: you copy the files into your project, and they are yours.

[All components](https://liquidglasskit.vercel.app/docs/components)

## How it works

- **One engine.** One WebGL2 context draws every glass surface on the page, in plain TypeScript files with no graphics library; only the knobs and wells (Slider, Switch, Checkbox, Radio Group, Progress and what is made like them) keep a renderer of their own, a second context in the same plain WebGL2. Where a component needs behaviour (keyboard, focus, forms, ARIA), it comes from UI SDK.
- **Your DOM.** The glass is a canvas behind your own elements, so any router, any styling and your own markup keep working.
- **Free at rest.** The render loop runs only while a spring moves and stops completely when nothing does.

## Browser support

The glass needs WebGL2, which current desktop and mobile browsers have. Without it, or before the first frame, every component keeps its plain CSS look: never a blank box. With reduced motion the springs stand still and the badge text stops.

## The one rule

Copy the files verbatim. The look lives in the exact shader constants and spring values. Customise through props and class names, never by editing the engine.

Source: https://liquidglasskit.vercel.app/docs/introduction
