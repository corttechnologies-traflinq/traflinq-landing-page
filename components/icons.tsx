/**
 * The single source of icons for the Traflinq marketing site (same system as the web app).
 *
 * Every icon is Hugeicons Stroke Rounded. Components import icons from here, never from
 * `@hugeicons/*` directly, so swapping a glyph only touches this file. Names started out as the
 * old Lucide names so the switch was an import-path change; `*Icon` aliases serve the shadcn kit.
 */
import { forwardRef, type ForwardRefExoticComponent, type RefAttributes } from "react"
import { HugeiconsIcon, type HugeiconsProps, type IconSvgElement } from "@hugeicons/react"
import {
  AiBrain01Icon,
  Airplane01Icon,
  Alert02Icon,
  AlertCircleIcon,
  Analytics01Icon,
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowLeft02Icon,
  ArrowRight01Icon,
  ArrowRight02Icon,
  ArrowUp01Icon,
  ArrowUpRight01Icon,
  Baby01Icon,
  BellRingIcon,
  Briefcase01Icon,
  Building03Icon,
  Bus03Icon,
  Calendar04Icon,
  Cancel01Icon,
  CancelCircleIcon,
  Car03Icon,
  ChartColumnIcon,
  CheckmarkCircle02Icon,
  CircleIcon as HiCircleIcon,
  Clock01Icon,
  ComputerIcon,
  ComputerVideoIcon,
  CpuIcon,
  DashboardSquare02Icon,
  Database01Icon,
  DollarSignIcon,
  Download01Icon,
  DragDropVerticalIcon,
  Facebook01Icon,
  File01Icon,
  FileValidationIcon,
  FilterIcon,
  FuelStationIcon,
  FingerPrintIcon,
  FlashIcon,
  GitBranchIcon,
  Github01Icon,
  Globe02Icon,
  HelpCircleIcon,
  HistoryIcon,
  InformationCircleIcon,
  Layers01Icon,
  Leaf01Icon,
  Link02Icon,
  Linkedin01Icon,
  Loading03Icon,
  Location01Icon,
  Logout03Icon,
  Mail01Icon,
  Menu01Icon,
  MinusSignIcon,
  Moon02Icon,
  MoreHorizontalIcon as HiMoreHorizontalIcon,
  Navigation03Icon,
  NewTwitterIcon,
  Notification01Icon,
  PlayIcon,
  Pulse01Icon,
  ReceiptIcon,
  ReloadIcon,
  RepeatIcon,
  Route01Icon,
  ScanSearchIcon,
  Search01Icon,
  SearchCheckIcon,
  SecurityCheckIcon,
  SentIcon,
  ServerStack01Icon,
  Settings02Icon,
  Shield01Icon,
  SidebarLeftIcon,
  SmartPhone01Icon,
  SparklesIcon,
  SquareLock02Icon,
  StarIcon,
  Sun03Icon,
  TaskDone01Icon,
  Tick02Icon,
  TreeDeciduousIcon,
  TrendingDownIcon,
  TrendingUpIcon,
  UserMinus01Icon,
  UserMultipleIcon,
  ViewIcon,
  Wallet01Icon,
} from "@hugeicons/core-free-icons"

/** Stroke weight when a caller does not pass one (matches the web app). */
const DEFAULT_STROKE_WIDTH = 2

export type IconProps = Omit<HugeiconsProps, "icon" | "altIcon" | "showAlt" | "ref">
export type AppIcon = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>

/** Decorative by default: hidden from screen readers unless the caller labels it. */
function hasA11yProp(props: IconProps) {
  return Object.keys(props).some((key) => key.startsWith("aria-") || key === "role" || key === "title")
}

function createIcon(icon: IconSvgElement, displayName: string): AppIcon {
  const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon({ strokeWidth = DEFAULT_STROKE_WIDTH, ...props }, ref) {
    return (
      <HugeiconsIcon
        ref={ref}
        icon={icon}
        strokeWidth={strokeWidth}
        aria-hidden={hasA11yProp(props) ? undefined : true}
        {...props}
      />
    )
  })
  Icon.displayName = displayName
  return Icon
}

export const Activity = /* @__PURE__ */ createIcon(Pulse01Icon, "Activity")
export const AlertCircle = /* @__PURE__ */ createIcon(AlertCircleIcon, "AlertCircle")
export const AlertTriangle = /* @__PURE__ */ createIcon(Alert02Icon, "AlertTriangle")
export const ArrowLeft = /* @__PURE__ */ createIcon(ArrowLeft02Icon, "ArrowLeft")
export const ArrowRight = /* @__PURE__ */ createIcon(ArrowRight02Icon, "ArrowRight")
export const ArrowUpRight = /* @__PURE__ */ createIcon(ArrowUpRight01Icon, "ArrowUpRight")
export const Baby = /* @__PURE__ */ createIcon(Baby01Icon, "Baby")
export const BarChart2 = /* @__PURE__ */ createIcon(Analytics01Icon, "BarChart2")
export const BarChart3 = /* @__PURE__ */ createIcon(ChartColumnIcon, "BarChart3")
export const Bell = /* @__PURE__ */ createIcon(Notification01Icon, "Bell")
export const BellRing = /* @__PURE__ */ createIcon(BellRingIcon, "BellRing")
export const BrainCircuit = /* @__PURE__ */ createIcon(AiBrain01Icon, "BrainCircuit")
export const Briefcase = /* @__PURE__ */ createIcon(Briefcase01Icon, "Briefcase")
export const Building2 = /* @__PURE__ */ createIcon(Building03Icon, "Building2")
export const Bus = /* @__PURE__ */ createIcon(Bus03Icon, "Bus")
export const Calendar = /* @__PURE__ */ createIcon(Calendar04Icon, "Calendar")
export const Car = /* @__PURE__ */ createIcon(Car03Icon, "Car")
export const Check = /* @__PURE__ */ createIcon(Tick02Icon, "Check")
export const CheckCircle2 = /* @__PURE__ */ createIcon(CheckmarkCircle02Icon, "CheckCircle2")
export const ChevronDown = /* @__PURE__ */ createIcon(ArrowDown01Icon, "ChevronDown")
export const ChevronLeft = /* @__PURE__ */ createIcon(ArrowLeft01Icon, "ChevronLeft")
export const ChevronRight = /* @__PURE__ */ createIcon(ArrowRight01Icon, "ChevronRight")
export const ChevronUp = /* @__PURE__ */ createIcon(ArrowUp01Icon, "ChevronUp")
export const Circle = /* @__PURE__ */ createIcon(HiCircleIcon, "Circle")
export const ClipboardCheck = /* @__PURE__ */ createIcon(TaskDone01Icon, "ClipboardCheck")
export const Clock = /* @__PURE__ */ createIcon(Clock01Icon, "Clock")
export const Cpu = /* @__PURE__ */ createIcon(CpuIcon, "Cpu")
export const Database = /* @__PURE__ */ createIcon(Database01Icon, "Database")
export const DollarSign = /* @__PURE__ */ createIcon(DollarSignIcon, "DollarSign")
export const Download = /* @__PURE__ */ createIcon(Download01Icon, "Download")
export const Eye = /* @__PURE__ */ createIcon(ViewIcon, "Eye")
export const Facebook = /* @__PURE__ */ createIcon(Facebook01Icon, "Facebook")
export const FileCheck2 = /* @__PURE__ */ createIcon(FileValidationIcon, "FileCheck2")
export const FileText = /* @__PURE__ */ createIcon(File01Icon, "FileText")
export const Filter = /* @__PURE__ */ createIcon(FilterIcon, "Filter")
export const Fingerprint = /* @__PURE__ */ createIcon(FingerPrintIcon, "Fingerprint")
export const GitBranch = /* @__PURE__ */ createIcon(GitBranchIcon, "GitBranch")
export const Fuel = /* @__PURE__ */ createIcon(FuelStationIcon, "Fuel")
export const Github = /* @__PURE__ */ createIcon(Github01Icon, "Github")
export const Globe = /* @__PURE__ */ createIcon(Globe02Icon, "Globe")
export const GripVertical = /* @__PURE__ */ createIcon(DragDropVerticalIcon, "GripVertical")
export const HelpCircle = /* @__PURE__ */ createIcon(HelpCircleIcon, "HelpCircle")
export const History = /* @__PURE__ */ createIcon(HistoryIcon, "History")
export const Info = /* @__PURE__ */ createIcon(InformationCircleIcon, "Info")
export const Layers = /* @__PURE__ */ createIcon(Layers01Icon, "Layers")
export const Leaf = /* @__PURE__ */ createIcon(Leaf01Icon, "Leaf")
export const LayoutDashboard = /* @__PURE__ */ createIcon(DashboardSquare02Icon, "LayoutDashboard")
export const Link2 = /* @__PURE__ */ createIcon(Link02Icon, "Link2")
export const Linkedin = /* @__PURE__ */ createIcon(Linkedin01Icon, "Linkedin")
export const Loader2 = /* @__PURE__ */ createIcon(Loading03Icon, "Loader2")
export const Lock = /* @__PURE__ */ createIcon(SquareLock02Icon, "Lock")
export const LogOut = /* @__PURE__ */ createIcon(Logout03Icon, "LogOut")
export const Mail = /* @__PURE__ */ createIcon(Mail01Icon, "Mail")
export const MapPin = /* @__PURE__ */ createIcon(Location01Icon, "MapPin")
export const Menu = /* @__PURE__ */ createIcon(Menu01Icon, "Menu")
export const Minus = /* @__PURE__ */ createIcon(MinusSignIcon, "Minus")
export const Monitor = /* @__PURE__ */ createIcon(ComputerIcon, "Monitor")
export const MonitorPlay = /* @__PURE__ */ createIcon(ComputerVideoIcon, "MonitorPlay")
export const Moon = /* @__PURE__ */ createIcon(Moon02Icon, "Moon")
export const MoreHorizontal = /* @__PURE__ */ createIcon(HiMoreHorizontalIcon, "MoreHorizontal")
export const Navigation = /* @__PURE__ */ createIcon(Navigation03Icon, "Navigation")
export const PanelLeft = /* @__PURE__ */ createIcon(SidebarLeftIcon, "PanelLeft")
export const Plane = /* @__PURE__ */ createIcon(Airplane01Icon, "Plane")
export const Play = /* @__PURE__ */ createIcon(PlayIcon, "Play")
export const Receipt = /* @__PURE__ */ createIcon(ReceiptIcon, "Receipt")
export const RefreshCw = /* @__PURE__ */ createIcon(ReloadIcon, "RefreshCw")
export const Repeat = /* @__PURE__ */ createIcon(RepeatIcon, "Repeat")
export const Route = /* @__PURE__ */ createIcon(Route01Icon, "Route")
export const ScanSearch = /* @__PURE__ */ createIcon(ScanSearchIcon, "ScanSearch")
export const Search = /* @__PURE__ */ createIcon(Search01Icon, "Search")
export const SearchCheck = /* @__PURE__ */ createIcon(SearchCheckIcon, "SearchCheck")
export const Send = /* @__PURE__ */ createIcon(SentIcon, "Send")
export const Server = /* @__PURE__ */ createIcon(ServerStack01Icon, "Server")
export const Settings = /* @__PURE__ */ createIcon(Settings02Icon, "Settings")
export const Shield = /* @__PURE__ */ createIcon(Shield01Icon, "Shield")
export const ShieldCheck = /* @__PURE__ */ createIcon(SecurityCheckIcon, "ShieldCheck")
export const Smartphone = /* @__PURE__ */ createIcon(SmartPhone01Icon, "Smartphone")
export const Sparkles = /* @__PURE__ */ createIcon(SparklesIcon, "Sparkles")
export const Star = /* @__PURE__ */ createIcon(StarIcon, "Star")
export const Sun = /* @__PURE__ */ createIcon(Sun03Icon, "Sun")
export const TreeDeciduous = /* @__PURE__ */ createIcon(TreeDeciduousIcon, "TreeDeciduous")
export const TrendingDown = /* @__PURE__ */ createIcon(TrendingDownIcon, "TrendingDown")
export const TrendingUp = /* @__PURE__ */ createIcon(TrendingUpIcon, "TrendingUp")
export const Twitter = /* @__PURE__ */ createIcon(NewTwitterIcon, "Twitter")
export const UserMinus = /* @__PURE__ */ createIcon(UserMinus01Icon, "UserMinus")
export const Users = /* @__PURE__ */ createIcon(UserMultipleIcon, "Users")
export const Wallet = /* @__PURE__ */ createIcon(Wallet01Icon, "Wallet")
export const X = /* @__PURE__ */ createIcon(Cancel01Icon, "X")
export const XCircle = /* @__PURE__ */ createIcon(CancelCircleIcon, "XCircle")
export const Zap = /* @__PURE__ */ createIcon(FlashIcon, "Zap")

// Aliases used by the shadcn UI kit (components/ui).
export const CheckIcon = Check
export const ChevronDownIcon = ChevronDown
export const ChevronLeftIcon = ChevronLeft
export const ChevronRightIcon = ChevronRight
export const ChevronUpIcon = ChevronUp
export const CircleIcon = Circle
export const GripVerticalIcon = GripVertical
export const Loader2Icon = Loader2
export const MinusIcon = Minus
export const MoreHorizontalIcon = MoreHorizontal
export const PanelLeftIcon = PanelLeft
export const SearchIcon = Search
export const XIcon = X
