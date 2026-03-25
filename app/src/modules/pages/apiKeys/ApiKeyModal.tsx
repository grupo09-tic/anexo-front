import { useEffect, useState, useCallback } from 'react';
import { apiClient, useForm } from "@front-end/common";
import type { ApiListResponse } from "@front-end/common";
import { Modal, Button, TextField, Grid, Label, Icon, Alert, Card, Badge,
  GroupInfoId, Select, Form, useMessageBox, useToast } from "@front-end/ui";
import { ApiKeyDTO, CreateApiKeySchema, CreateApiKeyInput, InitialValuesApiKey } from "../../schemas";

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateApiKeyInput) => Promise<void>;
  item: ApiKeyDTO | null;
  createdKey?: string | null;
  projetoId?: number;
}

const PLACEHOLDER = { value: "", label: "Clique para selecionar..." };

type ProjetoOptionDTO = { id: string | number; nome: string };

export default function ApiKeyModal({
  isOpen,
  onClose,
  onSubmit: onSubmitProp, 
  item,
  createdKey,
  projetoId
}: ApiKeyModalProps) {
  const showMessageBox = useMessageBox(); 
  const { toast } = useToast();

  const isViewMode = !!item;
  const isSuccessMode = !!createdKey && !isViewMode;
  const [projetosOptions, setProjetosOptions] = useState([PLACEHOLDER]);

  const {
    register, reset, setValue, watch, handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<CreateApiKeyInput>({ 
    schema: CreateApiKeySchema,
    defaultValues: InitialValuesApiKey
  });

  const loadProjetos = useCallback(async () => {
    try {
      const response = await apiClient.client.get<ApiListResponse<ProjetoOptionDTO>>('/projeto', {
        params: { limit: 1000 },
      });

      const { data } = response.data;
      if (data) {
        const options = data.map((p) => ({ value: String(p.id), label: p.nome }));
        setProjetosOptions([PLACEHOLDER, ...options]);
      }
    } catch { toast({ variant: "error", title: "Erro ao carregar projetos" }); }
  }, [toast]);

  useEffect(() => {
    if (isOpen) {
      loadProjetos();
      if (item) {
        reset({ nome: item.nome, projetoId: item.projetoId ? Number(item.projetoId) : undefined });
      } else {
        reset({ ...InitialValuesApiKey, projetoId: projetoId ? Number(projetoId) : undefined });
      }
    }
  }, [isOpen, item, reset, projetoId, loadProjetos]);

  const handleInternalSubmit = async (data: CreateApiKeyInput) => {
    const { button } = await showMessageBox({
      title: "Confirmar Salvar",
      message: "Deseja gerar esta API Key?",
      icon: "warning",
      buttons: [
        { id: "cancel", label: "Cancelar", icon: "close", variant: "outline" },
        { id: "save", label: "Salvar", icon: "save", variant: "green" },
      ],
    });

    if (button !== "save") return;

    try {
      await onSubmitProp(data);
      toast({ variant: "success", title: "API Key gerada!" });
    } catch (error: any) {
      const msg = error?.response?.data?.error?.message || "Erro ao gerar chave.";
      await showMessageBox({ title: "Erro", message: String(msg), icon: "warning", buttons: [{ id: "ok", label: "OK", variant: "blue" }] });
    }
  };

  const getTitle = () => {
    if (isSuccessMode) return "Chave Gerada";
    if (isViewMode) return "Visualizar API Key"; 
    return "Adicionar API Key"; 
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      size="md"
    >
      <Modal.Header>
        <Modal.Title>{getTitle()}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {isViewMode && item && (
          <GroupInfoId 
            id={item.id} 
            createdAt={item.createdAt} 
          />
        )}
        <Form id="api-key-form" onSubmit={handleSubmit(handleInternalSubmit)}>
          <Grid>
            {isSuccessMode ? (
              <Grid.Row cols={12}>
                <Grid.Col cols={12}>
                  <Alert variant="warning" title="Atenção">
                    Copie sua chave agora. Você não poderá vê-la novamente.
                  </Alert>
                </Grid.Col>
                <Grid.Col cols={12}>
                  <Card>
                    <div className="flex items-center justify-between p-2">
                      <code className="text-blue-600 break-all">{createdKey}</code>
                      <Button
                        size="icon"
                        colorScheme="ghost"
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(createdKey || "");
                          toast({ title: "Copiado!" });
                        }}
                      >
                        <Icon icon="copy" />
                      </Button>
                    </div>
                  </Card>
                </Grid.Col>
              </Grid.Row>
            ) : (
              <>
                <Grid.Row cols={12}>
                  <Grid.Col cols={12}>
                    <TextField
                      label="Nome / Identificação"
                      required
                      disabled={isViewMode || isSubmitting}
                      error={errors.nome?.message?.toString()}
                      {...register("nome")}
                    />
                  </Grid.Col>
                </Grid.Row>

                <Grid.Row cols={12}>
                  <Grid.Col cols={12}>
                    <Select
                      label="Projeto Vinculado"
                      disabled={isViewMode || isSubmitting || !!projetoId}
                      options={projetosOptions}
                      value={watch("projetoId") ? String(watch("projetoId")) : ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        setValue("projetoId", Number(val), { shouldValidate: true });
                      }}
                      error={errors.projetoId?.message?.toString()}
                    />
                  </Grid.Col>
                </Grid.Row>

                <Grid.Row cols={12}>
                  <Grid.Col cols={12}>
                    <TextField 
                      label="Validade (Expira em)" 
                      value={
                        isViewMode
                          ? (item?.expiresAt ? new Date(item.expiresAt).toLocaleDateString('pt-BR') : "-")
                          : new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toLocaleDateString('pt-BR')
                      } 
                      disabled 
                      readOnly 
                    />
                  </Grid.Col>
                </Grid.Row>

                {isViewMode && item && (
                  <>
                    <Grid.Row cols={12}>
                      <Grid.Col cols={7}>
                        <TextField label="Prefixo" value={item.prefix} disabled readOnly />
                      </Grid.Col>
                      <Grid.Col cols={5}>
                        <Label>Situação</Label>
                        <Badge fullWidth colorScheme={item.ativo ? "green" : "red"}>
                          {item.ativo ? 'Ativa' : 'Inativa'}
                        </Badge>
                      </Grid.Col>
                    </Grid.Row>
                  </>
                )}
              </>
            )}
          </Grid>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button colorScheme="outline" onClick={onClose}>
          <Icon icon="close" /> {isSuccessMode ? "Concluir" : "Fechar"}
        </Button>
        {!isViewMode && !isSuccessMode && (
          <Button type="submit" form="api-key-form" colorScheme="green" disabled={isSubmitting}>
            <Icon icon="save" /> {isSubmitting ? "Gerando..." : "Gerar Chave"}
          </Button>
        )}
      </Modal.Footer>
    </Modal>
  );
}
