import { expect, test } from 'claude-code/testing'

const PANE = {
  plugin: 'medianoche',
  component: 'Pane',
  requestId: 'medianoche-rola',
  props: {
    title: 'La rola',
    isFocused: false,
    bodyColumns: 40,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 20 },
    view: {},
  },
} as const

test('el panel de la rola lleva a la web, en celular y en terminal', async ($, on) => {
  for (const surface of ['mobile', 'desktop', 'terminal'] as const) {
    const ui = await $.ui.mount({ ...PANE, surface })
    const title = await ui.find({ type: 'Text', text: /Algo Que Decirte/ })
    expect(title?.text).toBe('Algo Que Decirte')
    const link = await ui.find({ type: 'Link' })
    expect(link).toBeDefined()
    await ui.unmount()
  }
})

test('el tema se pone al empezar y registra /medianoche', async ($, on) => {
  const sets: unknown[] = []
  const commands: string[] = []
  on('theme.set', (_, e) => {
    sets.push(e)
    return { value: { isDrawn: true } }
  })
  on('command.register', (_, e) => {
    commands.push(e.name)
    return { value: { command: e.name } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start({ cwd: '/', surface: 'mobile', isInteractive: true })

  expect(sets.length).toBe(1)
  expect(commands).toEqual(['medianoche'])
})

test('el fondo con la estrella se dibuja en celular', async ($, on) => {
  const base = { plugin: 'medianoche', component: 'Backdrop', props: { scene: 'medianoche' } } as const
  const phone = await $.ui.mount({ ...base, surface: 'mobile' } as never)
  expect(await phone.find({ type: 'Svg' })).toBeDefined()
  await phone.unmount()
})
