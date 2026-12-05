const t=`import raw from "../demos/components.tsx?raw";
import * as D from "../demos/components";
import { useT } from "../i18n";
import { C, Demo, DocPage, DoDont, PropsTable, Section, sourceOf } from "../kit";

/** A demo with its own source on the Code tab. */
function Ex({ name, stage, className }: { name: keyof typeof D; stage?: "light" | "neutral"; className?: string }) {
  const Comp = D[name];
  return (
    <Demo code={sourceOf(raw, name)} stage={stage} className={className}>
      <Comp />
    </Demo>
  );
}

const imp = (what: string, from: string) => \`import { \${what} } from "@/components/\${from}";\`;

export function ButtonPage() {
  const t = useT();
  return (
    <DocPage
      title="Button"
      lead={t("Radius 12 as the DS, 14px text, the console’s raised bevel.", "Bo 12 theo DS, chữ 14, giữ bevel nổi của console.")}
      imports={imp("Button", "ui/button")}
    >
      <Section title={t("Variants", "Kiểu")} description={t("At most one primary per area (page, dialog, card).", "Mỗi vùng (trang, dialog, thẻ) tối đa một nút primary.")}>
        <Ex name="ButtonVariants" />
      </Section>
      <Section title={t("Icon, size, state", "Icon, cỡ, trạng thái")}>
        <Ex name="ButtonIcons" />
      </Section>
      <Section title={t("Which variant", "Chọn kiểu nào")}>
        <PropsTable
          rows={[
            { name: "primary", type: "variant", note: t("The main action: Save, Create, New dish.", "Hành động chính: Save, Create, New dish.") },
            { name: "outline", type: "variant", note: t("Secondary but should be seen: Import CSV.", "Thứ cấp nhưng cần thấy: Import CSV.") },
            { name: "secondary", type: "variant", note: t("In a filter bar, on grey.", "Trong thanh lọc, nền xám.") },
            { name: "plain", type: "variant", note: t("Cancel, Back, icon buttons in a row.", "Cancel, Back, nút icon trong hàng.") },
            { name: "ghost", type: "variant", note: t("A light command in a card: Add option.", "Lệnh nhẹ trong thẻ: Add option.") },
            { name: "destructive", type: "variant", note: t("Only the confirm button of a ConfirmDialog.", "Chỉ nút xác nhận trong ConfirmDialog.") },
          ]}
        />
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            { name: "variant", type: '"primary" | "outline" | "secondary" | "plain" | "ghost" | "destructive"', default: '"primary"' },
            { name: "size", type: '"default" | "compact" | "icon" | "icon-compact"', default: '"default"', note: t("compact (32px) only in table rows, no bevel. An icon alone is square: icon 40×40, icon-compact 32×32 in a table row; give it an aria-label.", "compact (32px) chỉ trong hàng bảng, không có bevel. Nút chỉ có icon thì vuông: icon 40×40, icon-compact 32×32 trong hàng bảng; nhớ aria-label.") },
            { name: "render", type: "ReactElement", note: t("Base UI: swap the element, e.g. for an <a>.", "Base UI: đổi thẻ gốc, ví dụ thành <a>.") },
            { name: "…", type: "button props", note: "disabled, onClick, type…" },
          ]}
        />
        <p className="text-sm text-dark">
          {t("Need button classes on another element (a link)?", "Cần class nút cho một phần tử khác (link)?")} <C>buttonClasses("outline")</C>.
        </p>
      </Section>
      <Section title={t("Do / don’t", "Nên / không nên")}>
        <DoDont
          dos={[
            t("Labels are verbs: Save, Archive, Import CSV.", "Nhãn là động từ: Save, Archive, Import CSV."),
            t("The main button last, on the right: [Cancel] [Save].", "Nút chính ở cuối, bên phải: [Cancel] [Save]."),
            t("Icon-only buttons get an aria-label and a Tooltip.", "Nút chỉ có icon có aria-label và Tooltip."),
          ]}
          donts={[
            t("Two primary buttons side by side.", "Hai nút primary cạnh nhau."),
            t("Disabling Save to say the form isn’t valid: let the user press it and see the errors.", "Disable Save để báo form chưa hợp lệ: để người dùng bấm và thấy lỗi."),
            t("A red button outside a confirmation dialog.", "Nút đỏ ngoài dialog xác nhận."),
          ]}
        />
      </Section>
    </DocPage>
  );
}

export function FieldPage() {
  const t = useT();
  return (
    <DocPage
      title="Field, Input, Textarea"
      lead={t(
        "Field ties the label, hint and error to the input (id, aria-describedby, aria-invalid). Inputs are 40 tall, radius 12, 14px text.",
        "Field nối nhãn, gợi ý và lỗi với ô nhập (id, aria-describedby, aria-invalid). Ô cao 40, bo 12, chữ 14.",
      )}
      imports={\`\${imp("Field", "ui/field")}\\n\${imp("Input, InputGroup, InputPrefix, InputSuffix", "ui/input")}\\n\${imp("Textarea", "ui/textarea")}\`}
    >
      <Section title={t("A form with validation", "Form có kiểm lỗi")} description={t("Press Create with the name empty to see the error.", "Bấm Create khi ô trống để thấy lỗi.")}>
        <Ex name="FieldBasic" className="block" />
      </Section>
      <Section title={t("Money", "Tiền")}>
        <Ex name="FieldMoney" className="block" />
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            { name: "Field label", type: "ReactNode", note: t("Always there; a placeholder never replaces it.", "Luôn có; không dùng placeholder thay nhãn.") },
            { name: "Field hint", type: "ReactNode", note: t("A full sentence. Optional fields start with “Optional.”", "Câu đầy đủ. Ô không bắt buộc: bắt đầu bằng “Optional.”") },
            { name: "Field error", type: "string | null", note: t("Replaces the hint. Says how to fix: “Enter a name.”", "Thay hint khi có lỗi. Nói cách sửa: “Enter a name.”") },
            { name: "Field children", type: "({ id, describedBy, invalid, errorId }) => ReactNode", note: t("Render prop: pass these to the input.", "Render prop: truyền vào ô nhập.") },
            { name: "Input clearable", type: "boolean", default: "false", note: t("A × while the field has text and focus.", "Nút × khi ô có chữ và đang focus.") },
            { name: "InputGroup / InputPrefix / InputSuffix", type: "—", note: t("RM, %, an icon before or after.", "RM, %, icon trước/sau ô.") },
          ]}
        />
      </Section>
      <Section title={t("Do / don’t", "Nên / không nên")}>
        <DoDont
          dos={[
            t("Validate on Save, then re-check each field as it’s edited.", "Kiểm lỗi khi bấm Save, rồi kiểm lại từng ô khi sửa."),
            t("Focus the first field in error.", "Focus ô lỗi đầu tiên."),
            t("inputMode=\\"decimal\\" for money, \\"numeric\\" for whole numbers.", "inputMode=\\"decimal\\" cho tiền, \\"numeric\\" cho số nguyên."),
          ]}
          donts={[
            t("type=\\"number\\" (spinner arrows; the wheel changes the value).", "type=\\"number\\" (mũi tên tăng giảm, cuộn chuột đổi giá trị)."),
            t("A field error in a toast.", "Báo lỗi ô bằng toast."),
            t("An asterisk on required fields.", "Dấu sao cho ô bắt buộc."),
          ]}
        />
      </Section>
    </DocPage>
  );
}

export function SelectPage() {
  const t = useT();
  return (
    <DocPage
      title="Select"
      lead={t("One value from a list. The DS popup: radius 12, no border, shadow-modal; the chosen item has a ✓.", "Một giá trị trong một danh sách. Popup theo DS: bo 12, không viền, shadow-modal; mục đang chọn có dấu ✓.")}
      imports={imp("Select", "ui/select")}
    >
      <Section title={t("Basic", "Cơ bản")}>
        <Ex name="SelectBasic" />
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            { name: "value / onChange", type: "string / (v: string) => void" },
            { name: "options", type: "{ value, label }[]" },
            { name: "label", type: "string", note: t("aria-label when there’s no Field (filter bars).", "aria-label khi không có Field (trong thanh lọc).") },
            { name: "id, invalid, describedBy", type: "—", note: t("Wire it to a Field.", "Nối với Field.") },
          ]}
        />
        <p className="text-sm text-dark">
          {t("Need custom items (icons, two lines)? Compose", "Cần mục tùy biến (icon, hai dòng)? Ghép")} <C>SelectRoot</C>, <C>SelectTrigger</C>, <C>SelectValue</C>,{" "}
          <C>SelectContent</C>, <C>SelectItem</C>.
        </p>
      </Section>
      <Section title={t("When not to use Select", "Khi nào không dùng Select")}>
        <DoDont
          dos={[
            t("2–7 options that should all show, on a settings page: SetupSegmented.", "2–7 lựa chọn cần thấy hết ngay trong trang cài đặt: SetupSegmented."),
            t("On/off: Switch.", "Bật/tắt: Switch."),
          ]}
          donts={[t("A Select for Yes/No.", "Select cho Yes/No."), t("The browser’s <select>.", "<select> của trình duyệt.")]}
        />
      </Section>
    </DocPage>
  );
}

export function DatePickerPage() {
  const t = useT();
  return (
    <DocPage
      title="Date picker"
      lead={t(
        "Replaces the browser’s type=\\"date\\". The value is an ISO day (2026-12-03) or an empty string; it shows en-MY: 3 Dec 2026. Weeks start on Monday.",
        "Thay cho type=\\"date\\" của trình duyệt. Giá trị là ngày ISO (2026-12-03) hoặc chuỗi rỗng; hiển thị en-MY: 3 Dec 2026. Tuần bắt đầu thứ Hai.",
      )}
      imports={imp("DatePicker", "ui/date-picker")}
    >
      <Section title={t("One day", "Một ngày")}>
        <Ex name="DateSingle" />
      </Section>
      <Section
        title={t("From / To range", "Khoảng From / To")}
        description={t("Pass rangeStart and rangeEnd to both fields so the calendar shades the range; min/max stop a reversed range.", "Truyền rangeStart và rangeEnd cho cả hai ô để lịch tô dải ngày; min/max chặn chọn ngược.")}
      >
        <Ex name="DateRange" />
      </Section>
      <Section title={t("Keyboard", "Bàn phím")}>
        <PropsTable
          rows={[
            { name: "← → ↑ ↓", type: t("key", "phím"), note: t("Previous/next day, previous/next week", "Ngày trước/sau, tuần trước/sau") },
            { name: "Home / End", type: t("key", "phím"), note: t("Start/end of the week", "Đầu/cuối tuần") },
            { name: "PageUp / PageDown", type: t("key", "phím"), note: t("Previous/next month; with Shift: year", "Tháng trước/sau; thêm Shift: năm") },
            { name: "Backspace / Delete", type: t("key", "phím"), note: t("Clear the day (when clearable)", "Xóa ngày (khi clearable)") },
          ]}
        />
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            { name: "value / onChange", type: "string / (v: string) => void", note: t("ISO yyyy-mm-dd or \\"\\".", "ISO yyyy-mm-dd hoặc \\"\\".") },
            { name: "min / max", type: "string", note: t("Days outside are disabled.", "Ngày ngoài khoảng bị tắt.") },
            { name: "rangeStart / rangeEnd", type: "string", note: t("Shade the days between.", "Tô dải giữa hai ngày.") },
            { name: "placeholder", type: "string", default: '"Pick a date"', note: t("From → “From”, To → “Any date”.", "From → “From”, To → “Any date”.") },
            { name: "clearable", type: "boolean", default: "true" },
            { name: "aria-label", type: "string", note: t("Required when there’s no Field.", "Bắt buộc khi không có Field.") },
          ]}
        />
      </Section>
    </DocPage>
  );
}

export function CheckboxSwitchPage() {
  const t = useT();
  return (
    <DocPage
      title="Checkbox, Switch"
      lead={t("A Switch takes effect at once. A Checkbox is for choosing before Save, or choosing several.", "Switch có hiệu lực ngay. Checkbox để chọn rồi bấm Save, hoặc chọn nhiều.")}
      imports={\`\${imp("Checkbox", "ui/checkbox")}\\n\${imp("Switch", "ui/switch")}\`}
    >
      <Section title={t("Basic", "Cơ bản")}>
        <Ex name="CheckboxSwitch" className="block" />
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            { name: "checked / onCheckedChange", type: "boolean / (v: boolean) => void", note: "Base UI." },
            { name: "defaultChecked", type: "boolean", note: t("Uncontrolled.", "Không kiểm soát.") },
            { name: "Checkbox size", type: '"default" | "sm"' },
            { name: "Checkbox indeterminate", type: "boolean", note: t("“Select all” when some are chosen.", "“Chọn tất cả” khi chọn một phần.") },
          ]}
        />
      </Section>
      <Section title={t("Do / don’t", "Nên / không nên")}>
        <DoDont
          dos={[
            t("Wrap the control in its <label> so the words are clickable too.", "Nhãn bọc cả ô (<label>) để bấm vào chữ cũng được."),
            t("A Switch label says the current state, or what it turns on.", "Nhãn Switch nói trạng thái hiện tại hoặc việc nó bật."),
          ]}
          donts={[t("A Switch in a form with a Save button.", "Switch trong form có nút Save."), t("A Checkbox for something that takes effect at once.", "Checkbox cho việc có hiệu lực ngay.")]}
        />
      </Section>
    </DocPage>
  );
}

export function TabsPage() {
  const t = useT();
  return (
    <DocPage
      title="Tabs"
      lead={t("Two kinds: segmented (pills, inside a block) and underline (page level).", "Hai kiểu: segmented (viên thuốc, trong một khối) và underline (cấp trang).")}
      imports={imp("Tabs, TabsList, TabsTab, TabsPanel", "ui/tabs")}
    >
      <Section title="Segmented">
        <Ex name="TabsSegmented" className="block" />
      </Section>
      <Section title="Underline">
        <Ex name="TabsUnderline" className="block" />
      </Section>
      <Section title={t("Do / don’t", "Nên / không nên")}>
        <DoDont
          dos={[t("A tab swaps the whole content below.", "Tab đổi cả nội dung bên dưới."), t("Short noun labels: Settings, Hub.", "Nhãn ngắn, danh từ: Settings, Hub.")]}
          donts={[t("Tabs to filter a table (use a Select in the FilterBar).", "Tab để lọc một bảng (dùng Select trong FilterBar)."), t("More than 5 tabs: split the page.", "Quá 5 tab: tách trang.")]}
        />
      </Section>
    </DocPage>
  );
}

export function BadgePage() {
  const t = useT();
  return (
    <DocPage
      title="Badge"
      lead={t("A record’s state. One fill, a 1px border and text in the state colour.", "Trạng thái của một bản ghi. Một nền, viền 1px và chữ cùng màu trạng thái.")}
      imports={imp("Badge, StatusBadge", "ui/badge")}
    >
      <Section title={t("States", "Trạng thái")}>
        <Ex name="Badges" />
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            { name: "StatusBadge tone", type: '"neutral" | "info" | "success" | "warning" | "error" | "outline"', note: t("A record’s state.", "Trạng thái của bản ghi.") },
            { name: "Badge variant", type: t("as above", "như trên"), note: t("A label that isn’t a state (channel, type).", "Nhãn không phải trạng thái (kênh bán, loại).") },
            { name: "size", type: '"default" | "sm"', default: '"default"', note: t("sm (24px) in tables.", "sm (24px) trong bảng.") },
          ]}
        />
      </Section>
    </DocPage>
  );
}

export function DialogPage() {
  const t = useT();
  return (
    <DocPage
      title="Dialog"
      lead={t("Short forms (up to 6 fields) and confirmations. Longer forms get a page of their own.", "Form ngắn (đến 6 ô) và câu hỏi xác nhận. Form dài hơn thì làm trang riêng.")}
      imports={\`\${imp("Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogBody, DialogFooter, DialogClose", "ui/dialog")}\\n\${imp("ConfirmDialog", "patterns/confirm-dialog")}\`}
    >
      <Section title={t("A form in a dialog", "Form trong dialog")}>
        <Ex name="DialogForm" />
      </Section>
      <Section
        title={t("Confirming something irreversible", "Xác nhận việc không đảo ngược")}
        description={t("ConfirmDialog: the warning illustration, a question repeating the button, the consequence, two choices.", "ConfirmDialog: hình cảnh báo, câu hỏi lặp lại nút, hệ quả, hai lựa chọn.")}
      >
        <Ex name="ConfirmArchive" />
      </Section>
      <Section title={t("Structure", "Cấu trúc")}>
        <PropsTable
          rows={[
            { name: "Dialog", type: "open / onOpenChange", note: "Base UI Dialog.Root." },
            { name: "DialogContent", type: "className", note: t("440 wide, radius 16.", "Rộng 440, bo 16.") },
            { name: "DialogHeader", type: "showClose = true", note: t("Title, description, the × button.", "Tiêu đề, mô tả, nút ×.") },
            { name: "DialogBody", type: "—", note: t("Inputs take the full width.", "Ô nhập tự giãn hết bề ngang.") },
            { name: "DialogFooter", type: "—", note: t("Buttons share the width: [Cancel] [Create].", "Các nút chia đều: [Cancel] [Create].") },
            { name: "ConfirmDialog", type: "title, description, confirmLabel, destructive, onConfirm, onClose", note: t("Render it when needed; it is always open.", "Render khi cần mở; luôn mở.") },
          ]}
        />
      </Section>
    </DocPage>
  );
}

export function MenuPage() {
  const t = useT();
  return (
    <DocPage
      title="Menu"
      lead={t(
        "The DS has no dropdown menu; Menu uses the DS popup surface. For three or more actions on a row, use RowMenuTrigger (⋯).",
        "DS không có dropdown menu; Menu dùng bề mặt popup của DS. Cho từ ba hành động trở lên trên một hàng, dùng RowMenuTrigger (⋯).",
      )}
      imports={imp("Menu, MenuTrigger, MenuContent, MenuItem, MenuSeparator", "ui/menu")}
    >
      <Section title={t("Basic", "Cơ bản")}>
        <Ex name="MenuBasic" />
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            { name: "MenuContent align", type: '"start" | "center" | "end"', default: '"start"', note: t("A row’s ⋯ menu: \\"end\\".", "Menu ⋯ của hàng: \\"end\\".") },
            { name: "MenuContent side", type: '"top" | "bottom" | "left" | "right"', default: '"bottom"' },
            { name: "MenuItem variant", type: '"default" | "danger"', note: t("danger: red text, a light red fill on hover.", "danger: chữ đỏ, nền đỏ nhạt khi rê.") },
          ]}
        />
      </Section>
    </DocPage>
  );
}

export function TooltipPage() {
  const t = useT();
  return (
    <DocPage
      title="Tooltip"
      lead={t("Dark fill, radius 8, 14px text. Explains an icon-only button. Wrap the app in TooltipProvider once.", "Nền tối, bo 8, chữ 14. Giải thích nút chỉ có icon. Bọc app trong TooltipProvider một lần.")}
      imports={imp("Tooltip, TooltipProvider", "ui/tooltip")}
    >
      <Section title={t("Basic", "Cơ bản")}>
        <Ex name="TooltipBasic" />
      </Section>
      <Section title={t("Do / don’t", "Nên / không nên")}>
        <DoDont
          dos={[t("Repeat the icon button’s aria-label.", "Lặp lại aria-label của nút icon.")]}
          donts={[t("Information that lives only in a tooltip (touch can’t hover).", "Đặt thông tin cần thiết chỉ trong tooltip (cảm ứng không rê được).")]}
        />
      </Section>
    </DocPage>
  );
}

export function ToastPage() {
  const t = useT();
  return (
    <DocPage
      title="Toast"
      lead={t("The result of an action that just finished. Put <Toaster /> once at the app root.", "Kết quả của một hành động vừa xong. Đặt <Toaster /> một lần ở gốc app.")}
      imports={imp("toast, Toaster", "ui/toast")}
    >
      <Section title={t("Four kinds", "Bốn loại")}>
        <Ex name="Toasts" />
      </Section>
      <Section title="API">
        <PropsTable
          rows={[
            { name: "toast.success(title, options?)", type: "—", note: "“{Name} saved”, “{Name} archived”." },
            { name: "toast.error(title, options?)", type: "—", note: "“Could not … Try again.”" },
            { name: "toast.warning / toast.info", type: "—" },
            { name: "options", type: "{ description?, closeLabel?, duration? }" },
            { name: "<Toaster rightOffset>", type: "number", default: "24", note: t("Moves left while a right-hand panel is open.", "Dời sang trái khi có panel bên phải.") },
          ]}
        />
      </Section>
      <Section title={t("Do / don’t", "Nên / không nên")}>
        <DoDont
          dos={[t("Name the record.", "Nhắc tên bản ghi."), t("Add a description when the next step needs saying.", "Thêm description khi cần nói bước tiếp theo.")]}
          donts={[t("A toast for a field error.", "Toast cho lỗi của một ô."), t("A toast for a result already visible on screen.", "Toast cho việc người dùng đã thấy kết quả ngay trên màn.")]}
        />
      </Section>
    </DocPage>
  );
}
`;export{t as default};
