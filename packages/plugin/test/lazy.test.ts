import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// A site imports the plugin's entry when it boots, and its admin entry with every admin screen.
// Whatever they import comes along, so they import next to nothing: the engine, the mailers, the
// screens and the database code load with the first email or the first Mailer screen. This keeps
// it so.
const source = (file: string) => readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8')
const imports = (file: string) =>
  [...source(file).matchAll(/^import (type )?[^'"]*?from '([^']+)'/gms)]
    .filter(([, typeOnly]) => !typeOnly)
    .map(([, , from]) => from)

describe('what the plugin loads before it’s used', () => {
  it('its entry: the SDK, its own dependencies and its migrations', () => {
    expect(imports('index.ts')).toEqual(['@otwdesign/sdk', './deps', './migrations'])
    expect(imports('deps.ts')).toEqual([])
    expect(imports('migrations.ts')).toEqual(['drizzle-orm'])
  })

  it('its admin entry: names, paths and the menu, with the screens behind an import()', () => {
    expect(imports('admin.tsx')).toEqual(['@otwdesign/sdk', './deps', './index'])
    expect(source('admin.tsx')).toContain("import('./admin-handlers')")
  })

  it('the engine, the routes and the screens: imported inside a function', () => {
    const entry = source('index.ts')
    expect(entry).toContain("import('./pipeline')")
    expect(entry).toContain("import('./routes')")
    for (const file of ['index.ts', 'admin.tsx']) {
      expect(imports(file)).not.toContain('@otwdesign/mailer')
      expect(imports(file)).not.toContain('@otwdesign/admin-ui')
    }
  })
})
