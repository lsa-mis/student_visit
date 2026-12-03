import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["dialog"]

  open(event) {
    this.opener = event.currentTarget
    this.dialogTarget.showModal()
    this.previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
  }

  close() {
    if (this.dialogTarget.open) this.dialogTarget.close()
  }

  restoreScroll() {
    if (this.previousOverflow === undefined) return
    document.body.style.overflow = this.previousOverflow
    this.previousOverflow = undefined
    this.opener?.focus()
  }

  wrapFocus(event) {
    if (event.key !== "Tab") return
    const controls = this.dialogTarget.querySelectorAll("button, a[href]")
    const first = controls[0]
    const last = controls[controls.length - 1]
    if (event.target === (event.shiftKey ? first : last)) {
      event.preventDefault()
      const destination = event.shiftKey ? last : first
      destination.focus()
    }
  }

  clickOutside(event) {
    if (event.target !== this.dialogTarget) return
    const { left, right, top, bottom } = this.dialogTarget.getBoundingClientRect()
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      this.close()
    }
  }

  disconnect() {
    this.restoreScroll()
  }
}
