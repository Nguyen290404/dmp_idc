jsEchartScriptFunc = function (queryData, option, echarts, actions) {
  const rows = Array.isArray(queryData?.data) ? queryData.data : [];
  if (!rows.length) return {};

  const latest = rows[rows.length - 1];

  const cs = latest.thuc_hien;
  const plan = latest.muc_tieu ;
  const gdpPrev = latest.thuc_hien_ky_truoc;
  const pctPlan = latest.tien_do_pct;
  
  const pctPrev = latest.thuc_hien_ky_truoc
  ? ((latest.thuc_hien - latest.thuc_hien_ky_truoc) / latest.thuc_hien_ky_truoc) * 100
  : null;
 // const pctPrev = latest.so_voi_ky_truoc_pct;

  const iconUp =
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjMTZBMzRBIj48cGF0aCBkPSJtMTM2LTI0MC01Ni01NiAyOTYtMjk4IDE2MCAxNjAgMjA4LTIwNkg2NDB2LTgwaDI0MHYyNDBoLTgwdi0xMDRMNTM2LTMyMCAzNzYtNDgwIDEzNi0yNDBaIi8+PC9zdmc+";
  const iconDown =
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjREMyNjI2Ij48cGF0aCBkPSJNNjQwLTI0MHYtODBoMTA0TDUzNi01MjYgMzc2LTM2NiA4MC02NjRsNTYtNTYgMjQwIDI0MCAxNjAtMTYwIDI2NCAyNjR2LTEwNGg4MHYyNDBINjQwWiIvPjwvc3ZnPg==";

  const formatNumber = (v) => (Number.isFinite(v) ? v.toLocaleString("vi-VN") : "N/A");
  const formatPercentVN = (v, digits = 2) => {
    const n = typeof v === "number" ? v : Number(String(v).replace(",", "."));
    if (!Number.isFinite(n)) return "N/A";
    return `${n.toLocaleString("vi-VN", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    })}%`;
  };

  const width = window.innerWidth;
  const isMobile = width < 1200;

  const titleSize = isMobile ? 20 : 20;
  const bigValueSize =  isMobile ? 30 : 28;
  const valueSize = isMobile ? 15 : 15;
  const leftCol_X = 16;

  // ======= trạng thái dữ liệu =======
  const hasCS = Number.isFinite(cs);
  const hasPlan = Number.isFinite(plan);
  const hasPctPlan = Number.isFinite(pctPlan);
  const hasPctPrev = Number.isFinite(pctPrev);

  // isUp chỉ có ý nghĩa khi có pctPrev
  const isUp = hasPctPrev ? pctPrev >= 0 : null;

  const c = hasCS ? formatNumber(cs) : "N/A";
  //const p = hasPlan ? Number(plan).toLocaleString("vi-VN") : "N/A";
const p = hasPlan ? Number(plan).toLocaleString("vi-VN") : "N/A";
  return {
    backgroundColor: "#FFFFFF",
    textStyle: { fontFamily: "Roboto, Arial, sans-serif" },

    title: [
      {
        text: "Giá trị xuất khẩu dịch vụ",
        left: leftCol_X,
        top: 12,
        textStyle: { fontSize: titleSize, fontWeight: 700, color: "#000" }
      },
      {
        // Nếu N/A thì không có đơn vị Tỷ USD
        text: hasCS ? `{v|${c}} {p|Tỷ USD}` : `{v|N/A}`,
        left: leftCol_X,
        top: isMobile ? "33%" : "30%",
        textStyle: {
          rich: {
            v: { fontSize: bigValueSize, fontWeight: 800, color: "#6B3A00" },
            p: { fontSize: titleSize, fontWeight: 700, color: "#6B3A00" }
          }
        }
      }
    ],

    graphic: [
      {
        type: "text",
        left: leftCol_X,
        top: isMobile ? "70%" : "60%",
        style: {
          // Nếu plan N/A thì cũng không show Tỷ USD luôn cho đúng logic "N/A không có đơn vị"
          text: hasPlan ? `{label|Kế hoạch năm: }{value|${p} Tỷ USD}` : `{label|Kế hoạch năm: }{value|N/A}`,
          rich: {
            label: { fontSize: valueSize, fill: "#000" },
            value: { fontSize: titleSize, fontWeight: 700, fill: "#6B3A00" }
          },
          backgroundColor: "#FFF3D8",
          padding: [14, 20],
          borderRadius: 8
        }
      },

      {
        type: "text",
        left: "55%",
        top: isMobile ? "35%" : "23%",
        style: { text: "Tiến độ so với KH", fontSize: valueSize, fill: "#6B7280" }
      },
      {
        type: "text",
        left: "55%",
        top: isMobile ? "48%" : "35%",
        style: {
          // N/A => màu xám
          text: hasPctPlan ? formatPercentVN(pctPlan) : "N/A",
          fontSize: titleSize,
          fontWeight: 700,
          fill: hasPctPlan ? "#6B3A00" : "#9CA3AF"
        }
      },

      {
        type: "text",
        left: "55%",
        top: isMobile ? "68%" : "55%",
        style: { text: "So với cùng kỳ năm trước", fontSize: valueSize, fill: "#6B7280" }
      },

      // ====== So với cùng kỳ: nếu N/A thì chỉ hiện chữ xám, không icon/circle ======
      ...(hasPctPrev
        ? [
            {
              type: "group",
              left: "55%",
              top: isMobile ? "80%" : "66%",
              children: [
                {
                  type: "circle",
                  shape: { r: isMobile ? 12 : 16 },
                  left: isMobile ? -28 : -55,
                  top: isMobile ? 0 : -7,
                  style: {
                    fill: isUp === true ? "#E8F5E9" : "#FFEBEE"
                  }
                },
                {
                  type: "image",
                  style: {
                    image: isUp === true ? iconUp : iconDown,
                    width: isMobile ? 16 : 22,
                    height: isMobile ? 16 : 22
                  },
                  left: isMobile ? -23 : -49,
                  top: isMobile ? 3 : -3
                },
                {
                  type: "text",
                  left: 0,
                  top: 0,
                  style: {
                    text: formatPercentVN(Math.abs(pctPrev)),
                    fontSize: titleSize,
                    fontWeight: 700,
                    fill: isUp === true ? "#16A34A" : "#DC2626"
                  }
                }
              ]
            }
          ]
        : [
            {
              type: "text",
              left: "55%",
              top: isMobile ? "77%" : "66%",
              style: {
                text: "N/A",
                fontSize: titleSize,
                fontWeight: 700,
                fill: "#9CA3AF" // xám
              }
            }
          ])
    ]
  };
};