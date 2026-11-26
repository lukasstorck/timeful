// Self-hosted build: third-party analytics (PostHog) is disabled entirely.
// $posthog is stubbed out rather than removed from every call site, so all
// existing `this.$posthog.capture(...)` / `this.$posthog?.identify(...)`
// calls throughout the app remain safe no-ops instead of throwing, and no
// event data is ever sent to any external analytics service.
export default {
  install(Vue) {
    Vue.prototype.$posthog = {
      capture() {},
      identify() {},
      get_distinct_id() {
        return "self-hosted"
      },
    }
  },
}
