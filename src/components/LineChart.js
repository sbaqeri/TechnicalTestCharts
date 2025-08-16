import { useEffect, useRef } from "react";
import * as d3 from "d3";

const LineChart = ({ title, data }) => {
  const ref = useRef();

  useEffect(() => {
    const svg = d3.select(ref.current);
    //remove the previous chart
    svg.selectAll("*").remove();

    const width = 500;
    const height = 300;

    svg.attr("width", width).attr("height", height);

    //X-axis
    const x = d3
      .scaleLinear()
      .domain(d3.extent(data, (d) => d[0]))
      .range([40, width - 20]);

    //Y-axis
    const yMin = d3.min(data, (d) =>
      Array.isArray(d[1]) ? d3.min(d[1]) : d[1]
    );
    const yMax = d3.max(data, (d) =>
      Array.isArray(d[1]) ? d3.max(d[1]) : d[1]
    );

    const y = d3
      .scaleLinear()
      .domain([yMin, yMax])
      .nice()
      .range([height - 20, 20]);

    //draw axis
    svg
      .append("g")
      .attr("transform", `translate(0,${height - 20})`)
      .call(d3.axisBottom(x));

    svg.append("g").attr("transform", "translate(40,0)").call(d3.axisLeft(y));

    //data type detection
    if (Array.isArray(data[0][1])) {
      const colors = ["blue", "green", "red"];

      data[0][1].forEach((_, i) => {
        const line = d3
          .line()
          .defined((d) => d[1][i] !== null)
          .x((d) => x(d[0]))
          .y((d) => y(d[1][i]));

        svg
          .append("path")
          .datum(data)
          .attr("fill", "none")
          .attr("stroke", colors[i])
          .attr("stroke-width", 2)
          .attr("d", line);
      });
    } else {
      const line = d3
        .line()
        .defined((d) => d[1] !== null)
        .x((d) => x(d[0]))
        .y((d) => y(d[1]));

      svg
        .append("path")
        .datum(data)
        .attr("fill", "none")
        .attr("stroke", "steelblue")
        .attr("stroke-width", 2)
        .attr("d", line);
    }
  }, [data]);

  return (
    <div style={{ marginBottom: "2rem" }}>
      <h2>{title}</h2>
      <svg ref={ref}></svg>
    </div>
  );
};

export default LineChart;
