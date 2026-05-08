  jsEchartScriptFunc = function (queryData, option, echarts, actions) {
    const data1 = queryData.data || [];
  const categoryOrder = [
    `Thực hiện Chỉ thị 05 "Học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh"`,
    `Thực hiện Nghị quyết 847 về phát huy phẩm chất Bộ đội Cụ Hồ, kiên quyết chống chủ nghĩa cá nhân`
  ];
  
  
  
    const sortedData = categoryOrder.map(cat => {
      const found = data1.find(d => d.categories === cat);
      return { categories: cat, buoi: found ? found.buoi : 0, nguoi: found ? found.nguoi : 0 };
    });
  
    const categories = sortedData.map(d => d.categories);
    const buoi = sortedData.map(d => Number(d.buoi) || 0);
    const nguoi = sortedData.map(d => Number(d.nguoi) || 0);
  
    option = {
      backgroundColor: "#fff",
      grid: { top: 30, left: "8%", right: "5%", bottom: 110 },
      legend: {
        bottom: '10', right: 'center',
        data: ["Số buổi", "Lượt người"],
        itemWidth: 12, itemHeight: 12,
        textStyle: { fontSize: 13, fontFamily: 'Hanken Grotesk' }
      },
      tooltip: {
        trigger: "axis", axisPointer: { type: "shadow" },
        formatter: function (params) {
          let result = params[0].axisValueLabel + '<br/>';
          params.forEach(item => {
            result += item.marker + ' ' + item.seriesName + ': ' + item.value.toLocaleString('vi-VN') + '<br/>';
          });
          return result;
        }
      },
      xAxis: {
        type: "category",
        data: categories,
        axisLabel: { interval: 0, fontSize: 13, width: 200, overflow: 'break', color: "#303030" },
        axisLine: { lineStyle: { color: "#ccc" } }
      },
      yAxis: {
        type: "value",
        axisLabel: { fontSize: 12, color: "#303030", formatter: v => v.toLocaleString('vi-VN') },
        splitLine: { lineStyle: { color: "#E0E0E0" } }
      },
      series: [
        {
          name: "Số buổi", type: "bar", data: buoi,
          barWidth: '30%', itemStyle: { color: "#79AC7C" },
          label: { show: true, position: "top", formatter: p => p.value.toLocaleString('vi-VN') }
        },
        {
          name: "Lượt người", type: "bar", data: nguoi,
          barWidth: '35%', itemStyle: { color: "#B5D98B" },
          label: { show: true, position: "top", formatter: p => p.value.toLocaleString('vi-VN') }
        }
      ]
    };
    const data2 = queryData.data;
    let array_ind_code = [
      'TH01.8','TH01.9','TH01.10','TH01.11','TH01.12','TH01.13',
      'TH01.16','TH01.17','TH01.18','TH01.19','TH01.20','TH01.21'
    ];
    console.log(array_ind_code, 'ind_code');
    array_ind_code.push('so1');
    let endcode_ind_code = encodeURIComponent(array_ind_code.join(','));
    let endcodeArray = encodeURIComponent(JSON.stringify(array_ind_code));
    console.log(array_ind_code, 'ind_code');
    function openCustomIframe(url) {
      const topWindow = window.top;
      const topDocument = topWindow.document;
      if (!topDocument.getElementById("fixedCommuneModalLvl1")) {
        let fixedDiv = document.createElement('div');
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
        childDiv.style.overflow = 'hidden';
        childDiv.style.position = 'relative';
        fixedDiv.appendChild(childDiv);
        let closeButton = document.createElement('button');
        closeButton.textContent = "✖";
        closeButton.style = 'position:absolute;top:8px;right:12px;font-size:20px;color:#DA251D;background:none;border:none;';
        closeButton.onclick = () => {
          topDocument.getElementById("fixedCommuneModalLvl1").remove();
          document.body.removeAttribute("style");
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
        container.appendChild(iframe);
        childDiv.appendChild(container);
        topDocument.body.appendChild(fixedDiv);
      }
    }
    let filterJSON = encodeURIComponent(JSON.stringify({
      "1019": { "ind_code": array_ind_code }
    }));
    // let url = `https://qk7.vietteldmp.vn/datastudio_system/superset/dashboard/358/?standalone=true&disable_header=true&preselect_filters=${filterJSON}&time_type=${queryData.data[0].time_type}&date=${queryData.data[0].date}`;
  
    let url = `https://qk7.vietteldmp.vn/datastudio_system/superset/dashboard/358/?standalone=true&disable_header=true&preselect_filters={"1019":{"ind_code":${endcodeArray}}}&date=${encodeURIComponent(queryData.data[0].date)}`
  
  // let url = `https://qk7.vietteldmp.vn/datastudio_system/superset/dashboard/358/?standalone=true&disable_header=true&date=${encodeURIComponent(queryData.data[0].date)}`
  
    let func = function () {
      let myDom = document.querySelector('#chart-id-' + formData.sliceId + ' > div ');
      if (myDom) {
        let myChart = echarts.getInstanceByDom(myDom);
        myChart.off('click');
        myChart.on('click', params => {
          openCustomIframe(url + `&don_vi_nhap=${queryData.data[0].don_vi_nhap}`);
        });
      } else {
        setTimeout(func, 500);
      }
    };
    func();
  
    return option;
  };
