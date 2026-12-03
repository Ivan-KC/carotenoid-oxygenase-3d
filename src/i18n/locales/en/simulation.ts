const simulation = {
  title: "Beta-carotene simulation",
  description:
    "Visualize how beta-carotene enters the active site of carotenoid oxygenase.",

  progress: "Beta-carotene insertion",
  outside: "Outside the protein",
  activeSite: "Active site",

  startReaction: "Start reaction",
  reactionLocked:
    "Move beta-carotene completely into the active site to unlock the reaction.",
  reactionReady:
    "Beta-carotene has reached the active site. You can now start the reaction.",
  reactionRunning: "The reaction is in progress...",
  simulationCompleted: "The reaction is complete. Two retinal molecules were formed.",
  resetSimulation: "Restart simulation",

  resultModal: {
    title: "Retinal has been formed!",
    badge: "Reaction completed",

    whatHappenedTitle: "What just happened?",
    whatHappenedDescription:
      "Ferrous iron (Fe²⁺) at the active site participated in the activation of molecular oxygen (O₂), enabling the oxidation of beta-carotene. The enzyme carried out a central cleavage at the molecule's 15,15′ bond, producing two molecules of retinal.",

    whatIsRetinalTitle: "What is retinal?",
    whatIsRetinalDescription:
      "Retinal is a retinoid and a form of vitamin A. It participates in essential biological processes, particularly in visual system function. Although this specific protein is not found in the human body, humans have an enzyme called BCO1 that performs a similar reaction: it converts beta-carotene into retinal.",

    humanUsesTitle: "What does it do in the human body?",

    visionTitle: "Vision",
    visionDescription:
      "Retinal participates in the visual cycle and allows photoreceptors in the retina to respond to light.",

    developmentTitle: "Cell development",
    developmentDescription:
      "Its derivatives participate in the regulation of gene expression, growth, and cell differentiation.",

    tissuesTitle: "Tissue maintenance",
    tissuesDescription:
      "Retinoids contribute to the normal maintenance and function of various tissues and mucous membranes.",

    retinolNote:
      "Retinal can be converted into retinol through a reduction reaction. Retinol is another form of vitamin A, important for its transport and storage.",

    close: "Got it",
  },
};

export default simulation;