import { Button, Icon } from '@front-end/ui';

interface FindTableActionProps {
  data: any;
  onSelect: (item: any) => void;
  onClose: () => void;
  label?: string; 
}

export const FindTableAction = ({ 
  data, 
  onSelect, 
  onClose,
  label = "Selecionar" 
}: FindTableActionProps) => {
  return (
    <div className="flex justify-center">
      <Button 
        size="sm" 
        colorScheme="ghost" 
        tooltip="Selecionar"
        onClick={() => { 
          onSelect(data); 
          onClose(); 
        }}
      >
        <Icon icon="select" color="green" /> {label}
      </Button>
    </div>
  );
};