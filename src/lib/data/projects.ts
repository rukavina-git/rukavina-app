// Work section projects (decision 0011), in page order. Copy lives in messages under
// `Work.projects.<id>`. NDA projects get illustrations only, never screenshots.
export type ProjectId = 'government-platform' | 'payments-app' | 'gym-tracker' | 'ward'

export type ProjectLink = { label: 'play' | 'github' | 'site' | 'npm'; href: string }

export type Project = {
  id: ProjectId
  tag?: 'nda'
  picture: { src: string; width: number; height: number }
  links: ProjectLink[]
}

const landscape = { width: 720, height: 450 }

export const projects: readonly Project[] = [
  {
    id: 'government-platform',
    tag: 'nda',
    picture: { src: '/projects/government-platform.svg', width: 360, height: 225 },
    links: [],
  },
  {
    id: 'payments-app',
    tag: 'nda',
    picture: { src: '/projects/payments-app.svg', width: 360, height: 225 },
    links: [],
  },
  {
    id: 'gym-tracker',
    picture: { src: '/projects/gym-tracker.png', ...landscape },
    links: [
      { label: 'play', href: 'https://play.google.com/store/apps/details?id=com.rukavina.gymbuddy' },
      { label: 'github', href: 'https://github.com/rukavina-git/GymBuddy' },
    ],
  },
  {
    id: 'ward',
    picture: { src: '/projects/ward.png', width: 1600, height: 1000 },
    links: [
      { label: 'site', href: 'https://ward.rukavina.app' },
      { label: 'github', href: 'https://github.com/rukavina-git/Ward' },
      { label: 'npm', href: 'https://www.npmjs.com/package/@rukavina-git/ward' },
    ],
  },
]
