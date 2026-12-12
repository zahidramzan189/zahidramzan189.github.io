/**
 * ABOUT ME content.
 * Items with `placeholder: true` are hidden on the live site until you
 * replace the text and delete the flag.
 */

export type AboutBlock = { title: string; body: string; placeholder?: boolean };

export const about = {
  introduction:
    "I'm a Machine Learning & AI Engineer and a 5th-semester Software Engineering student at the Islamia University of Bahawalpur. I don't stop at the notebook: my models live inside deployed products that people can sign in to and use today.",

  /** Shown as chips. Taken from your own description — add or remove freely. */
  interests: [
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "Computer Vision",
    "Explainable AI",
    "AI agents",
    "Full-stack AI products",
  ],

  blocks: [
    {
      title: "Engineering philosophy",
      body: "I care about models that leave the notebook. A useful AI system is one that is deployed, tested and understood — so I build the data pipeline, the model and the product around it together.",
    },
    {
      title: "Areas of specialization",
      body: "Machine learning model development and evaluation, NLP (text preprocessing, TF-IDF, text classification, sentiment analysis), neural networks, and Python back ends that put models into real applications.",
    },
    {
      title: "What I've shipped",
      body: "Three live products on Render: MediNet (medicine availability across pharmacies), ShelfScanner (computer-vision book recognition) and an Enterprise Credit Risk Engine (XGBoost, 0.95 ROC-AUC). Two more are in active development.",
    },
    {
      title: "What I'm building next",
      body: "A real-time traffic detection system and an AI agent that can see and operate a desktop computer — pushing from prediction into perception and autonomous action.",
    },
  ] as AboutBlock[],
};
