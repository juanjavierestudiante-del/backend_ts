import { HiInformationCircle, HiCheckCircle, HiExclamation, HiXCircle } from 'react-icons/hi'
import { isValidElement, cloneElement } from 'react'

const TYPE_CONFIG = {
  success: {
    bg: 'bg-green-50',
    text: 'text-green-800',
    border: 'border-green-200',
    icon: HiCheckCircle,
    iconColor: 'text-green-500',
    darkBg: 'bg-green-900/20',
    darkText: 'text-green-300',
    darkBorder: 'border-green-800',
    darkIconColor: 'text-green-400',
  },
  danger: {
    bg: 'bg-red-50',
    text: 'text-red-800',
    border: 'border-red-200',
    icon: HiXCircle,
    iconColor: 'text-red-500',
    darkBg: 'bg-red-900/20',
    darkText: 'text-red-300',
    darkBorder: 'border-red-800',
    darkIconColor: 'text-red-400',
  },
  warning: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-800',
    border: 'border-yellow-200',
    icon: HiExclamation,
    iconColor: 'text-yellow-500',
    darkBg: 'bg-yellow-900/20',
    darkText: 'text-yellow-300',
    darkBorder: 'border-yellow-800',
    darkIconColor: 'text-yellow-400',
  },
  info: {
    bg: 'bg-blue-50',
    text: 'text-blue-800',
    border: 'border-blue-200',
    icon: HiInformationCircle,
    iconColor: 'text-blue-500',
    darkBg: 'bg-blue-900/20',
    darkText: 'text-blue-300',
    darkBorder: 'border-blue-800',
    darkIconColor: 'text-blue-400',
  },
}

export default function Alert(props) {
  const {
    type = 'info',
    children,
    onDismiss,
    icon: CustomIcon,
    className = '',
    dark = false,
  } = props

  const config = TYPE_CONFIG[type] || TYPE_CONFIG.info

  const bgClass = dark ? config.darkBg : config.bg
  const textClass = dark ? config.darkText : config.text
  const borderClass = dark ? config.darkBorder : config.border
  const iconColorClass = dark ? config.darkIconColor : config.iconColor
  const iconClassName = `mt-0.5 h-5 w-5 shrink-0 ${iconColorClass}`

  // Si `icon` viene como elemento ya instanciado (<HiXCircle />), lo clonamos.
  // Si viene como referencia de componente (HiXCircle), lo renderizamos como tag.
  // Si no viene nada, usamos el icono por defecto del tipo.
  let renderedIcon
  if (isValidElement(CustomIcon)) {
    renderedIcon = cloneElement(CustomIcon, {
      className: `${iconClassName} ${CustomIcon.props.className || ''}`.trim(),
    })
  } else {
    const IconComponent = CustomIcon || config.icon
    renderedIcon = <IconComponent className={iconClassName} />
  }

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-lg border p-4 ${bgClass} ${textClass} ${borderClass} ${className}`}
    >
      {renderedIcon}
      <div className="flex-1 text-sm">{children}</div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className={`ml-auto shrink-0 rounded-lg p-1 opacity-70 hover:opacity-100 ${textClass}`}
          aria-label="Cerrar"
        >
          ✕
        </button>
      )}
    </div>
  )
}