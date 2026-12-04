// Minimal stand-in for the Claude Design runtime base class, so each component's
// original `renderVals()` data logic runs unchanged at build time. Pages render their
// initial (default) state on the server; the interactive parts (header dropdown,
// mobile menu, FAQ, photo gallery) are handled by small client scripts in each component.
export class DCLogic<P = Record<string, any>, S = Record<string, any>> {
  props: P;
  state: S;
  constructor(props: P) {
    this.props = props ?? ({} as P);
    this.state = {} as S;
  }
  setState(_next: Partial<S>) {}
}
