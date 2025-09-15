"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useEffect } from "react";
import { getAiSuggestions, type AIState } from "@/app/actions";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Sparkles, AlertTriangle } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";


function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "Getting Suggestions..." : "Check Availability & Get AI Suggestions"}
      {pending && <Sparkles className="ml-2 h-4 w-4 animate-spin" />}
    </Button>
  );
}

const initialState: AIState = {
  suggestions: null,
  error: null,
  loading: false,
};

export function PreOrderForm() {
  const [state, formAction] = useFormState(getAiSuggestions, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if(state.error) {
        toast({
            title: "Error",
            description: state.error,
            variant: "destructive"
        })
    }
  }, [state.error, toast])


  return (
    <Card>
      <form action={formAction}>
        <CardHeader>
          <CardTitle className="font-headline">Booking Details</CardTitle>
          <CardDescription>Select items, date, and add any special requests.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="items">Select Items</Label>
             <Select name="items">
              <SelectTrigger>
                <SelectValue placeholder="Select an item to pre-order" />
              </SelectTrigger>
              <SelectContent>
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id}>{product.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="date">Select Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                 <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !state.suggestions && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {/* The form only needs one date, so we will use a hidden input */}
                  {/* This button is just for display */}
                  <span id="date-display">Select a date</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  onSelect={(date) => {
                    const dateInput = document.getElementById('date') as HTMLInputElement;
                    const dateDisplay = document.getElementById('date-display') as HTMLSpanElement;
                    if (date && dateInput) {
                       dateInput.value = date.toISOString();
                       dateDisplay.textContent = format(date, "PPP");
                    }
                  }}
                  initialFocus
                  disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                />
                 <input type="hidden" id="date" name="date" />
              </PopoverContent>
            </Popover>
          </div>
          <div className="space-y-2">
            <Label htmlFor="comments">Additional Comments</Label>
            <Textarea
              id="comments"
              name="comments"
              placeholder="Any allergies, special requests, or flavor preferences?"
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <SubmitButton />
          
          {state.suggestions && (
             <Alert>
              <Sparkles className="h-4 w-4" />
              <AlertTitle className="font-headline">AI-Powered Suggestions!</AlertTitle>
              <AlertDescription className="space-y-4">
                <p>One or more items you selected might be unavailable on your chosen date. Here are some smart substitutions our AI assistant thinks you'll love:</p>
                <div>
                    <h4 className="font-semibold">Suggested Substitutions:</h4>
                    <ul className="list-disc pl-5 text-sm">
                        {state.suggestions.suggestedSubstitutions.map((sub, i) => <li key={i}>{sub}</li>)}
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold">Reasoning:</h4>
                    <p className="text-sm">{state.suggestions.reasoning}</p>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {!state.loading && !state.error && state.suggestions === null && (
            <Alert variant="default" className="bg-green-50 border-green-200">
                <AlertTriangle className="h-4 w-4 text-green-600" />
                <AlertTitle className="text-green-800 font-headline">Good News!</AlertTitle>
                <AlertDescription className="text-green-700">
                    All selected items seem to be available. If any issues arise, our AI can suggest alternatives.
                </AlertDescription>
            </Alert>
          )}

        </CardFooter>
      </form>
    </Card>
  );
}
