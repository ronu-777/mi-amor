export type ProposalStage = "opening" | "letter" | "gift" | "playlist";

export type ProposalAction = "open-letter" | "not-yet" | "yes-always" | "unwrap";

export function transitionProposalStage(
  stage: ProposalStage,
  action: ProposalAction,
): ProposalStage {
  if (stage === "opening" && action === "open-letter") return "letter";
  if (stage === "letter" && action === "yes-always") return "gift";
  if (stage === "gift" && action === "unwrap") return "playlist";

  return stage;
}