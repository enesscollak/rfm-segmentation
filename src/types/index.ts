export interface RFMData {
    id: number;
    recency: number;
    frequency: number;
    monetary: number;
    frequencyScore?: number;
    monetaryScore?: number;
    recencyScore?: number;
}

export interface GridItemProps {
    items: RFMData[];
    x: number;
    y: number;
}

export interface SelectProps {
    label: string;
    options: string[];
    value: string;
    onChange: (val: string) => void;
}

export interface State {
    selectedIds: number[];
    filters: { recency: string; frequency: string; monetary: string };
}

export interface SkeletonProps {
    x: number;
    y: number;
}