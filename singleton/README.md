# Singleton Pattern — Vanilla JavaScript Example

This repository demonstrates a simple implementation of the **Singleton Design Pattern** in plain JavaScript, based on the example from [patterns.dev](https://www.patterns.dev/vanilla/singleton-pattern/).

## 📌 What is the Singleton Pattern?

The Singleton pattern ensures that **only one instance** of a class (or object) is created and provides a **global point of access** to it. It is useful when you want a shared resource or state that must be consistent throughout your application.

In this project, the singleton is used to keep a counter that is shared across modules — both `redButton.js` and `blueButton.js` import and modify the **same instance**.

---

## 📁 Example Structure

singleton/
├── index.html
├── index.js
├── counter.js // creates and exports the singleton counter
├── redButton.js
├── blueButton.js
└── README.md

## ❗ Why Singleton Is Often Considered a Bad Practice

Although Singleton sounds useful, it has several trade-offs and is frequently labeled an anti-pattern, especially in JavaScript:

❌ It Acts Like Global State

Singletons introduce a global state into your app. Any module can change that shared data — which can lead to bugs that are hard to predict or track down. This is very similar to having a global variable, just wrapped in a class.

❌ Hidden Dependencies

Modules that rely on a singleton often have implicit dependencies. It’s not apparent from the API what a module relies on internally, making maintenance harder.

❌ Harder to Test

Because there’s just one shared instance, tests can interfere with each other unless the singleton is explicitly reset between tests — which adds complexity.

❌ Tight Coupling

Code that uses a singleton becomes tightly coupled to that specific instance, making it harder to replace or refactor later

## ✅ When Singleton Pattern Can Be Useful

Despite the drawbacks, there are useful scenarios for singletons:

✔ Shared Infrastructure Resources
Logging services
Configuration or environment settings
Database connection pools
Caches
