/**
 * chartConfig: fully configurable settings for the bar+line time‐series chart
 */
const chartConfig = {
  // — which fields in queryData.data objects —
  dataFields: {
    compareValue: "percent",
    year: "nam",
    xValue: "ind_name", // x‐axis category
    barValue: "total", // bar series values
    lineValue: "percent", // line series values
  },

  // — title settings —
  title: {
    top: "0%",
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "Roboto",
    color: "#303030",
    template: (min, max) =>
      `Top 5 cơ sở có diện tích đất do cơ sở đào tạo quản lý cao nhất năm ${max}`,
  },

  // — legend settings —
  legend: {
    top: "15%",
    left: "2%",
    orient: "horizontal",
    textStyle: { fontFamily: "Roboto", fontSize: 14 },
  },

  // — grid and axis styling —
  grid: {
    left: "4%",
    right: "0%",
    bottom: "2%",
    top: "30%",
    containLabel: true,
  },
  axis: {
    fontFamily: "Roboto",
    x: {
      rotate: 0,
    },
    y: {
      name: "M²",
      nameTextStyle: {
        fontSize: 16,
        fontFamily: "Roboto",
        color: "#303030",
        opacity: 0.5,
        padding: [0,0,0,-25]
      },
      axisLabel: {
        fontFamily: "Roboto",
        fontSize: 14,
        color: "#979797",
      },
      axisLine: {
        lineStyle: {
          color: "#979797",
          width: 1,
        },
      },
    },
  },

  // — series definitions (must match dataFields keys) —
  series: [
    {
      name: "Giá trị kỳ báo cáo",
      type: "bar",
      dataKey: "barValue",
      // barWidth: "40%",
      itemStyle: { color: "#1D4ED8" },
      label: { show: false },
    },
    {
      name: "Giá trị năm trước",
      type: "line",
      dataKey: "lineValue",
      smooth: true,
      itemStyle: { color: "#EEC910" },
      lineStyle: { width: 4 },
    },
  ],
};

jsEchartScriptFunc = (queryData, option, echarts, actions) => {
  const cfg = chartConfig;
  const df = cfg.dataFields;
  const raw = (queryData.data || []).filter((item) => item[df.xValue] != null);
  const data = raw.sort((a, b) => a[df.xValue] - b[df.xValue]);

  // get quarter name

  // compute year range
  const years = data.map((i) => i[df.year]);
  const minY = Math.min(...years);
  const maxY = Math.max(...years);

  // build arrays
  const xAxisData = data.map((i) => `${i[df.xValue]}`);
  const barData = data.map((i) => i[df[cfg.series[0].dataKey]] || 0);
  const lineData = data.map((i) => i[df[cfg.series[1].dataKey]] || 0);

  // build title
  const titleText = cfg.title.template(minY, maxY);

  option = {
    title: {
      text: titleText,
      left: "left",
      top: cfg.title.top,
      textStyle: {
        fontSize: cfg.title.fontSize,
        fontWeight: cfg.title.fontWeight,
        fontFamily: cfg.title.fontFamily,
        color: cfg.title.color,
      },
    },
    legend: {
      top: cfg.legend.top,
      left: cfg.legend.left,
      orient: cfg.legend.orient,
      textStyle: cfg.legend.textStyle,
      data: [
        {name:'Giá trị kỳ báo cáo', icon: 'rect'},
        {name:'Giá trị năm trước',icon: 'path://M0,4 L20,4 L20,6 L0,6 Z'},
      ]
    },
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      textStyle: { fontFamily: cfg.axis.fontFamily },
    },
    grid: cfg.grid,
    xAxis: {
      type: "category",
      data: xAxisData,
      axisLabel: {
        rotate: cfg.axis.x.rotate,
        fontFamily: cfg.axis.fontFamily,
      },
      boundaryGap: true,
    },
    yAxis: {
      type: "value",
      name: cfg.axis.y.name,
      nameLocation: "end", // ← place axis name at top
      nameGap: 20, // ← distance from axis line
      nameTextStyle: cfg.axis.y.nameTextStyle,
      axisLabel: cfg.axis.y.axisLabel,
      axisLine: cfg.axis.y.axisLine,
    },
    series: [
      {
        name: cfg.series[0].name,
        type: cfg.series[0].type,
        data: barData,
        barWidth: cfg.series[0].barWidth,
        itemStyle: cfg.series[0].itemStyle,
        label: cfg.series[0].label,
      },
      {
        name: cfg.series[1].name,
        type: cfg.series[1].type,
        data: lineData,
        smooth: cfg.series[1].smooth,
        itemStyle: cfg.series[1].itemStyle,
        lineStyle: cfg.series[1].lineStyle,
      },
    ],
  };

  return option;
};
