"use client";
import { useEffect, useState, useContext, useMemo } from "react";
import axios from "axios";
import { RFMData } from "@/types";
import GridItem from "./GridItem";
import { RFMContext } from "@/context/RFMContext";
import React from "react";
import Skeleton from "@/components/UI/Skeleton";

const Grid = () => {
  const [data, setData] = useState<RFMData[]>([]);
  const { filters } = useContext(RFMContext);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get<RFMData[]>("/api/data");
        setData(res.data);
        setIsDataLoaded(true);
      } catch (error) {
        console.error("Data fetching error:", error);
        setIsDataLoaded(false);
      }
    };
    fetchData();
  }, []);

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const frequencyMatch = filters.frequency === "Tümü" || item.frequencyScore === Number(filters.frequency);
      const monetaryMatch = filters.monetary === "Tümü" || item.monetaryScore === Number(filters.monetary);
      const recencyMatch = filters.recency === "Tümü" || item.recencyScore === Number(filters.recency);
      return recencyMatch && frequencyMatch && monetaryMatch;
    });
  }, [data, filters]);

  const gridMatrix = useMemo(() => {
    const matrix: { [key: string]: RFMData[] } = {};
    filteredData.forEach((item) => {
      const key = `${item.frequencyScore}-${item.monetaryScore}`;
      if (!matrix[key]) matrix[key] = [];
      matrix[key].push(item);
    });
    return matrix;
  }, [filteredData]);

  if (!isDataLoaded) return <Skeleton x={5} y={5}/>;

  return (
    <div className="grid grid-cols-[40px_repeat(5,1fr)] gap-1 text-sm text-center relative overflow-auto md:overflow-visible ">
      {[5, 4, 3, 2, 1].map((y) => (
        <React.Fragment key={`row-${y}`}>
          <div key={`y-${y}`} className="text-red-600 font-bold flex items-center justify-center">
            {y}
          </div>
          {[1, 2, 3, 4, 5].map((x) => {
            const key = `${x}-${y}`;
            return (
              <GridItem
                key={`cell-${x}-${y}`}
                items={gridMatrix[key] || []}
                x={x}
                y={y}
              />
            );
          })}
        </React.Fragment>
      ))}
      <div></div>
      {[1, 2, 3, 4, 5].map((x) => (
        <div key={`x-${x}`} className="text-red-600 font-bold">
          {x}
        </div>
      ))}
      <span className="absolute top-0 bottom-0 my-auto -left-4" style={{ writingMode: "vertical-rl" }}> Monetary Score (y) </span>
      <div className="absolute left-0 right-0 mx-auto -bottom-8"> Frequency Score (x) </div>
    </div>
  );
};

export default Grid;
