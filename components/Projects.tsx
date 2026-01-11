"use client"

import { useEffect, useState } from "react"


export default function Projects() {
  const [projects, setProjects] = useState<any[]>([])

 

  return (
    <section className="py-20">
      <h2 className="text-3xl font-bold mb-8">Projects</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map(p => (
          <div key={p.id} className="border rounded-xl p-4">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm text-gray-500">{p.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
