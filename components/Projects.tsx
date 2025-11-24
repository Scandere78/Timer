'use client'

import { useState } from 'react'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null)

  const projects = [
    {
      number: "01",
      title: "LUXURY TIMER",
      imageSrc: "/villa1.png",
      description: "Une résidence de luxe alliant modernité et élégance, située dans un quartier prestigieux avec une vue imprenable."
    },
    {
      number: "02",
      title: "MODERN RESIDENCE",
      imageSrc: "/villa2.png",
      description: "Architecture contemporaine aux lignes épurées, offrant des espaces lumineux et un confort optimal pour une vie moderne."
    },
    {
      number: "03",
      title: "COZY HOME",
      imageSrc: "/villa3.png",
      description: "Un havre de paix chaleureux et accueillant, conçu pour créer des moments inoubliables en famille."
    },
    {
      number: "04",
      title: "ELEGANT LIVING",
      imageSrc: "/villa1.png",
      description: "Élégance intemporelle et raffinement dans chaque détail, pour un style de vie sophistiqué et harmonieux."
    }
  ]

  const handleCardClick = (number: string) => {
    setExpandedCard(expandedCard === number ? null : number)
  }

  return (
    <div className="w-full min-h-screen">
      <div className="flex flex-col sm:flex-row gap-0 h-auto sm:h-screen overflow-x-hidden">
        {projects.map((project) => (
          <ProjectCard
            key={project.number}
            number={project.number}
            title={project.title}
            imageSrc={project.imageSrc}
            description={project.description}
            isExpanded={expandedCard === project.number}
            isAnyExpanded={expandedCard !== null}
            onClick={() => handleCardClick(project.number)}
          />
        ))}
      </div>
    </div>
  )
}
