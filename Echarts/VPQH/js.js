window._dashFilterIdCache = window._dashFilterIdCache || {};

function openCustomIframe(url) {
  const topWindow = window.top;
  const topDocument = topWindow.document;
  if (topDocument.getElementById("childCustomModal")) {
    topDocument.getElementById("childCustomModal").remove();
  }
  if (!topDocument.getElementById("childCustomModal")) {
    const fixedDiv = document.createElement("div");
    fixedDiv.id = "childCustomModal";
    fixedDiv.style.cssText =
      "position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.2);z-index:9996;";
    document.body.style.overflow = "hidden";
    const childDiv = document.createElement("div");
    childDiv.style.cssText =
      "background:#fff;border-radius:16px;box-shadow:0 4px 8px rgba(0,0,0,0.1);overflow:hidden;position:relative;z-index:9996;width:90vw;height:96vh;margin:2vh auto;padding:16px 0;";
    const closeButton = document.createElement("button");
    closeButton.textContent = "✖";
    closeButton.style.cssText =
      "position:absolute;top:8px;right:12px;z-index:999;color:#DA251D;border:none;background:transparent;font-size:20px;";
    closeButton.onclick = () => {
      topDocument.getElementById("childCustomModal").remove();
      document.body.removeAttribute("style");
    };
    childDiv.appendChild(closeButton);
    const container = document.createElement("div");
    container.style.cssText = "width:100%;height:100%;overflow:auto;";
    const iframe = document.createElement("iframe");
    iframe.src = url;
    iframe.style.cssText =
      "width:100%;height:calc(100% - 16px);max-height:calc(100% - 16px);";
    container.appendChild(iframe);
    childDiv.appendChild(container);
    fixedDiv.appendChild(childDiv);
    topDocument.body.appendChild(fixedDiv);
  }
}

function openCustomIframeWithPreselect(baseUrl, preselectCols) {
  const dashMatch = baseUrl.match(/dashboard\/(\d+)/);
  const dashId = dashMatch?.[1];

  const buildPreselect = (filterId) => {
    const obj = { [filterId]: {} };
    Object.entries(preselectCols).forEach(([col, val]) => {
      obj[filterId][col] = Array.isArray(val) ? val : [val];
    });
    return obj;
  };

  if (dashId && window._dashFilterIdCache[dashId]) {
    const preselect = buildPreselect(window._dashFilterIdCache[dashId]);
    openCustomIframe(
      baseUrl +
        `&preselect_filters=${encodeURIComponent(JSON.stringify(preselect))}`,
    );
    return;
  }

  openCustomIframe(baseUrl);

  const topDocument = window.top.document;
  const iframe = topDocument.querySelector("#childCustomModal iframe");
  if (!iframe) return;

  let applied = false;
  iframe.addEventListener("load", function onLoad() {
    iframe.removeEventListener("load", onLoad);
    let attempts = 0;
    const poll = setInterval(() => {
      if (applied || attempts++ > 20) {
        clearInterval(poll);
        return;
      }
      try {
        const iframeDoc =
          iframe.contentDocument || iframe.contentWindow?.document;
        const filterEl = iframeDoc?.querySelector(
          '.chart_filter_box[class*="chart-component-"]',
        );
        if (filterEl) {
          const match = filterEl.className.match(
            /chart-component-([a-zA-Z0-9-]+)/,
          );
          if (match?.[1]) {
            applied = true;
            clearInterval(poll);
            const filterId = match[1];
            if (dashId) window._dashFilterIdCache[dashId] = filterId;
            const preselect = buildPreselect(filterId);
            iframe.src =
              baseUrl +
              `&preselect_filters=${encodeURIComponent(JSON.stringify(preselect))}`;
          }
        }
      } catch (e) {}
    }, 500);
  });
}

jsEchartScriptFunc = function (queryData, option, echarts, actions) {
  let data_config = queryData.data;
  data_config = data_config.filter(
    (item) => item.don_vi_filter?.toLowerCase() !== "Bộ lọc",
  );
  if (!data_config || !Array.isArray(data_config)) {
    console.error("Dữ liệu không hợp lệ hoặc không tồn tại.");
    return option;
  }
  const isMobile = window.innerWidth > 575 && window.innerWidth < 768;
  const distinctValues = (arr) => [...new Set(arr)];

  let selectedOrgType = new URLSearchParams(window.location.search).get(
    "org_type",
  );

  if (selectedOrgType) {
    data_config = data_config.filter(
      (item) => (item.org_type || "").toString() === selectedOrgType,
    );
  }
  let org_types = distinctValues(data_config.map((e) => e.org_type));

  setTimeout(() => {
    const sliceId = formData.sliceId;
    const chartContainer = document.getElementById(`chart-id-${sliceId}`);

    if (
      chartContainer &&
      !document.getElementById(`orgTypeFilter-${sliceId}`)
    ) {
      chartContainer.style.position = "relative";

      const select = document.createElement("select");
      select.id = `orgTypeFilter-${sliceId}`;

      Object.assign(select.style, {
        position: "absolute",
        top: "16px",
        right: "30px",
        zIndex: "1",
        padding: "8px",
        borderRadius: "4px",
        border: "1px solid #d9d9d9",
        backgroundColor: "#ffffff",
        fontSize: "13px",
        cursor: "pointer",
      });

      const defaultOption = document.createElement("option");
      defaultOption.value = "";
      defaultOption.textContent = "Bộ lọc";
      select.appendChild(defaultOption);

      org_types.forEach((type) => {
        if (type) {
          const opt = document.createElement("option");
          opt.value = type;
          opt.textContent = type;
          if (type.toString() === selectedOrgType) opt.selected = true;
          select.appendChild(opt);
        }
      });

      select.addEventListener("change", function () {
        const value = this.value;

        let filteredData = queryData.data;
        if (value) {
          filteredData = filteredData.filter(
            (item) => (item.org_type || "").toString() === value,
          );
        }

        const chartDom = chartContainer.querySelector("div");
        const chart = echarts.getInstanceByDom(chartDom);

        if (chart) {
          const newOption = jsEchartScriptFunc(
            { data: filteredData },
            {},
            echarts,
            actions,
          );
          chart.setOption(newOption, true);
        }
      });

      chartContainer.appendChild(select);
    }
  }, 800);
  const params_dash = new URLSearchParams(window.location.search);
  const dash_id = params_dash.get("dash");
  const extraFilters = formData.extraFilters || [];

  let url =
    window.top.location.origin +
    `/datastudio_system/superset/dashboard/105064/?dash=${dash_id}&disable_header=true&standalone=true`;
  const screenWidth = window.innerWidth;
  let showTooltip = true;
  if (screenWidth < 1440) {
    showTooltip = false;
  }
  const link = document.createElement("link");
  link.href =
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap";
  link.rel = "stylesheet";
  document.head.appendChild(link);

  const groupMap = {};
  data_config.forEach((item) => {
    const group = (item.don_vi_filter || "").replace(/\s+/g, " ").trim();
    const value = item.Tong_NV || 0;
    if (!groupMap[group]) {
      groupMap[group] = {
        completed: 0,
        inProgress: 0,

        notImplemented: 0,
        thuong_xuyen: 0,
        ten_nhom: new Map(),
      };
    }

    const trangThai = (item.trang_thai_filter || "").toLowerCase();
    if (trangThai.includes("đã hoàn thành")) {
      groupMap[group].completed += value;
    } else if (
      trangThai.includes("đúng hạn") ||
      trangThai.includes("sắp tới hạn")
    ) {
      groupMap[group].inProgress += value;
    } else if (trangThai.includes("quá hạn")) {
      groupMap[group].notImplemented += value;
    } else if (trangThai.includes("thường xuyên")) {
      groupMap[group].thuong_xuyen += value;
    }
  });

  const sortedGroups = Object.entries(groupMap)
    .map(([group, data]) => ({
      group,
      total:
        data.completed +
        data.inProgress +
        data.notImplemented +
        +data.thuong_xuyen,

      notImplemented: data.notImplemented,
    }))
    .sort((a, b) => {
      if (b.total === a.total) {
        return b.notImplemented - a.notImplemented;
      }
      return b.total - a.total;
    });

  const groups = sortedGroups.map((item) => item.group);

  const groupsWithIcon = groups.map((groups) => groups);
  const totalUnits = groupsWithIcon.length;

  const seriesData = {
    notImplemented: [],

    inProgress: [],
    completed: [],
    thuong_xuyen: [],
  };

  groups.forEach((group) => {
    const data = groupMap[group];

    seriesData.completed.push(data.completed);
    seriesData.inProgress.push(data.inProgress);

    seriesData.notImplemented.push(data.notImplemented);
    seriesData.thuong_xuyen.push(data.thuong_xuyen);
  });

  const PAGE_SIZE = 4;
  const zoomPercent =
    totalUnits <= PAGE_SIZE ? 100 : Math.max(4, (PAGE_SIZE / totalUnits) * 100);

  option = {
    backgroundColor: " #ffffff",
    textStyle: {
      fontFamily: "Inter, sans-serif",
    },
    title: {
      text: "Tiến độ hoàn thành nhiệm vụ",
      subtext: "Số lượng nhiệm vụ theo trạng thái",
      left: "1%",
      top: 10,
      textStyle: {
        width: isMobile ? 400 : 600,
        overflow: "break",
        fontFamily: "Inter, sans-serif",
        fontSize: 20,
        color: "#303030",
      },
      subtextStyle: {
        fontSize: 14,
        color: "#666",
        fontFamily: "Inter, sans-serif",
      },
    },
    tooltip: {
      appendToBody: true,
      show: showTooltip,
      trigger: "axis",
      axisPointer: { type: "shadow" },
      formatter: function (params) {
        const groupName = params[0].name;
        const data = groupMap[groupName];
        const total =
          data.completed +
          data.inProgress +
          data.notImplemented +
          data.thuong_xuyen;

        let result = `<strong>${groupName}</strong><br/>`;
        result += `Tổng số nhiệm vụ: ${total}<br/>`;
        result += `<span style="color:#16A34A">●</span> Đã hoàn thành: ${data.completed} (Chiếm: ${((data.completed / total) * 100).toFixed(2).replace(".", ",").replace(",00", "")}%)<br/>`;
        result += `<span style="color:#3B82F6">●</span> Đang tiến hành: ${data.inProgress} (Chiếm: ${((data.inProgress / total) * 100).toFixed(2).replace(".", ",").replace(",00", "")}%)<br/>`;

        result += `<span style="color:#DC2626">●</span> Đang tiến hành - Quá hạn: ${data.notImplemented} (Chiếm: ${((data.notImplemented / total) * 100).toFixed(2).replace(".", ",").replace(",00", "")}%)<br/>`;
        result += `<span style="color:#00C3D0">●</span> Thường xuyên: ${data.thuong_xuyen} (Chiếm: ${((data.thuong_xuyen / total) * 100).toFixed(2).replace(".", ",").replace(",00", "")}%)<br/>`;
        return result;
      },
    },
    legend: {
      data: [
        "Đã hoàn thành",
        "Đang tiến hành",
        "Đang tiến hành - Quá hạn",
        "Thường xuyên",
      ],
      left: 12,
      top: isMobile ? 100 : 60,
      icon: "circle",
      itemWidth: 10,
      itemHeight: 16,
      textStyle: {
        fontSize: 14,
        color: "#41474C",
      },
    },
    grid: {
      left: "3%",
      right: 32,
      top: isMobile ? 160 : 120,
      bottom: 32,
      containLabel: true,
    },
    yAxis: { type: "value" },
    xAxis: {
      type: "category",
      inverse: false,
      data: groupsWithIcon,
      axisLine: { show: false },
      axisTick: {
        show: false,
      },
      axisLabel: {
        fontFamily: "Inter, sans-serif",
        fontSize: screenWidth > 1024 ? 12 : 10,
        color: "#404040",
        lineHeight: screenWidth > 1024 ? 16 : 14,

        formatter: function (value) {
          const maxCharsPerLine =
            screenWidth > 1600 ? 10 : screenWidth > 1024 ? 9 : 8;
          let text = value.trim();
          let result = "";
          let line = "";
          text.split(" ").forEach((word) => {
            if ((line + " " + word).trim().length > maxCharsPerLine) {
              result += line.trim() + "\n";
              line = word;
            } else {
              line += " " + word;
            }
          });
          result += line.trim();
          return result;
        },
      },
    },
    dataZoom: [
      {
        type: "slider",
        xAxisIndex: 0,

        handleSize: "0%",
        borderRadius: 4,
        borderColor: "transparent",
        backgroundColor: "#F0F0F0",
        fillerColor: "#B0B0B0",
        showDetail: false,
        showDataShadow: false,
        brushSelect: false,
        orient: "horizontal",
        bottom: 10,
        height: 12,
        zoomLock: false,
        minSpan: zoomPercent,
        maxSpan: zoomPercent,
        brushSelect: false,
        showDetail: false,
        showDataShadow: false,
      },
      {
        type: "inside",
        xAxisIndex: 0,
        minSpan: zoomPercent,
        maxSpan: zoomPercent,
        zoomOnMouseWheel: false,
        moveOnMouseWheel: true,
        moveOnMouseMove: true,
      },
    ],
    series: [
      {
        name: "Đã hoàn thành",
        type: "bar",
        stack: "total",
        barWidth: "60%",
        data: seriesData.completed,
        itemStyle: {
          color: "#16A34A",
        },
        label: {
          show: false,
          formatter: (params) => {
            const groupName = params.name;
            const data = groupMap[groupName];
            const total =
              data.completed +
              data.inProgress +
              data.notImplemented +
              data.thuong_xuyen;

            let val = (params.value / total) * 100;
            return val < 6
              ? ""
              : val.toFixed(1).replace(".", ",").replace(",0", "") + "%";
          },
        },
      },
      {
        name: "Đang tiến hành",
        type: "bar",
        stack: "total",
        barWidth: "60%",
        data: seriesData.inProgress,
        itemStyle: {
          color: "#3B82F6",
        },
        label: {
          show: false,
          formatter: (params) => {
            const groupName = params.name;
            const data = groupMap[groupName];
            const total =
              data.completed +
              data.inProgress +
              data.notImplemented +
              data.thuong_xuyen;

            let val = (params.value / total) * 100;
            return val < 6
              ? ""
              : val.toFixed(1).replace(".", ",").replace(",0", "") + "%";
          },
        },
      },

      {
        name: "Đang tiến hành - Quá hạn",
        type: "bar",
        stack: "total",
        barWidth: "60%",
        data: seriesData.notImplemented,
        itemStyle: {
          color: "#DC2626",
        },
        label: {
          show: false,
          formatter: (params) => {
            const groupName = params.name;
            const data = groupMap[groupName];
            const total =
              data.completed +
              data.inProgress +
              data.notImplemented +
              data.thuong_xuyen;
            let val = (params.value / total) * 100;
            return val < 6
              ? ""
              : val.toFixed(1).replace(".", ",").replace(",0", "") + "%";
          },
        },
      },
      {
        name: "Thường xuyên",
        type: "bar",
        stack: "total",
        barWidth: "60%",
        data: seriesData.thuong_xuyen,
        itemStyle: {
          color: "#00C3D0",
        },
        label: {
          show: false,
          formatter: (params) => {
            const groupName = params.name;
            const data = groupMap[groupName];
            const total =
              data.completed +
              data.inProgress +
              data.notImplemented +
              data.thuong_xuyen;
            let val = (params.value / total) * 100;
            return val < 6
              ? ""
              : val.toFixed(1).replace(".", ",").replace(",0", "") + "%";
          },
        },
      },
      {
        name: "Tổng",
        type: "bar",
        barGap: "-100%",
        barWidth: "60%",
        data: groups.map((group) => {
          const data = groupMap[group];
          return (
            data.completed +
            data.inProgress +
            data.notImplemented +
            +data.thuong_xuyen
          );
        }),
        itemStyle: {
          color: "transparent",
        },
        label: {
          show: true,
          position: "top",
          color: "#030303ff",
          formatter: "{c}",
        },
        z: 10,
      },
    ],
  };
  let func = function () {
    let myDom = document.querySelector(
      "#chart-id-" + formData.sliceId + " > div",
    );
    if (myDom) {
      let myChart = echarts.getInstanceByDom(myDom);
      myChart.on("click", function (params) {
        if (params.componentType === "series" && params.seriesType === "bar") {
          let label = params.name;
          let clickUrl = url + `&don_vi_filter=${encodeURIComponent(label)}`;

          const preselectCols = {};
          extraFilters.forEach((f) => {
            if (f.col && f.val != null && f.val !== "") {
              if (f.col === "okj") {
                preselectCols[f.col] = f.val;
              } else {
                clickUrl += `&${f.col}=${encodeURIComponent(f.val)}`;
              }
            }
          });

          if (Object.keys(preselectCols).length > 0) {
            openCustomIframeWithPreselect(clickUrl, preselectCols);
          } else {
            openCustomIframe(clickUrl);
          }
        }
      });
    } else {
      setTimeout(function () {
        func();
      }, 500);
    }
  };

  func();

  return option;
};
