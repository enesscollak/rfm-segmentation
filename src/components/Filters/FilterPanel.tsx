"use client";
import { useContext } from "react";
import { RFMContext } from "@/context/RFMContext";
import Select from "@/components/UI/Select";

const scoreOptions = ["Tümü", "1", "2", "3", "4", "5"];
const FilterPanel = () => {
  const { filters, dispatch } = useContext(RFMContext);
  const handleFilterChange = (key: string, value: string) => {
    dispatch({ type: "SET_FILTER", key, value });
  };

  return (
    <div className="md:flex md:gap-8">
      <Select
        label="Recency Score"
        options={scoreOptions}
        value={filters.recency}
        onChange={(val) => handleFilterChange("recency", val)}
      />
      <Select
        label="Frequency Score"
        options={scoreOptions}
        value={filters.frequency}
        onChange={(val) => handleFilterChange("frequency", val)}
      />
      <Select
        label="Monetary Score"
        options={scoreOptions}
        value={filters.monetary}
        onChange={(val) => handleFilterChange("monetary", val)}
      />
    </div>
  );
};

export default FilterPanel;
