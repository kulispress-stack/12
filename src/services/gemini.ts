import { GoogleGenAI, Type } from "@google/genai";
import { Quote, CulturalPlace, NewsItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const CACHE_KEY_QUOTES = 'gemini_quotes_cache';
const CACHE_KEY_PLACES = 'gemini_places_cache';
const CACHE_KEY_NEWS = 'gemini_news_cache';
const BACKOFF_KEY = 'gemini_backoff_timestamp';
const CACHE_EXPIRY = 1000 * 60 * 60 * 24; // 24 hours for quotes (they don't change much)
const PLACES_CACHE_EXPIRY = 1000 * 60 * 60; // 1 hour for places
const NEWS_CACHE_EXPIRY = 1000 * 60 * 60 * 2; // 2 hours for news
const BACKOFF_DURATION = 1000 * 60 * 5; // 5 minutes backoff on 429

function isBackingOff(): boolean {
  try {
    const lastFail = localStorage.getItem(BACKOFF_KEY);
    if (lastFail) {
      const timestamp = parseInt(lastFail, 10);
      if (Date.now() - timestamp < BACKOFF_DURATION) {
        return true;
      }
    }
  } catch (e) {
    // Ignore localStorage errors
  }
  return false;
}

function setBackoff() {
  try {
    localStorage.setItem(BACKOFF_KEY, Date.now().toString());
  } catch (e) {
    // Ignore localStorage errors
  }
}

export async function getQuotes(count: number = 5): Promise<Quote[]> {
  // Check cache first
  try {
    const cached = localStorage.getItem(CACHE_KEY_QUOTES);
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp < CACHE_EXPIRY) {
        return data;
      }
    }
  } catch (e) {
    console.error("Cache read error:", e);
  }

  // If backing off, return fallback immediately
  if (isBackingOff()) {
    console.warn("Gemini API is in backoff mode due to previous 429 error. Using fallbacks.");
    return getFallbackQuotes();
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents: `Provide ${count} meaningful quotes related to Alevism or Bektashism, with their authors. Provide them in Turkish (textTr) and English (text). Keep them concise.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              textTr: { type: Type.STRING },
              author: { type: Type.STRING },
            },
            required: ["text", "textTr", "author"],
          },
        },
      },
    });

    const quotes = JSON.parse(response.text || "[]");
    
    // Save to cache
    if (quotes.length > 0) {
      localStorage.setItem(CACHE_KEY_QUOTES, JSON.stringify({
        data: quotes,
        timestamp: Date.now()
      }));
    }

    return quotes;
  } catch (e: any) {
    if (e?.message?.includes('429') || e?.status === 'RESOURCE_EXHAUSTED') {
      console.error("Gemini API Quota Exceeded (429). Entering backoff mode.");
      setBackoff();
    } else {
      console.error("Gemini API Error (Quotes):", e);
    }
    return getFallbackQuotes();
  }
}

function getFallbackQuotes(): Quote[] {
  return [
    { text: "Knowledge is the life of the mind.", textTr: "İlim aklın hayatıdır.", author: "Imam Ali" },
    { text: "The end of the road without science is darkness.", textTr: "İlimden gidilmeyen yolun sonu karanlıktır.", author: "Hacı Bektaş-ı Veli" },
    { text: "Control your hand, your tongue, and your loins.", textTr: "Eline, diline, beline sahip ol.", author: "Hacı Bektaş-ı Veli" },
    { text: "Do not hurt even if you are hurt.", textTr: "İncinsen de incitme.", author: "Hacı Bektaş-ı Veli" },
    { text: "The greatest miracle is work.", textTr: "En büyük keramet çalışmaktır.", author: "Hacı Bektaş-ı Veli" },
    { text: "The heart is the house of God.", textTr: "Gönül Çalab'ın tahtı.", author: "Yunus Emre" },
    { text: "Look at all seventy-two nations with the same eye.", textTr: "Yetmiş iki millete bir gözle bak.", author: "Yunus Emre" }
  ];
}

export async function getNearbyCulturalPlaces(lat: number, lng: number): Promise<CulturalPlace[]> {
  const cacheKey = `${CACHE_KEY_PLACES}_${lat.toFixed(2)}_${lng.toFixed(2)}`;
  
  // Check cache
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp < PLACES_CACHE_EXPIRY) {
        return data;
      }
    }
  } catch (e) {
    console.error("Cache read error:", e);
  }

  // If backing off, return empty immediately
  if (isBackingOff()) {
    return [];
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents: `Find Alevism cultural sites (cemevis, tombs, mosques) near coordinates ${lat}, ${lng}.`,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: { latitude: lat, longitude: lng }
          }
        }
      },
    });

    // Extract grounding chunks if available
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks) {
      const places: CulturalPlace[] = chunks.map((chunk: any, index: number) => ({
        id: `place-${index}`,
        name: chunk.maps?.title || "Unknown Site",
        type: "cemevi",
        address: chunk.maps?.uri || "",
        location: { lat, lng } // Approximate
      }));

      // Save to cache
      if (places.length > 0) {
        localStorage.setItem(cacheKey, JSON.stringify({
          data: places,
          timestamp: Date.now()
        }));
      }

      return places;
    }
  } catch (e: any) {
    if (e?.message?.includes('429') || e?.status === 'RESOURCE_EXHAUSTED') {
      console.error("Gemini API Quota Exceeded (429). Entering backoff mode.");
      setBackoff();
    } else {
      console.error("Gemini API Error (Places):", e);
    }
  }

  return [];
}

export async function getAlevismNews(): Promise<NewsItem[]> {
  // Check cache
  try {
    const cached = localStorage.getItem(CACHE_KEY_NEWS);
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp < NEWS_CACHE_EXPIRY) {
        return data;
      }
    }
  } catch (e) {
    console.error("Cache read error:", e);
  }

  if (isBackingOff()) return [];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents: "Find the latest news about Alevism and Bektashism in Turkey and the world. Provide them as a list of news items with title, source, url, date, and a short snippet.",
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              source: { type: Type.STRING },
              url: { type: Type.STRING },
              date: { type: Type.STRING },
              snippet: { type: Type.STRING },
            },
            required: ["title", "source", "url", "date"],
          },
        },
      },
    });

    const news = JSON.parse(response.text || "[]");
    
    if (news.length > 0) {
      localStorage.setItem(CACHE_KEY_NEWS, JSON.stringify({
        data: news,
        timestamp: Date.now()
      }));
    }

    return news.map((item: any, index: number) => ({
      ...item,
      id: `news-${index}`
    }));
  } catch (e: any) {
    if (e?.message?.includes('429') || e?.status === 'RESOURCE_EXHAUSTED') {
      setBackoff();
    }
    console.error("Gemini API Error (News):", e);
    return [];
  }
}
