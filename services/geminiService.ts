
import { GoogleGenAI, Type } from "@google/genai";
import { Appointment, Stats } from "../types";

// Always use the specified initialization format for @google/genai
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBusinessInsights = async (stats: Stats, appointments: Appointment[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analise os seguintes dados da barbearia e forneça 3 dicas curtas e estratégicas para aumentar o lucro:
      - Total de Clientes: ${stats.totalClients}
      - Faturamento Total: R$ ${stats.totalRevenue}
      - Ticket Médio: R$ ${stats.averageTicket}
      - Agendamentos: ${appointments.length}
      Retorne em formato amigável para o administrador.`,
      config: {
        temperature: 0.7,
      }
    });
    // Accessing the text property directly as it is a getter
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Não foi possível gerar insights no momento. Tente novamente mais tarde.";
  }
};
