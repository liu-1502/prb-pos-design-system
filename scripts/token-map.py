"""One-off: rename the console's old token classes (admin-web) to the DS names.
Kept in the repo as the migration table for admin-web -> DS."""
import re, sys

# old token -> new token, per utility family. Order: longest first.
TEXT = {
 'ink-heading':'dark','ink-strong':'dark','ink-subtle':'dark','ink-secondary':'neutral','ink-muted':'neutral',
 'ink-weekday':'neutral','ink-disabled':'disable','ink-nav':'nav','ink':'dark','on-accent':'light',
 'accent-selected':'brand-dark','accent-deep':'brand','accent-500':'brand','accent-600':'brand','accent-700':'brand',
 'accent-800':'brand-dark','accent-hover':'brand-dark','accent-disabled-ink':'disable','destructive-disabled-ink':'disable',
 'error-badge-text':'error','error-text':'error','error':'error','success-text':'success','success':'success',
 'warning-text':'warning','warning':'warning','info':'informative','neutral-text':'dark','tooltip-ink':'light',
}
BG = {
 'accent-tint-90':'brand-light','accent-tint-93':'brand-light','accent-tint-94':'brand-pressed','accent-tint-95':'brand-pressed',
 'accent-tint-96':'brand-hover','accent-tint-97':'brand-hover','accent-500':'brand','accent-600':'brand','accent-700':'brand',
 'accent-800':'brand-dark','accent-hover':'brand-dark','accent-active':'brand-dark','accent-disabled':'disable',
 'surface':'light','fill-hover':'neutral-50','fill-active':'neutral-100','fill-menu':'neutral-100','secondary-fill':'neutral-100',
 'disabled-bg':'disable','disabled-fill':'neutral-200','table-band':'neutral-50','table-head':'neutral-50','neutral-bg':'neutral-50',
 'error-bg-soft':'surface-error','error-bg':'surface-error','error':'error','destructive-hover':'error-hover','destructive-disabled':'disable',
 'destructive':'error','success-bg':'surface-success','success':'success','warning-bg':'surface-warning','warning':'warning',
 'info-bg':'surface-informative','info':'informative','overlay':'overlay-dark','tooltip':'dark','line-hair':'line','line-dashed':'neutral-300',
 'ink-disabled':'neutral-300','ink':'dark','switch-off':'neutral-200',
}
BORDER = {
 'line-input-hover':'neutral-hover','line-input':'neutral','line-control':'neutral','line-hair':'neutral','line-popup':'neutral',
 'line-dashed':'neutral-hover','table-hair':'neutral','table-line':'neutral','neutral-line':'neutral','disabled-line':'disable',
 'disabled-fill-line':'disable','disabled-fill':'disable','switch-off-line':'neutral-hover',
 'accent-line-soft':'brand-light','accent-line-badge':'brand-light','accent-line-hover':'brand','accent-line-active':'brand-dark',
 'accent-line':'brand','accent-500':'brand','accent-600':'brand','accent-active':'brand-dark','accent-disabled':'disable',
 'error-line':'error','error':'error','destructive-line':'error','destructive-disabled':'disable','destructive':'error',
 'success-line':'success','success':'success','warning-line':'warning','warning':'warning','info':'informative',
}
FAMILIES = [('text',TEXT),('bg',BG),('border',BORDER),('divide',{'line-hair':'neutral'}),('fill',{'ink':'current'}),
            ('ring',BORDER),('outline',BORDER)]
VARS = {  # var(--old) -> var(--ds-new) in arbitrary values and CSS
 'accent-500':'ds-bg-brand','accent-tint-96':'ds-bg-brand-hover','accent-tint-95':'ds-bg-brand-pressed','accent-tint-90':'ds-bg-brand-light',
 'ink':'ds-text-dark','ink-secondary':'ds-text-neutral','ink-muted':'ds-text-neutral','surface':'ds-bg-light','table-hair':'ds-border-neutral',
 'table-line':'ds-border-neutral','line-hair':'ds-border-neutral','ai-gold':'color-ai-gold','focus-ring':'ds-focus-ring',
 'shadow-modal':'ds-shadow-modal','knob-shadow':'ds-shadow-knob','secondary-bevel':'ds-bevel-secondary','outline-bevel':'ds-bevel-outline',
}
def convert(s):
    for fam, table in FAMILIES:
        keys = sorted(table, key=len, reverse=True)
        pat = re.compile(r'(?<![\w-])' + fam + r'-(' + '|'.join(map(re.escape, keys)) + r')(?![\w-])')
        s = pat.sub(lambda m: f'{fam}-{table[m.group(1)]}', s)
    s = re.sub(r'\.text-ink-(muted|secondary)\b', '.text-neutral', s)
    keys = sorted(VARS, key=len, reverse=True)
    s = re.sub(r'var\(--(' + '|'.join(map(re.escape, keys)) + r')\)', lambda m: f'var(--{VARS[m.group(1)]})', s)
    s = s.replace('shadow-destructive', 'shadow-flat')
    return s
for p in sys.argv[1:]:
    t = open(p).read(); n = convert(t)
    if n != t: open(p, 'w').write(n)
