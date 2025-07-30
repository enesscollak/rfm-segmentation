"use client";
import { createContext, useReducer, ReactNode } from "react";
import { State } from "@/types";

type Action =
  | { type: "TOGGLE_SELECT"; id: number }
  | { type: "SET_FILTER"; key: string; value: string };

const initialState: State = {
  selectedIds: [],
  filters: {
    recency: "Tümü",
    frequency: "Tümü",
    monetary: "Tümü",
  },
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "TOGGLE_SELECT":
      return {
        ...state,
        selectedIds: state.selectedIds.includes(action.id)
          ? state.selectedIds.filter((id) => id !== action.id)
          : [...state.selectedIds, action.id],
      };
    case "SET_FILTER":
      return {
        ...state,
        filters: { ...state.filters, [action.key]: action.value },
      };
    default:
      return state;
  }
};

export const RFMContext = createContext<{
  selectedIds: number[];
  filters: { recency: string; frequency: string; monetary: string };
  dispatch: React.Dispatch<Action>;
}>({
  selectedIds: [],
  filters: {
    recency: "Tümü",
    frequency: "Tümü",
    monetary: "Tümü"
  },
  dispatch: () => null,
});

export const RFMProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <RFMContext.Provider
      value={{
        selectedIds: state.selectedIds,
        filters: state.filters,
        dispatch,
      }}
    >
      {children}
    </RFMContext.Provider>
  );
};