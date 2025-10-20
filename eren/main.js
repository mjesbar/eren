export default class Eren extends HTMLElement {
  static preffix = 'x'


  constructor() {
    super()
  }


  static forge(xec) {
    // Define X Eren Component

    xec.observedAttributes = []
    xec.observedAttributesCallbacks = []

    // Register observerAttributes (paths)
    for (const [state, value] of Object.entries(xec.states)) {
      if (state !== 'observedAttributes' && state !== 'observedAttributesCallbacks') {
        xec.observedAttributes.push(state)
        xec[state] = value
      }
    }

    // Register observedAttributesCallbacks (paths)
    for (const path of xec.paths) {
      if (Array.isArray(path.to)) {
        for (const to of path.to) {
          xec.observedAttributesCallbacks.push({ [to]: path.do })
        }
      } else {
        xec.observedAttributesCallbacks.push({ [path.to]: path.do })
      }
    }

    delete xec.states
    delete xec.paths

    customElements.define(`${Eren.preffix}-${xec.name.toLowerCase()}`, xec)
    console.log('Eren component registered:', xec.name)
  }


  static render(html) {
    console.log('Eren rendering:', html)
    // TODO: Render received html template function
    // TODO: Process event listeners preffixed by "on.*"
    // TODO: Register elements with "id" as accesible elements with preffix "$"    
    // TODO: Re-render html when any ª attribute change (only container element)
    // TODO: Re-render html when any º member change (only container element)
  }


  connectedCallback() {
    
  }


  disconnectedCallback() {

  }


  connectedMoveCallback() {

  }


  adoptedCallback() {

  }


  attributeChangedCallback(name, prev, value) {
    const oacbs = this.constructor.observedAttributesCallbacks
    const targetOacb = oacbs.find(oacb => oacb.hasOwnProperty(name))
    targetOacb[name]()
  }
}

customElements.define(`${Eren.preffix}-eren`, Eren)