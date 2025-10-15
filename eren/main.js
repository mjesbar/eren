
export class Eren extends HTMLElement {
  static observedAttributes = []


  constructor() {
    super()
    this.public = 0
  }

  
  render() {
    // TODO:
  }
}

customElements.define('mj-eren', Eren)


export class Mjesbar extends Eren {
  constructor() {
    super()
  }


  render() {

  }

}

customElements.define('mj-mjesbar', Mjesbar)