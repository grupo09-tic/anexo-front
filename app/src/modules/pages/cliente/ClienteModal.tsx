import { useEffect, useState, useMemo } from "react";
import { useForm, Rotina } from "@front-end/common";
import { UtilsService } from "@front-end/common/src/services/utils.service";
import {
  Modal,
  Button,
  TextField,
  TextArea,
  Icon,
  useToast,
  useMessageBox,
  Select,
  MaskedTextField,
  Grid,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Form,
  GroupInfoId,
  Checkbox,
} from "@front-end/ui";
import { isValidCNPJ } from "@front-end/common/src/utils";
import {
  CreateClienteSchema,
  UpdateClienteSchema,
  ClienteDTO,
  CreateClienteInput,
  UpdateClienteInput,
  InitialValuesCliente,
} from "../../schemas";
import { ClienteService, CidadeService } from "../../services";
import CidadeFind from "../cidade/CidadeFind";
import LogTimelineModal from '../log/LogTimelineModal';

interface ClienteModalProps {
  isOpen: boolean;
  onClose: (highlightedId?: string | number) => void;
  item: ClienteDTO | null;
  mode: "create" | "edit" | "view";
}

export default function ClienteModal({ isOpen, onClose, item, mode }: ClienteModalProps) {
  const { toast } = useToast();
  const showMessageBox = useMessageBox();

  const isCreateMode = mode === "create";
  const isViewMode = mode === "view";
  
  const [activeTab, setActiveTab] = useState("geral");
  const [isLoadingCep, setIsLoadingCep] = useState(false);
  const [isLoadingCnpj, setIsLoadingCnpj] = useState(false);
  const [isCidadeFindOpen, setIsCidadeFindOpen] = useState(false);
  const [manualCidadeDisplay, setManualCidadeDisplay] = useState({ nome: "", uf: "" });
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    getValues,
    trigger,
    clearErrors,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CreateClienteInput | UpdateClienteInput>({
    schema: isCreateMode ? CreateClienteSchema : UpdateClienteSchema,
    mode: "onBlur",
    defaultValues: InitialValuesCliente,
  });

  const tipoInscricao = watch("tipoInscricao");
  const watchedCidadeId = watch("cidadeId");
  const isPJ = Number(tipoInscricao) === 1;

  const cidadeDisplay = useMemo(() => {
    if (manualCidadeDisplay.nome) return manualCidadeDisplay;
    const itemCity = item?.cidade;
    if (itemCity?.nome && item?.cidadeId === watchedCidadeId) {
      return { nome: itemCity.nome, uf: itemCity.uf || "" };
    }
    return { nome: watchedCidadeId ? `Cód: ${watchedCidadeId}` : "", uf: "" };
  }, [manualCidadeDisplay, item, watchedCidadeId]);

  useEffect(() => {
    if (isOpen) {
      if (item) {
        reset({
          ...item,
          tipoInscricao: item.tipoInscricao ?? 1,
          razaoSocial: item.razaoSocial ?? "", 
          ativo: item.ativo ?? true,
          revenda: item.revenda ?? false,
          idAnexo: item.idAnexo ? Number(item.idAnexo) : null,
          cnpjCpf: item.cnpjCpf || "",
          fone: item.fone || "",
          cep: item.cep || "",
        });
      } else {
        reset(InitialValuesCliente);
      }
    }
  }, [isOpen, item, reset]);

  const handleSearchCnpj = async () => {
    const cnpjRaw = getValues("cnpjCpf") || "";
    const cnpj = cnpjRaw.replace(/\D/g, "");

    if (cnpj.length !== 14 || !isValidCNPJ(cnpj)) {
      toast({ variant: "warning", title: "CNPJ inválido para busca." });
      return;
    }

    setIsLoadingCnpj(true);
    
    try {
      const data = await UtilsService.getCnpj(cnpj);
      if (data) {
        setValue("razaoSocial", data.razaoSocial, { shouldDirty: true, shouldValidate: true });
        setValue("nomeFantasia", data.nomeFantasia || data.razaoSocial, { shouldDirty: true, shouldValidate: true });
        setValue("cep", data.cep.replace(/\D/g, ""), { shouldDirty: true, shouldValidate: true });
        setValue("endereco", data.logradouro, { shouldDirty: true, shouldValidate: true });
        setValue("num", data.numero, { shouldDirty: true, shouldValidate: true });
        setValue("bairro", data.bairro, { shouldDirty: true, shouldValidate: true });
        setValue("email", data.email?.toLowerCase() || "", { shouldDirty: true, shouldValidate: true });
        setValue("fone", data.telefone?.replace(/\D/g, "") || "", { shouldDirty: true, shouldValidate: true });

        if (data.cidadeIbge) {
          try {
            const resCid = await CidadeService.getById(String(data.cidadeIbge));
            if (resCid.data) {
              setValue("cidadeId", BigInt(resCid.data.id));
              setManualCidadeDisplay({ nome: resCid.data.nome, uf: resCid.data.uf });
            }
          } catch {
            setManualCidadeDisplay({ nome: data.cidade, uf: data.uf });
          }
        }
        toast({ variant: "success", title: "Dados importados!" });
      }
    } catch {
      toast({ variant: "error", title: "Erro ao consultar o CNPJ." });
    } finally {
      setIsLoadingCnpj(false);
    }
  };

  const handleSearchCep = async () => {
    if (isViewMode) return;
    const cleanCep = getValues("cep")?.replace(/\D/g, "") || "";
    if (cleanCep.length !== 8) return;
    
    setIsLoadingCep(true);
    
    try {
      const endereco = await UtilsService.getCep(cleanCep);
      if (endereco?.cidade) {
        setValue("endereco", endereco.logradouro || "", { shouldValidate: true, shouldDirty: true });
        setValue("bairro", endereco.bairro || "", { shouldValidate: true, shouldDirty: true });
        
        try {
          const res = await CidadeService.getByNomeUF(endereco.cidade, endereco.uf);
          if (res.data) {
            setValue("cidadeId", BigInt(res.data.id), { shouldValidate: true, shouldDirty: true });
            setManualCidadeDisplay({ nome: res.data.nome, uf: res.data.uf });
          }
        } catch {
          setManualCidadeDisplay({ nome: endereco.cidade, uf: endereco.uf });
        }
      }
    } catch {
      toast({ variant: "error", title: "Erro ao buscar CEP." });
    } finally {
      setIsLoadingCep(false);
    }
  };

  const onSubmit = async (data: CreateClienteInput | UpdateClienteInput) => {
    const { button } = await showMessageBox({
      title: `Confirmar Salvar`,
      message: `Deseja salvar os dados do cliente?`,
      icon: "warning",
      buttons: [
        { id: "cancel", label: "Cancelar", icon: "close", variant: "outline" },
        { id: "save", label: "Salvar", icon: "save", variant: "green" },
      ],
    });

    if (button !== "save") return;

    try {
      if (isCreateMode) {
        await ClienteService.createCliente(data as CreateClienteInput);
      } else if (item) {
        await ClienteService.updateCliente(String(item.id), data as UpdateClienteInput);
      }
      
      onClose();
      toast({ variant: "success", title: "Cliente salvo com sucesso!" });
    } catch (error) {
      const err = error as { response?: { data?: { error?: { message?: string } } } };
      const msg = err?.response?.data?.error?.message || "Erro ao processar dados.";
      await showMessageBox({ 
        title: "Erro", 
        message: String(msg), 
        icon: "warning", 
        buttons: [{ id: "ok", label: "Entendido", variant: "blue" }] 
      });
    }
  };

  const getTitle = () => {
    if (isCreateMode) return "Adicionar Cliente";
    if (isViewMode) return "Visualizar Cliente";
    return "Editar Cliente";
  };

  const renderEndereco = () => (
    <Grid>
      <Grid.Row cols={12}>
        <Grid.Col cols={8}>
          <TextField 
            label="E-mail" 
            type="email" 
            required={isCreateMode}
            disabled={isViewMode} 
            error={errors.email?.message?.toString()} 
            {...register("email")} 
          />
        </Grid.Col>
        
        <Grid.Col cols={4}>
          <MaskedTextField 
            control={control} 
            name="fone" 
            label="Telefone" 
            mask="phone" 
            inputMode="numeric"
            required={isCreateMode}
            placeholder="(00) 00000-0000" 
            disabled={isViewMode} 
          />
        </Grid.Col>
      </Grid.Row>

      <Grid.Row cols={12}>
        <Grid.Col cols={2}>
          <MaskedTextField 
            control={control} 
            name="cep" 
            label="CEP" 
            mask="cep" 
            inputMode="numeric"
            required={isCreateMode}
            placeholder="00000-000" 
            disabled={isViewMode || isLoadingCep} 
            suffixIcon={
              !isViewMode && (
                <Icon icon={isLoadingCep ? "loading" : "search"} onClick={handleSearchCep} />
              )
            } 
          />
        </Grid.Col>
        
        <Grid.Col cols={7}>
          <TextField 
            label="Endereço" 
            required={isCreateMode}
            disabled={isViewMode} 
            error={errors.endereco?.message?.toString()} 
            {...register("endereco")} 
          />
        </Grid.Col>
        
        <Grid.Col cols={3}>
          <TextField 
            label="Número" 
            inputMode="numeric"
            required={isCreateMode}
            disabled={isViewMode} 
            error={errors.num?.message?.toString()} 
            {...register("num")} 
          />
        </Grid.Col>
      </Grid.Row>

      <Grid.Row cols={12}>
        <Grid.Col cols={3}>
          <TextField 
            label="Complemento" 
            disabled={isViewMode} 
            {...register("comp")} 
          />
        </Grid.Col>
        
        <Grid.Col cols={4}>
          <TextField 
            label="Bairro" 
            required={isCreateMode}
            disabled={isViewMode} 
            error={errors.bairro?.message?.toString()} 
            {...register("bairro")} 
          />
        </Grid.Col>
        
        <Grid.Col cols={5}>
          <TextField 
            label="Cidade / UF" 
            value={cidadeDisplay.nome ? `${cidadeDisplay.nome} / ${cidadeDisplay.uf}` : ""} 
            readOnly 
            required={isCreateMode}
            onClick={() => !isViewMode && setIsCidadeFindOpen(true)}
            style={{ cursor: !isViewMode ? "pointer" : "default" }}
            suffixIcon={
              !isViewMode && (
                <Icon icon="find" onClick={() => setIsCidadeFindOpen(true)} />
              )
            } 
            error={errors.cidadeId?.message?.toString()} 
          />
        </Grid.Col>
      </Grid.Row>

      <Grid.Row cols={12}>
        <Grid.Col cols={12}>
          <TextArea 
            label="Observação" 
            disabled={isViewMode} 
            rows={2} 
            {...register("obs")} 
          />
        </Grid.Col>
      </Grid.Row>
    </Grid>
  );

  return (
    <Modal hasTabs={!isCreateMode} isOpen={isOpen} onClose={() => onClose()} size="5xl">
      <Modal.Header>
        <Modal.Title>{getTitle()}</Modal.Title>
      </Modal.Header>

      <Modal.Body minHeight={isCreateMode ? "auto" : "lg"} scrollable>
        {!isCreateMode && item && (
          <GroupInfoId 
            id={item.id} 
            createdAt={item.createdAt} 
            updatedAt={item.updatedAt} 
            onLogClick={() => setIsLogModalOpen(true)}
          />
        )}

        <Form id="cliente-form" onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Grid.Row cols={12}>
              {!isCreateMode && (
                <Grid.Col cols={2}>
                  <Select 
                    label="Situação" 
                    disabled={isViewMode} 
                    options={[
                      { value: "true", label: "Ativo" }, 
                      { value: "false", label: "Inativo" }
                    ]}
                    value={String(watch("ativo") ?? "true")} 
                    onChange={(e) => setValue("ativo", e.target.value === "true")} 
                  />
                </Grid.Col>
              )}
              <Grid.Col cols={2}>
                <TextField 
                  label="ID Anexo" 
                  inputMode="numeric" 
                  disabled={isViewMode} 
                  {...register("idAnexo")} 
                />
              </Grid.Col>

              <Grid.Col cols={2} align="center">
                <Checkbox 
                  label="Revenda?" 
                  disabled={isViewMode} 
                  checked={watch("revenda") ?? false} 
                  onChange={(checked) => setValue("revenda", !!checked)} 
                  alignWithInputs
                />
              </Grid.Col>

              <Grid.Col cols={3}>
                <Select
                  label="Tipo Inscrição"
                  disabled={isViewMode}
                  options={[
                    { value: "1", label: "Jurídica (CNPJ)" }, 
                    { value: "0", label: "Física (CPF)" }
                  ]}
                  value={String(tipoInscricao)}
                  onChange={(e) => {
                    const val = Number(e.target.value) === 1 ? (1 as 1) : (0 as 0);
                    setValue("tipoInscricao", val);
                    setValue("cnpjCpf", "");
                    clearErrors(["cnpjCpf", "razaoSocial"]);
                  }}
                />
              </Grid.Col>
              
              <Grid.Col cols={3}>
                <MaskedTextField
                  control={control}
                  name="cnpjCpf"
                  inputMode="numeric"
                  mask={isPJ ? "cnpj" : "cpf"}
                  label={isPJ ? "CNPJ" : "CPF"}
                  placeholder={isPJ ? "00.000.000/0000-00" : "000.000.000-00"}
                  disabled={isViewMode}
                  onBlur={() => trigger("cnpjCpf")}
                  required
                  suffixIcon={
                    isPJ && !isViewMode && (
                      <Icon 
                        icon={isLoadingCnpj ? "loading" : "search"} 
                        onClick={handleSearchCnpj} 
                      />
                    )
                  }
                />
              </Grid.Col>
            </Grid.Row>

            <Grid.Row cols={12}>              
              <Grid.Col cols={6}>
                <TextField 
                  label={isPJ ? "Razão Social" : "Nome"} 
                  required
                  disabled={isViewMode} 
                  error={errors.razaoSocial?.message?.toString()} 
                  {...register("razaoSocial")} 
                />
              </Grid.Col>
              <Grid.Col cols={6}>
                <TextField 
                  label={isPJ ? "Nome Fantasia" : "Nome Social"} 
                  disabled={isViewMode} 
                  error={errors.nomeFantasia?.message?.toString()} 
                  {...register("nomeFantasia")} 
                />
              </Grid.Col>
            </Grid.Row>
          </Grid>

          renderEndereco()
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button colorScheme="outline" onClick={() => onClose()}>
          <Icon icon="close" /> {isViewMode ? "Fechar" : "Cancelar"}
        </Button>
        
        {!isViewMode && (
          <Button 
            type="submit" 
            form="cliente-form" 
            colorScheme={isCreateMode ? "green" : "yellow"} 
            disabled={isSubmitting}
          >
            <Icon icon={isCreateMode ? "save" : "edit"} /> Salvar
          </Button>
        )}
      </Modal.Footer>

      {isCidadeFindOpen && (
        <CidadeFind 
          isOpen={isCidadeFindOpen} 
          onClose={() => setIsCidadeFindOpen(false)} 
          onSelect={(cidade) => {
            setValue("cidadeId", BigInt(cidade.id), { shouldValidate: true, shouldDirty: true });
            setManualCidadeDisplay({ nome: cidade.nome ?? "", uf: cidade.uf });
            setIsCidadeFindOpen(false);
          }} 
        />
      )}

      {isLogModalOpen && item?.id && (
        <LogTimelineModal 
          isOpen={isLogModalOpen} 
          onClose={() => setIsLogModalOpen(false)} 
          rotinaId={Rotina.CLIENTE} 
          masterId={BigInt(item.id)} 
        />
      )}
    </Modal>
  );
}