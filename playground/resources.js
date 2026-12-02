/** Owns the resources created by one run/cell, without changing the library's constructors. */
export class PlaygroundResources {
  resources = []

  track(Constructor) {
    const owner = this
    return class extends Constructor {
      constructor(...args) {
        super(...args)
        owner.resources.push(this)
      }
    }
  }

  async dispose() {
    const resources = this.resources.splice(0).reverse()
    const results = await Promise.allSettled(resources.map(async resource => resource.destroy()))
    const errors = results.filter(result => result.status === 'rejected').map(result => result.reason)
    if (errors.length) throw new AggregateError(errors, 'Failed to release playground resources')
  }
}
