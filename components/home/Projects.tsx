"use client";

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/content/partners";

export default function Projects() {
  const [activeProject, setActiveProject] = useState(2);
  const [activeMobileTab, setActiveMobileTab] = useState(2);

  const formattedProjects = projects.map((project, idx) => ({
    id: idx + 1,
    title: project.title,
    shortTitle: project.title.length > 12 ? project.title.split(" ")[0] : project.title,
    desc: project.description,
  }));

  const currentMobileProject = formattedProjects[activeMobileTab];

  return (
    <section className="container-tix py-16" id="our-projects">
      <div className="w-full flex flex-col gap-6">
        
        {/* Section Header with Full-Width Override */}
        <SectionHeading
          eyebrow="What We're Building"
          title="Our Projects"
          description="Organizations representing the forefront of internet service provision, working collaboratively to enhance connectivity, foster innovation, and support one another in delivering reliable services across Tanzania."
          descriptionClassName="max-w-none w-full text-base sm:text-lg"
        />

        {/* Desktop Expandable Accordion (Hover-powered) */}
        <div className="hidden md:block relative mt-4">
          <div className="flex w-full items-center gap-4">
            {formattedProjects.map((project, index) => {
              const isActive = activeProject === index;

              return (
                <article
                  key={project.id}
                  onMouseEnter={() => setActiveProject(index)}
                  className={`
                    relative overflow-hidden cursor-pointer
                    transition-all duration-500 ease-out will-change-[flex,transform]
                    rounded-3xl flex flex-col justify-center
                    ${
                      isActive
                        ? 'flex-[3.5] min-h-[440px] z-20 scale-[1.01] bg-brand-blue border-2 border-transparent shadow-2xl shadow-navy-900/25 py-12 px-8 lg:px-10'
                        : 'flex-1 h-[340px] bg-white border-[3px] border-navy-900/25 text-navy-900 hover:bg-surface-light shadow-sm'
                    }
                  `}
                >
                  {/* Inactive Vertical State */}
                  <div
                    className={`
                      absolute inset-0 z-10 flex flex-col items-center justify-between py-8 px-4
                      transition-all duration-500 ease-out
                      ${isActive ? 'opacity-0 pointer-events-none translate-y-4' : 'opacity-100 translate-y-0'}
                    `}
                  >
                    <div className="w-8 h-8 rounded-full bg-surface-light flex items-center justify-center text-brand-blue border border-surface-border">
                      <Plus size={16} strokeWidth={3} />
                    </div>
                    <span 
                      className="font-extrabold text-[14px] tracking-wider text-ink-600 uppercase whitespace-nowrap select-none origin-center block"
                      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                    >
                      {project.shortTitle}
                    </span>
                    <div className="w-4 h-1 rounded-full bg-brand-blue/30" />
                  </div>

                  {/* Active Card Expanded View */}
                  <div
                    className={`
                      relative z-20 w-full flex flex-col justify-center space-y-4 text-white
                      transition-all duration-500 ease-out
                      ${isActive ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none translate-y-4 absolute inset-0 p-8'}
                    `}
                  >
                    <h3 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight w-full">
                      {project.title}
                    </h3>

                    <p className="text-[16px] lg:text-[18px] text-slate-200 leading-relaxed font-normal w-full">
                      {project.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Mobile View (Tab-powered) */}
        <div className="md:hidden w-full space-y-4 mt-2">
          <div className="p-1.5 bg-white backdrop-blur-xs rounded-2xl border border-surface-border grid grid-cols-5 gap-1 w-full shadow-sm">
            {formattedProjects.map((project, idx) => {
              const isSelected = activeMobileTab === idx;
              return (
                <button
                  key={project.id}
                  onClick={() => setActiveMobileTab(idx)}
                  className={`
                    py-2.5 rounded-xl text-[10px] font-bold tracking-tight 
                    transition-all duration-200 text-center truncate px-0.5
                    ${
                      isSelected
                        ? 'bg-navy-900 text-white shadow-md'
                        : 'text-ink-600 hover:bg-surface-light active:scale-95'
                    }
                  `}
                  title={project.title}
                >
                  {project.shortTitle}
                </button>
              );
            })}
          </div>

          {currentMobileProject && (
            <div
              key={activeMobileTab}
              className="w-full rounded-3xl p-6 text-white flex flex-col justify-start space-y-3 shadow-xl transition-all duration-300 bg-navy-900 border border-white/10"
            >
              <h3 className="text-2xl font-extrabold tracking-tight text-white leading-tight w-full">
                {currentMobileProject.title}
              </h3>
              <p className="text-[15px] text-slate-200 leading-relaxed font-normal w-full">
                {currentMobileProject.desc}
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}