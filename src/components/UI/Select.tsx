"use client";
import { SelectProps } from "@/types";

const Select = ({ label, options, value, onChange }: SelectProps) => (
  <label className="flex flex-col text-sm">
    {label}
    <select
      className="border rounded p-1 text-sm"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((opt, index) => (
        <option key={`${opt}-${index}`} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </label>
);

export default Select;
