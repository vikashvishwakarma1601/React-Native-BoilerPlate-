import {
  StyleProp,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewProps,
  ViewStyle,
} from 'react-native'

import {
  AppNotification,
  ArrowLeft,
  Bell,
  Bug,
  Calendar,
  NavArrowRight as CaretRight,
  Check,
  CreditCard,
  DashboardSpeed,
  DollarCircle,
  Eye,
  Fingerprint,
  HalfMoon,
  Heart,
  HelpCircle,
  HistoricShield,
  InfoCircle,
  LightBulbOn,
  Lock,
  LogOut,
  Menu,
  MoreHoriz,
  NavArrowLeft,
  Podcast,
  QuestionMark,
  Settings,
  ShieldCheck,
  User,
  UserCircle,
  Wallet,
  Xmark,
} from 'iconoir-react-native'

import { useAppTheme } from '@/theme/context'

export type IconTypes = keyof typeof iconRegistry

type BaseIconProps = {
  /**
   * The name of the icon
   */
  icon: IconTypes

  /**
   * An optional tint color for the icon
   */
  color?: string

  /**
   * An optional size for the icon. If not provided, the icon will be sized to the icon's resolution.
   */
  size?: number

  /**
   * Style overrides for the icon container
   */
  containerStyle?: StyleProp<ViewStyle>
}

type PressableIconProps = Omit<TouchableOpacityProps, 'style'> & BaseIconProps
type IconProps = Omit<ViewProps, 'style'> & BaseIconProps

/**
 * A component to render a registered icon.
 * It is wrapped in a <TouchableOpacity />
 * @see [Documentation and Examples]{@link https://github.com/vikashvishwakarma/boilerplate/app/components/Icon/}
 * @param {PressableIconProps} props - The props for the `PressableIcon` component.
 * @returns {JSX.Element} The rendered `PressableIcon` component.
 */
export function PressableIcon(props: PressableIconProps) {
  const {
    icon,
    color,
    size = 24,
    containerStyle: $containerStyleOverride,
    ...pressableProps
  } = props

  const { theme } = useAppTheme()
  const IconComponent = iconRegistry[icon]

  return (
    <TouchableOpacity {...pressableProps} style={$containerStyleOverride}>
      <IconComponent
        color={color ?? theme.colors.text}
        width={size}
        height={size}
      />
    </TouchableOpacity>
  )
}

/**
 * A component to render a registered icon.
 * It is wrapped in a <View />, use `PressableIcon` if you want to react to input
 * @see [Documentation and Examples]{@link https://github.com/vikashvishwakarma/boilerplate/app/components/Icon/}
 * @param {IconProps} props - The props for the `Icon` component.
 * @returns {JSX.Element} The rendered `Icon` component.
 */
export function Icon(props: IconProps) {
  const {
    icon,
    color,
    size = 24,
    containerStyle: $containerStyleOverride,
    ...viewProps
  } = props

  const { theme } = useAppTheme()
  const IconComponent = iconRegistry[icon]

  return (
    <View {...viewProps} style={$containerStyleOverride}>
      <IconComponent
        color={color ?? theme.colors.text}
        width={size}
        height={size}
      />
    </View>
  )
}

export const iconRegistry = {
  back: ArrowLeft,
  bell: Bell,
  caretLeft: NavArrowLeft,
  caretRight: CaretRight,
  check: Check,
  hidden: Eye,
  ladybug: Bug,
  lock: Lock,
  menu: Menu,
  more: MoreHoriz,
  settings: Settings,
  view: Eye,
  x: Xmark,
  dashboard: DashboardSpeed,
  creditCard: CreditCard,
  history: HistoricShield,
  user: User,
  heart: Heart,
  podcast: Podcast,
  editProfile: UserCircle,
  paymentMethods: Wallet,
  bankAccounts: DollarCircle,
  notifications: AppNotification,
  biometric: Fingerprint,
  lightMode: LightBulbOn,
  darkMode: HalfMoon,
  helpSupport: HelpCircle,
  faq: QuestionMark,
  about: InfoCircle,
  privacy: ShieldCheck,
  terms: InfoCircle,
  logout: LogOut,
  calendar: Calendar,
  infoCircle: InfoCircle,
}
