type GifPanelSection = 'about' | 'projects' | 'skills' | 'photos' | 'journey' | 'metrics' | 'contact'

type GifPanelAssignment = {
  section: GifPanelSection
  left: string[]
  right: string[]
}

const GIF_PANEL_ASSIGNMENTS: GifPanelAssignment[] = [
  {
    section: 'about',
    left: ['01-39-34-43_512.gif', 'brown-onion-onion.gif', 'diet-coke.gif', 'duck-rotating.gif'],
    right: [
      'eating-popcorn-venom.gif',
      'oh-no-dog.gif',
      'snorlax-pixel.gif',
      'sọng.gif',
    ],
  },
  {
    section: 'projects',
    left: [
      '00-07-45-942_512.gif',
      '07-05-11-50_512.gif',
      '09-26-49-679_512.gif',
      '11-49-20-69_512.gif',
      'anonalien.gif',
      'cybersecurity-art-mule-yong.gif',
      'legend-of-zelda-link.gif',
      'minecraft-fire.gif',
      'sonic-exe-fnf.gif',
      'monster.gif',
    ],
    right: [
      '08-17-55-92_512.gif',
      'add-disc-pc.gif',
      'disaster-recovery-enterprise.gif',
      'interesting-emo.gif',
      'the-angels-dark-world.gif',
      '17-50-28-149_512.gif',
      '22-29-42-464_512.gif',
      'pixel.gif',
    ],
  },
  {
    section: 'skills',
    left: [
      '03-21-20-228_512.gif',
      '04-52-21-15_512.gif',
      '04-54-25-372_512.gif',
      '06-31-28-535_512.gif',
      '10-28-34-752_512.gif',
      '11-43-29-1_512.gif',
      '16-22-19-869_512.gif',
      'le-hell-tohan-cube-le-hell-tohan.gif',
    ],
    right: [
      '02-43-38-360_512.gif',
      '09-27-12-411_512.gif',
      '19-42-04-857_512.gif',
      '23-57-42-566_512.gif',
      'blazblue-arcsys.gif',
      'devspidey90.gif',
      'half-life-2-half-life-2-logo.gif',
      'half-life-giphy-archive.gif',
    ],
  },
  {
    section: 'photos',
    left: [
      '00-10-43-25_512.gif',
      '00-11-29-738_512.gif',
      '04-07-03-475_512.gif',
      '04-45-09-854_512.gif',
      '07-30-19-708_512.gif',
      '08-09-21-753_512.gif',
      '09-33-24-257_512.gif',
      '13-00-38-486_512.gif',
      '15-40-39-753_512.gif',
    ],
    right: [
      '17-32-11-630_512.gif',
      '19-51-29-236_512.gif',
      '23-56-18-870_512.gif',
      '23-57-24-859_512.gif',
      'ashito-aoi.gif',
      'kim-pine-scott-pilgrim.gif',
      'leon-kennedy-resident-evil.gif',
      'rickroll-roll.gif',
      'sportsmanias-panini.gif',
    ],
  },
  {
    section: 'journey',
    left: [
      '03-31-31-682_512.gif',
      '04-09-45-17_512.gif',
      '13-16-13-605_512.gif',
      'yellowevo-evo.gif',
    ],
    right: [
      'dance-meme.gif',
      'dance.gif',
      'goal-yes.gif',
      'mr-robot-happy.gif',
      'mr-robot-slam-dunk.gif',
    ],
  },
  {
    section: 'metrics',
    left: [
      '01-03-49-748_512.gif',
      '06-09-31-69_512.gif',
      '10-36-21-475_512.gif',
      '18-08-16-932_512.gif',
    ],
    right: [
      '18-47-52-435_512.gif',
      'fireball-fire.gif',
      'flashing-police-light-siren-gif.gif',
    ],
  },
  {
    section: 'contact',
    left: [
      'beating-heart-heartbeat.gif',
      'blob-guy-thumbs-up.gif',
      'fric.gif',
    ],
    right: [
      '06-14-18-64_512.gif',
      'hello.gif',
      'joke-jokes.gif',
      'pengu-pudgy.gif',
    ],
  },
]

const GIF_SECTION_OVERRIDES: Record<string, GifPanelSection> = {
  '12-07-49-893_512.gif': 'journey',
  '22-03-51-279_512.gif': 'about',
  '14-39-11-466_512.gif': 'about',
  '14-29-46-502_512.gif': 'metrics',
  '00-47-21-570_512.gif': 'projects',
  '12-09-36-857_512.gif': 'projects',
  '04-39-29-687_512.gif': 'about',
  '22-17-43-403_512.gif': 'contact',
  '12-02-19-627_512.gif': 'projects',
  '01-55-06-648_512.gif': 'projects',
  '02-58-57-394_512.gif': 'contact',
  '19-01-52-762_512.gif': 'photos',
  '16-32-59-315_512.gif': 'journey',
  '18-52-56-632_512.gif': 'photos',
  '11-19-28-550_512.gif': 'projects',
  '12-11-02-585_512.gif': 'about',
  '03-38-03-793_512.gif': 'journey',
  '00-44-46-349_512.gif': 'projects',
  '12-57-08-601_512.gif': 'about',
  '03-20-36-700_512.gif': 'contact',
  '02-54-09-633_512.gif': 'projects',
  '16-54-43-645_512.gif': 'photos',
  '14-03-03-630_512.gif': 'photos',
  '01-22-23-553_512.gif': 'journey',
  '12-18-34-510_512.gif': 'journey',
  '01-41-55-9_512.gif': 'photos',
  '02-55-08-441_512.gif': 'journey',
  '16-21-16-410_512.gif': 'photos',
  '14-00-22-934_512.gif': 'projects',
  '13-13-03-604_512.gif': 'journey',
  '01-25-55-351_512.gif': 'about',
  '23-37-00-615_512.gif': 'about',
  '11-22-19-259_512.gif': 'projects',
  'gta-gta-online.gif': 'projects',
  'skirrrt.gif': 'projects',
  'cj-gta.gif': 'projects',
  'tommy-gta.gif': 'projects',
  'confused.gif': 'photos',
  'text-gta.gif': 'projects',
}

function sectionForNewGif(filename: string): GifPanelSection {
  const name = filename.toLowerCase()
  const override = GIF_SECTION_OVERRIDES[filename]
  if (override) return override
  if (/(chess|cube|pool|billiard|bike|bicycle|dice|card|sport|pokemon|zelda|sonic|blazblue|game|arcade|minecraft)/.test(name)) {
    return 'skills'
  }
  if (/(cyber|hack|code|computer|server|pc|modem|matrix|security|terminal|robot|tech)/.test(name)) {
    return 'projects'
  }
  if (/(camera|photo|portrait|film|video|vinyl|cassette|music|anime|fashion|selfie|sunset)/.test(name)) {
    return 'photos'
  }
  if (/(train|car|road|travel|journey|run|ride|goal|trip|beach|hike|mountain|quest|level|achievement|progress)/.test(name)) {
    return 'journey'
  }
  if (/(metric|number|stat|chart|energy|fire|heart|pulse|light|signal|clock|time|diamond|health|power|meter|battery|counter|bar)/.test(name)) {
    return 'metrics'
  }
  if (/(hello|contact|wave|thumb|smile|chat|love|kiss|handshake|mail|message|envelope)/.test(name)) {
    return 'contact'
  }
  return 'about'
}

export function getGifPanels(gifFiles: string[]): GifPanelAssignment[] {
  const available = new Set(gifFiles)
  const assigned = new Set<string>()
  const panels = GIF_PANEL_ASSIGNMENTS.map(({ section, left, right }) => {
    const selectAvailable = (files: string[]) =>
      files.filter((file) => {
        if (!available.has(file)) return false
        if (assigned.has(file)) throw new Error(`GIF is assigned to more than one panel: ${file}`)
        assigned.add(file)
        return true
      })

    return { section, left: selectAvailable(left), right: selectAvailable(right) }
  })

  for (const file of gifFiles) {
    if (assigned.has(file)) continue
    const panel = panels.find(({ section }) => section === sectionForNewGif(file))
    if (!panel) throw new Error(`No GIF panel exists for section: ${sectionForNewGif(file)}`)
    const target = panel.left.length <= panel.right.length ? panel.left : panel.right
    target.push(file)
    assigned.add(file)
  }

  return panels
}
