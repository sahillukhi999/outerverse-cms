import React from 'react'
import type { LayoutBlock } from './blocks/types'
import { HeroRing } from './blocks/HeroRing'
import { MetaPartner } from './MetaPartner'
import { About } from './blocks/About'
import { SlidingText } from './blocks/SlidingText'
import { Services } from './blocks/Services'
import { Practices } from './blocks/Practices'
import { Products } from './blocks/Products'
import { Process } from './blocks/Process'
import { WorkTable } from './blocks/WorkTable'
import { Bands } from './blocks/Bands'
import { Team } from './blocks/Team'
import { PageHeader } from './blocks/PageHeader'
import { RichTextBlock } from './blocks/RichTextBlock'
import { TextImage } from './blocks/TextImage'
import { ProjectsGrid } from './blocks/ProjectsGrid'
import { Gallery } from './blocks/Gallery'
import { CTA } from './blocks/CTA'
import { StatsStrip } from './blocks/StatsStrip'
import { ProcessSteps } from './blocks/ProcessSteps'
import { Testimonials } from './blocks/Testimonials'
import { FAQ } from './blocks/FAQ'
import { PostsList } from './blocks/PostsList'
import { ContactInfo } from './blocks/ContactInfo'
import { AboutHero } from './blocks/AboutHero'
import { Story } from './blocks/Story'
import { NumbersBand } from './blocks/NumbersBand'
import { ServiceLines } from './blocks/ServiceLines'
import { Principles } from './blocks/Principles'
import { ChipsBand } from './blocks/ChipsBand'
import { FeaturedWork } from './blocks/FeaturedWork'
import { Commitments } from './blocks/Commitments'
import { AboutBento } from './blocks/AboutBento'
import { AboutShort } from './blocks/AboutShort'
import { ServiceAreas } from './blocks/ServiceAreas'
import { WaysToWork } from './blocks/WaysToWork'
import { Locations } from './blocks/Locations'
import { ServicesHero } from './blocks/ServicesHero'
import { SolutionFinder } from './blocks/SolutionFinder'
import { ProductLibraryBlock } from './blocks/ProductLibraryBlock'
import { LegalDocument } from './blocks/LegalDocument'

export function RenderBlocks({ blocks, pageSlug }: { blocks?: LayoutBlock[] | null; pageSlug?: string }) {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((b, i) => {
        const key = b.id || i
        switch (b.blockType) {
          case 'heroRing': return <React.Fragment key={key}><HeroRing block={b} /><MetaPartner /></React.Fragment>
          case 'about': return <About key={key} block={b} />
          case 'slidingText': return <SlidingText key={key} block={b} />
          case 'services': return <Services key={key} block={b} />
          case 'practices': return <Practices key={key} block={b} />
          case 'products': return <Products key={key} block={b} />
          case 'process': return <Process key={key} block={b} />
          case 'workTable': return <WorkTable key={key} block={b} />
          case 'bands': return <Bands key={key} block={b} />
          case 'team': return <Team key={key} block={b} />
          case 'pageHeader': return <PageHeader key={key} block={b} />
          case 'richText': return <RichTextBlock key={key} block={b} />
          case 'textImage': return <TextImage key={key} block={b} />
          case 'projectsGrid': return <ProjectsGrid key={key} block={b} />
          case 'gallery': return <Gallery key={key} block={b} />
          case 'cta': return <CTA key={key} block={b} />
          case 'statsStrip': return <StatsStrip key={key} block={b} />
          case 'processSteps': return <ProcessSteps key={key} block={b} />
          case 'testimonials': return <Testimonials key={key} block={b} />
          case 'faq': return <FAQ key={key} block={b} />
          case 'postsList': return <PostsList key={key} block={b} />
          case 'contactInfo': return <ContactInfo key={key} block={b} />
          case 'aboutHero': return <AboutHero key={key} block={b} />
          case 'story': return <Story key={key} block={b} />
          case 'numbersBand': return <NumbersBand key={key} block={b} />
          case 'serviceLines': return <ServiceLines key={key} block={b} />
          case 'principles': return <Principles key={key} block={b} />
          case 'chipsBand': return <ChipsBand key={key} block={b} />
          case 'featuredWork': return <FeaturedWork key={key} block={b} />
          case 'commitments': return <Commitments key={key} block={b} />
          case 'aboutBento': return <AboutBento key={key} block={b} />
          case 'aboutShort': return <AboutShort key={key} block={b} />
          case 'serviceAreas': return <ServiceAreas key={key} block={b} />
          case 'servicesHero': return <ServicesHero key={key} block={b} />
          case 'solutionFinder': return <SolutionFinder key={key} block={b} />
          case 'locations': return <Locations key={key} block={b} />
          case 'waysToWork': return <WaysToWork key={key} block={b} />
          case 'productLibrary': return <ProductLibraryBlock key={key} block={b} />
          case 'legalDocument': return <LegalDocument key={key} block={b} pageSlug={pageSlug} />
          default: return null
        }
      })}
    </>
  )
}
