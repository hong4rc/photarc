// Photarc custom theme: extends the default theme, registers the interactive
// components (exposure simulator, showcase, self-check, resource cards) and
// mounts the progress tracker at the foot of every lesson.
import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import './custom.css'
import ExposureSimulator from './components/ExposureSimulator.vue'
import Showcase from './components/Showcase.vue'
import SelfCheck from './components/SelfCheck.vue'
import ProgressTracker from './components/ProgressTracker.vue'
import ResourceCards from './components/ResourceCards.vue'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-footer-before': () => h(ProgressTracker),
    })
  },
  enhanceApp({ app }) {
    app.component('ExposureSimulator', ExposureSimulator)
    app.component('Showcase', Showcase)
    app.component('SelfCheck', SelfCheck)
    app.component('ProgressTracker', ProgressTracker)
    app.component('ResourceCards', ResourceCards)
  },
}
