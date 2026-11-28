import { useTemplateStore } from '../../store/templateStore.js'
import type { FieldDefinition } from '@template-goblin/types'
import { OptionSelector } from '../OptionSelector.js'

/**
 * Static / Dynamic mode toggle shown at the top of every field's
 * properties panel (GH #26). Calling `setFieldMode` migrates the field's
 * value↔placeholder so the user never silently loses content on the flip.
 */
export function SourceModeToggle({ field }: { field: FieldDefinition }) {
  const setFieldMode = useTemplateStore((s) => s.setFieldMode)
  const mode = field.source?.mode ?? 'static'

  return (
    <div className="tg-panel-section">
      <div className="tg-panel-section-title">Source</div>
      <OptionSelector<'static' | 'dynamic'>
        name={`sourceMode-${field.id}`}
        layout="row"
        size="compact"
        groupRole="tablist"
        ariaLabel="Field source mode"
        ariaSelectionAttr="selected"
        value={mode}
        onChange={(next) => {
          if (next !== mode) setFieldMode(field.id, next)
        }}
        options={[
          { id: 'static', label: 'Static', testId: 'source-mode-static' },
          { id: 'dynamic', label: 'Dynamic', testId: 'source-mode-dynamic' },
        ]}
      />
    </div>
  )
}
