import { NextRequest, NextResponse } from "next/server";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { generateText } from "ai";
import { createClient } from "@/lib/supabaseClient";
import { Product } from "@/lib/types";

// Support both env var names; prefer GEMINI_API_KEY, fallback to GOOGLE_GENERATIVE_AI_API_KEY
const GEMINI_API_KEY =
  process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY || "";
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || "";

const google = createGoogleGenerativeAI({
  apiKey: GEMINI_API_KEY,
});
const openrouter = createOpenRouter({
  apiKey: OPENROUTER_API_KEY,
});

async function buildRecommendationPrompt(
  type: string | null,
  productName: string | null,
  products: Product[]
): Promise<string> {
  const list = products.map((p, i) => `${i + 1}. ${p.name} (${p.type})`).join("\n");

  if (type && productName) {
    return `
User is viewing **${productName}** in the **${type}** category.
From the list below, recommend 3–4 other products relevant to ${type}.
Do NOT recommend "${productName}".
Only choose from the list below (do NOT invent names).

Product list:
${list}

Format:
1. Product Name
2. Product Name
3. Product Name
4. Product Name
`;
  }

  return `
Recommend 3–4 standout products from the list below.
Only choose from the list (do NOT invent names).

Product list:
${list}

Format:
1. Product Name
2. Product Name
3. Product Name
4. Product Name
`;
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const productName = searchParams.get("productName");

    const { data: allProducts, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20);

    if (error || !allProducts || allProducts.length < 3) {
      return NextResponse.json(
        { error: error?.message || "Not enough products found" },
        { status: 500 }
      );
    }
    
    let productsForPrompt = allProducts;
    if (type) {
      const filtered = allProducts.filter(
        (p) => p.type?.toLowerCase() === type.toLowerCase()
      );
      productsForPrompt = filtered.length
        ? filtered.slice(0, 10)
        : allProducts.slice(0, 10);
    }

    const prompt = await buildRecommendationPrompt(type, productName, productsForPrompt);

    // Prepare a deterministic fallback if AI is unavailable
    const fallbackProducts = productsForPrompt
      .filter(
        (p) => p.name.trim().toLowerCase() !== productName?.trim().toLowerCase()
      )
      .slice(0, 4);

    // Try AI, and gracefully fall back on failure
    try {
      const selectedModel = GEMINI_API_KEY
        ? google("gemini-2.0-flash")
        : OPENROUTER_API_KEY
        ? openrouter("google/gemini-2.0-flash-001")
        : null;

      if (!selectedModel) {
        console.warn(
          "No AI provider configured (missing GEMINI_API_KEY and OPENROUTER_API_KEY). Using fallback recommendations."
        );
        return NextResponse.json(fallbackProducts);
      }

      const { text } = await generateText({ model: selectedModel, prompt });

      console.log("Gemini AI response:", text);

      const recommendedNames = text
        .split("\n")
        .map((line) => line.replace(/^\d+\.\s*/, "").trim())
        .filter(Boolean);

      const recommendedProducts = allProducts.filter(
        (p) =>
          p.name.trim().toLowerCase() !== productName?.trim().toLowerCase() &&
          recommendedNames.some(
            (name) =>
              name.toLowerCase().includes(p.name.toLowerCase()) ||
              p.name.toLowerCase().includes(name.toLowerCase())
          )
      );

      // If AI returned nothing usable, use fallback
      if (!recommendedProducts.length) {
        console.warn("AI returned no matches. Using fallback recommendations.");
        return NextResponse.json(fallbackProducts);
      }

      return NextResponse.json(recommendedProducts);
    } catch (aiError) {
      console.error("AI generation failed, using fallback:", aiError);
      return NextResponse.json(fallbackProducts);
    }
  } catch (err) {
    console.error("Recommendation error:", err);
    return NextResponse.json(
      { error: "Failed to generate recommendations" },
      { status: 500 }
    );
  }
}
