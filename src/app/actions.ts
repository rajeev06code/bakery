"use server";

import { z } from "zod";
import { suggestOrderSubstitutions } from "@/ai/flows/suggest-order-substitutions";
import type { SuggestOrderSubstitutionsOutput } from "@/ai/flows/suggest-order-substitutions";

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

  const { items, date, comments } = parse.data;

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

  try {
    const suggestions = await suggestOrderSubstitutions({
      unavailableItems: unavailableItems,
      customerComments: comments || "No comments provided.",
      orderDate: date,
    });
    
    return { suggestions, error: null, loading: false };
  } catch (error) {
    console.error(error);
    return {
      suggestions: null,
      error: "We couldn't get AI suggestions at this time. Please try again.",
      loading: false,
    };
  }
}
