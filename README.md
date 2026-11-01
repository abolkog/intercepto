<p align="center">
  <a href="https://abolkog.github.io/intercepto/index.html" target="_blank" rel="noreferrer noopener">
    <picture>
      <img
        alt="Intercepto Logo"
        src="./src/assets/Intercepto.png"
        width="30%"
      />
    </picture>
  </a>
</p>

<p align="center"><strong>Mock any API response without touching a line of backend code.</strong></p>

Intercepto is a Chrome extension for mocking API calls in the browser. It matches
requests by URL and HTTP method, then returns custom status codes and response
bodies directly from extension rules.

<p align="center">
  <a href="https://chromewebstore.google.com/detail/intercepto/mdgonajbjgpgemlcocmkdjegoplalbfo"><strong>Get The Extension</strong></a> ·
  <a href="https://abolkog.github.io/intercepto/"><strong>Home Page</strong></a> ·
  <a href="https://github.com/abolkog/intercepto/issues/new/choose"><strong>Report a bug</strong></a>
</p>

<p align="center">
    <picture>
      <img
        alt="Intercepto"
        src="./assets/ui-sample.png" />
    </picture>
</p>

## Quick start

1. Install Intercepto from the <a href="https://chromewebstore.google.com/detail/intercepto/mdgonajbjgpgemlcocmkdjegoplalbfo" target="_blank" rel="noreferrer noopener">Chrome Web Store</a> .
2. Create a rule, or hit **Record** and create one from a real request.
3. Toggle the rule on and reload your page.

## Features

| Feature                          | What it does                                                                                            |
| -------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 🎯 Rule-Based Matching           | Match requests by URL pattern and HTTP method                                                           |
| 🧾 Custom Responses              | Return any status code (200, 404, 500…) with JSON bodies, so you can test success and error states      |
| 🎥 Record & Create from Requests | Capture real traffic and turn any response into a rule — prefilled URL, method, status, and body        |
| 🗂️ Rule Groups / Scenarios       | Organize rules into named groups and toggle a whole state (e.g. "logged out", "payment failed") at once |
| ⏱️ Response Delay                | Add a delay to any mocked response to test loading states, spinners, and timeouts                       |
| 📋 Duplicate Rules               | Clone a rule in one click and tweak it, e.g. the same endpoint with a 200 and then a 500                |
| 🧩 Custom Headers                | Set response headers on your mocks (add once shipped)                                                   |
| 🔁 Import & Export               | Export rules as a file so teammates can import them and reproduce the exact mock state                  |
| 🌐 Fetch & XHR Support           | Works with page requests made through fetch and XMLHttpRequest                                          |
| 🖥️ Popup & Options UI            | Manage all your rules from a simple, dedicated UI                                                       |

## Why developers pick Intercepto

- 🎯 **Capture, Don't Guess:** Build mocks from requests your app actually made, so the payload shape matches the real API instead of drifting from it.
- 🧪 **Test the Unhappy Paths:** Simulate slow responses and server errors on demand, without waiting for your backend to fail.
- 🤝 **Easy to Share:** Export your rules and hand QA or a teammate the exact state you're testing against.
- 🔒 **Everything Stays Local:** No accounts, no cloud sync. Your rules live in your browser.
- ⚡ **Lightweight & Fast:** No servers to run, no proxies to configure. Just create a rule and go.
- 🆓 **Free & Open Source:** No tiers, no limits, no paywalls. Ever.

## Contributing

Want to run Intercepto locally, submit a PR, or understand the release process?
See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
