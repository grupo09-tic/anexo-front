import { useEffect, useState, useCallback } from "react";
import { useForm, PermissaoMatrixData } from "@front-end/common";
import { Modal, Button, TextField, Icon, useToast, Grid, useMessageBox,
  PermissaoMatrix, Label, GroupInfoId, Form } from "@front-end/ui";

import { CreatePerfilUsuarioSchema, UpdatePerfilUsuarioSchema } from "../../schemas";
import type { PerfilUsuarioDTO, CreatePerfilUsuarioInput, UpdatePerfilUsuarioInput } from "../../schemas";
import { PerfilUsuarioService, PermissaoService } from "../../services";

interface PerfilUsuarioProps {
  isOpen: boolean;
  onClose: (highlightedId?: string | number) => void;
  item: PerfilUsuarioDTO | null;
  mode: "create" | "edit" | "view";
}

export default function PerfilUsuarioModal({ isOpen, onClose, item, mode }: PerfilUsuarioProps) {
  const showMessageBox = useMessageBox();
  const { toast } = useToast();
  const isCreateMode = mode === "create";
  const isViewMode = mode === "view";
  
  const [matrixData, setMatrixData] = useState<PermissaoMatrixData>([]);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = 
    useForm<CreatePerfilUsuarioInput & UpdatePerfilUsuarioInput>({
      schema: isCreateMode ? CreatePerfilUsuarioSchema : UpdatePerfilUsuarioSchema,
    });

  useEffect(() => {
    if (isOpen) {
      if (item?.id) {
        PerfilUsuarioService.getById(Number(item.id)).then((res) => reset(res.data as PerfilUsuarioDTO));
      } else {
        reset();
      }

      const loadPermissions = async () => {
        try {
          let res;
          if (isCreateMode) res = await PermissaoService.getTemplate();
          else if (item?.id) res = await PermissaoService.getPermissionsByProfile(item.id.toString());

          const data = res?.data;
          setMatrixData(Array.isArray(data) ? data : (data?.data || []));
        } catch { toast({ variant: 'error', title: 'Erro ao carregar permissões' }); }
      };
      loadPermissions();
    }
  }, [isOpen, item, reset, isCreateMode, toast]);

  const handleTogglePermission = useCallback((rotinaId: string | number, acaoId: string | number) => {
    if (isViewMode) return;
    setMatrixData((prev) => prev.map((rotina: any) => {
      if (String(rotina.id) !== String(rotinaId)) return rotina;
      return { ...rotina, acoes: rotina.acoes.map((acao: any) => String(acao.id) === String(acaoId) ? { ...acao, checked: !acao.checked } : acao) };
    }));
  }, [isViewMode]);

  const onSubmit = async (data: CreatePerfilUsuarioInput & UpdatePerfilUsuarioInput) => {
    const { button } = await showMessageBox({
      title: `Confirmar Salvar`,
      message: `Deseja salvar o perfil de usuário "${data.nome}"?`,
      icon: 'warning',
      buttons: [
        { id: 'cancel', label: 'Cancelar', variant: 'outline' }, 
        { id: 'save', label: 'Salvar', variant: 'green' }
      ],
    });

    if (button !== "save") return;

    try {
      let hId: string | number = "";
      let pIdStr = "";

      if (isCreateMode) {
        const res = await PerfilUsuarioService.createPerfilUsuario(data as CreatePerfilUsuarioInput);
        hId = Number(res.id);
        pIdStr = res.id.toString();
      } else if (item?.id) {
        await PerfilUsuarioService.updatePerfilUsuario(String(item.id), data as UpdatePerfilUsuarioInput);
        hId = Number(item.id);
        pIdStr = item.id.toString();
      }

      const perms = matrixData.flatMap((rotina: any) => rotina.acoes.filter((acao: any) => acao.checked).map((acao: any) => ({ rotinaId: String(rotina.id), acaoId: String(acao.id) })));
      if (pIdStr) await PermissaoService.updatePermissions(pIdStr, perms);

      onClose(hId);
      toast({ variant: "success", title: "Perfil salvo!" });
    } catch (error) {
      const err = error as { response?: { data?: { error?: { message?: string } } } };
      const msg = err?.response?.data?.error?.message || "Erro ao salvar.";
      await showMessageBox({ title: "Erro", message: msg, icon: "warning", buttons: [{ id: "ok", label: "OK", variant: "blue" }] });
    }
  };

  const getTitle = () => {
    if (isCreateMode) return "Adicionar Perfil de Usuário";
    if (isViewMode) return "Visualizar Perfil de Usuário";
    return "Editar Perfil de Usuário";
  };

  return (
    <Modal isOpen={isOpen} onClose={() => onClose()} size="5xl">
      <Modal.Header>
        <Modal.Title>{getTitle()}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {!isCreateMode && item && <GroupInfoId id={item.id} createdAt={item.createdAt} updatedAt={item.updatedAt} />}
        <Form id="perfil-form" onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Grid.Row cols={12}>
              <Grid.Col cols={6}>
                <TextField
                  label="Nome do Perfil de Usuário"
                  required
                  disabled={isViewMode}
                  error={errors.nome?.message?.toString()}
                  {...register("nome")}
                />
              </Grid.Col>
            </Grid.Row>

            <Grid.Row cols={1}>
              <Label>Permissões de Acesso</Label>
              <PermissaoMatrix
                data={matrixData}
                onToggle={handleTogglePermission}
                disabled={isViewMode}
              />
            </Grid.Row>
          </Grid>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button colorScheme="outline" onClick={() => onClose()}>
          <Icon icon="close" /> {isViewMode ? "Fechar" : "Cancelar"}
        </Button>
        {!isViewMode && (
          <Button type="submit" form="perfil-form" colorScheme={isCreateMode ? "green" : "yellow"} disabled={isSubmitting}>
            <Icon icon={isSubmitting ? "loading" : "save"} /> Salvar
          </Button>
        )}
      </Modal.Footer>
    </Modal>
  );
}