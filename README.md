<p align="center">
  <a href="https://abolkog.github.io/intercepto/" target="_blank" rel="noreferrer noopener">
    <img alt="Intercepto Logo" src="./src/assets/Intercepto.png" width="25%" />
  </a>
</p>

<p align="center"><strong>Mock any API response without touching a line of backend code.</strong></p>

<p align="center">
  Free, open source, and 100% local. Built by a developer, for developers.
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/intercepto/mdgonajbjgpgemlcocmkdjegoplalbfo"><img alt="Chrome Web Store" src="https://img.shields.io/chrome-web-store/v/mdgonajbjgpgemlcocmkdjegoplalbfo" /></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/github/license/abolkog/intercepto" /></a>
</p>

Intercepto is a Chrome extension for mocking API calls in the browser. It matches
requests by URL and HTTP method, then returns the status code, headers, body, and
delay you define, straight from extension rules.

<p align="center">
  <a href="https://chromewebstore.google.com/detail/intercepto/mdgonajbjgpgemlcocmkdjegoplalbfo"><strong>Get the Extension</strong></a> ·
  <a href="https://abolkog.github.io/intercepto/"><strong>Home Page</strong></a> ·
  <a href="https://github.com/abolkog/intercepto/issues/new/choose"><strong>Report a Bug</strong></a>
</p>

<p align="center">
  <img alt="Intercepto" src="./assets/demo.gif" />
</p>

## Quick start

1. Install Intercepto from the [Chrome Web Store](https://chromewebstore.google.com/detail/intercepto/mdgonajbjgpgemlcocmkdjegoplalbfo).
2. Create a rule, or hit **Record** and create one from a real request.
3. Toggle the rule on and reload your page.

## Features

| Feature                          | What it does                                                                                            |
| -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 🎥 Record & Create from Requests | Capture real traffic and turn any response into a rule, with URL, method, status, and body prefilled    |
| 🎯 Rule-Based Matching           | Match requests by URL substring and HTTP method                                                         |
| 🧾 Custom Responses              | Return any status code (200, 404, 500…) with a JSON body, so you can test success and error states      |
| 🧩 Custom Headers                | Set response headers on any mock (Content-Type, Cache-Control, pagination headers, and more)            |
| ⏱️ Response Delay                | Delay any mocked response to test loading states, spinners, and timeouts                                |
| 🗂️ Rule Groups / Scenarios       | Organize rules into named groups and toggle a whole state (e.g. "logged out", "payment failed") at once |
| 📋 Duplicate Rules               | Clone a rule in one click and tweak it, e.g. the same endpoint with a 200 and then a 500                |
| 🔁 Import & Export               | Export rules as a file so teammates can import them and reproduce the exact mock state                  |
| 🌐 Fetch & XHR Support           | Works with page requests made through fetch and XMLHttpRequest                                          |

## Why developers pick Intercepto

- 🎯 **Capture, Don't Guess:** Build mocks from requests your app actually made, so the payload shape matches the real API instead of drifting from it.
- 🧪 **Test the Unhappy Paths:** Simulate slow responses, error codes, and custom headers on demand, without waiting for your backend to fail.
- 🤝 **Easy to Share:** Export your rules and hand QA or a teammate the exact state you're testing against.
- 🔒 **Everything Stays Local:** No accounts, no cloud sync, no tracking. Your rules live in your browser and nothing leaves it.
- 🆓 **Free & Open Source:** MIT licensed, no tiers, no limits, no paywalls. Read the code, fork it, or send a PR.

## Privacy & permissions

Intercepto needs access to page requests so it can match them and return your mocked
responses. Rules are stored in your browser's local extension storage. Nothing is
sent to any server, and there are no accounts or analytics. Don't take our word for
it: the whole extension is in this repo.

## Contributing

Want to run Intercepto locally, submit a PR, or understand the release process?
See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
