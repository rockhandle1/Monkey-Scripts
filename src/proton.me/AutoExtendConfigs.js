// ==UserScript==
// @name        Auto extend configs
// @namespace   Violentmonkey Scripts
// @icon        data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDE2IDE2Ij4KICAgIDxwYXRoCiAgICAgICAgZmlsbD0idXJsKCNhKSIKICAgICAgICBkPSJNMi44NzUgMTEuMzM4djMuNjRINS40M3YtMy40ODJhMS4yNzggMS4yNzggMCAwIDEgMS4yNzctMS4yNzdoMi42MmE0LjYwOSA0LjYwOSAwIDAgMCAwLTkuMjE5SDIuODc1djQuNTVINS40M1YzLjQwNWgzLjcyNGEyLjE4IDIuMTggMCAwIDEgMCA0LjM2SDYuNDQ2YTMuNTcgMy41NyAwIDAgMC0zLjU3MSAzLjU3M1oiCiAgICAvPgogICAgPHBhdGgKICAgICAgICBmaWxsPSJ1cmwoI2IpIgogICAgICAgIGQ9Ik02LjcwNyAxMC4yMThhMy44MzEgMy44MzEgMCAwIDAtMy44MzIgMy44MzJ2LjkyOEg1LjQzdi0zLjQ4MmExLjI3NyAxLjI3NyAwIDAgMSAxLjI3Ny0xLjI3OFoiCiAgICAvPgogICAgPGRlZnM+CiAgICAgICAgPHJhZGlhbEdyYWRpZW50CiAgICAgICAgICAgIGlkPSJhIgogICAgICAgICAgICBjeD0iMCIKICAgICAgICAgICAgY3k9IjAiCiAgICAgICAgICAgIHI9IjEiCiAgICAgICAgICAgIGdyYWRpZW50VHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTMuOTc1IC0uOTQpIHNjYWxlKDE0LjA2OSkiCiAgICAgICAgICAgIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIgogICAgICAgID4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI0E5OTVGRiIgLz4KICAgICAgICAgICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNjY1MkY1IiAvPgogICAgICAgIDwvcmFkaWFsR3JhZGllbnQ+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iNC43OTEiIHgyPSI0Ljc5MSIgeTE9IjE0LjI5IiB5Mj0iOC45NDEiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzZENEJGRCIgLz4KICAgICAgICAgICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMUMwNTU0IiAvPgogICAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+Cjwvc3ZnPgo=
// @version     1.0.0
//
// @match       https://account.proton.me/u/*/vpn/WireGuard*
// @match       https://account.proton.me/u/*/vpn/OpenVPN*
// @grant       none
//
// @author      -
// @description
// ==/UserScript==
document.addEventListener("keydown", (event) => {
  if (event.code !== "Numpad0" || event.repeat) return;

  const buttons = document.querySelectorAll(
    ".button.button-medium.button-outline-weak"
  );

  buttons.forEach((button, index) => {
    setTimeout(() => button.click(), index * 500);
  });
});