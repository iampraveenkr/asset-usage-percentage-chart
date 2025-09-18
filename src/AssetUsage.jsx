import React, { useState, useEffect } from 'react';
import { Column } from '@ant-design/plots';
import { Card, Slider } from 'antd';

const App = () => {
  const [data, setData] = useState([]);
  const [xField, setXField] = useState('');
  const [yField, setYField] = useState('');
  const [sliderValue, setSliderValue] = useState([0, 100]); // Initial range for the slider

  useEffect(() => {
    asyncFetch();
  }, []);

  const asyncFetch = async () => {
    const endpoint =
      "https://development-appdeveloper.kissflow.com/form-report/2/Ac5zRHRLPMys/Intangible_Asset_Master_A00/Asset_Usage_A00?apply_preference=true&_application_id=IT_Asset_Management_A00";

    const headers = new Headers({
      "X-Access-Key-Id": "Akd0ce21f9-a691-48a2-b662-13b088074886",
      "X-Access-Key-Secret":
        "KLIQwUYLXV5KR0lEzTx1eHVMQL1LUP02waaB9A2x48jwxUuFqc5gw3gWqEr66gABLT4uxC3aweTuCKCrVdlzg",
    });

    try {
      const response = await fetch(endpoint, { headers });
      if (response.ok) {
        const jsonData = await response.json();
        const dataProperty = jsonData.Data;
        setData(dataProperty);

        if (dataProperty.length > 0) {
          const firstDataItem = dataProperty[0];
          const columnNames = Object.keys(firstDataItem);
          setXField(columnNames[0]);
          setYField(columnNames[1]);
        }
      } else {
        console.error("Fetch failed with status:", response.status);
      }
    } catch (error) {
      console.error("Fetch failed with error:", error);
    }
  };

  const separatorLineStyle = {
    height: '1px',
    backgroundColor: '#ddd',
    margin: '16px 0',
    marginLeft: '-50px'
  };
  const cardHeadStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    textAlign: 'left',
  };
  const titleStyle = {
    fontWeight: '600',
    fontSize: '16px',
    marginBottom: '15px',
    marginTop: '15px',
    marginLeft: '24px',
  };

  const handleSliderChange = (value) => {
    setSliderValue(value);
  };

  const columnConfig = {
    data,
    xField: xField,
    yField: yField,
    color: "#003C9C",
    label: {
      position: 'middle',
      style: {
        fill: '#fff',
      },
    },
    xAxis: {
      label: {
        autoHide: false,
        rotate: false,
        formatter: (text) => {
          return text;
        },
      },
    },
    yAxis: {
      label: {
        formatter: (v) => `${v}%`,
      },
    },
    columnStyle: {
      // Use 'column' for vertical columns
      widthRatio: 0.5, // Adjust the width of the columns as needed
    },
    meta: {
      [yField]: {
        alias: 'Usage Percentage',
      },
    },
    slider: {
      start: sliderValue[0],
      end: sliderValue[1],
      formatter: (v) => ``,
      onChange: handleSliderChange,
    },
  };

  return (
    <div>
      <Card title="ASSETS USAGE" headStyle={cardHeadStyle} style={titleStyle}>
        <div style={separatorLineStyle}></div>
        {/* Use Column component with the new columnConfig */}
        <Column {...columnConfig} />
        {/* Add Slider component for controlling the visible range */}
        <Slider
          range
          defaultValue={sliderValue}
          onChange={handleSliderChange}
          style={{ margin: '20px 0' }}
        />
      </Card>
    </div>
  );
};

export default App;
