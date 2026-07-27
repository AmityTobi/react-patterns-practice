# React Patterns Playground

A hands-on exploration of common React design patterns and best practices, built while following along with Maximilian Schwarzmüller's _React - The Complete Guide_ course.

## Patterns Covered

- **Debouncing** — delaying state updates until user input settles, to avoid excessive re-renders or API calls
- **Render Props** — components that accept a function as a prop (or as `children`) to control what gets rendered, instead of hardcoding markup
- **Compound Components** — components that work together as a set (e.g. `Accordion` + `Accordion.Item`), sharing implicit state via Context
- **Context for Cross-Component State** — sharing state across a component tree without prop drilling, including a pattern for guarding against components being used outside their required provider

## Tech Stack

- React
- TypeScript

## About This Repo

This repo follows the patterns and best practices module from the course, implemented and typed by hand rather than just copy-pasted, to make sure the _why_ behind each pattern actually sticks — not just the _how_.

## Getting Started

```bash
npm install
npm run dev
```

## Credit

Course: [React - The Complete Guide (incl. Next.js, Redux)](https://www.udemy.com/course/react-the-complete-guide-incl-redux/) by Maximilian Schwarzmüller
