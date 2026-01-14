
export enum BusinessUnit {
  LOGISTICS = 'logistics',
  DISTRIBUTION = 'distribution',
  NONE = 'none'
}

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  unit: BusinessUnit;
  onClick: () => void;
}

export interface FormData {
  name: string;
  email: string;
  unit: BusinessUnit;
  details: string;
}
