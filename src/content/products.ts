import type { Product } from "./types";

export const products: Product[] = [
  {
    slug: "vayu-bfsi-agent-platform",
    name: "Vayu BFSI Agent Platform",
    category: "AI for banking & financial services",
    icon: "network",
    summary:
      "A multi-agent AI platform built for banking and financial services workflows.",
    headline: "Vayu BFSI Agent Platform",
    lede: "Bring multiple AI agents into financial services workflows, with structure and human oversight.",
    overview: [
      "Financial services work involves many steps, systems and checks. The Vayu BFSI Agent Platform is designed around that reality: a multi-agent environment where specialised agents can take on parts of a workflow while people stay responsible for decisions.",
      "It is built for banking and financial services teams exploring practical AI adoption, from internal operations to customer support, with room to start small and expand carefully.",
    ],
    capabilities: [
      {
        title: "Multi-agent orchestration",
        description:
          "Coordinate specialised agents so that a complex task can be broken into clear, manageable parts.",
      },
      {
        title: "BFSI workflow support",
        description:
          "Designed around the document-heavy, process-driven work common in banking and financial services.",
      },
      {
        title: "Human-in-the-loop review",
        description:
          "Place people at the decision points that need judgement, approval or accountability.",
      },
      {
        title: "Operational visibility",
        description:
          "Make agent activity understandable to the teams running and reviewing the workflow.",
      },
      {
        title: "Controlled adoption",
        description:
          "Start with a contained use case, measure how it performs and expand with evidence.",
      },
    ],
    audiences: [
      "Banks and financial institutions exploring AI for operations",
      "BFSI process and customer support teams",
      "Teams that need automation with a human review step",
      "Product and technology groups building internal AI capabilities",
    ],
    approach: [
      {
        title: "Map the workflow",
        description:
          "Understand the task, the data involved, the people and the decision points.",
      },
      {
        title: "Define agent roles",
        description:
          "Decide which parts benefit from an agent and where a person must stay involved.",
      },
      {
        title: "Add review points",
        description:
          "Design approvals, checks and escalation paths before scaling usage.",
      },
      {
        title: "Measure & refine",
        description:
          "Review the workflow against agreed criteria and improve it over time.",
      },
    ],
    principles: [
      "Human judgement stays in the loop for consequential decisions.",
      "Start with a contained workflow rather than a company-wide rollout.",
      "Make behaviour and outputs understandable to the people accountable for them.",
      "Agree data handling, access and retention before connecting real information.",
    ],
    faqs: [
      {
        question: "Is this a chatbot?",
        answer:
          "No. It is a multi-agent platform for workflows, where several agents can contribute to different parts of a task.",
      },
      {
        question: "Can it integrate with our systems?",
        answer:
          "Integration needs are assessed per engagement. The exact connections are defined during discovery, along with the security and access requirements that apply.",
      },
      {
        question: "How do we start?",
        answer:
          "Usually with a scoped workflow, a clear review process and a shared definition of what success looks like.",
      },
      {
        question: "Does it replace our team?",
        answer:
          "The design assumes people stay responsible for judgement and approval. Agents take on defined parts of the work.",
      },
    ],
    related: ["vayu-voice-ai", "vayu-learning"],
  },
  {
    slug: "vayu-voice-ai",
    name: "Vayu Voice.ai",
    category: "AI voice agents & telephony",
    icon: "voice",
    summary:
      "AI voice agents for inbound and outbound conversations, with speech and telephony integration.",
    headline: "Vayu Voice.ai",
    lede: "AI voice agents that can listen, respond and hand over, connected to the phone lines your customers already use.",
    overview: [
      "Voice is still the most natural way to get help. Vayu Voice.ai brings together speech understanding, voice responses, telephony and agent logic so that inbound and outbound calls can be handled consistently.",
      "It is built for teams that want to extend their calling capacity without losing the human touch: routine conversations can be automated, and the moments that need a person can be routed to one.",
    ],
    capabilities: [
      {
        title: "Inbound voice agents",
        description:
          "Answer calls, understand the request and guide the conversation towards the right outcome.",
      },
      {
        title: "Outbound calling",
        description:
          "Run structured outreach campaigns with a consistent message and clear records.",
      },
      {
        title: "Speech technologies",
        description:
          "Speech recognition and voice synthesis tuned for real conversational use.",
      },
      {
        title: "Telephony integration",
        description:
          "Connect voice agents to the phone systems and call flows your business uses.",
      },
      {
        title: "Conversation design",
        description:
          "Shape flows, fallbacks, disclosure and human handoff so calls stay useful and honest.",
      },
    ],
    audiences: [
      "Contact centres extending capacity",
      "Sales and support teams managing call volumes",
      "Financial services customer operations",
      "Teams exploring AI voice before committing to a large rollout",
    ],
    approach: [
      {
        title: "Design the conversation",
        description:
          "Define the purpose, tone, boundaries and handoff moments for the agent.",
      },
      {
        title: "Connect the telephony",
        description:
          "Integrate with the calling environment and agree on routing and records.",
      },
      {
        title: "Test real scenarios",
        description:
          "Run realistic conversations, review transcripts and correct failure modes.",
      },
      {
        title: "Launch & review",
        description:
          "Start with a controlled scope, then review actual calls and refine.",
      },
    ],
    principles: [
      "Disclose clearly when a call is handled by AI.",
      "Keep a route to a human for exceptions and escalation.",
      "Respect consent, calling norms and do-not-disturb requirements.",
      "Review real conversations rather than trusting a demo.",
    ],
    faqs: [
      {
        question: "Can it make outbound calls?",
        answer:
          "Yes, outbound calling is part of the product. Campaign rules and consent requirements are defined per use case.",
      },
      {
        question: "Does it replace our contact centre?",
        answer:
          "It is designed to extend a contact centre rather than force an all-or-nothing choice: automation for routine conversations, people for the exceptions.",
      },
      {
        question: "Which languages does it support?",
        answer:
          "Language coverage is scoped per project, based on the customer base and the telephony environment.",
      },
      {
        question: "How are calls recorded and used?",
        answer:
          "Recording, retention and access are agreed with you before launch, in line with the consent and regulatory requirements of your use case.",
      },
    ],
    related: ["vayu-bfsi-agent-platform", "vayu-learning"],
  },
  {
    slug: "vayu-learning",
    name: "Vayu Learning",
    category: "Learning environment",
    icon: "learning",
    summary:
      "A practical learning environment for modern technology skills.",
    headline: "Vayu Learning",
    lede: "A structured place to learn, practise and see your progress, connected to Vayu's training and mentorship work.",
    overview: [
      "Vayu Learning is the learning product in the Vayu family, built around the way people actually build skill: a clear path, frequent practice and useful feedback.",
      "It connects to the training, workshop and mentorship work Vayu does with people and teams, giving learners a durable place to continue between sessions.",
    ],
    capabilities: [
      {
        title: "Guided learning paths",
        description:
          "A clear sequence through a topic, with context for why each step matters.",
      },
      {
        title: "Practical exercises",
        description:
          "Short, applied work that turns an idea into something you can do.",
      },
      {
        title: "Project work",
        description:
          "Larger pieces that bring multiple skills together and produce something real.",
      },
      {
        title: "Reference material",
        description:
          "Notes and examples to return to when you need them, not only when a session is live.",
      },
      {
        title: "Program continuity",
        description:
          "A place for learning to continue after a workshop, cohort or mentorship conversation.",
      },
    ],
    audiences: [
      "Individual learners building technology skills",
      "Cohorts in Vayu training programs",
      "Teams attending corporate workshops",
      "Mentees continuing work between sessions",
    ],
    approach: [
      {
        title: "Choose a path",
        description:
          "Start from your goal and the experience you already have.",
      },
      {
        title: "Learn in short cycles",
        description:
          "One idea, one example and one exercise at a time.",
      },
      {
        title: "Practise with projects",
        description:
          "Apply the pieces together on work that resembles the real thing.",
      },
      {
        title: "Review",
        description:
          "Look back at what you built and decide what comes next.",
      },
    ],
    principles: [
      "Depth over hype: understand the idea before the tool.",
      "Practice over passive consumption.",
      "Feedback is part of the product, not an afterthought.",
      "The pace should work for people with real jobs and real constraints.",
    ],
    faqs: [
      {
        question: "Is Vayu Learning the same as the training programs?",
        answer:
          "It is the learning environment for them. The programs provide structure and facilitation; the product supports the learning itself.",
      },
      {
        question: "Can teams use it?",
        answer:
          "Access and formats are agreed per engagement, and can be paired with corporate workshops.",
      },
      {
        question: "Which topics are covered?",
        answer:
          "The focus follows Vayu's training areas: software development, data and AI, generative AI, agents, cloud and deployment.",
      },
    ],
    related: ["vayu-voice-ai", "vayu-bfsi-agent-platform"],
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
