export default class Eren extends HTMLElement {
  static preffix = 'x'

  constructor() {
    super()
  }


  static add(xec) {
    // Define X Eren Component
    xec.observedAttributes = []
    xec.observedObjects = []

    customElements.define(`${Eren.preffix}-${xec.name.toLowerCase()}`, xec)
    console.log('Eren component registered:', xec.name)

    const xeci = new xec()
    for (const key of Object.keys(xeci)) {
      if (key.startsWith('ª')) {
        const attrName = key.substring(1)
        xec.observedAttributes.push(attrName)
      } else if (key.startsWith('º')) {
        const objName = key.substring(1)
        xec.observedObjects.push(objName)
      }
    }
    console.log('Keys:', Object.entries(xeci), Object.entries(xec))
  }


  static react(todo) {
    console.log('Eren React Todo registered:', todo)

    this.observedAttributesCallbacks = []
    this.observedObjectsCallbacks = []

    for (const td of todo) {
      
    }
    
    // TODO: Register observedAttributes for attributes ª
    console.log('Eren observedAttributes registered:', this.observedAttributes)
    // TODO: Register observedAttributesCallbacks for attributes ª
    console.log('Eren observedAttributesCallbacks registered:', this.observedAttributesCallbacks)

    // TODO: Register attributes as members with ª preffix
    // TODO: Register get & set for members º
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
    for (const oa of Eren.observedAttributesCallbacks) {
      if (name === oa.name) oa.callback()
    }
  }
}

customElements.define(`${Eren.preffix}-eren`, Eren)