/* Live examples of the patterns. Each exported function is shown as-is. */
import { PlusIcon, UploadIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { MenuContent, MenuItem, Menu } from "@/components/ui/menu";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/toast";
import { AiSparkle } from "@/components/patterns/ai-sparkle";
import { FilterBar, SearchInput } from "@/components/patterns/filter-bar";
import { TablePagination } from "@/components/patterns/pagination";
import { Panel } from "@/components/patterns/panel";
import { RowAction, RowMenuTrigger } from "@/components/patterns/row-action";
import { ROW_LINK, RowChevron, useRowLink } from "@/components/patterns/row-link";
import { SetupBlock, SetupField, SetupPage, SetupRow, SetupSection, SetupSegmented, StatusDot } from "@/components/patterns/setup";
import { StatTile } from "@/components/patterns/stat-tile";
import { EmptyState, ErrorState, LoadingRows, PageHeader } from "@/components/patterns/states";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/patterns/table";
import { formatCount, formatMoney } from "@/lib/format";

const DISHES = [
  { id: "d1", code: "NL01", name: "Nasi Lemak Special", category: "Rice", price: "15.90", active: true },
  { id: "d2", code: "CK02", name: "Curry Chicken Noodle", category: "Noodles", price: "16.50", active: true },
  { id: "d3", code: "RT01", name: "Roti Canai", category: "Bread", price: "4.50", active: true },
  { id: "d4", code: "KP03", name: "Kopi O", category: "Drinks", price: "3.20", active: false },
  { id: "d5", code: "TT01", name: "Teh Tarik", category: "Drinks", price: "4.20", active: true },
];

export function HeaderBasic() {
  return (
    <div className="w-full">
      <PageHeader
        title="Menu"
        description="Dishes, categories and modifier groups for every outlet."
        actions={
          <>
            <Button variant="outline">
              <UploadIcon size={16} aria-hidden="true" />
              Import CSV
            </Button>
            <Button>
              <PlusIcon size={16} aria-hidden="true" />
              New dish
            </Button>
          </>
        }
      />
      <PageHeader parent={{ to: "/table", label: "Outlets" }} title="PRB Suria KLCC" />
    </div>
  );
}

export function TableBasic() {
  const rowLink = useRowLink();
  return (
    <div className="w-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Dish</TableHead>
            <TableHead>Code</TableHead>
            <TableHead>Category</TableHead>
            <TableHead align="right">Price</TableHead>
            <TableHead>
              <span className="sr-only">Open</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {DISHES.map((d) => (
            <TableRow key={d.id} {...rowLink("/table")}>
              <TableCell>
                <a href="#/table" className={ROW_LINK}>{d.name}</a>
                {!d.active && <StatusBadge tone="warning">Not on sale</StatusBadge>}
              </TableCell>
              <TableCell mono>{d.code}</TableCell>
              <TableCell emphasis="quiet">{d.category}</TableCell>
              <TableCell align="right" mono emphasis="strong">{formatMoney(d.price)}</TableCell>
              <TableCell align="right">
                <RowChevron />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <TablePagination
        rowCount={48}
        noun={["dish", "dishes"]}
        pageIndex={0}
        pageCount={3}
        canPrevious={false}
        canNext
        onPrevious={() => {}}
        onNext={() => {}}
      />
    </div>
  );
}

export function TableActions() {
  return (
    <div className="w-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Category</TableHead>
            <TableHead align="right">Dishes</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {[
            { name: "Rice", dishes: 12 },
            { name: "Noodles", dishes: 9 },
          ].map((c) => (
            <TableRow key={c.name}>
              <TableCell emphasis="strong">{c.name}</TableCell>
              <TableCell align="right" mono>{c.dishes}</TableCell>
              <TableCell align="right">
                <RowAction kind="edit" onClick={() => toast.info(`Edit ${c.name}`)} />
                <RowAction kind="archive" onClick={() => toast.success(`${c.name} archived`)} />
              </TableCell>
            </TableRow>
          ))}
          <TableRow>
            <TableCell emphasis="strong">Drinks</TableCell>
            <TableCell align="right" mono>14</TableCell>
            <TableCell align="right">
              <Menu>
                <RowMenuTrigger label="Actions for Drinks" />
                <MenuContent align="end">
                  <MenuItem>Edit</MenuItem>
                  <MenuItem>Move dishes</MenuItem>
                  <MenuItem variant="danger">Archive</MenuItem>
                </MenuContent>
              </Menu>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}

export function FilterBasic() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [from, setFrom] = useState("");
  const rows = useMemo(
    () =>
      DISHES.filter(
        (d) =>
          (category === "all" || d.category === category) &&
          `${d.name} ${d.code}`.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [query, category],
  );
  return (
    <div className="w-full">
      <FilterBar>
        <SearchInput value={query} onChange={setQuery} placeholder="Search name or code" />
        <Select
          label="Category"
          className="w-44"
          value={category}
          onChange={setCategory}
          options={[
            { value: "all", label: "All categories" },
            { value: "Rice", label: "Rice" },
            { value: "Noodles", label: "Noodles" },
            { value: "Drinks", label: "Drinks" },
          ]}
        />
        <DatePicker aria-label="Changed since" placeholder="Changed since" value={from} onChange={setFrom} className="w-44" />
      </FilterBar>
      <p className="text-sm text-neutral">{formatCount(rows.length, ["dish", "dishes"])}</p>
    </div>
  );
}

export function StateEmpty() {
  return (
    <div className="w-full">
      <EmptyState
        title="No dishes yet"
        description="Add the first dish, or import a CSV."
        action={<Button>New dish</Button>}
      />
    </div>
  );
}

export function StateError() {
  return (
    <div className="w-full">
      <ErrorState title="Could not load the menu." onRetry={() => toast.info("Retrying…")} />
    </div>
  );
}

export function StateLoading() {
  return (
    <div className="w-full">
      <LoadingRows label="Loading dishes…" rows={3} />
    </div>
  );
}

export function SetupBasic() {
  const [name, setName] = useState("PRB Suria KLCC");
  const [mode, setMode] = useState<"cloud" | "hub">("hub");
  const [tips, setTips] = useState(true);
  return (
    <SetupPage>
      <SetupSection title="Outlet" note="Shown on receipts and in reports.">
        <SetupBlock>
          <SetupField label="Name" error={name.trim() ? null : "Enter a name."}>
            {({ id, describedBy, invalid }) => (
              <Input id={id} value={name} onChange={(e) => setName(e.target.value)} aria-describedby={describedBy} aria-invalid={invalid} />
            )}
          </SetupField>
          <SetupRow label="Orders write to" hint="The hub keeps the outlet selling when the internet drops.">
            <SetupSegmented
              label="Orders write to"
              value={mode}
              onChange={setMode}
              options={[
                { value: "cloud", label: "Cloud" },
                { value: "hub", label: "Hub" },
              ]}
            />
          </SetupRow>
          <SetupRow label="Tips" hint="Cashiers can add a tip at payment.">
            <Switch checked={tips} onCheckedChange={setTips} aria-label="Tips" />
          </SetupRow>
          <SetupRow label="Hub">
            <StatusDot tone="success">Connected</StatusDot>
          </SetupRow>
        </SetupBlock>
      </SetupSection>
    </SetupPage>
  );
}

export function PanelStats() {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatTile label="Net sales" value={formatMoney("48210.50")} delta={0.062} hint="vs last Thursday" />
        <StatTile label="Orders" value="1,284" delta={-0.018} />
        <StatTile label="Voids" value="7" tone="error" hint="2 above the usual" />
      </div>
      <Panel title="Top dishes" description="Today, all outlets" divided>
        <ul className="flex flex-col text-sm">
          <li className="flex justify-between py-2"><span>Nasi Lemak Special</span><span className="font-mono">212</span></li>
          <li className="flex justify-between py-2"><span>Teh Tarik</span><span className="font-mono">198</span></li>
        </ul>
      </Panel>
    </div>
  );
}

export function AssistantLauncher() {
  return (
    <button
      type="button"
      className="ai-launch flex h-10 w-60 cursor-pointer items-center gap-2 rounded-full pr-2 pl-3 text-left transition-control focus-visible:focus-ring"
    >
      <AiSparkle />
      <span className="min-w-0 flex-1 truncate text-sm font-medium text-dark">Ask assistant</span>
      <kbd className="rounded-md border border-neutral px-1.5 text-xs text-neutral">⌘J</kbd>
    </button>
  );
}
