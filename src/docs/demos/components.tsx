/* Live examples. Each exported function is shown as-is on the Code tab. */
import { PlusIcon, UploadIcon, PencilIcon, ArchiveIcon, CopyIcon } from "lucide-react";
import { useState } from "react";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DatePicker } from "@/components/ui/date-picker";
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input, InputGroup, InputPrefix } from "@/components/ui/input";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { Tooltip } from "@/components/ui/tooltip";
import { ConfirmDialog } from "@/components/patterns/confirm-dialog";

export function ButtonVariants() {
  return (
    <>
      <Button>Save</Button>
      <Button variant="outline">Import CSV</Button>
      <Button variant="secondary">Export</Button>
      <Button variant="plain">Cancel</Button>
      <Button variant="ghost">Add option</Button>
      <Button variant="destructive">Archive</Button>
    </>
  );
}

export function ButtonIcons() {
  return (
    <>
      <Button>
        <PlusIcon size={16} aria-hidden="true" />
        New dish
      </Button>
      <Button variant="outline">
        <UploadIcon size={16} aria-hidden="true" />
        Import CSV
      </Button>
      <Button variant="plain" size="icon" aria-label="Edit Nasi Lemak">
        <PencilIcon size={18} aria-hidden="true" />
      </Button>
      <Button size="compact" variant="plain">Compact</Button>
      <Button disabled>Disabled</Button>
    </>
  );
}

export function FieldBasic() {
  const [name, setName] = useState("");
  const [tried, setTried] = useState(false);
  const error = tried && !name.trim() ? "Enter a name." : null;
  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
        if (name.trim()) toast.success(`${name.trim()} created`);
      }}
    >
      <Field label="Name" error={error}>
        {({ id, describedBy, invalid }) => (
          <Input
            id={id}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </Field>
      <Field label="Note" hint="Optional. Shown on the till.">
        {({ id, describedBy }) => <Textarea id={id} aria-describedby={describedBy} rows={3} />}
      </Field>
      <Button type="submit" className="self-end">Create</Button>
    </form>
  );
}

export function FieldMoney() {
  return (
    <Field label="Price (dine-in)" hint="Before tax.">
      {({ id, describedBy }) => (
        <InputGroup className="w-48">
          <InputPrefix>RM</InputPrefix>
          <Input id={id} inputMode="decimal" placeholder="0.00" aria-describedby={describedBy} />
        </InputGroup>
      )}
    </Field>
  );
}

export function SelectBasic() {
  const [outlet, setOutlet] = useState("all");
  return (
    <Select
      label="Outlet"
      className="w-60"
      value={outlet}
      onChange={setOutlet}
      options={[
        { value: "all", label: "All outlets" },
        { value: "klcc", label: "PRB Suria KLCC" },
        { value: "mid", label: "PRB Mid Valley" },
        { value: "pav", label: "PRB Pavilion" },
      ]}
    />
  );
}

export function DateSingle() {
  const [day, setDay] = useState("2026-12-03");
  return <DatePicker aria-label="Business day" value={day} onChange={setDay} className="w-56" />;
}

export function DateRange() {
  const [from, setFrom] = useState("2026-12-01");
  const [to, setTo] = useState("");
  return (
    <div className="flex items-center gap-2">
      <DatePicker aria-label="From" placeholder="From" value={from} onChange={setFrom} max={to || undefined} rangeStart={from} rangeEnd={to} className="w-44" />
      <span className="text-neutral">–</span>
      <DatePicker aria-label="To" placeholder="Any date" value={to} onChange={setTo} min={from || undefined} rangeStart={from} rangeEnd={to} className="w-44" />
    </div>
  );
}

export function CheckboxSwitch() {
  const [onSale, setOnSale] = useState(true);
  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-2 text-sm text-dark">
        <Checkbox defaultChecked />
        Dine-in
      </label>
      <label className="flex items-center gap-2 text-sm text-dark">
        <Checkbox />
        Takeaway
      </label>
      <label className="flex items-center gap-3 text-sm text-dark">
        <Switch checked={onSale} onCheckedChange={setOnSale} />
        {onSale ? "On sale" : "Not on sale"}
      </label>
    </div>
  );
}

export function TabsSegmented() {
  return (
    <Tabs defaultValue="dishes">
      <TabsList>
        <TabsTab value="dishes">Dishes</TabsTab>
        <TabsTab value="categories">Categories</TabsTab>
        <TabsTab value="groups">Modifier groups</TabsTab>
      </TabsList>
      <TabsPanel value="dishes" className="text-sm text-neutral">48 dishes</TabsPanel>
      <TabsPanel value="categories" className="text-sm text-neutral">6 categories</TabsPanel>
      <TabsPanel value="groups" className="text-sm text-neutral">9 modifier groups</TabsPanel>
    </Tabs>
  );
}

export function TabsUnderline() {
  return (
    <Tabs defaultValue="settings" variant="underline" className="w-full">
      <TabsList>
        <TabsTab value="settings">Settings</TabsTab>
        <TabsTab value="hub">Hub</TabsTab>
      </TabsList>
      <TabsPanel value="settings" className="text-sm text-neutral">Name, address, tax, opening hours.</TabsPanel>
      <TabsPanel value="hub" className="text-sm text-neutral">Where the outlet writes its orders.</TabsPanel>
    </Tabs>
  );
}

export function Badges() {
  return (
    <>
      <StatusBadge tone="success">Active</StatusBadge>
      <StatusBadge tone="neutral">Archived</StatusBadge>
      <StatusBadge tone="warning">Low stock</StatusBadge>
      <StatusBadge tone="error">Offline</StatusBadge>
      <StatusBadge tone="info">Scheduled</StatusBadge>
      <Badge variant="outline" size="sm">Dine-in</Badge>
    </>
  );
}

export function DialogForm() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button onClick={() => setOpen(true)}>New category</Button>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New category</DialogTitle>
          <DialogDescription>Cashiers see categories as tabs on the till.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <Field label="Name">{({ id }) => <Input id={id} autoFocus />}</Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="plain" />}>Cancel</DialogClose>
          <Button
            onClick={() => {
              setOpen(false);
              toast.success("Category created");
            }}
          >
            Create
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ConfirmArchive() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="plain" onClick={() => setOpen(true)}>
        <ArchiveIcon size={16} aria-hidden="true" />
        Archive
      </Button>
      {open && (
        <ConfirmDialog
          title="Archive Kopi O?"
          description="Cashiers can no longer pick it. Orders that already have it keep it. This cannot be undone from the console."
          confirmLabel="Archive"
          destructive
          onConfirm={() => {
            setOpen(false);
            toast.success("Kopi O archived");
          }}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

export function MenuBasic() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>More actions</MenuTrigger>
      <MenuContent align="start">
        <MenuItem onClick={() => toast.success("Nasi Lemak duplicated")}>
          <CopyIcon aria-hidden="true" />
          Duplicate
        </MenuItem>
        <MenuItem>
          <PencilIcon aria-hidden="true" />
          Edit recipe
        </MenuItem>
        <MenuSeparator />
        <MenuItem variant="danger">
          <ArchiveIcon aria-hidden="true" />
          Archive
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

export function TooltipBasic() {
  return (
    <Tooltip content="Edit Nasi Lemak">
      <Button variant="plain" size="icon" aria-label="Edit Nasi Lemak">
        <PencilIcon size={18} aria-hidden="true" />
      </Button>
    </Tooltip>
  );
}

export function Toasts() {
  return (
    <>
      <Button variant="plain" onClick={() => toast.success("Outlet saved")}>Success</Button>
      <Button variant="plain" onClick={() => toast.error("Could not save the outlet. Try again.")}>Error</Button>
      <Button variant="plain" onClick={() => toast.warning("3 dishes have no price for GrabFood")}>Warning</Button>
      <Button variant="plain" onClick={() => toast.info("Menu changes reach the tills within a minute")}>Info</Button>
    </>
  );
}
