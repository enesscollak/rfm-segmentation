import { RFMData, GridItemProps } from "@/types";
import { useContext } from "react";
import { RFMContext } from "@/context/RFMContext";

const GridItem = ({ items }: GridItemProps) => {
  const { selectedIds, dispatch } = useContext(RFMContext);
  return (
    <div className="border p-2 min-h-24 min-w-24 md:min-w-auto hover:bg-gray-100">
      {items.map(item => (
        <label key={item.id} className="flex items-center space-x-2 text-xs">
          <input
            type="checkbox"
            checked={selectedIds.includes(item.id)}
            onChange={() => dispatch({ type: 'TOGGLE_SELECT', id: item.id })}
          />
          <span>ID: {item.id}</span>
        </label>
      ))}
    </div>
  );
};

export default GridItem;
