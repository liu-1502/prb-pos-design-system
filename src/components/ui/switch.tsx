import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { cn } from "@/lib/utils";

export function Switch({
  className,
  ...props
}: React.ComponentProps<typeof BaseSwitch.Root>) {
  return (
    <BaseSwitch.Root
      data-slot="switch"
      className={cn(
        // 02_Whitelabel Base › Toggle: 51x31, off bg_overlay-dark, on the brand,
        // disabled icon_disable; a 27px white knob with the DS's three shadows.
        "peer relative inline-flex h-[31px] w-[51px] shrink-0 cursor-pointer rounded-full bg-switch-off transition-control outline-none focus-visible:focus-ring data-checked:bg-brand data-disabled:cursor-not-allowed data-disabled:bg-(--ds-icon-disable)",
        className,
      )}
      {...props}
    >
      <BaseSwitch.Thumb
        data-slot="switch-thumb"
        className="absolute top-0.5 left-0.5 block size-[27px] rounded-full bg-knob shadow-[0_3px_1px_#0000000f,0_3px_8px_#00000026,0_0_0_1px_#0000000a] transition-[translate] duration-150 ease-out data-checked:translate-x-5 data-disabled:bg-disable"
      />
    </BaseSwitch.Root>
  );
}
