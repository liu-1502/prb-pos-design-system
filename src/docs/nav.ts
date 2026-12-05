import {
  BadgeIcon, BotIcon, CalendarIcon, ChartColumnIcon, DownloadIcon, FileWarningIcon, FilterIcon, GalleryVerticalIcon,
  HouseIcon, InfoIcon, LayersIcon, MenuSquareIcon, MessageSquareIcon, MoveHorizontalIcon, PaletteIcon, PanelTopIcon, PenLineIcon,
  ScaleIcon, ShapesIcon, SlidersHorizontalIcon, SparklesIcon, SquareMousePointerIcon, TableIcon, TextCursorInputIcon, ToggleRightIcon,
  TypeIcon, MoonIcon, AppWindowIcon, ChevronsUpDownIcon, ListTreeIcon, CircleUserRoundIcon, CoinsIcon, type LucideIcon,
} from "lucide-react";

export type Text = { en: string; vi: string };
export type NavItem = { path: string; label: Text; icon: LucideIcon };
export type NavGroup = { label: Text; items: NavItem[] };

export const NAV: NavGroup[] = [
  {
    label: { en: "Get started", vi: "Bắt đầu" },
    items: [
      { path: "/", label: { en: "Introduction", vi: "Giới thiệu" }, icon: HouseIcon },
      { path: "/install", label: { en: "Installation", vi: "Cài đặt" }, icon: DownloadIcon },
      { path: "/skill", label: { en: "Claude skill", vi: "Skill cho Claude" }, icon: SparklesIcon },
    ],
  },
  // Read before building: which component, the non-negotiables, the copy.
  {
    label: { en: "Guidelines", vi: "Hướng dẫn" },
    items: [
      { path: "/rules", label: { en: "Rules, component picker", vi: "Quy tắc, cây chọn" }, icon: ListTreeIcon },
      { path: "/ux-writing", label: { en: "UX writing", vi: "UX writing" }, icon: PenLineIcon },
      { path: "/format", label: { en: "Money, dates, numbers", vi: "Tiền, ngày, số" }, icon: CoinsIcon },
      { path: "/decisions", label: { en: "Decisions and deviations", vi: "Quyết định và chỗ lệch DS" }, icon: ScaleIcon },
    ],
  },
  {
    label: { en: "Foundations", vi: "Nền tảng" },
    items: [
      { path: "/colors", label: { en: "Colour", vi: "Màu" }, icon: PaletteIcon },
      { path: "/dark-mode", label: { en: "Dark mode", vi: "Dark mode" }, icon: MoonIcon },
      { path: "/typography", label: { en: "Typography", vi: "Chữ" }, icon: TypeIcon },
      { path: "/spacing", label: { en: "Spacing", vi: "Khoảng cách" }, icon: MoveHorizontalIcon },
      { path: "/elevation", label: { en: "Radius and shadow", vi: "Bo góc và bóng" }, icon: LayersIcon },
      { path: "/icons", label: { en: "Icons", vi: "Icon" }, icon: ShapesIcon },
    ],
  },
  // A–Z: looked up by name. "Which one for which situation" is the component picker.
  {
    label: { en: "Components", vi: "Component" },
    items: [
      { path: "/badge", label: { en: "Badge", vi: "Badge" }, icon: BadgeIcon },
      { path: "/button", label: { en: "Button", vi: "Button" }, icon: SquareMousePointerIcon },
      { path: "/checkbox-switch", label: { en: "Checkbox, Switch", vi: "Checkbox, Switch" }, icon: ToggleRightIcon },
      { path: "/date-picker", label: { en: "Date picker", vi: "Date picker" }, icon: CalendarIcon },
      { path: "/dialog", label: { en: "Dialog", vi: "Dialog" }, icon: AppWindowIcon },
      { path: "/field", label: { en: "Field, Input, Textarea", vi: "Field, Input, Textarea" }, icon: TextCursorInputIcon },
      { path: "/menu", label: { en: "Menu", vi: "Menu" }, icon: MenuSquareIcon },
      { path: "/select", label: { en: "Select", vi: "Select" }, icon: ChevronsUpDownIcon },
      { path: "/tabs", label: { en: "Tabs", vi: "Tabs" }, icon: GalleryVerticalIcon },
      { path: "/toast", label: { en: "Toast", vi: "Toast" }, icon: MessageSquareIcon },
      { path: "/tooltip", label: { en: "Tooltip", vi: "Tooltip" }, icon: InfoIcon },
    ],
  },
  // In the order they sit on a list page, top to bottom; then the rest.
  {
    label: { en: "Patterns", vi: "Mẫu" },
    items: [
      { path: "/page-header", label: { en: "Page header", vi: "Page header" }, icon: PanelTopIcon },
      { path: "/filter-bar", label: { en: "Filter bar", vi: "Filter bar" }, icon: FilterIcon },
      { path: "/table", label: { en: "Table", vi: "Table" }, icon: TableIcon },
      { path: "/states", label: { en: "States and results", vi: "Trạng thái và kết quả" }, icon: FileWarningIcon },
      { path: "/setup", label: { en: "Settings page", vi: "Trang cài đặt" }, icon: SlidersHorizontalIcon },
      { path: "/panel", label: { en: "Panel, Stat tile", vi: "Panel, Stat tile" }, icon: ChartColumnIcon },
      { path: "/assistant", label: { en: "Assistant", vi: "Assistant" }, icon: BotIcon },
      { path: "/avatar", label: { en: "Avatar", vi: "Avatar" }, icon: CircleUserRoundIcon },
    ],
  },
];

export const ALL_ITEMS = NAV.flatMap((g) => g.items);
