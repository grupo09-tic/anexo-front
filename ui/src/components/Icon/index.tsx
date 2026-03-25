import React from 'react';
import { icons } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { standardIcons, type StandardIconName } from './icon-map';
import { cn } from '../../utils';

const iconVariants = cva('inline-block shrink-0', {
  variants: {
    color: {
      default: 'text-current',
      blue: 'text-blue-600 dark:text-blue-400/80',
      red: 'text-red-600 dark:text-red-400/70',
      
      // GREEN:
      green: 'text-green-600 dark:text-green-400/70',
      yellow: 'text-yellow-500 dark:text-yellow-500/80',
      purple: 'text-purple-600 dark:text-purple-400/70',
      orange: 'text-orange-500 dark:text-orange-400/80',
      gray: 'text-zinc-500 dark:text-zinc-400', 
      
      white: 'text-white',
      black: 'text-black dark:text-white',
      translucid: 'bg-transparent',
    },
    size: {
      sm: 'h-4 w-4',
      md: 'h-6 w-6',
      lg: 'h-9 w-9',
      xl: 'h-12 w-12',
    },
  },
  defaultVariants: {
    color: 'default',
    size: 'md',
  },
});

/**
 * Uma lista de todos os nomes de ícones disponíveis da biblioteca `lucide-react`.
 * Use este tipo para garantir a consistência e aproveitar o autocompletar.
 */
export type IconName = keyof typeof icons;

type BaseIconProps = React.SVGAttributes<SVGElement> &
  VariantProps<typeof iconVariants>;

export type IconProps = BaseIconProps & {
  /** O nome semântico de um ícone padrão a ser exibido. */
  icon: StandardIconName;
  /** A cor do ícone. */
  color?: VariantProps<typeof iconVariants>['color'];
};

/**
 * Componente para renderizar ícones SVG da biblioteca Lucide.
 * Ele padroniza o tamanho e facilita a seleção de ícones através da prop `name`.
 */
const Icon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ icon, className, size, color, ...props }, ref) => {
    const iconName = standardIcons[icon] as IconName;
    const LucideIcon = icons[iconName];

    if (!LucideIcon) {
      // Loga um aviso no console se o ícone não for encontrado
      console.warn(`[Icon Component] Ícone com o nome "${icon}" não encontrado.`);
      return null;
    }

    return (
      <LucideIcon
        ref={ref}
        className={cn(iconVariants({ size, color, className }))}
        {...props}
      />
    );
  }
);
Icon.displayName = 'Icon';

export { Icon, standardIcons, type StandardIconName };
