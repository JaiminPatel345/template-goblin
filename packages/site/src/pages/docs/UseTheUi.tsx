import { Callout, DocHeader, DocNext } from '../../components/DocParts'
import { PLAYGROUND_URL } from '../../lib/constants'

/** Walkthrough for the designer persona — no code required. */
export function UseTheUi() {
  return (
    <>
      <DocHeader
        kicker="For designers · no code"
        title="Use the visual editor"
        intro="Design a PDF template by drawing fields onto pages. No coordinates, no code — just a canvas, a properties panel, and live JSON preview."
      />

      <h2>1. Open the editor</h2>
      <p>
        Launch the{' '}
        <a className="link" href={PLAYGROUND_URL}>
          playground
        </a>{' '}
        in your browser — nothing to install. Developers on your team can also run it locally with{' '}
        <code>npx template-goblin-ui</code>, which opens it at <code>localhost:4242</code>.
      </p>

      <h2>2. Set up pages and backgrounds</h2>
      <p>
        Start from a blank or solid-colour page, or upload a <strong>background image</strong>{' '}
        (PNG/JPEG) via <strong>File → Change Background</strong>. Pick a preset size (A4, Letter,
        Legal, A3, A5, or custom dimensions) and switch between <strong>Portrait</strong> and{' '}
        <strong>Landscape</strong> orientation in the toolbar.
      </p>
      <p>
        For multi-page documents, use the bottom page bar to add, switch, reorder, or delete pages.
        Each page can keep its own size, orientation, and background.
      </p>
      <Callout>
        Background images can be compressed on upload — drag the quality slider and watch the
        file-size savings before you commit. Smaller backgrounds mean smaller <code>.tgbl</code>{' '}
        files.
      </Callout>

      <h2>3. Headers, footers, and page numbers</h2>
      <p>
        Enable recurring <strong>Header</strong> and <strong>Footer</strong> bands from the{' '}
        <strong>Insert</strong> or <strong>Format</strong> ribbon to repeat logos, titles, or
        disclaimers on every page. You can also turn on automatic <strong>Page Numbers</strong>,
        choose their placement (<strong>Header</strong> or <strong>Footer</strong>), and pick{' '}
        <strong>Arabic</strong> (1, 2, 3) or <strong>Roman</strong> (I, II, III) numerals.
      </p>

      <h2>4. Add fields</h2>
      <p>
        Pick a tool from the <strong>Insert</strong> ribbon (or toolbar) and draw a box on the
        canvas. A creation popup opens where you choose <strong>Dynamic</strong> or{' '}
        <strong>Static</strong>, enter a field label, and configure type-specific options:
      </p>
      <ul>
        <li>
          <strong>Text</strong> — set the <strong>JSON key</strong> (<code>texts.&lt;key&gt;</code>
          ), whether it is <strong>Required</strong>, an optional canvas{' '}
          <strong>Placeholder</strong>, and <strong>Trim whitespace</strong> when Dynamic; or enter
          the literal <strong>Value</strong> when Static.
        </li>
        <li>
          <strong>Image</strong> — set the <strong>JSON key</strong> (
          <code>images.&lt;key&gt;</code>
          ), <strong>Required</strong> flag, and optional preview placeholder image when Dynamic; or
          upload an image / pick a <strong>solid colour</strong> block when Static.
        </li>
        <li>
          <strong>Table</strong> — set the <strong>JSON key</strong> (
          <code>tables.&lt;key&gt;</code>
          ), <strong>Required</strong> flag, and <strong>Table Height Mode</strong>: <em>Fixed</em>{' '}
          (clips at box height), <em>Single-Page Dynamic</em> (expands page height and pushes lower
          fields down), or <em>Multi-Page</em> (paginates across continuation pages).
        </li>
      </ul>

      <h2>5. Static vs. dynamic — the one idea to grasp</h2>
      <p>
        On a certificate, the logo and the title look the same every time, but the recipient’s name
        changes for each person. TemplateGoblin lets you mark each field as one of those two kinds —
        no code involved, you just label them:
      </p>
      <ul>
        <li>
          <strong>Static</strong> — the same on every PDF (your logo, a heading, fixed wording). You
          set it once right in the editor, and you’re done.
        </li>
        <li>
          <strong>Dynamic</strong> — changes for each PDF (a person’s name, an invoice’s rows). You
          give it a short, globally unique key like <code>name</code> or <code>invoice_total</code>;
          when the PDFs are produced, each one gets its own value for that key. Keys cannot be
          reused across different element types, header/footer bands, or dynamic hyperlinks — if you
          enter an existing key, the editor warns you and auto-renames it (for example{' '}
          <code>name1</code>) when you leave the input.
        </li>
      </ul>
      <Callout>
        You never write code for this — you only label which fields change. If a developer on your
        team automates the bulk run, those keys are exactly what they pass in the input JSON, and
        the right panel’s <strong>JSON Preview</strong> builds that payload live as you design.
      </Callout>

      <h2>6. Style, group, and align</h2>
      <p>
        Select any element to edit its styles in the <strong>left panel</strong>:
      </p>
      <ul>
        <li>
          <strong>Text styling</strong> — font family (built-in or custom <code>.ttf</code> uploaded
          via the Fonts manager), font size and minimum dynamic shrink size, bold, italic,
          underline, strikethrough, text colour and background fill (with shared recent swatches),
          horizontal and vertical alignment, line height, max rows, overflow mode (dynamic font
          shrink or truncate), whitespace trimming, and rotation (0–360°).
        </li>
        <li>
          <strong>Image styling</strong> — scaling fit mode (<em>contain</em>, <em>cover</em>, or{' '}
          <em>fill</em>) and rotation (0–360°).
        </li>
        <li>
          <strong>Table styling</strong> — column definitions (key, label, width, per-column cell
          and header overrides), show/hide header, header height, header/row/odd-row/even-row styles
          (font, size, colours, padding, borders, alignment), outer table border, and
          fit-to-content.
        </li>
      </ul>
      <p>
        When no element is selected, use the left panel to create and manage{' '}
        <strong>Style Groups</strong> so multiple elements share the same style properties. The{' '}
        <strong>right panel</strong> shows the template’s <strong>Structure</strong> tree (pages,
        bands, groups, and fields), a two-way <strong>JSON Preview</strong>, and an estimated PDF
        size. Snap-and-align smart guides, optional grid snapping, undo/redo, a{' '}
        <strong>Light / Dark</strong> theme toggle, and a <strong>Lock</strong> button help keep
        editing safe and tidy.
      </p>

      <h2>7. Add a hyperlink (optional)</h2>
      <p>
        Any <strong>Text</strong>, <strong>Image</strong>, or <strong>Table</strong> field can
        become a clickable link — either a <strong>Static URL</strong> or a{' '}
        <strong>Dynamic key</strong> (pulled from <code>links.&lt;key&gt;</code> at render time).
        The link is baked into the PDF as a real annotation, so it’s clickable in any reader.
      </p>

      <h2>8. Preview with sample data</h2>
      <p>
        Click <strong>Preview</strong> in the top-right toolbar to open the interactive preview
        dialog. It pre-fills an editable <strong>Input JSON</strong> payload from your dynamic
        fields, lets you upload test images for dynamic image keys, and runs the exact{' '}
        <code>template-goblin</code> PDF engine to open the rendered PDF in a new tab.
      </p>

      <h2>9. Save and reopen your template</h2>
      <p>
        Click <strong>Save</strong> in the top-right toolbar (or press <code>Ctrl+S</code>) to
        download your design as a single <code>.tgbl</code> file holding the layout, fonts, and
        images. You can reopen any <code>.tgbl</code> anytime via <strong>File → Open</strong> (or{' '}
        <code>Ctrl+O</code>).
      </p>
      <p>
        When it’s time to produce real PDFs in bulk — one per customer, student, or order — that{' '}
        <code>.tgbl</code> goes to a developer (or your own backend), where a few lines of code turn
        it into thousands of finished PDFs. Need a design change later? Edit the template, save
        again, and you’re done.
      </p>

      <DocNext
        prev={{ to: '/docs', label: 'Overview' }}
        next={{ to: '/docs/element-types', label: 'Element types' }}
      />
    </>
  )
}
