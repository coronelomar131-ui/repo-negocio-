import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// medianoche: el mismo mundo que la web media-noche.vercel.app.
// Negro de noche, papel de serigrafía, lavanda, rojo riso y menta.
const WEB = 'https://media-noche.vercel.app'
const PANE = 'medianoche-rola'

const { theme, problems } = makeColors({
  label: 'Medianoche',
  only: 'dark',
  roles: {
    accent: '#a99be0', // lavanda
    danger: '#d0503f', // rojo riso
    success: '#86bfae', // menta
    warning: '#d9a441', // ámbar
    pro: '#e08fb4', // rosa de tele vieja
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#08080c',
        'surface-1': '#0f0f16',
        'surface-2': '#13131b',
        'surface-3': '#17171f',
        'text-primary': '#ece4d4',
        'text-secondary': '#cdc6d6',
        'text-muted': '#a8a3b6',
      },
    },
  },
})

// Cielo con la estrella de polvo arriba a la derecha, lejos de las palabras.
const STAR_DOTS = [
  [40, 90, 1.2, 0], [120, 40, 0.9, 2], [330, 70, 1.1, 4], [70, 260, 0.8, 1],
  [360, 300, 1, 3], [20, 470, 1.1, 5], [380, 560, 0.9, 2], [150, 620, 0.8, 4],
  [260, 720, 1, 1], [60, 760, 0.9, 3], [300, 460, 0.7, 5], [200, 140, 0.7, 0],
]
  .map(
    ([x, y, r, d]) =>
      `<circle class="tw" cx="${x}" cy="${y}" r="${r}" style="animation-delay:-${d}s"/>`,
  )
  .join('')

const STAR_PATH =
  'M100 8 L122 74 L192 70 L136 112 L160 180 L100 138 L40 180 L64 112 L8 70 L78 74 Z'

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
<style>
.tw { fill: #ece4d4; opacity: 0.5; animation: tw 9s ease-in-out infinite alternate; }
@keyframes tw { from { opacity: 0.18; } to { opacity: 0.7; } }
.spin { transform-box: fill-box; transform-origin: center; animation: spin 140s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.glow { animation: glow 12s ease-in-out infinite alternate; }
@keyframes glow { from { opacity: 0.55; } to { opacity: 0.9; } }
</style>
<defs>
<radialGradient id="g" cx="50%" cy="50%" r="50%">
<stop offset="0" stop-color="#2b4c7e" stop-opacity="0.55"/>
<stop offset="0.55" stop-color="#a99be0" stop-opacity="0.1"/>
<stop offset="1" stop-color="#08080c" stop-opacity="0"/>
</radialGradient>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
</defs>
<rect width="400" height="800" fill="#08080c"/>
${STAR_DOTS}
<svg x="0" y="0" width="400" height="800" viewBox="0 0 260 260" preserveAspectRatio="xMaxYMin meet">
<circle class="glow" cx="160" cy="90" r="110" fill="url(#g)"/>
<g transform="translate(70 0)">
<g class="spin">
<path d="${STAR_PATH}" fill="none" stroke="#9fb3e0" stroke-width="9" stroke-linejoin="round" opacity="0.35" filter="url(#soft)"/>
<path d="${STAR_PATH}" fill="none" stroke="#ece4d4" stroke-width="3" stroke-linejoin="round" stroke-dasharray="1.5 3" opacity="0.85"/>
<path d="M100 48 L110 82 L146 80 L117 101 L129 136 L100 114 L71 136 L83 101 L54 80 L90 82 Z" fill="none" stroke="#ece4d4" stroke-width="2" stroke-dasharray="1 3" opacity="0.6"/>
<circle cx="100" cy="100" r="5" fill="#ece4d4" opacity="0.8" filter="url(#soft)"/>
</g>
</g>
</svg>
</svg>`

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'medianoche', glass: { blur: 0, tint: '#08080c', opacity: 0.25 } },
}

const STYLE: ThemeSetArgs['style'] = {
  Heading: { fontFamily: ['serif'], italic: true },
  UserMessage: {
    color: '#ece4d4',
    backgroundColor: '#1b1b26',
    borderColor: '#2b2b3a',
    borderWidth: 1,
    radius: 18,
    paddingX: 14,
    paddingY: 10,
  },
}

const STAR_SMALL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 190" width="120" height="114">
<path d="${STAR_PATH}" fill="none" stroke="#ece4d4" stroke-width="5" stroke-linejoin="round" stroke-dasharray="2 5"/>
<circle cx="100" cy="100" r="6" fill="#d0503f"/>
</svg>`

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.toast(unpainted)

    let set
    try {
      set = await $.theme.set({ ...LOOK, style: STYLE })
    } catch (error) {
      // Una versión que no toma `style`: queda el tema sin él.
      $.ui.log(String(error))
      set = await $.theme.set(LOOK)
    }
    if (!set.isDrawn) $.ui.status(set.reason)

    await $.command.register({
      name: 'medianoche',
      description: 'Abre el panel de la rola',
    })

    return next(e)
  })

  on('command.run', { command: 'medianoche' }, async $ => {
    const { isPlaced } = await $.ui.open({ id: PANE, title: 'La rola' })

    return {
      text: isPlaced
        ? 'Panel de la rola abierto.'
        : `Esta pantalla no coloca el panel. La rola está en ${WEB}`,
    }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') return next(e)
    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Cielo de noche con una estrella de polvo que gira despacio" isInteractive />
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, ($, e) => {
    if (e.surface === 'desktop' || e.surface === 'mobile') {
      const { Box, Text, Link, Svg } = $.ui.resolve(e)
      return (
        <Box flexDirection="column" gap={1}>
          <Svg source={STAR_SMALL} alt="Estrella" />
          <Text bold>Algo Que Decirte</Text>
          <Text dimColor>Audio oficial · 3:45</Text>
          <Link href={WEB} label="Escuchar en media-noche.vercel.app" />
        </Box>
      )
    }
    const { Box, Text, Link } = $.ui.resolve(e)
    return (
      <Box flexDirection="column">
        <Text bold>Algo Que Decirte</Text>
        <Text dimColor>Audio oficial · 3:45</Text>
        <Link href={WEB} label="Escuchar en media-noche.vercel.app" />
      </Box>
    )
  })
}
