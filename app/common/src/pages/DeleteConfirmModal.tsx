import { useEffect } from "react";
import { Modal, Button, Icon, TextArea } from "@front-end/ui";
import { useForm, parseBold } from "@front-end/common";
import { DeleteSchema, DeleteFormValues } from "../schemas/delete.schema";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (data: DeleteFormValues) => Promise<void>;
  entityName: string;
  itemName: string;
  message?: React.ReactNode; 
}

const renderMessage = (msg: React.ReactNode) => {
  if (typeof msg === 'string') {
    return msg.split(/(\*\*.*?\*\*)/g).map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  }
  return msg;
};

export const DeleteConfirmModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  entityName, 
  itemName,
  message 
}: Props) => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<DeleteFormValues>({
    schema: DeleteSchema,
    defaultValues: { motivoExclusao: "" }
  });

  useEffect(() => {
    if (isOpen) reset({ motivoExclusao: "" });
  }, [isOpen, reset]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" closeIconColor="white">
      <form onSubmit={handleSubmit(onConfirm)}>
        <Modal.Header>
          <Modal.Title colorScheme="red">Confirmar Exclusão de {entityName}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <div className="mb-4 flex gap-4">
            <Icon icon="warning" color="orange" className="shrink-0 mt-4" />
            <div style={{ wordBreak: 'break-word', width: '100%' }}>    
              <p>
                {message 
                  ? parseBold(message, true) 
                  : <>Deseja excluir {parseBold(itemName)}?</>
                }
                {" "}Esta ação é irreversível.
              </p>
            </div>
          </div>

          <TextArea
            label="Motivo da exclusão (min. 15 caracteres)"
            {...register("motivoExclusao")}
            error={errors.motivoExclusao?.message as string}
            rows={9}
            autoFocus
          />
        </Modal.Body>
        <Modal.Footer>
          <Button type="button" colorScheme="outline" onClick={onClose}><Icon icon="close" /> Cancelar</Button>
          <Button type="submit" colorScheme="red" disabled={isSubmitting}><Icon icon="delete" /> Confirmar Exclusão</Button>
        </Modal.Footer>
      </form>
    </Modal>
  );
};