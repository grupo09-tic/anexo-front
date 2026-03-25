import { useEffect, useState, useCallback } from "react";
import { useForm, Rotina } from "@front-end/common";
import {
  Modal,
  Button,
  TextField,
  Icon,
  useToast,
  Select,
  ImageUpload,
  useMessageBox,
  Grid,
  GroupInfoId,
  Form,
} from "@front-end/ui";
import {
  CreateUsuarioSchema,
  UpdateUsuarioSchema,
  UsuarioDTO,
  UsuarioFormData,
  defaultCreateUsuarioValues,
  CreateUsuarioInput,
  UpdateUsuarioInput,
  PerfilUsuarioDTO,
  ClienteDTO,
} from "../../schemas";
import {
  PerfilUsuarioService,
  UsuarioService,
  ClienteService,
} from "../../services";
import PerfilUsuarioFind from "../perfilUsuario/PerfilUsuarioFind";
import ClienteFind from "../cliente/ClienteFind";

interface UsuarioModalProps {
  isOpen: boolean;
  onClose: (highlightedId?: string | number) => void;
  item: UsuarioDTO | null;
  mode: "create" | "edit" | "view";
}

const STATUS_OPTIONS = [
  { value: "true", label: "Ativo" },
  { value: "false", label: "Inativo" },
];

const PLACEHOLDER = { value: "", label: "Clique para selecionar..." };

export default function UsuarioModal({ isOpen, onClose, item, mode }: UsuarioModalProps) {
  const showMessageBox = useMessageBox();
  const { toast } = useToast();

  const isCreateMode = mode === "create";
  const isViewMode = mode === "view";

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [listPerfil, setListPerfil] = useState([PLACEHOLDER]);
  const [listRevenda, setListRevenda] = useState([PLACEHOLDER]);
  
  const [isPerfilFindOpen, setIsPerfilFindOpen] = useState(false);
  const [isRevendaFindOpen, setIsRevendaFindOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<UsuarioFormData>({
    schema: isCreateMode ? CreateUsuarioSchema : UpdateUsuarioSchema,
    mode: "onBlur", 
    defaultValues: defaultCreateUsuarioValues,
  });

  const loadOptions = useCallback(async () => {
    try {
      const [resP, resR] = await Promise.all([
        PerfilUsuarioService.getAll({}),
        ClienteService.getAll({ revenda: true }),
      ]);

      const perfis = resP.data.map((perfil: PerfilUsuarioDTO) => ({
        value: String(perfil.id),
        label: perfil.nome,
      }));
      
      const revendas = resR.data.map((revenda: ClienteDTO) => ({
        value: String(revenda.id),
        label: revenda.razaoSocial ?? "Sem Nome",
      }));

      const revendaIdItem = item?.revendaId || item?.revenda?.id;
      if (revendaIdItem && !revendas.some((revendaItem) => revendaItem.value === String(revendaIdItem))) {
        revendas.push({
          value: String(revendaIdItem),
          label: item?.revenda?.razaoSocial || "Revenda Selecionada",
        });
      }

      setListPerfil([PLACEHOLDER, ...perfis]);
      setListRevenda([PLACEHOLDER, ...revendas]);

      if (item) {
        if (revendaIdItem) setValue("revendaId", Number(revendaIdItem));
        const perfilIdItem = item.perfilUsuarioId || item.perfilUsuario?.id;
        if (perfilIdItem) setValue("perfilUsuarioId", Number(perfilIdItem));
      }
    } catch {
      toast({ variant: "error", title: "Erro ao carregar dados" });
    }
  }, [item, setValue, toast]);

  useEffect(() => {
    if (isOpen) {
      if (item) {
        const revendaIdItem = item.revendaId || item.revenda?.id;
        const perfilIdItem = item.perfilUsuarioId || item.perfilUsuario?.id;
        reset({
          ...item,
          perfilUsuarioId: perfilIdItem ? Number(perfilIdItem) : 0,
          revendaId: revendaIdItem ? Number(revendaIdItem) : undefined,
          avatar: item.avatar || undefined,
          senha: "",
          confirmacaoSenha: "",
        });
      } else {
        reset(defaultCreateUsuarioValues);
      }
      
      loadOptions().then(() => {
        clearErrors();
      });
    } else {
      setAvatarFile(null);
      clearErrors();
    }
  }, [isOpen, item, reset, loadOptions, clearErrors]);

  const onSubmit = async (formData: UsuarioFormData) => {
    const { button } = await showMessageBox({
      title: "Confirmar Salvar",
      message: `Deseja salvar os dados de "${formData.nome}"?`,
      icon: "warning",
      buttons: [
        { id: "cancel", label: "Cancelar", icon: "close", variant: "outline" },
        { id: "save", label: "Salvar", icon: "save", variant: "green" },
      ],
    });

    if (button !== "save") return;

    try {
      let finalId: string | number = "";

      if (isCreateMode) {
        const res = await UsuarioService.createUsuario(formData as CreateUsuarioInput);
        finalId = res.id;
      } else if (item) {
        const { senha, confirmacaoSenha, ...updateData } = formData;

        const updatePayload: UpdateUsuarioInput = {
          ...updateData,
          id: item.id.toString(),
          perfilUsuarioId: Number(formData.perfilUsuarioId),
          revendaId: formData.revendaId ? Number(formData.revendaId) : null,
        };

        await UsuarioService.updateUsuario(item.id.toString(), updatePayload);
        finalId = item.id;
      }

      if (avatarFile && finalId) await UsuarioService.uploadAvatar(finalId.toString(), avatarFile);

      onClose(finalId);
      toast({ variant: "success", title: "Usuário salvo!" });
    } catch (error) {
      await showMessageBox({ 
        title: "Erro", 
        message: "Erro ao salvar o usuário.", 
        icon: "warning", 
        buttons: [{ id: "ok", label: "OK", variant: "blue" }] 
      });
    }
  };

  const getTitle = () => {
    if (isCreateMode) return "Adicionar Usuário";
    if (isViewMode) return "Visualizar Usuário";
    return "Editar Usuário";
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={() => onClose()} 
      size="2xl"
    >
      <Modal.Header>
        <Modal.Title>{getTitle()}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {!isCreateMode && item && <GroupInfoId id={item.id} createdAt={item.createdAt} updatedAt={item.updatedAt} />}
        
        <Form id="usuario-form" onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Grid.Row cols={12}>
              <Grid.Col cols={3} align="center">
                <ImageUpload
                  variant="avatar"
                  value={avatarFile || item?.avatar || null}
                  onChange={setAvatarFile}
                  label="Foto"
                />
              </Grid.Col>

              <Grid.Col cols={9}>
                {!isCreateMode && (
                  <Grid.Row cols={2}>
                    <Select
                      label="Status"
                      options={STATUS_OPTIONS}
                      value={String(watch("ativo"))}
                      onChange={(e) => setValue("ativo", e.target.value === "true")}
                      disabled={isViewMode}
                    />
                  </Grid.Row>
                )}

                <Grid.Row cols={1}>
                  <TextField 
                    label="Nome" 
                    required 
                    disabled={isViewMode} 
                    error={errors.nome?.message?.toString()}
                    {...register("nome")} 
                  />

                  <TextField 
                    label="Email" 
                    required 
                    type="email" 
                    disabled={isViewMode} 
                    error={errors.email?.message?.toString()}
                    {...register("email")} 
                  />
                  
                  <Select
                    label="Perfil de Usuário"
                    disabled={isViewMode}
                    options={listPerfil}
                    value={watch("perfilUsuarioId") ? String(watch("perfilUsuarioId")) : ""}
                    onChange={(e) => {
                        const val = e.target.value;
                        setValue("perfilUsuarioId", Number(val), { shouldValidate: true });
                    }}
                    error={errors.perfilUsuarioId?.message?.toString()}
                    suffixIcon={!isViewMode && (
                      <Icon 
                        icon="find" 
                        onClick={() => setIsPerfilFindOpen(true)} 
                      />
                    )}
                  />

                  <Select
                    label="Revenda"
                    disabled={isViewMode}
                    options={listRevenda}
                    value={watch("revendaId") ? String(watch("revendaId")) : ""}
                    onChange={(e) => setValue("revendaId", e.target.value ? Number(e.target.value) : undefined)}
                    error={errors.revendaId?.message?.toString()}
                    suffixIcon={!isViewMode && (
                      <Icon 
                        icon="find" 
                        onClick={() => setIsRevendaFindOpen(true)} 
                      />
                    )}
                  />
                </Grid.Row>

                {isCreateMode && (
                  <Grid.Row cols={2}>
                    <TextField 
                      label="Senha" 
                      type="password" 
                      required 
                      error={errors.senha?.message?.toString()}
                      {...register("senha")} 
                    />
                    <TextField 
                      label="Confirmar" 
                      type="password" 
                      required 
                      error={errors.confirmacaoSenha?.message?.toString()}
                      {...register("confirmacaoSenha")} 
                    />
                  </Grid.Row>
                )}
              </Grid.Col>
            </Grid.Row>
          </Grid>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button colorScheme="outline" onClick={() => onClose()}>
          <Icon icon="close" /> 
          {isViewMode ? "Fechar" : "Cancelar"}
        </Button>
        {!isViewMode && (
          <Button
            type="submit"
            form="usuario-form"
            colorScheme={isCreateMode ? "green" : "yellow"}
            disabled={isSubmitting}
          >
            <Icon icon={isCreateMode ? "save" : "edit"} /> 
            Salvar
          </Button>
        )}
      </Modal.Footer>

      {isPerfilFindOpen && (
        <PerfilUsuarioFind 
          isOpen={isPerfilFindOpen} 
          onClose={() => setIsPerfilFindOpen(false)} 
          onSelect={(perfil) => { 
            setValue("perfilUsuarioId", Number(perfil.id)); 
            clearErrors("perfilUsuarioId"); 
            setIsPerfilFindOpen(false); 
          }} 
        />
      )}
      
      {isRevendaFindOpen && (
        <ClienteFind 
          isOpen={isRevendaFindOpen} 
          onClose={() => setIsRevendaFindOpen(false)} 
          filterRevenda 
          onSelect={(cliente) => { 
            setValue("revendaId", Number(cliente.id)); 
            clearErrors("revendaId"); 
            setIsRevendaFindOpen(false); 
          }} 
        />
      )}
    </Modal>
  );
}