import { useEffect } from 'react';
import { useForm, Rotina } from "@front-end/common";
import {
  Modal, 
  Button, 
  TextField, 
  Icon, 
  useToast, 
  useMessageBox, 
  Grid, 
  Select,
  MaskedTextField, 
  ListPaises, 
  ListUFs, 
  GroupInfoId, 
  Form
} from "@front-end/ui";
import {
  CidadeDTO, 
  CreateCidadeInput, 
  UpdateCidadeInput, 
  CreateCidadeSchema,
  UpdateCidadeSchema, 
  InitialValuesCidade,
} from "../../schemas";
import { CidadeService } from "../../services";

interface CidadeModalProps {
  isOpen: boolean;
  onClose: (highlightedId?: string | number) => void;
  item: CidadeDTO | null;
  mode: "create" | "edit" | "view";
}

export default function CidadeModal({ 
  isOpen, 
  onClose, 
  item, 
  mode 
}: CidadeModalProps) {
  const showMessageBox = useMessageBox();
  const { toast } = useToast();
  
  const isCreateMode = mode === "create";
  const isViewMode = mode === "view";

  const {
    register, 
    handleSubmit, 
    reset, 
    control, 
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateCidadeInput & UpdateCidadeInput>({
    schema: isCreateMode ? CreateCidadeSchema : UpdateCidadeSchema,
    defaultValues: InitialValuesCidade
  });

  useEffect(() => {
    if (isOpen) {
      if (item) {
        reset({ ...item, id: item.id } as CreateCidadeInput & UpdateCidadeInput);
      } else {
        reset(InitialValuesCidade);
      }
    }
  }, [isOpen, item, reset]);

  const onSubmit = async (data: CreateCidadeInput & UpdateCidadeInput) => {
    const { button } = await showMessageBox({
      title: `Confirmar Salvar`,
      message: `Deseja salvar os dados da cidade "${data.nome}"?`,
      icon: "warning",
      buttons: [
        { id: "cancel", label: "Cancelar", icon: "close", variant: "outline" },
        { id: "save", label: "Salvar", icon: "save", variant: "green" },
      ],
    });

    if (button !== "save") return;

    try {
      let hId: string | number = "";
      if (isCreateMode) {
        const res = await CidadeService.createCidade(data);
        hId = String(res.id);
      } else if (item) {
        await CidadeService.updateCidade(String(item.id), data);
        hId = String(item.id);
      }
      onClose(hId);
      toast({ variant: "success", title: "Salvo com sucesso!" });
    } catch (error) {
      const err = error as { response?: { data?: { error?: { message?: string } } } };
      const msg = err?.response?.data?.error?.message || "Erro ao salvar.";
      await showMessageBox({ 
        title: "Erro", 
        message: msg, 
        icon: "warning", 
        buttons: [{ id: "ok", label: "OK", variant: "blue" }] 
      });
    }
  };

  const getTitle = () => {
    if (isCreateMode) return 'Adicionar Cidade';
    if (isViewMode) return 'Visualizar Cidade';
    return 'Editar Cidade';
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={() => onClose()} 
      size="md"
    >
      <Modal.Header>
        <Modal.Title>{getTitle()}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {!isCreateMode && item && (
          <GroupInfoId 
            id={item.id} 
            createdAt={item.createdAt} 
            updatedAt={item.updatedAt} 
          />
        )}
        
        <Form id="cidade-form" onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Grid.Row cols={12}>
              <Grid.Col cols={3}>
                <MaskedTextField
                  name="id"
                  control={control}
                  label="Cód. IBGE"
                  required
                  mask="number"
                  inputMode="numeric"
                  disabled={!isCreateMode}
                  error={errors.id?.message?.toString()}
                /> 
              </Grid.Col>
              <Grid.Col cols={9}>
                <TextField
                  label="Nome da Cidade"
                  required
                  disabled={isViewMode}
                  error={errors.nome?.message?.toString()}
                  {...register("nome")}
                />
              </Grid.Col>
            </Grid.Row>

            <Grid.Row cols={2}>
              <Select
                name="uf"
                control={control}
                label="UF (Estado)"
                options={ListUFs}
                disabled={isViewMode}
                error={errors.uf?.message?.toString()}
              />

              <Select
                name="cPais"
                control={control}
                label="País"
                options={ListPaises}
                disabled={isViewMode}
                error={errors.cPais?.message?.toString()}
                onChange={(e: string | React.ChangeEvent<HTMLSelectElement>) => {
                  const val = typeof e === 'object' && e.target ? e.target.value : e;
                  const country = ListPaises.find(pais => pais.value == val);
                  if (country) setValue('pais', country.label);
                }}
              />
            </Grid.Row>
            <input type="hidden" {...register("pais")} />
          </Grid>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button 
          colorScheme="outline" 
          onClick={() => onClose()}
        >
          <Icon icon="close" /> {isViewMode ? "Fechar" : "Cancelar"}
        </Button>
        
        {!isViewMode && (
          <Button 
            type="submit" 
            form="cidade-form" 
            colorScheme={isCreateMode ? "green" : "yellow"} 
            disabled={isSubmitting}
          >
            <Icon icon={isCreateMode ? "save" : "edit"} /> Salvar
          </Button>
        )}
      </Modal.Footer>
    </Modal>
  );
}