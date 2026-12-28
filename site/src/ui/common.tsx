import { VB, PATH } from '../mark'

export const Icon = ({ svg }: { svg: string }) => <span className="ico" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
export const Logo = () => (
  <a className="logo" href="#top" dir="ltr"><svg width="30" height="26" viewBox={VB} fill="currentColor" aria-hidden="true"><path d={PATH} /></svg>Keyarc</a>
)
export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
