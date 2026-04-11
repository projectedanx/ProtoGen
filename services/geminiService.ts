
import { GoogleGenAI, Type } from "@google/genai";
import type { Concept, Strategy, Ecosystem, UniversalContextData } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const model = 'gemini-2.5-flash';

const strategySchema = {
    type: Type.OBJECT,
    properties: {
        executiveSummary: { type: Type.STRING, description: "A one-paragraph summary of the go-to-market strategy." },
        targetMarket: {
            type: Type.OBJECT,
            properties: {
                segmentation: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Key market segments to target." },
                icps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Ideal Customer Profiles for the initial launch." }
            },
            required: ['segmentation', 'icps']
        },
        competitiveLandscape: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    competitor: { type: Type.STRING },
                    differentiation: { type: Type.STRING, description: "How this product is different." }
                },
                required: ['competitor', 'differentiation']
            }
        },
        pricingStrategy: {
            type: Type.OBJECT,
            properties: {
                model: { type: Type.STRING, description: "e.g., Subscription, Tiered, Pay-per-use" },
                justification: { type: Type.STRING, description: "Reasoning for the chosen pricing model." }
            },
            required: ['model', 'justification']
        },
        risks: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    risk: { type: Type.STRING, description: "A potential business or market risk." },
                    mitigation: { type: Type.STRING, description: "A strategy to mitigate this risk." }
                },
                required: ['risk', 'mitigation']
            }
        },
        successProbability: { type: Type.NUMBER, description: "An estimated probability of success (0.0 to 1.0) based on the simulation." }
    },
    required: ['executiveSummary', 'targetMarket', 'competitiveLandscape', 'pricingStrategy', 'risks', 'successProbability']
};

const ecosystemSchema = {
    type: Type.OBJECT,
    properties: {
        connectivityBlueprint: { type: Type.STRING, description: "An overview of how the required services will connect and interact." },
        integrations: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    category: { type: Type.STRING, description: "e.g., Payments, Logistics, Identity, Data Feeds" },
                    name: { type: Type.STRING, description: "Specific service provider, e.g., Stripe, Google Maps." },
                    description: { type: Type.STRING, description: "Why this integration is needed." },
                    authMethod: { type: Type.STRING, description: "Typical authentication method, e.g., OAuth 2.0, API Key." }
                },
                required: ['category', 'name', 'description', 'authMethod']
            }
        }
    },
    required: ['connectivityBlueprint', 'integrations']
};

const universalContextSchema = {
    type: Type.OBJECT,
    properties: {
        userStories: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    persona: { type: Type.STRING, description: "e.g., As a new user, As an admin" },
                    story: { type: Type.STRING, description: "I want to... so that..." },
                    acceptanceCriteria: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ['persona', 'story', 'acceptanceCriteria']
            }
        },
        dataModel: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING, description: "Name of the data entity, e.g., User, Product." },
                    attributes: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                name: { type: Type.STRING },
                                type: { type: Type.STRING, description: "e.g., string, integer, boolean, datetime" },
                                description: { type: Type.STRING }
                            },
                            required: ['name', 'type', 'description']
                        }
                    },
                    relationships: { type: Type.ARRAY, items: { type: Type.STRING }, description: "e.g., has many Orders, belongs to a User" }
                },
                required: ['name', 'attributes', 'relationships']
            }
        }
    },
    required: ['userStories', 'dataModel']
};


export const generateStrategy = async (concept: Concept): Promise<Strategy> => {
  const prompt = `Based on the following product concept, generate a detailed strategic blueprint and market simulation summary.
  
  Product Idea: ${concept.idea}
  Industry: ${concept.industry}
  Target Users: ${concept.targetUsers}
  
  Your output must be a JSON object that strictly follows the provided schema. Analyze the concept to produce a realistic and insightful strategic plan, including a simulated probability of success.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: strategySchema,
    }
  });
  
  const jsonString = response.text.trim();
  return JSON.parse(jsonString) as Strategy;
};


export const generateEcosystem = async (concept: Concept): Promise<Ecosystem> => {
    const prompt = `Based on the following product concept, generate an ecosystem orchestration blueprint. Identify key third-party integrations needed for an MVP.
  
    Product Idea: ${concept.idea}
    Industry: ${concept.industry}
  
    Your output must be a JSON object that strictly follows the provided schema. Focus on essential integrations for payments, identity, data, etc.`;

    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: ecosystemSchema,
        }
    });

    const jsonString = response.text.trim();
    return JSON.parse(jsonString) as Ecosystem;
};


export const generateUniversalContext = async (concept: Concept): Promise<UniversalContextData> => {
    const prompt = `Based on the following product concept, generate a universal context including user stories and a preliminary data model.
  
    Product Idea: ${concept.idea}
    Target Users: ${concept.targetUsers}
  
    Your output must be a JSON object that strictly follows the provided schema. Create 3-5 core user stories and define the primary data entities.`;

    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: universalContextSchema,
        }
    });

    const jsonString = response.text.trim();
    return JSON.parse(jsonString) as UniversalContextData;
};
