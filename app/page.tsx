"use client";
import { useState } from "react";
const DIETS = ["None","Vegetarian","Vegan","Gluten-Free","Dairy-Free","Keto","Paleo","Low-Carb","Low-Sodium","Halal","Kosher","Low-FODMAP"];
const ALLERGENS = ["None","Peanuts","Tree Nuts","Shellfish","Eggs","Soy","Wheat/Gluten","Fish","Sesame","Mustard","Celery","Lupin"];
export default function AllergenFilterPage() {
  const [ingredients, setIngredients] = useState("");
  const [diet, setDiet] = useState("None");
  const [allergens, setAllergens] = useState("None");
  const [mode, setMode] = useState("flag and suggest");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleGenerate = async () => {
    if (!ingredients.trim()) { setError("Please enter ingredients."); return; }
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ingredients, diet, allergens, mode }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3" style={{ color: "hsl(195, 70%, 50%)" }}>AI Allergen & Dietary Restriction Filter</h1>
          <p className="text-gray-400 text-lg">Flag allergens in ingredients and get safe alternatives or recipe suggestions</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Ingredients (one per line) *</label>
              <textarea value={ingredients} onChange={(e) => setIngredients(e.target.value)} placeholder="e.g. soy sauce, wheat flour, shrimp, milk..." rows={5} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-sky-500 resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Dietary Diet</label>
              <select value={diet} onChange={(e) => setDiet(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-sky-500">
                {DIETS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Allergen(s) to Avoid</label>
              <select value={allergens} onChange={(e) => setAllergens(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-sky-500">
                {ALLERGENS.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Mode</label>
              <select value={mode} onChange={(e) => setMode(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-sky-500">
                <option value="flag and suggest">Flag Allergens + Suggest Alternatives</option>
                <option value="safe recipes only">Suggest Safe Recipes Only</option>
                <option value="full analysis">Full Dietary Analysis</option>
              </select>
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50" style={{ backgroundColor: "hsl(195, 70%, 50%)" }}>{loading ? "Analyzing..." : "Analyze Ingredients"}</button>
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </div>
          <div className="lg:col-span-2">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 min-h-[500px]">
              <h2 className="text-lg font-semibold text-gray-300 mb-4">Allergen Analysis</h2>
              {output ? <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: output.replace(/\n/g, "<br>") }} /> : <p className="text-gray-600 italic">Your analysis will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
