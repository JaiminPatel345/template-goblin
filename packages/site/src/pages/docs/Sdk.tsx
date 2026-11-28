import { CodeBlock } from '../../components/CodeBlock'
import { Callout, DocHeader, DocNext, DocTable } from '../../components/DocParts'
import { PLAYGROUND_URL } from '../../lib/constants'

const INSTALL = `npm install template-goblin
# or: pnpm add template-goblin · yarn add template-goblin · bun add template-goblin`

const GENERATE = `import { writeFile } from 'node:fs/promises'
import { loadTemplate, generatePDF } from 'template-goblin'

// Load the template ONCE — parses the ZIP, fonts, and images into memory
const template = await loadTemplate('./certificate.tgbl')

// Fill it with data — keys must match the field data-keys in your template
const pdf = await generatePDF(template, {
  texts: { name: 'John Doe', course: 'Advanced TypeScript' },
  tables: { modules: [{ title: 'Generics', score: 'A' }] },
  images: {},
})

await writeFile('./out.pdf', pdf)`

const SERVER = `import { Hono } from 'hono'
import { loadTemplate, generatePDF } from 'template-goblin'

const app = new Hono()
const template = await loadTemplate('./invoice.tgbl') // once, at boot

app.post('/pdf', async (c) => {
  const pdf = await generatePDF(template, await c.req.json())
  return c.body(pdf, 200, { 'Content-Type': 'application/pdf' })
})

export default app`

const ERRORS = `import { TemplateGoblinError } from 'template-goblin'

try {
  const pdf = await generatePDF(template, data)
} catch (err) {
  if (err instanceof TemplateGoblinError) {
    if (err.code === 'MISSING_REQUIRED_FIELD') {
      // err.details carries fieldId, jsonKey, and more
    }
  }
}`

const MULTIPAGE_OPTIONS = `import { loadTemplate, generatePDF } from 'template-goblin'

const template = await loadTemplate('./statement.tgbl')

// Multi-page tables dynamically expand across pages to fit all rows.
// By default, generation has a safety ceiling of 500 pages.
// To generate large reports exceeding 500 pages, raise or remove the ceiling:
const pdf = await generatePDF(template, data, {
  maxRenderPages: 1000, // or Infinity for unlimited pages
})`

const ERROR_ROWS: [string, string][] = [
  ['FILE_NOT_FOUND', '.tgbl path does not exist'],
  ['INVALID_FORMAT', 'File is not a valid ZIP, or an image’s bytes are unreadable'],
  ['MISSING_MANIFEST', 'ZIP is missing manifest.json'],
  ['INVALID_MANIFEST', 'Manifest fails schema validation'],
  ['MISSING_ASSET', 'A referenced font or image is not in the archive'],
  ['MISSING_REQUIRED_FIELD', 'A required field has no value in the input JSON'],
  ['INVALID_DATA_TYPE', 'Wrong type for a field (e.g. string where an array is expected)'],
  ['INVALID_TABLE_ROW', 'A table row does not match the table’s column schema'],
  ['MAX_PAGES_EXCEEDED', 'A multi-page table needs more pages than maxRenderPages allows'],
  ['FONT_LOAD_FAILED', 'A font file is corrupt or invalid'],
  ['PDF_GENERATION_FAILED', 'PDFKit raised an error while rendering'],
  ['SAVE_FAILED', 'Writing or packaging the .tgbl archive failed'],
  ['INVALID_SOURCE_MODE', 'Field source.mode is missing or not "static" | "dynamic"'],
  ['INVALID_STATIC_VALUE', 'Static field value has the wrong shape for its field type'],
  ['MISSING_STATIC_IMAGE_FILE', 'Static image filename is missing from images/ in the archive'],
  [
    'MISSING_PLACEHOLDER_IMAGE_FILE',
    'Dynamic image placeholder filename is missing from placeholders/',
  ],
  ['INVALID_DYNAMIC_SOURCE', 'Dynamic field source is missing a valid jsonKey or placeholder'],
  ['DUPLICATE_JSON_KEY', 'Two dynamic fields or hyperlinks share the same jsonKey'],
  ['FIELD_OVERLAPS_BAND', 'A body field overlaps the enabled header or footer band'],
  ['PAGE_NUMBER_PLACEMENT_INVALID', 'pageNumber placement points to a disabled header/footer'],
  ['INVALID_ARGUMENT', 'An argument passed to a library function was invalid'],
]

/** Developer-facing quick-start + API reference. */
export function Sdk() {
  return (
    <>
      <DocHeader
        kicker="For developers"
        title="Generate PDFs with the SDK"
        intro="Install the library, load a template once, and render PDFs from JSON. Pure TypeScript — runs in Node, Bun, Deno, and serverless."
      />

      <h2>Install</h2>
      <CodeBlock code={INSTALL} file="shell" lang="bash" />

      <h2>Generate your first PDF</h2>
      <p>
        Get a <code>.tgbl</code> from the{' '}
        <a className="link" href={PLAYGROUND_URL}>
          visual editor
        </a>{' '}
        (or any existing one), drop it next to your script, and:
      </p>
      <CodeBlock code={GENERATE} file="generate.ts" />
      <p>
        Run it with <code>npx tsx generate.ts</code> (TypeScript, no build step) or compile and run
        with Node.
      </p>

      <Callout>
        <strong>The one pattern that matters:</strong> call <code>loadTemplate()</code> once at
        startup — it does all the disk work. Then call <code>generatePDF()</code> as many times as
        you like; it touches no disk and reuses the in-memory template.
      </Callout>

      <h2>Use it in a server</h2>
      <p>
        Load the template at boot, render per request. The same shape works in Express, Bun, Next.js
        route handlers, and Lambda.
      </p>
      <CodeBlock code={SERVER} file="server.ts" />

      <h2>Core functions</h2>
      <DocTable
        head={['Function', 'What it does']}
        rows={[
          [
            <code>loadTemplate(path)</code>,
            'Parse a .tgbl file into an in-memory LoadedTemplate. Call once.',
          ],
          [
            <code>generatePDF(template, data, opts?)</code>,
            'Render one PDF as a Buffer. The hot path — zero disk I/O.',
          ],
          [
            <code>generatePDFFromFile(path, data)</code>,
            'Load + generate in one call. Convenience only — don’t use in a loop.',
          ],
          [
            <code>validateData(template, data)</code>,
            'Check input JSON against the template; returns { valid, errors }.',
          ],
          [
            <code>validateManifest(manifest)</code>,
            'Validate a TemplateManifest against schema, band, and global jsonKey rules.',
          ],
          [
            <code>prepareTemplate(template)</code>,
            'Pre-render static layers once into a reusable PreparedTemplate.',
          ],
          [
            <code>generatePreparedPDF(prepared, data, opts?)</code>,
            'High-speed render using a PreparedTemplate.',
          ],
          [
            <code>readManifest(path)</code>,
            'Read only the manifest (no assets) — fast for listing or validation.',
          ],
          [
            <code>saveTemplate(manifest, assets, path)</code>,
            'Write a .tgbl ZIP from a manifest + assets.',
          ],
          [
            <code>collectReferencedImageAssets(manifest)</code>,
            'List all static and placeholder image filenames referenced by a manifest.',
          ],
          [
            <code>subsetTemplateFonts(manifest, fonts)</code>,
            'Subset embedded TTF fonts to only the Unicode code points used by static text.',
          ],
        ]}
      />

      <h2>generatePDF options</h2>
      <DocTable
        head={['Option', 'Default', 'Purpose']}
        rows={[
          [
            <code>imageFetchTimeoutMs</code>,
            <code>10000</code>,
            'Abort each HTTP image fetch after this many ms.',
          ],
          [
            <code>imageResolveConcurrency</code>,
            <code>6</code>,
            'Max concurrent image resolutions per call.',
          ],
          [
            <code>maxRenderPages</code>,
            <code>500</code>,
            'Maximum continuation pages rendered by multi-page tables. Pass e.g. 1000 or Infinity to adjust.',
          ],
        ]}
      />

      <h3>Multi-page tables & large documents</h3>
      <p>
        When a table is set to <strong>Multi-Page</strong> (<code>heightMode: 'multipage'</code>),
        TemplateGoblin dynamically spawns continuation pages to accommodate all rows without
        truncation. Trailing elements on the same page are automatically staged on the table's final
        continuation page, and subsequent pages defined in the manifest append strictly after the
        table finishes.
      </p>
      <p>
        To prevent accidental out-of-memory errors from infinite loops or runaway row counts,
        multi-page rendering applies a safety ceiling of <strong>500 pages</strong> by default (
        <code>options.maxRenderPages ?? 500</code>). For high-volume documents (such as year-end
        transaction histories or audit reports), raise or remove this limit:
      </p>
      <CodeBlock code={MULTIPAGE_OPTIONS} file="multipage-example.ts" />

      <h2>Errors</h2>
      <p>
        Every failure is a <code>TemplateGoblinError</code> with a stable <code>code</code> and a{' '}
        <code>details</code> object (field id, json key, resolved path…) for programmatic handling.
      </p>
      <CodeBlock code={ERRORS} file="error-handling.ts" />
      <DocTable
        head={['Code', 'When']}
        rows={ERROR_ROWS.map(([code, when]) => [<code>{code}</code>, when])}
      />

      <DocNext
        prev={{ to: '/docs/element-types', label: 'Element types' }}
        next={{ to: '/docs/schema', label: 'Template & input schema' }}
      />
    </>
  )
}
