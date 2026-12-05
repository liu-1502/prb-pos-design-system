const e=`import { AssistantPage, AvatarPage, FilterBarPage, PageHeaderPage, PanelPage, SetupPagePage, StatesPage, TablePage } from "./patterns";
import {
  BadgePage, ButtonPage, CheckboxSwitchPage, DatePickerPage, DialogPage, FieldPage, MenuPage, SelectPage, TabsPage, ToastPage, TooltipPage,
} from "./components";
import { Colors, Decisions, Elevation, IconsPage, Spacing, Typography } from "./foundations";
import { DarkModePage } from "./dark-mode";
import { FormatPage, RulesPage, SkillPage, UxWritingPage } from "./guides";
import { Home, Install } from "./start";

export const PAGES: Record<string, () => React.ReactNode> = {
  "/": Home,
  "/install": Install,
  "/colors": Colors,
  "/typography": Typography,
  "/elevation": Elevation,
  "/dark-mode": DarkModePage,
  "/spacing": Spacing,
  "/icons": IconsPage,
  "/decisions": Decisions,
  "/button": ButtonPage,
  "/field": FieldPage,
  "/select": SelectPage,
  "/date-picker": DatePickerPage,
  "/checkbox-switch": CheckboxSwitchPage,
  "/tabs": TabsPage,
  "/badge": BadgePage,
  "/dialog": DialogPage,
  "/menu": MenuPage,
  "/tooltip": TooltipPage,
  "/toast": ToastPage,
  "/page-header": PageHeaderPage,
  "/table": TablePage,
  "/filter-bar": FilterBarPage,
  "/states": StatesPage,
  "/setup": SetupPagePage,
  "/panel": PanelPage,
  "/assistant": AssistantPage,
  "/avatar": AvatarPage,
  "/rules": RulesPage,
  "/ux-writing": UxWritingPage,
  "/format": FormatPage,
  "/skill": SkillPage,
};
`;export{e as default};
