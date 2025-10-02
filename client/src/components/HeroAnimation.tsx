import UnicornScene from 'unicornstudio-react'

const PROJECT_ID = 'DW8M65ZKjRcdrO6xKrSW'

export default function HeroAnimation() {
  return (
    <div className="hero-animation">
      <UnicornScene projectId={PROJECT_ID} width="100%" height="100%" />
    </div>
  )
}
