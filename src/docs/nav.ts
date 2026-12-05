import {
  BadgeIcon, BotIcon, CalendarIcon, ChartColumnIcon, DownloadIcon, FileWarningIcon, FilterIcon, GalleryVerticalIcon,
  HouseIcon, InfoIcon, LayersIcon, MenuSquareIcon, MessageSquareIcon, MoveHorizontalIcon, PaletteIcon, PanelTopIcon, PenLineIcon,
  ScaleIcon, ShapesIcon, SlidersHorizontalIcon, SparklesIcon, SquareMousePointerIcon, TableIcon, TextCursorInputIcon, ToggleRightIcon,
  TypeIcon, MoonIcon, AppWindowIcon, ChevronsUpDownIcon, ListTreeIcon, type LucideIcon,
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
    ],
  },
  {
    label: { en: "Foundations", vi: "Nền tảng" },
    items: [
      { path: "/colors", label: { en: "Colour", vi: "Màu" }, icon: PaletteIcon },
      { path: "/typography", label: { en: "Typography", vi: "Chữ" }, icon: TypeIcon },
      { path: "/elevation", label: { en: "Radius and shadow", vi: "Bo góc và bóng" }, icon: LayersIcon },
      { path: "/dark-mode", label: { en: "Dark mode", vi: "Dark mode" }, icon: MoonIcon },
      { path: "/spacing", label: { en: "Spacing", vi: "Khoảng cách" }, icon: MoveHorizontalIcon },
      { path: "/icons", label: { en: "Icons", vi: "Icon" }, icon: ShapesIcon },
      { path: "/decisions", label: { en: "Decisions and deviations", vi: "Quyết định và chỗ lệch DS" }, icon: ScaleIcon },
    ],
  },
  {
    label: { en: "Components", vi: "Component" },
    items: [
      { path: "/button", label: { en: "Button", vi: "Button" }, icon: SquareMousePointerIcon },
      { path: "/field", label: { en: "Field, Input, Textarea", vi: "Field, Input, Textarea" }, icon: TextCursorInputIcon },
      { path: "/select", label: { en: "Select", vi: "Select" }, icon: ChevronsUpDownIcon },
      { path: "/date-picker", label: { en: "Date picker", vi: "Date picker" }, icon: CalendarIcon },
      { path: "/checkbox-switch", label: { en: "Checkbox, Switch", vi: "Checkbox, Switch" }, icon: ToggleRightIcon },
      { path: "/tabs", label: { en: "Tabs", vi: "Tabs" }, icon: GalleryVerticalIcon },
      { path: "/badge", label: { en: "Badge", vi: "Badge" }, icon: BadgeIcon },
      { path: "/dialog", label: { en: "Dialog", vi: "Dialog" }, icon: AppWindowIcon },
      { path: "/menu", label: { en: "Menu", vi: "Menu" }, icon: MenuSquareIcon },
      { path: "/tooltip", label: { en: "Tooltip", vi: "Tooltip" }, icon: InfoIcon },
      { path: "/toast", label: { en: "Toast", vi: "Toast" }, icon: MessageSquareIcon },
    ],
  },
  {
    label: { en: "Patterns", vi: "Mẫu" },
    items: [
      { path: "/page-header", label: { en: "Page header", vi: "Page header" }, icon: PanelTopIcon },
      { path: "/table", label: { en: "Table", vi: "Table" }, icon: TableIcon },
      { path: "/filter-bar", label: { en: "Filter bar", vi: "Filter bar" }, icon: FilterIcon },
      { path: "/states", label: { en: "Empty, error, loading", vi: "Empty, error, loading" }, icon: FileWarningIcon },
      { path: "/setup", label: { en: "Settings page", vi: "Trang cài đặt" }, icon: SlidersHorizontalIcon },
      { path: "/panel", label: { en: "Panel, Stat tile", vi: "Panel, Stat tile" }, icon: ChartColumnIcon },
      { path: "/assistant", label: { en: "Assistant", vi: "Assistant" }, icon: BotIcon },
    ],
  },
  {
    label: { en: "Guidelines", vi: "Hướng dẫn" },
    items: [
      { path: "/rules", label: { en: "Rules, component picker", vi: "Quy tắc, cây chọn" }, icon: ListTreeIcon },
      { path: "/ux-writing", label: { en: "UX writing", vi: "UX writing" }, icon: PenLineIcon },
      { path: "/skill", label: { en: "Claude skill", vi: "Skill cho Claude" }, icon: SparklesIcon },
    ],
  },
];

export const ALL_ITEMS = NAV.flatMap((g) => g.items);
