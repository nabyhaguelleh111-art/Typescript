import './style.css'

/**
 * Étape 1 — Interface Vehicule
 */
export interface Vehicule {
  make: string
  model: string
  year: number
  start(): void
}

/**
 * Étape 2 — Classe Car
 */
export class Car implements Vehicule {
  make: string
  model: string
  year: number

  constructor(make: string, model: string, year: number) {
    this.make = make
    this.model = model
    this.year = year
  }

  start(): void {
    console.log('Moteur de voiture démarré')
  }

  stop(): void {
    console.log('Moteur de voiture arrêté')
  }
}

const myCar = new Car('Toyota', 'Corolla', 2022)
myCar.start()

const app = document.querySelector<HTMLDivElement>('#app')

if (app) {
  let running = true
  let elapsedSeconds = 0
  let timerId: number | undefined

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }

  const updateTimerDisplay = () => {
    const timer = document.querySelector<HTMLSpanElement>('#timer')
    if (timer) timer.textContent = formatTime(elapsedSeconds)
  }

  const setMessage = (text: string) => {
    const message = document.querySelector<HTMLParagraphElement>('#message')
    if (message) message.innerHTML = `<i class="bi bi-info-circle mr-1"></i>${text}`
  }

  const stopTimer = () => {
    if (timerId !== undefined) {
      window.clearInterval(timerId)
      timerId = undefined
    }
  }

  const startTimer = () => {
    stopTimer()
    timerId = window.setInterval(() => {
      elapsedSeconds += 1
      updateTimerDisplay()
    }, 1000)
  }

  const render = () => {
    app.innerHTML = `
      <main class="min-h-screen py-10 px-4">
        <div class="carte mx-auto max-w-3xl rounded-3xl shadow-lg">
          <div class="p-6 md:p-10">
            <div class="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#d8c7b3] pb-5">
              <div class="flex items-center gap-3">
                <span class="inline-flex h-12 w-12 items-center justify-center rounded-full text-xl text-[#fffaf3]" style="background: linear-gradient(145deg, #a67c52, #7a5c3e);">
                  <i class="bi bi-speedometer2"></i>
                </span>
                <div>
                  <div class="texte-fonce text-[clamp(1.2rem,2vw,1.7rem)] font-extrabold leading-none tracking-[0.08em] uppercase">PAY AS YOU DRIVE</div>
                  <div class="texte-muted mt-1 text-[0.78rem] font-semibold tracking-[0.12em] uppercase">Assurance auto connectée</div>
                </div>
              </div>
              <span class="badge-simulation inline-flex items-center rounded-full px-3 py-2 text-sm font-medium">
                <i class="bi bi-shield-check mr-1"></i>Simulation
              </span>
            </div>

            <div class="mb-6 grid gap-3 sm:grid-cols-3">
              <div class="surface rounded-2xl p-4">
                <div class="texte-muted mb-1 text-sm"><i class="bi bi-tag mr-1"></i>Marque</div>
                <div class="font-semibold">${myCar.make}</div>
              </div>
              <div class="surface rounded-2xl p-4">
                <div class="texte-muted mb-1 text-sm"><i class="bi bi-card-text mr-1"></i>Modèle</div>
                <div class="font-semibold">${myCar.model}</div>
              </div>
              <div class="surface rounded-2xl p-4">
                <div class="texte-muted mb-1 text-sm"><i class="bi bi-calendar-event mr-1"></i>Année</div>
                <div class="font-semibold">${myCar.year}</div>
              </div>
            </div>

            <div class="panneau mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
              <div>
                <div class="texte-muted mb-1 text-sm">Statut</div>
                <span id="status-badge" class="inline-flex items-center rounded-full px-3 py-2 text-sm font-medium ${running ? 'badge-demarre' : 'badge-arrete'}">
                  <i class="bi ${running ? 'bi-play-circle-fill' : 'bi-stop-circle-fill'} mr-1"></i>
                  ${running ? 'Démarrée' : 'Arrêtée'}
                </span>
              </div>
              <div class="sm:text-right">
                <div class="texte-muted mb-1 text-sm"><i class="bi bi-clock-history mr-1"></i>Temps écoulé</div>
                <span id="timer" class="texte-fonce font-mono text-3xl font-bold">${formatTime(elapsedSeconds)}</span>
              </div>
            </div>

            <div class="mb-4 flex flex-wrap gap-3">
              <button id="start-btn" type="button" class="bouton-demarrer inline-flex items-center rounded-xl px-5 py-2.5 font-medium transition" ${running ? 'disabled' : ''}>
                <i class="bi bi-play-fill mr-1"></i>Démarrer
              </button>
              <button id="stop-btn" type="button" class="bouton-arreter inline-flex items-center rounded-xl px-5 py-2.5 font-medium transition" ${!running ? 'disabled' : ''}>
                <i class="bi bi-stop-fill mr-1"></i>Arrêter
              </button>
            </div>

            <p id="message" class="texte-muted">
              <i class="bi bi-info-circle mr-1"></i>${running ? 'Moteur de voiture démarré' : 'Clique sur "Démarrer" pour lancer le chronomètre.'}
            </p>
          </div>
        </div>
      </main>
    `

    document.querySelector<HTMLButtonElement>('#start-btn')?.addEventListener('click', () => {
      if (running) return
      myCar.start()
      running = true
      render()
      startTimer()
      setMessage('Moteur de voiture démarré')
    })

    document.querySelector<HTMLButtonElement>('#stop-btn')?.addEventListener('click', () => {
      if (!running) return
      myCar.stop()
      running = false
      stopTimer()
      render()
      setMessage('Moteur de voiture arrêté')
    })
  }

  render()
  if (running) startTimer()
}
