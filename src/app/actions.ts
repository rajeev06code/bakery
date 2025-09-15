"use server";

import { z } from "zod";

// This is a mock of the previous AI-generated output.
export interface SuggestOrderSubstitutionsOutput {
  suggestedSubstitutions: string[];
  reasoning: string;
}

export interface AIState {
    suggestions: SuggestOrderSubstitutionsOutput | null;
    error: string | null;
    loading: boolean;
}

const PreOrderSchema = z.object({
  items: z.string().min(1, "Please select at least one item."),
  date: z.string().min(1, "Please select a date."),
  comments: z.string().optional(),
});

export async function getAiSuggestions(prevState: AIState, formData: FormData): Promise<AIState> {
  const parse = PreOrderSchema.safeParse({
    items: formData.get("items"),
    date: formData.get("date"),
    comments: formData.get("comments"),
  });

  if (!parse.success) {
    return {
      suggestions: null,
      error: parse.error.errors.map((e) => e.message).join(", "),
      loading: false,
    };
  }

  const { items } = parse.data;

  // In a real application, you would check inventory for the selected date.
  // Here, we simulate that one of the selected items is unavailable.
  const selectedItems = items.split(',');
  const unavailableItems = selectedItems.length > 0 ? [selectedItems[0]] : [];
  
  if (unavailableItems.length === 0) {
    return {
        suggestions: null,
        error: null,
        loading: false
    }
  }

  // Simulate a delay to mimic an API call
  await new Promise(resolve => setTimeout(resolve, 1000));

  try {
    // This is now a static mock instead of a call to a Genkit flow.
    const suggestions: SuggestOrderSubstitutionsOutput = {
      suggestedSubstitutions: ["Almond Croissant", "Chocolate Chip Cookie"],
      reasoning: "The selected item is out of stock on this date. Based on your preferences for pastries, the Almond Croissant is a popular alternative. For a sweet treat, the Chocolate Chip Cookie is also a great choice.",
    };
    
    return { suggestions, error: null, loading: false };
  } catch (error) {
    console.error(error);
    return {
      suggestions: null,
      error: "We couldn't get suggestions at this time. Please try again.",
      loading: false,
    };
  }
}
