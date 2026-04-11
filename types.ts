
export interface Concept {
  idea: string;
  industry: string;
  targetUsers: string;
}

export interface Strategy {
  executiveSummary: string;
  targetMarket: {
    segmentation: string[];
    icps: string[];
  };
  competitiveLandscape: {
    competitor: string;
    differentiation: string;
  }[];
  pricingStrategy: {
    model: string;
    justification: string;
  };
  risks: {
    risk: string;
    mitigation: string;
  }[];
  successProbability: number;
}

export interface Integration {
  category: string;
  name: string;
  description: string;
  authMethod: string;
}

export interface Ecosystem {
  connectivityBlueprint: string;
  integrations: Integration[];
}

export interface UserStory {
  persona: string;
  story: string;
  acceptanceCriteria: string[];
}

export interface DataEntity {
  name: string;
  attributes: {
    name: string;
    type: string;
    description: string;
  }[];
  relationships: string[];
}

export interface UniversalContextData {
  userStories: UserStory[];
  dataModel: DataEntity[];
}
