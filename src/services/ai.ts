import { GoogleGenAI, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateMusicFromVoice(audioBase64: string, instruction: string) {
  // We use gemini-3-flash-preview to interpret the audio and generate a prompt for the music model
  // or directly use a music model if it supports audio input.
  // Currently, we use Gemini to create a rich description and then use Lyria if available, 
  // or just use Gemini's audio-to-text-to-action capabilities.
  
  // For this app, I'll simulate the transformation using Gemini/Lyria flow.
  // Since Lyria is available in the skill, I'll use it for the final music generation.

  try {
    // Stage 1: Interpret the user's mouth sounds using Gemini
    const interpretationResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          inlineData: {
            mimeType: "audio/webm", // MediaRecorder default often webm
            data: audioBase64
          }
        },
        {
          text: `You are a professional music producer. Listen to this recording of a user making musical sounds with their mouth (humming, beatboxing, or singing). 
          The user says: "${instruction}".
          Analyze the melody, rhythm, and beat. 
          Generate a detailed technical description for a high-quality gospel or instrumental music generation model. 
          Focus on tempo, instruments (gospel piano, organ, synth strings, acoustic drums), and style (contemporary worship, gospel soul, orchestral).`
        }
      ]
    });

    const musicPrompt = interpretationResponse.text || instruction;

    // Stage 2: Generate the music using Lyria Clip (for preview) or Pro
    const stream = await ai.models.generateContentStream({
      model: "lyria-3-pro-preview",
      contents: `High fidelity recording: ${musicPrompt}`,
      config: {
        responseModalities: [Modality.AUDIO]
      }
    });

    let audioData = "";
    for await (const chunk of stream) {
      const parts = chunk.candidates?.[0]?.content?.parts;
      if (parts) {
        for (const part of parts) {
          if (part.inlineData?.data) {
            audioData += part.inlineData.data;
          }
        }
      }
    }

    return {
      audio: audioData,
      prompt: musicPrompt
    };
  } catch (error) {
    console.error("Music generation error:", error);
    throw error;
  }
}
