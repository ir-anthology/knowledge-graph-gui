export function renderNav(containerId = "app-nav") {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <nav class="w-full bg-gradient-to-b from-[#f8f9fa] to-[#e9ecef] shadow-sm py-0 mb-3 md:mb-4 xl:mb-5">
      <div id="navbar-container" class="container-fluid box-border w-full m-0 px-[15px] py-[15px] h-[70px] flex items-center justify-between flex-nowrap font-sans text-base font-normal leading-6 text-[#212529] text-left">
        <a class="inline-flex items-center h-10 text-[1.25rem] font-normal whitespace-nowrap text-black/90" href="/anthology/">
          <span class="inline md:inline">
            <span style="color:#951515"><b>IR</b></span> Anthology
          </span>
        </a>
      </div>
    </nav>
  `;
}
