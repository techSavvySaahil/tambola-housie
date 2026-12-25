import ts from 'typescript'
import path from 'node:path'

const config = ts.getParsedCommandLineOfConfigFile(
  'tsconfig.json',
  {},
  {
    ...ts.sys,
    onUnRecoverableConfigFileDiagnostic(error) {
      throw new Error(ts.flattenDiagnosticMessageText(error.messageText, '\n'))
    },
  },
)
const program = ts.createProgram(config.fileNames, config.options)
const checker = program.getTypeChecker()
const rows = []
const gaps = []

function row(file, typed, total) {
  return {
    file,
    typed,
    total,
    coverage: total ? ((100 * typed) / total).toFixed(2) + '%' : '—',
  }
}

for (const name of config.fileNames) {
  const source = program.getSourceFile(name)
  const file = path.relative(process.cwd(), name)
  let typed = 0
  let total = 0
  function visit(node) {
    // Count identifier occurrences with a resolved symbol, including inferred types.
    if (ts.isIdentifier(node) && checker.getSymbolAtLocation(node)) {
      // Intrinsic JSX tags and "as const" are syntax, not typed references.
      if (node.parent.tagName === node && /^[a-z]/.test(node.text)) return
      if (ts.isTypeReferenceNode(node.parent) && node.text === 'const') return
      total++
      if (checker.getTypeAtLocation(node).flags & ts.TypeFlags.Any) {
        const { line, character } = source.getLineAndCharacterOfPosition(
          node.getStart(),
        )
        gaps.push(`${file}:${line + 1}:${character + 1} ${node.text}`)
      } else typed++
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  rows.push(row(file, typed, total))
}
rows.push(
  row(
    'Total',
    rows.reduce((n, r) => n + r.typed, 0),
    rows.reduce((n, r) => n + r.total, 0),
  ),
)
console.table(rows)
if (gaps.length) console.log('Identifiers typed as any\n' + gaps.join('\n'))
