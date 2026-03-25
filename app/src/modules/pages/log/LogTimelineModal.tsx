import { Button, Card, Modal, LogTimeline, Icon } from "@front-end/ui";
import { useApiList } from "@front-end/common";
import { FindLogInput, LogDTO } from "../../schemas";
import { LogService } from "../../services";

interface LogTimelineModalProps {
  isOpen: boolean;
  onClose: () => void;
  rotinaId: number; 
  masterId: bigint;
}

export default function LogTimelineModal({
  isOpen,
  onClose,
  rotinaId,
  masterId,
}: LogTimelineModalProps) {
  const { list, loading } = useApiList<LogDTO, FindLogInput>(
    LogService.getAll, 
    {
      initialFilters: { 
        rotinaId: [String(rotinaId)], 
        masterId: String(masterId)    
      },
      paginationOptions: {
        initialSortField: "createdAt",
        initialSortDirection: "desc",
      },
      fetchOnMount: true,
    }
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <Modal.Header>
        <Modal.Title>Log de Alterações</Modal.Title>
      </Modal.Header>
      <Modal.Body scrollable>
        <Card>
          <LogTimeline          
            isLoading={loading}
            data={list.map(item => ({
              key: BigInt(item.id), 
              acao: item.acao?.nome,
              dataHora: item.createdAt,
              descricao: item.descricao,
              usuario: item.usuario?.nome,
            }))}            
          /> 
        </Card>
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={onClose} colorScheme="outline">
          <Icon icon="close" /> Fechar
        </Button>
      </Modal.Footer>
    </Modal>
  );
}