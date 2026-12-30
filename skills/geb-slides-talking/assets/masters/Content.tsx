import {takeLeading} from 'html-slides/runtime/children'
import type {MasterProps} from 'html-slides/runtime/types'

export default function Content({children}:MasterProps) {
  const lead=takeLeading(children,'p')
  return <div className="content-layout">
    <p data-slot="lead">{lead.value}</p>
    <div data-slot="body">{lead.rest}</div>
  </div>
}
