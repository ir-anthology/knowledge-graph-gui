export function renderFooter(containerId = "app-footer") {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <footer class="bg-gradient-light py-2 py-xl-3 mt-3 mt-md-4 mt-xl-5">
      <div class="container-fluid">
        <p class="text-muted small col-12 px-0 px-sm-3 footer-content">
          <span class="footer-left">
            <a style="color:#6c757d" href="/anthology/info/credits/">Credits</a>&nbsp;&nbsp;•&nbsp;&nbsp;<a style="color:#6c757d" href="https://github.com/ir-anthology/ir-anthology/blob/master/CONTRIBUTE.md">Contribute</a>
          </span>
          <span class="footer-right">
            ©2023 <a style="color:#6c757d" href="https://webis.de/">Webis Group</a>&nbsp;&nbsp;•&nbsp;&nbsp;<a href="https://github.com/ir-anthology/ir-anthology"><svg width="16" height="16" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10 1C5.03 1 1 5.03 1 10c0 3.98 2.58 7.35 6.16 8.54C7.61 18.62 7.77 18.34 7.77 18.11 7.77 17.9 7.76 17.33 7.76 16.58 5.26 17.12 4.73 15.37 4.73 15.37c-.41-1.04-1-1.32-1-1.32C2.91 13.5 3.79 13.5 3.79 13.5 4.69 13.56 5.17 14.43 5.17 14.43c.8 1.37 2.11.98 2.62.75C7.87 14.6 8.1 14.2 8.36 13.98c-2-.23-4.1-1-4.1-4.45C4.26 8.55 4.61 7.74 5.19 7.11 5.1 6.88 4.79 5.97 5.28 4.73c0 0 .76-.24 2.47.92C8.47 5.45 9.24 5.35 10 5.35S11.53 5.45 12.25 5.65c1.72-1.17 2.47-.92 2.47-.92C15.21 5.97 14.9 6.88 14.81 7.11c.58.63.92 1.43.92 2.42.0 3.46-2.1 4.22-4.11 4.44C11.94 14.25 12.23 14.8 12.23 15.64 12.23 16.84 12.22 17.81 12.22 18.11 12.22 18.35 12.38 18.63 12.84 18.54 16.42 17.35 19 13.98 19 10c0-4.97-4.03-9-9-9z" fill="#6c757d"></path></svg>
            </a>&nbsp;<a href="https://twitter.com/IRanthology"><svg width="18" height="18" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M19 4.74C18.339 5.029 17.626 5.229 16.881 5.32 17.644 4.86 18.227 4.139 18.503 3.28 17.79 3.7 17.001 4.009 16.159 4.17 15.485 3.45 14.526 3 13.464 3 11.423 3 9.771 4.66 9.771 6.7 9.771 6.99 9.804 7.269 9.868 7.539c-3.073-.159-5.792-1.62-7.614-3.86C1.936 4.219 1.754 4.86 1.754 5.539c0 1.281.651 2.411 1.643 3.071C2.79 8.589 2.22 8.429 1.723 8.149V8.189c0 1.789 1.274 3.289 2.963 3.631C4.376 11.899 4.049 11.939 3.713 11.939 3.475 11.939 3.245 11.919 3.018 11.88c.472 1.469 1.834 2.539 3.451 2.569-1.264.98-2.857 1.57-4.587 1.57C1.583 16.019 1.29 16.009 1 15.969c1.635 1.05 3.576 1.66 5.662 1.66 6.792.0 10.508-5.629 10.508-10.5C17.17 6.969 17.166 6.809 17.157 6.649 17.879 6.129 18.504 5.478 19 4.74" fill="#6c757d"></path></svg>
            </a>&nbsp;&nbsp;•&nbsp;&nbsp;<a style="color:#6c757d" href="https://webis.de/people.html">Contact</a>&nbsp;&nbsp;•&nbsp;&nbsp;<a style="color:#6c757d" href="https://webis.de/impressum.html">Impressum / Terms / Privacy</a>
          </span>
        </p>
      </div>
    </footer>
    `;
}
