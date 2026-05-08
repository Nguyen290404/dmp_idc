const observer = new MutationObserver(() => {
  const valueEl = document.querySelector(
    ".grid-content .dragdroppable-row:nth-child(1) .dashboard-markdown > .resizable-container",
  );

  const yearEl = document.querySelector('[class*="singleValue"]');
  const year = yearEl?.textContent?.trim();

  if (!valueEl || !year) return;

  console.log("Year:", year);

  if (year === "2025") {
    valueEl.style.removeProperty("display");
  } else {
    valueEl.style.setProperty("display", "none", "important");
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});


const retry = setInterval(() => {
  const titleElement = document.querySelector(".sso-sidebar.sso-open");
  console.log(titleElement)
  if (!titleElement) {
    const resizableElement = document.querySelector(".chart_pivot_table > #resizable");
  console.log(resizableElement)
    if (resizableElement) {
      resizableElement.style.setProperty("width", "calc(100vw - 130px)", "important");
    }
    clearInterval(retry);
  }else{
  const resizableElement1 = document.querySelector(".chart_pivot_table > #resizable");
  console.log(resizableElement1)
  resizableElement1.style.setProperty("width", "calc(100vw - 325px)", "important");

  }
}, 200);
