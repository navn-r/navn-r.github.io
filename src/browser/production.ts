import './console'
import { observeOverflow } from '../monitor/overflow'
import { startClock } from '../desktop/clock'

startClock(document.getElementById('clock'))
observeOverflow(document.querySelector('[data-monitor]'))
