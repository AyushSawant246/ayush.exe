import { profile } from '@/data/profile'

export type FilmFrame = { lines: string[]; ms: number }

const W = 36
const H = 11
const GROUND = H - 1
const FLOOR_Y = GROUND - 4
const FIREWALL_X = 15
const PEDESTAL_X = 28

const hood = ['/^\\', '(_)']
const SPRITES = {
  stand: [...hood, '/|\\', '/ \\'],
  stride: [...hood, '/|\\', ' | '],
  jump: [...hood, '\\|/', '/ \\'],
  loot: [...hood, '/|-@', '/ \\'],
  run: [...hood, '/|-@', ' | '],
  run2: [...hood, '/|-@', '/ \\'],
}

const firewall = (tick: number) => [tick % 2 ? "^'^'" : "'^'^", '|##|', '|##|', '|##|']
const cookieOnPedestal = ['(@)', '[_]']
const emptyPedestal = ['[_]']

type Grid = string[][]

function stamp(grid: Grid, sprite: string[], x: number, y: number) {
  sprite.forEach((row, r) => {
    ;[...row].forEach((ch, c) => {
      const gx = x + c
      const gy = y + r
      if (ch !== ' ' && gx >= 0 && gx < W && gy >= 0 && gy < H) grid[gy][gx] = ch
    })
  })
}

function card(rows: string[]): string[] {
  const inner = W - 2
  const edge = `+${'-'.repeat(inner)}+`
  const body = rows.map((row) => {
    const pad = inner - row.length
    const left = Math.floor(pad / 2)
    return `|${' '.repeat(left)}${row}${' '.repeat(pad - left)}|`
  })
  const top = Math.floor((H - 2 - body.length) / 2)
  const middle = Array.from({ length: H - 2 }, (_, i) => body[i - top] ?? `|${' '.repeat(inner)}|`)
  return [edge, ...middle, edge]
}

let tick = 0

type Shot = {
  caption: string
  sprite?: string[]
  x?: number
  lift?: number
  looted?: boolean
  extra?: [string[], number, number][]
}

function shot({ caption, sprite, x = 0, lift = 0, looted = false, extra = [] }: Shot): string[] {
  const grid: Grid = Array.from({ length: H }, () => Array<string>(W).fill(' '))
  grid[GROUND] = Array<string>(W).fill('_')
  stamp(grid, [caption], 0, 0)
  stamp(grid, firewall(tick++), FIREWALL_X, FLOOR_Y)
  if (looted) stamp(grid, emptyPedestal, PEDESTAL_X, GROUND - 1)
  else stamp(grid, cookieOnPedestal, PEDESTAL_X, GROUND - 2)
  if (sprite) stamp(grid, sprite, x, FLOOR_Y - lift)
  extra.forEach(([s, ex, ey]) => stamp(grid, s, ex, ey))
  return grid.map((row) => row.join(''))
}

function buildFilm(): FilmFrame[] {
  const frames: FilmFrame[] = []
  const add = (lines: string[], ms: number) => frames.push({ lines, ms })

  add(card([`${profile.name.toUpperCase()}.EXE PRESENTS`]), 1300)
  add(card(['THE COOKIE HEIST', '', 'an ascii short film']), 1700)

  for (let x = 0; x <= 10; x++) {
    add(shot({ caption: 'ACT I // the approach', sprite: x % 2 ? SPRITES.stride : SPRITES.stand, x }), 150)
  }
  for (let i = 0; i < 3; i++) {
    add(
      shot({
        caption: '> firewall detected',
        sprite: SPRITES.stand,
        x: 10,
        extra: i % 2 ? [] : [[['?'], 11, FLOOR_Y - 1]],
      }),
      380,
    )
  }
  add(shot({ caption: '$ sudo jump --over firewall', sprite: SPRITES.stand, x: 10 }), 900)

  const arc: [number, number][] = [
    [11, 2], [12, 3], [13, 4], [14, 4], [15, 4], [16, 4],
    [17, 4], [18, 4], [19, 3], [20, 2], [21, 1], [22, 0],
  ]
  arc.forEach(([x, lift]) => {
    add(shot({ caption: '> bypassing...', sprite: lift ? SPRITES.jump : SPRITES.stand, x, lift }), 95)
  })
  add(shot({ caption: '> bypass ok', sprite: SPRITES.stand, x: 22 }), 500)

  for (let x = 23; x <= 24; x++) {
    add(shot({ caption: 'ACT II // the loot', sprite: x % 2 ? SPRITES.stride : SPRITES.stand, x }), 160)
  }
  add(shot({ caption: '> exfiltrating cookie.db ...', sprite: SPRITES.stand, x: 24 }), 800)
  add(shot({ caption: '+1 cookie (chocolate chip)', sprite: SPRITES.loot, x: 24, looted: true }), 1100)

  for (let i = 0, x = 25; x <= W; i++, x += 2) {
    add(
      shot({
        caption: i % 2 ? '   wee-oo   wee-oo   wee-oo' : '!! INTRUSION DETECTED !!',
        sprite: i % 2 ? SPRITES.run : SPRITES.run2,
        x,
        lift: x >= 26 && x <= 30 ? 2 : 0,
        looted: true,
      }),
      130,
    )
  }
  add(shot({ caption: '!! INTRUSION DETECTED !!', looted: true }), 600)
  add(shot({ caption: '...he got away.', looted: true }), 1000)
  add(card(['THE END', '', 'no cookies were harmed.', '(all cookies were accepted)']), 2400)

  return frames
}

export const film = buildFilm()
export const filmTitle = 'the_cookie_heist.mp4'
export const filmEndCard = film[film.length - 1].lines.join('\n')
