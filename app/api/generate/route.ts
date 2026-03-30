import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
export async function POST(req: NextRequest) {
  try {
    const { ingredients, diet, allergens, mode } = await req.json();
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
    const prompt = `Analyze these ingredients for dietary safety:\n\nIngredients:\n${ingredients}\n\nDietary restriction: ${diet}\nAllergen(s) to avoid: ${allergens}\nMode: ${mode}\n\nTasks:\n1. **Allergen Flag Report** - Identify any ingredients containing the specified allergens (${allergens})\n2. **Hidden Allergen Alert** - Flag ingredients that may contain hidden allergens (e.g. soy in teriyaki sauce, wheat in soy sauce)\n3. **Dietary Compliance** - Check against ${diet} requirements\n4. **Safe Substitutes** - For each flagged allergen, suggest 2-3 safe alternatives that maintain similar flavor/function\n5. ${mode === "safe recipes only" ? "**Safe Recipe Suggestions** - Provide 2-3 recipe ideas using only safe ingredients" : "**Modified Ingredient List** - Rewrite the ingredient list with safe substitutions"}\n\nUse clear tables and markdown headers.`;
    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 1400, temperature: 0.5 });
    return NextResponse.json({ output: completion.choices[0]?.message?.content || "No analysis generated." });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 });
  }
}
