// phân quyền tab
const str = localStorage.getItem("userDetails");
if (str) {
  const obj = JSON.parse(str);
  if (obj.userName === "cct_pth.thutruong" || obj.userName === "cct_pth.troly") {
    const tabs = document.querySelectorAll('.ant-tabs-tab');
    const lastTab = tabs[tabs.length - 8];
    tabs.forEach((t, i) => t.style.display = i === tabs.length - 8 ? "" : "none");
    lastTab.click(); // ← Đây là chìa khóa!
  } else if (obj.userName === "cct_ptc.thutruong" || obj.userName === "cct_ptc.troly") {
    const tabs = document.querySelectorAll('.ant-tabs-tab');
    const lastTab = tabs[tabs.length - 7];
    tabs.forEach((t, i) => t.style.display = i === tabs.length - 7 ? "" : "none");
    lastTab.click(); // ← Đây là chìa khóa!
  } else if (obj.userName === "cct_pcb.thutruong" || obj.userName === "cct_pcb.troly") {
    const tabs = document.querySelectorAll('.ant-tabs-tab');
    const lastTab = tabs[tabs.length - 6];
    tabs.forEach((t, i) => t.style.display = i === tabs.length - 6 ? "" : "none");
    lastTab.click(); // ← Đây là chìa khóa!
  } else if (obj.userName === "cct_pbvan.thutruong" || obj.userName === "cct_pbvan.troly") {
    const tabs = document.querySelectorAll('.ant-tabs-tab');
    const lastTab = tabs[tabs.length - 5];
    tabs.forEach((t, i) => t.style.display = i === tabs.length - 5 ? "" : "none");
    lastTab.click(); // ← Đây là chìa khóa!
  } else if (obj.userName === "cct_pdv.thutruong" || obj.userName === "cct_pdv.troly") {
    const tabs = document.querySelectorAll('.ant-tabs-tab');
    const lastTab = tabs[tabs.length - 4];
    tabs.forEach((t, i) => t.style.display = i === tabs.length - 4 ? "" : "none");
    lastTab.click(); // ← Đây là chìa khóa!
  } else if (obj.userName === "cct_pcs.thutruong" || obj.userName === "cct_pcs.troly") {
    const tabs = document.querySelectorAll('.ant-tabs-tab');
    const lastTab = tabs[tabs.length - 3];
    tabs.forEach((t, i) => t.style.display = i === tabs.length - 3 ? "" : "none");
    lastTab.click(); // ← Đây là chìa khóa!
  }
  else if (obj.userName === "cct_pctqc.thutruong" || obj.userName === "cct_pctqc.troly") {
    const tabs = document.querySelectorAll('.ant-tabs-tab');
    const lastTab = tabs[tabs.length - 2];
    tabs.forEach((t, i) => t.style.display = i === tabs.length - 2 ? "" : "none");
    lastTab.click(); // ← Đây là chìa khóa!
  }
  else if (obj.userName === "cct_pkhth.thutruong" || obj.userName === "cct_pkhth.troly") {
    const tabs = document.querySelectorAll('.ant-tabs-tab');
    const lastTab = tabs[tabs.length - 1];
    tabs.forEach((t, i) => t.style.display = i === tabs.length - 1 ? "" : "none");
    lastTab.click(); // ← Đây là chìa khóa!
  }
} 