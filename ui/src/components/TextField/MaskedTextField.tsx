import React from 'react';
import { TextField, type TextFieldProps } from '../TextField';
import { useController, type Control, type FieldValues, type Path, type PathValue } from 'react-hook-form';
import { formatCEP, formatCNPJ, formatCPF, formatCurrency, formatPhone, maskPhone } from '@front-end/common';

type Mask = 'cpf' | 'cnpj' | 'cep' | 'phone' | 'currency' | 'number';

// 1. Interface genérica para o formulário
export interface MaskedTextFieldProps<T extends FieldValues = FieldValues> extends Omit<TextFieldProps, 'onChange' | 'type'> {
  mask?: Mask;
  onChangeValue?: (value: string) => void;
  name?: Path<T>;
  control?: Control<T>;
}

const applyMask = (val: string | number | readonly string[] | undefined, mask?: Mask): string => {
  if (val === undefined || val === null) return '';
  const strVal = String(val).replace(/\D/g, ''); 
  if (!mask || strVal === '') return strVal;

  switch (mask) {
    case 'number': return strVal;
    case 'currency': {
      const numberValue = parseFloat(strVal) / 100;
      return formatCurrency(numberValue);
    }
    case 'cpf': return maskCPF(strVal); 
    case 'cnpj': return maskCNPJ(strVal);
    case 'cep': return maskCEP(strVal);
    case 'phone': return maskPhone(strVal);
    default: return strVal;
  }
};

const getInputMode = (mask?: Mask): React.HTMLAttributes<HTMLInputElement>['inputMode'] => {
  if (mask && ['number', 'currency', 'cep', 'phone', 'cpf', 'cnpj'].includes(mask)) {
    return 'numeric';
  }
  return 'text';
};

// 2. Base aceita exatamente os mesmos tipos de value que o TextField (string | number | etc)
const MaskedTextFieldBase = React.forwardRef<HTMLInputElement, Omit<MaskedTextFieldProps<FieldValues>, 'control' | 'name'> & { value?: TextFieldProps['value'], onChange?: React.ChangeEventHandler<HTMLInputElement> }>(
  ({ mask, onChangeValue, value, onChange, align, ...props }, ref) => {

    const formattedValue = applyMask(value, mask);

    const handleBaseChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const rawValue = e.target.value;
      const cleaned = rawValue.replace(/\D/g, '');

      if (onChange) {
        // Criamos o evento sintético para o React
        const eventClone = {
          ...e,
          target: {
            ...e.target,
            value: cleaned
          }
        };
        onChange(eventClone);
      }

      if (onChangeValue) {
        onChangeValue(cleaned);
      }
    };

    return (
      <TextField
        {...props}
        ref={ref}
        align={align}
        value={formattedValue}
        onChange={handleBaseChange}
        type="text"
        inputMode={getInputMode(mask)}
      />
    );
  });

MaskedTextFieldBase.displayName = 'MaskedTextFieldBase';

function MaskedTextFieldController<T extends FieldValues>({
  control,
  name,
  mask,
  onChangeValue,
  ...props
}: MaskedTextFieldProps<T>) {
  const { field: { onChange, value, ...fieldProps }, fieldState } = useController({
    name: name as Path<T>,
    control,
    defaultValue: props.defaultValue as PathValue<T, Path<T>>,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onChange(val);

    if (onChangeValue) {
      onChangeValue(val);
    }
  };

  return (
    <MaskedTextFieldBase
      {...props}
      {...fieldProps}
      value={value as TextFieldProps['value']}
      mask={mask}
      onChange={handleChange}
      error={fieldState.error?.message || props.error}
    />
  );
}

// 3. Função de renderização que decide entre Controller ou Base pura
function MaskedTextFieldRender<T extends FieldValues>(
  props: MaskedTextFieldProps<T>,
  ref: React.ForwardedRef<HTMLInputElement>
) {
  if (props.control && props.name) {
    return <MaskedTextFieldController {...props} />;
  }

  // Desestruturamos para garantir que o spread não envie props de controle para a base
  const { control, name, ...baseProps } = props;
  return <MaskedTextFieldBase {...baseProps} ref={ref} />;
}

export const MaskedTextField = React.forwardRef(MaskedTextFieldRender) as <T extends FieldValues>(
  props: MaskedTextFieldProps<T> & { ref?: React.ForwardedRef<HTMLInputElement> }
) => React.ReactElement;

function maskCPF(strVal: string): string {
  return strVal
    .replace(/\D/g, "") 
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})/, "$1-$2")
    .replace(/(-\d{2})\d+?$/, "$1"); 
}

function maskCNPJ(strVal: string): string {
  return strVal
    .replace(/\D/g, "")
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2")
    .replace(/(-\d{2})\d+?$/, "$1");
}

function maskCEP(strVal: string): string {
  return strVal
    .replace(/\D/g, "")
    .replace(/(\d{5})(\d)/, "$1-$2")
    .replace(/(-\d{3})\d+?$/, "$1");
}
