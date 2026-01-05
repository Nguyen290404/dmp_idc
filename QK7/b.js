jsEchartScriptFunc = function (queryData, option, echarts, actions) {
  const data = queryData.data;

  // ============================
  // TRUY XUẤT DỮ LIỆU TỪ BÁO CÁO
  // ============================
  const tongRecord = data.find(item => item.chi_tieu === "Tổng số") || {};
  const cap3Record = data.find(item => item.chi_tieu === "Cấp 3") || {};
  const cap4Record = data.find(item => item.chi_tieu === "Cấp 4") || {};
  const cap5Record = data.find(item => item.chi_tieu === "Cấp 5") || {};

  const mayTong = Number(tongRecord.tong_tb) || 0;
  const mayCap3 = Number(cap3Record.tong_tb) || 0;
  const mayCap4 = Number(cap4Record.tong_tb) || 0;
  const mayCap5 = Number(cap5Record.tong_tb) || 0;

  const tiep_nhanTong = Number(tongRecord.tiep_nhan) || 0;
  const tiep_nhanCap3 = Number(cap3Record.tiep_nhan) || 0;
  const tiep_nhanCap4 = Number(cap4Record.tiep_nhan) || 0;
  const tiep_nhanCap5 = Number(cap5Record.tiep_nhan) || 0;

  const cap_phatTong = Number(tongRecord.cap_phat) || 0;
  const cap_phatCap3 = Number(cap3Record.cap_phat) || 0;
  const cap_phatCap4 = Number(cap4Record.cap_phat) || 0;
  const cap_phatCap5 = Number(cap5Record.cap_phat) || 0;

  const thu_hoiTong = Number(tongRecord.thu_hoi) || 0;
  const thu_hoiCap3 = Number(cap3Record.thu_hoi) || 0;
  const thu_hoiCap4 = Number(cap4Record.thu_hoi) || 0;
  const thu_hoiCap5 = Number(cap5Record.thu_hoi) || 0;

  const attt_anmTong = Number(tongRecord.attt_anm) || 0;
  const attt_anmCap3 = Number(cap3Record.attt_anm) || 0;
  const attt_anmCap4 = Number(cap4Record.attt_anm) || 0;
  const attt_anmCap5 = Number(cap5Record.attt_anm) || 0;

  // ============================
  // TÍNH TOÁN TỶ LỆ
  // ============================

  const groups = [
   {
      cap: "Cấp 3",
      value: mayCap3,
      color: "#166534",
      pct: mayTong !== 0 ? ((mayCap3 / mayTong) * 100).toFixed(0) : 0,
      tiep_nhan: tiep_nhanCap3,
      cap_phat: cap_phatCap3,
      thu_hoi: thu_hoiCap3,
      attt_anm: attt_anmCap3,
    },
    {
      cap: "Cấp 4",
      value: mayCap4,
      color: "#b91c1c",
      pct: mayTong !== 0 ? ((mayCap4 / mayTong) * 100).toFixed(0) : 0,
      tiep_nhan: tiep_nhanCap4,
      cap_phat: cap_phatCap4,
      thu_hoi: thu_hoiCap4,
      attt_anm: attt_anmCap4,
    },
    {
      cap: "Cấp 5",
      value: mayCap5,
      color: "#d97706",
      pct: mayTong !== 0 ? ((mayCap5 / mayTong) * 100).toFixed(0) : 0,
      tiep_nhan: tiep_nhanCap5,
      cap_phat: cap_phatCap5,
      thu_hoi: thu_hoiCap5,
      attt_anm: attt_anmCap5,
    }
  ];

  // ============================
  // CẤU HÌNH LAYOUT
  // ============================
  const layout = {
    titleY: 8,
    subtitleY: 1,
    totalY: 17,
    lineY: 11,
    groupY: 18,
    spacing: 33,
    firstBlockX: 10
  };

  // ============================
  // TẠO ĐỒ HỌA
  // ============================
  const graphics = [];

  // --- Tiêu đề ---
  // graphics.push({
  //   type: "text",
  //   left: "center",
  //   top: `${layout.titleY}%`,
  //   style: {
  //     text: "Tổng số máy Internet",
  //     font: "bold 24px Hanken Grotesk",
  //     fill: "#000",
  //     textAlign: "center"
  //   }
  // });

  // --- Phụ đề ---
  graphics.push({
    type: "text",
    left: "center",
    top: `${layout.subtitleY}%`,
    style: {
      text: "(Thống kê báo cáo từ đơn vị)",
      font: "italic 18px Hanken Grotesk",
      fill: "#555",
      textAlign: "center"
    }
  });

  // --- Tổng số máy ---
  // graphics.push({
  //   type: "text",
  //   left: "center",
  //   top: `${layout.totalY}%`,
  //   style: {
  //     text: `{base|${mayTong}} {unit|L/T.bị}`,
  //     font: "bold 70px Hanken Grotesk",
  //     rich: {
  //       base: { font: "bold 74px Hanken Grotesk", fill: "#166534" },
  //       unit: { font: "bold 26px Hanken Grotesk", fill: "#166534" }
  //     }
  //   }
  // });

  // --- Đường phân cách ---
  graphics.push({
    type: "line",
    left: "center",
    top: `${layout.lineY}%`,
    shape: { x1: -420, y1: 0, x2: 420, y2: 0 },
    style: {
      stroke: "#E0E0E0",
      lineWidth: 1.8,
      opacity: 0.9
    }
  });

  // --- Các khối cấp ---
  groups.forEach((g, i) => {
    const leftPos = layout.firstBlockX + i * layout.spacing;

    graphics.push({
      type: "group",
      left: `${leftPos-5}%`,
      top: `${layout.groupY}%`,
      
      cursor: "pointer",
      silent: false,
      onclick: () => {
        console.log("click cap", g.cap);
    
        const firstRow = data[0];          // data chắc có vì query này có tổng
        const orgName = firstRow.org_name;
        const tuan = firstRow.tuan;
        const org_id = firstRow.org_id;
    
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
            text: g.cap,
            font: "bold 24px Hanken Grotesk",
            fill: '#303030',
            textAlign: "center"
          }
        },
        {
          type: "text",
          x: 0,
          y: 35,
          style: {
            // text: `{main|${g.value}}{sep|/}{sub|${mayTong} (${g.pct}%)}`,
            text: `{main|${g.value}}`,
            rich: {
              main: { font: "bold 32px Hanken Grotesk", fill: g.color },
              sep:  { font: "bold 22px Hanken Grotesk", fill: g.color },
              sub:  { font: "bold 22px Hanken Grotesk", fill: g.color }
            },
            textAlign: "center"
          }
        },
        {
          type: "text",
          x: 0,
          y: 80,
          style: {
            text: `Tiếp nhận: ${g.tiep_nhan} L/T.bị`,
            font: "18px Hanken Grotesk",
            fill: g.color,
            textAlign: "center"
          }
        },
        {
          type: "text",
          x: 0,
          y: 120,
          style: {
            text: `Cấp phát: ${g.cap_phat} L/T.bị`,
            font: "18px Hanken Grotesk",
            fill: g.color,
            textAlign: "center"
          }
        },
        {
          type: "text",
          x: 0,
          y: 160,
          style: {
            text: `Thu hồi: ${g.thu_hoi} L/T.bị`,
            font: "18px Hanken Grotesk",
            fill: g.color,
            textAlign: "center"
          }
        },
        {
          type: "text",
          x: 0,
          y: 200,
          style: {
            text: `Kiểm tra ATTT,ANM: ${g.attt_anm} L/T.bị`,
            font: "18px Hanken Grotesk",
            fill: g.color,
            textAlign: "center"
          }
        }
      ]
    });
  });

  // ============================
  // TRẢ VỀ ECHART OPTION
  // ============================
  option = {
    backgroundColor: "#fff",
    graphic: graphics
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
  
  // let func = function() {
  //   let myDom = document.querySelector('#chart-id-' + formData.sliceId + ' > div');
  //   console.log('ahamove', myDom);
  //   if (myDom) {
  //     let myChart = echarts.getInstanceByDom(myDom);
  //     console.log('ahamove1');
  //     myChart.off('click');
  //     myChart.on('click', params => {
  //       console.log('ahamove2');
  //       const orgName = queryData.data[0].org_name;
  //       const tuan = queryData.data[0].tuan;
  //       const org_id = queryData.data[0].org_id;
  
  //       // Nếu org_name = 'Quân khu 7' thì KHÔNG cộng org_name vào URL
  //       if (orgName === 'Quân khu 7') {
  //         openCustomIframe(url + `&tuan=${tuan}` + '&org_type=340');
  //         console.log(url + `&tuan=${tuan}`, 'url');
  //       } else {
  //         openCustomIframe(url + `&tuan=${tuan}` + '&parent_id=' + encodeURIComponent(org_id));
  //         console.log(url + `&tuan=${tuan}` + '&parent_id=' + encodeURIComponent(org_id), 'url + parent, org');
  //       }
  //     });
  //   } else {
  //     setTimeout(func, 500);
  //   }
  // };


  return option;
};
