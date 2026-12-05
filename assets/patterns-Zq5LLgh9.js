const t=`import raw from "../demos/patterns.tsx?raw";
import * as D from "../demos/patterns";
import { useT } from "../i18n";
import { C, Demo, DocPage, DoDont, PropsTable, Section, sourceOf } from "../kit";

const imp = (what: string, from: string) => \`import { \${what} } from "@/components/patterns/\${from}";\`;

function Ex({ name, stage }: { name: keyof typeof D; stage?: "light" | "neutral" }) {
  const Comp = D[name];
  return (
    <Demo code={sourceOf(raw, name)} stage={stage} className="block">
      <Comp />
    </Demo>
  );
}

export function PageHeaderPage() {
  const t = useT();
  return (
    <DocPage
      title="Page header"
      imports={imp("PageHeader", "states")}
      lead={t(
        <>The page title, a one-line description and the page’s actions. A child page puts its parent before the title on the same line (<C>Outlets › PRB Suria KLCC</C>) instead of a breadcrumb.</>,
        <>Tiêu đề trang, mô tả một dòng và hành động của trang. Trang con: trang cha đứng trước tiêu đề trên cùng một dòng (<C>Outlets › PRB Suria KLCC</C>) thay cho breadcrumb.</>,
      )}
    >
      <Section title={t("Basic and child page", "Cơ bản và trang con")}>
        <Ex name="HeaderBasic" />
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            { name: "title", type: "ReactNode" },
            { name: "description", type: "ReactNode", note: t("One line; cut when narrow, whole on hover.", "Một dòng; bị cắt khi hẹp, đủ câu khi rê.") },
            { name: "actions", type: "ReactNode", note: t("At most one primary.", "Tối đa một primary.") },
            { name: "parent", type: "{ to, label }", note: t("The parent page; the link goes through RouterProvider.", "Trang cha; link đi qua RouterProvider.") },
          ]}
        />
        <p className="text-sm text-dark">
          {t("If the app has a top bar, give its element to", "Khi app có thanh trên cùng, đặt phần tử đích vào")} <C>HeaderSlot</C>
          {t(": PageHeader moves up into it.", ": PageHeader tự chuyển lên đó.")}
        </p>
      </Section>
    </DocPage>
  );
}

export function TablePage() {
  const t = useT();
  return (
    <DocPage
      title="Table"
      imports={\`\${imp("Table, TableHeader, TableBody, TableRow, TableHead, TableCell", "table")}\\n\${imp("TablePagination", "pagination")}\\n\${imp("RowAction, RowMenuTrigger", "row-action")}\\n\${imp("useRowLink, RowChevron, ROW_LINK", "row-link")}\`}
      lead={t("A table turns into cards when it doesn’t fit (narrow the window to see). No horizontal scrolling.", "Bảng tự thành thẻ khi không vừa bề ngang (thu nhỏ cửa sổ để xem). Không cuộn ngang.")}
    >
      <Section title={t("A list that opens a detail page", "Danh sách mở trang chi tiết")} description={t("The whole row is clickable; the name cell is a real link; the chevron says so before a hover.", "Cả hàng bấm được; ô tên là link thật; chevron báo trước khi rê chuột.")}>
        <Ex name="TableBasic" />
      </Section>
      <Section title={t("Rows with actions", "Hàng có hành động")} description={t("Two actions: RowAction. Three or more: the ⋯ menu (RowMenuTrigger).", "Hai hành động: RowAction. Từ ba: menu ⋯ (RowMenuTrigger).")}>
        <Ex name="TableActions" />
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            { name: "TableHead align", type: '"left" | "center" | "right"', note: t("Money, numbers: right.", "Tiền, số: right.") },
            { name: "TableHead sortable / direction / onClick", type: "—", note: t("A sortable column.", "Cột sắp xếp được.") },
            { name: "TableCell mono", type: "boolean", note: t("Codes, money: figures line up.", "Mã, tiền: chữ số thẳng cột.") },
            { name: "TableCell emphasis", type: '"strong" | "quiet"' },
            { name: "TableCell time", type: "boolean", note: t("Dates and times: quiet, regular.", "Ngày giờ: nhạt, thường.") },
            { name: "useRowLink()(href)", type: t("props for TableRow", "props cho TableRow"), note: t("The whole row clicks; Cmd/Ctrl opens a new tab.", "Cả hàng bấm được; Cmd/Ctrl mở tab mới.") },
            { name: "RowAction kind", type: "edit | archive | restore | view | history | …", note: t("The standard row button: icon plus a readable label.", "Nút chuẩn của hàng, icon + nhãn đọc được.") },
            { name: "RowMenuTrigger label", type: "string", note: t("The ⋯ button for three actions or more.", "Nút ⋯ cho từ ba hành động.") },
            { name: "TablePagination", type: "rowCount, noun, pageIndex, pageCount, …", note: t("20 rows a page.", "20 hàng một trang.") },
          ]}
        />
      </Section>
      <Section title={t("Do / don’t", "Nên / không nên")}>
        <DoDont
          dos={[
            t("The first cell is the name, a real link (ROW_LINK).", "Ô đầu là tên, là link thật (ROW_LINK)."),
            t("The action column has no visible header (sr-only).", "Cột hành động không có tiêu đề nhìn thấy (sr-only)."),
            t("Keep few columns: details belong on the record’s page.", "Giữ ít cột: chi tiết để ở trang của bản ghi."),
          ]}
          donts={[t("A drop shadow on a table.", "Bóng đổ cho bảng."), t("Horizontal scrolling.", "Cuộn ngang."), t("Zebra stripes.", "Màu nền xen kẽ từng hàng.")]}
        />
      </Section>
    </DocPage>
  );
}

export function FilterBarPage() {
  const t = useT();
  return (
    <DocPage
      title="Filter bar"
      imports={imp("FilterBar, FilterGroup, SearchInput", "filter-bar")}
      lead={t("Search and filter a list. Filters are divided by a hairline and wrap when narrow.", "Tìm và lọc một danh sách. Các bộ lọc cách nhau bằng một vạch mảnh; xuống dòng khi hẹp.")}
    >
      <Section title={t("Basic", "Cơ bản")}>
        <Ex name="FilterBasic" />
      </Section>
      <Section title={t("Order", "Thứ tự")}>
        <p className="text-sm text-dark">
          {t(
            "Search first, then Selects by how often they’re used, then dates. A secondary action (Export) goes right with",
            "Tìm kiếm trước, rồi Select theo mức hay dùng, rồi ngày. Hành động phụ (Export) đẩy về phải bằng",
          )}{" "}
          <C>className="ml-auto"</C>.
        </p>
      </Section>
    </DocPage>
  );
}

export function StatesPage() {
  const t = useT();
  return (
    <DocPage
      title={t("States and results", "Trạng thái và kết quả")}
      imports={\`\${imp("EmptyState, ErrorState, LoadingRows", "states")}\\n\${imp("StateIllustration, StateResult", "state-illustration")}\`}
      lead={t(
        "Every list has its empty, error and loading states; a finished action can end on a success, fail or warning result. Copy follows UX writing.",
        "Mỗi danh sách có đủ trạng thái rỗng, lỗi, đang tải; một thao tác xong có thể kết thúc bằng kết quả thành công, thất bại hoặc cảnh báo. Chữ theo UX writing.",
      )}
    >
      <Section title={t("Empty", "Rỗng")}>
        <Ex name="StateEmpty" />
      </Section>
      <Section title={t("Load error", "Lỗi tải")}>
        <Ex name="StateError" />
      </Section>
      <Section title={t("Loading", "Đang tải")}>
        <Ex name="StateLoading" />
      </Section>
      <Section
        title={t("Result illustrations", "Hình minh họa kết quả")}
        description={t(
          "Success, fail, warning: the till's three illustrations, 120px, over a centred result. Decorative (alt is empty): the words carry the meaning.",
          "Thành công, thất bại, cảnh báo: ba hình minh họa của till, 120px, đặt trên một kết quả căn giữa. Chỉ để trang trí (alt rỗng): chữ bên cạnh mới mang nghĩa.",
        )}
      >
        <Ex name="StateIllustrations" />
        <DoDont
          dos={[
            t("Use them on a centred result: StateResult, or ConfirmDialog for warnings.", "Dùng trên kết quả căn giữa: StateResult, hoặc ConfirmDialog khi cảnh báo."),
            t("Copy public/img/state-*.png into your app's public/img.", "Chép public/img/state-*.png vào public/img của app."),
          ]}
          donts={[
            t("Put one in a toast, an inline alert or a table.", "Đặt hình vào toast, alert trong dòng hay bảng."),
            t("Let the picture say what happened without words.", "Để hình tự nói chuyện gì xảy ra mà không có chữ."),
          ]}
        />
      </Section>
      <Section title={t("Success", "Thành công")}>
        <Ex name="StateResultSuccess" />
      </Section>
      <Section title={t("Fail", "Thất bại")} description={t('role="alert", so screen readers announce it at once.', 'role="alert", để screen reader đọc ngay.')}>
        <Ex name="StateResultFail" />
      </Section>
      <Section title={t("Warning", "Cảnh báo")}>
        <Ex name="StateResultWarning" />
      </Section>
      <Section title={t("Copy", "Chữ")}>
        <PropsTable
          rows={[
            { name: t("Nothing yet", "Chưa có gì"), type: "No {things} yet", note: t("+ how to add the first one", "+ cách tạo cái đầu tiên") },
            { name: t("Filtered to nothing", "Lọc ra rỗng"), type: "No {things} found", note: "+ Try another filter." },
            { name: t("Load error", "Lỗi tải"), type: "Could not load {thing}.", note: "+ Try again" },
            { name: t("Loading", "Đang tải"), type: "Loading {things}…", note: t("Read out to screen readers", "Đọc cho screen reader") },
          ]}
        />
      </Section>
    </DocPage>
  );
}

export function SetupPagePage() {
  const t = useT();
  return (
    <DocPage
      title={t("Settings page", "Trang cài đặt")}
      imports={imp("SetupPage, SetupSection, SetupBlock, SetupRow, SetupField, SetupSegmented, StatusDot", "setup")}
      lead={t(
        "Settings in several groups: label and hint on the left, the control on the right at one width so the edges line up.",
        "Cài đặt nhiều nhóm: nhãn và gợi ý bên trái, ô nhập bên phải cùng một bề rộng để mép thẳng hàng.",
      )}
    >
      <Section title={t("Basic", "Cơ bản")}>
        <Ex name="SetupBasic" stage="neutral" />
      </Section>
      <Section title={t("Parts", "Thành phần")}>
        <PropsTable
          rows={[
            { name: "SetupPage", type: "—", note: t("An 860px column in the middle.", "Cột 860px giữa trang.") },
            { name: "SetupSection", type: "title, note, action", note: t("A titled group.", "Một nhóm có tiêu đề.") },
            { name: "SetupBlock", type: "—", note: t("A radius-16 block, rows divided by hairlines.", "Khối bo 16, các hàng ngăn bằng vạch.") },
            { name: "SetupRow", type: "label, hint, children", note: t("A row with any control.", "Hàng với một điều khiển bất kỳ.") },
            { name: "SetupField", type: "label, hint, error, children(render)", note: t("A row with an input and its error.", "Hàng có ô nhập và lỗi.") },
            { name: "SetupSegmented", type: "label, value, options, onChange", note: t("2–4 short options.", "2–4 lựa chọn ngắn.") },
            { name: "StatusDot", type: 'tone: "success" | "error" | "muted"', note: t("Connection state.", "Trạng thái kết nối.") },
          ]}
        />
      </Section>
    </DocPage>
  );
}

export function PanelPage() {
  const t = useT();
  return (
    <DocPage
      title="Panel, Stat tile"
      imports={\`\${imp("Panel", "panel")}\\n\${imp("StatTile", "stat-tile")}\`}
      lead={t("Overview pages: a row of figures, then titled blocks.", "Trang tổng quan: một hàng số liệu, rồi các khối có tiêu đề.")}
    >
      <Section title={t("Basic", "Cơ bản")}>
        <Ex name="PanelStats" />
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            { name: "StatTile label / value", type: "ReactNode", note: t("value already formatted (formatMoney…).", "value đã định dạng (formatMoney…).") },
            { name: "StatTile delta", type: "number | null", note: t("A ratio: 0.062 → +6.2%, green or red by sign.", "Tỉ lệ: 0.062 → +6.2%, xanh/đỏ theo dấu.") },
            { name: "StatTile tone", type: '"default" | "error"' },
            { name: "Panel title / description / actions / divided", type: "—" },
          ]}
        />
      </Section>
    </DocPage>
  );
}

export function AvatarPage() {
  const t = useT();
  return (
    <DocPage
      title="Avatar"
      imports={imp("Avatar, AvatarFallback, initials", "avatar")}
      lead={t(
        "A person's initials in a circle: the account menu, staff lists, who made a change. Round (rounded-full), 12px semibold.",
        "Chữ cái đầu tên một người trong vòng tròn: menu tài khoản, danh sách nhân viên, người thực hiện thay đổi. Bo tròn (rounded-full), chữ 12px đậm.",
      )}
    >
      <Section title={t("Tone and size", "Tông và cỡ")}>
        <Ex name="AvatarTones" />
      </Section>
      <Section title={t("Beside a name", "Cạnh tên")} description={t("The name always shows beside it; the avatar alone doesn't say who.", "Luôn có tên bên cạnh; avatar đứng một mình không cho biết là ai.")}>
        <Ex name="AvatarList" />
      </Section>
      <Section title="Props">
        <PropsTable
          rows={[
            { name: "tone", type: '"tint" | "warm"', default: '"tint"', note: t("tint: brand on its pale fill. warm: dark on grey.", "tint: chữ brand trên nền brand nhạt. warm: chữ đậm trên nền xám.") },
            { name: "size", type: '"default" | "sm"', default: '"default"', note: t("24px; sm 20px.", "24px; sm 20px.") },
            { name: "AvatarFallback", type: "children", note: t("What shows inside: the initials.", "Phần hiện bên trong: chữ cái đầu.") },
            { name: "initials(name)", type: "string", note: t("First letter of the first two words: “Aisyah Rahman” → AR.", "Chữ cái đầu của hai từ đầu: “Aisyah Rahman” → AR.") },
          ]}
        />
      </Section>
    </DocPage>
  );
}

export function AssistantPage() {
  const t = useT();
  return (
    <DocPage
      title="Assistant"
      imports={imp("AiSparkle", "ai-sparkle")}
      lead={t(
        <>The AI layer only appears on the assistant’s own surfaces: its launcher, panel and suggestion cards. A Leaf → gold gradient (<C>ai-text</C>, <C>ai-wash</C>, <C>.ai-launch</C>) and the <C>AiSparkle</C> star.</>,
        <>Lớp AI chỉ xuất hiện trên bề mặt của assistant: nút mở, panel, thẻ đề xuất. Gradient Leaf → vàng (<C>ai-text</C>, <C>ai-wash</C>, <C>.ai-launch</C>), dấu sao <C>AiSparkle</C>.</>,
      )}
    >
      <Section title={t("Assistant launcher", "Nút mở assistant")}>
        <Ex name="AssistantLauncher" />
      </Section>
      <Section title={t("Do / don’t", "Nên / không nên")}>
        <DoDont
          dos={[
            t("Every data change goes through a confirmation card: “Confirm 1 change”, then Undo.", "Mọi thay đổi dữ liệu đi qua thẻ xác nhận: “Confirm 1 change”, sau đó có Undo."),
            t("State the scope: which dish, how many outlets, old → new price.", "Nêu rõ phạm vi: món nào, bao nhiêu outlet, giá cũ → mới."),
          ]}
          donts={[
            t("The AI gradient on buttons or titles outside the assistant.", "Dùng gradient AI cho nút, tiêu đề ngoài assistant."),
            t("Saying “Done” before the user confirms.", "Báo “Done” trước khi người dùng xác nhận."),
          ]}
        />
      </Section>
    </DocPage>
  );
}
`;export{t as default};
