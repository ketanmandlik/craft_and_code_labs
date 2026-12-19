// Reflective colour stops in display RGB. Shared by the shader and poster renderer.
export const spectrumMaterial = [
  [[.16,.35,.96],[.57,.32,.94],[.38,.47,1]],
  [[.47,.24,.93],[.94,.26,.62],[.71,.41,1]],
  [[.12,.33,.97],[.07,.73,.91],[.28,.56,1]],
  [[.22,.40,.99],[.94,.34,.67],[1,.52,.29]],
] as const

// Light-theme reflective colour stops tuned for crisp definition against #F8FAFC.
export const lightSpectrumMaterial = [
  [[.12,.28,.85],[.25,.44,.96],[.49,.23,.93]],
  [[.22,.19,.72],[.49,.23,.93],[.23,.51,.96]],
  [[.09,.22,.68],[.15,.39,.92],[.39,.40,.95]],
  [[.15,.35,.88],[.48,.23,.93],[.31,.27,.90]],
] as const
