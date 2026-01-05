jsEchartScriptFunc = function (queryData, echarts) {
  // Khai báo 4 chỉ tiêu theo ind_code, name, màu
  const IND_CONFIG = [
    { ind_code: "BDTB_TN", name: "Tiếp nhận", color: "#AA5A25" },
    { ind_code: "BDTB_CP", name: "Cấp phát", color: "#B9000E" },
    { ind_code: "BDTB_TH", name: "Thu hồi", color: "#6E6E6E" },
    { ind_code: "BDTB_ATTT-ANM", name: "Kiểm tra ATTT ANM", color: "#0F766E" },
  ];

  // Lấy dữ liệu từ queryData
  const data = Array.isArray(queryData?.data) ? queryData.data : [];

  // Lấy số liệu tổng = so_lieu_cap_3 + so_lieu_cap_4 + so_lieu_cap_5
  const blocks = IND_CONFIG.map((cfg) => {
    const item = data.find((d) => d.ind_code === cfg.ind_code) || {};
    const th =
      // Number(item.luy_ke_cap_3 || 0) +
      // Number(item.luy_ke_cap_4 || 0) +
      // Number(item.luy_ke_cap_5 || 0);
      Number(item.so_lieu_cap_3 || 0) +
      Number(item.so_lieu_cap_4 || 0) +
      Number(item.so_lieu_cap_5 || 0);
    return {
      ...cfg,
      th,
    };
  });

  // Tính tổng từ 4 số th
  const total = blocks.reduce((sum, b) => sum + b.th, 0);

  // Layout
  const layout = {
    totalY: 18,
    lineY: 17,
    groupY: 30,
    spacing: 20,
    firstBlockX: 8,
  };

  // Đóng gói toàn bộ cấu hình hiển thị vào option
  const option = {
    backgroundColor: "#fff",
    graphic: [
      {
        type: "text",
        left: "center",
        top: "1%",
        style: {
          text: "(Dữ liệu tổng hợp từ các đơn vị)",
          font: "italic 18px Hanken Grotesk",
          fill: "#555",
          textAlign: "center",
        },
      },
      // {
      //   type: "text",
      //   left: "center",
      //   top: `${layout.totalY}%`,
      //   style: {
      //     text: total.toLocaleString(),
      //     font: "bold 45px Hanken Grotesk",
      //     fill: "#124824",
      //     textAlign: "center",
      //   },
      // },
      {
        type: "line",
        left: "center",
        top: `${layout.lineY}%`,
        shape: { x1: -420, y1: 0, x2: 420, y2: 0 },
        style: {
          stroke: "#E0E0E0",
          lineWidth: 1.8,
          opacity: 0.9,
        },
      },
      ...blocks.map((b, i) => {
        const leftPos = layout.firstBlockX + i * layout.spacing;
        const percent = total > 0 ? ((b.th / total) * 100).toFixed(1) : "0";
        return {
          type: "group",
          left: `${leftPos}%`,
          top: `${layout.groupY}%`,
          bounding: "all",
          origin: [0, 0],
          cursor: "pointer",         // để hiện tay khi hover
          silent: false,             // ép graphic phát event
          onclick: () => {           // click từng nhóm sẽ chạy ở đây
            console.log("click block", i, b.ind_code);
        
            const orgName = data[0].org_name;
            const tuan = data[0].tuan;
            const org_id = data[0].org_id;
        
            if (orgName === "Quân khu 7") {
              openCustomIframe(url + `&tuan=${tuan}` + "&org_type=340");
            } else {
              openCustomIframe(url + `&tuan=${tuan}` + "&parent_id=" + encodeURIComponent(org_id));
            }
          },
          children: [
            {
              type: "text",
              x: 0,
              y: 0,
              style: {
                text: b.name,
                font: "18px Hanken Grotesk",
                fill: "#000",
                textAlign: "center",
              },
              position: ["center", "center"],
            },
            {
              type: "text",
              x: 0,
              y: 40,
              style: {
                text: b.th.toLocaleString(),
                font: "bold 55px Hanken Grotesk",
                fill: b.color,
                textAlign: "center",
              },
              position: ["center", "center"],
            },
            {
              type: "text",
              x: 0,
              y: 90,
              style: {
                text: `${percent}%`,
                font: "italic 18px Hanken Grotesk",
                fill: b.color,
                textAlign: "center",
              },
              position: ["center", "center"],
            },
          ],
        };
      }),
    ],
  };
  
  function openCustomIframe(url) {
  let fixedDiv = document.createElement('div');
  const topWindow = window.top;
  const topDocument = topWindow.document;
  if (!topDocument.getElementById("fixedCommuneModalLvl1")) {
    fixedDiv.id = 'fixedCommuneModalLvl1';
    fixedDiv.style.position = 'fixed';
    fixedDiv.style.top = '0';
    fixedDiv.style.left = '0';
    fixedDiv.style.width = '100vw';
    fixedDiv.style.height = '100vh';
    fixedDiv.style.backgroundColor = 'rgba(0, 0, 0, 0.2)';
    fixedDiv.style.zIndex = '99997';
    document.body.style.overflow = 'hidden';
    let childDiv = document.createElement('div');
    childDiv.style.width = '80vw';
    childDiv.style.height = '96vh';
    childDiv.style.margin = '2vh auto';
    childDiv.style.backgroundColor = '#f2f3f5';
    childDiv.style.padding = '8px';
    childDiv.style.borderRadius = '8px';
    childDiv.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
    childDiv.style.overflow = 'hidden';
    childDiv.style.position = 'relative';
    childDiv.style.zIndex = '99999';
    fixedDiv.appendChild(childDiv);
    let closeButton = document.createElement('button');
    closeButton.textContent = "✖";
    closeButton.style = 'position: absolute; top: 8px; right: 12px; z-index: 99999; color: #DA251D; border: none; background-color: transparent; font-size:20px';
    closeButton.onclick = () => {
      topDocument.getElementById("fixedCommuneModalLvl1").remove();
      document.body.removeAttribute("style")
    };
    childDiv.appendChild(closeButton);
    let container = document.createElement('div');
    container.style.width = '100%';
    container.style.height = '100%';
    container.style.overflow = 'auto';
    let iframe = document.createElement('iframe');
    iframe.src = url;
    iframe.style.width = '100%';
    iframe.style.height = 'calc(100% - 12px)';
    iframe.style.maxHeight = 'calc(100% - 12px)';
    iframe.style.minHeight = 'calc(100% - 12px)';
    container.appendChild(iframe);
    childDiv.appendChild(container);
    topDocument.body.appendChild(fixedDiv);
  }
}
  
  let url = `https://qk7.vietteldmp.vn/datastudio_system/superset/dashboard/399/?&standalone=true&disable_header=true&tuan=${queryData.data[0].tuan}`;
  
  let func = function() {
    let myDom = document.querySelector('#chart-id-' + formData.sliceId + ' > div');
    console.log('ahamove', myDom);
    if (myDom) {
      let myChart = echarts.getInstanceByDom(myDom);
      console.log('ahamove1');
      myChart.off('click');
      myChart.on('click', params => {
        console.log('ahamove2');
        const orgName = queryData.data[0].org_name;
        const tuan = queryData.data[0].tuan;
        const org_id = queryData.data[0].org_id;
  
        // Nếu org_name = 'Quân khu 7' thì KHÔNG cộng org_name vào URL
        if (orgName === 'Quân khu 7') {
          openCustomIframe(url + `&tuan=${tuan}` + '&org_type=340');
          console.log(url + `&tuan=${tuan}`, 'url');
        } else {
          openCustomIframe(url + `&tuan=${tuan}` + '&parent_id=' + encodeURIComponent(org_id));
          console.log(url + `&tuan=${tuan}` + '&parent_id=' + encodeURIComponent(org_id), 'url + parent, org');
        }
      });
    } else {
      setTimeout(func, 500);
    }
  };

//   func();
  
  return option;
};
