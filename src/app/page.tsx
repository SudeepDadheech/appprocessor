"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ALargeSmall,
  Asterisk,
  Binary,
  Bot,
  Contact,
  Hash,
  Loader2,
  Mail,
  Sigma,
  User,
  Wand2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const FormSchema = z.object({
  data: z.string().min(1, {
    message: "Input data cannot be empty.",
  }),
});

interface ApiResponse {
  is_success: boolean;
  user_id: string;
  email: string;
  roll_number: string;
  odd_numbers: string[];
  even_numbers: string[];
  alphabets: string[];
  special_characters: string[];
  sum: string;
  concat_string: string;
}

export default function Home() {
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      data: `A, 1, 334, 4, R, $, b, 9, 23, d`,
    },
  });

  async function onSubmit(formData: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setResponse(null);
    try {
      const inputArray = formData.data.split(",").map((item) => item.trim()).filter(Boolean);

      const res = await fetch("/api/bfhl", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ data: inputArray }),
      });

      if (!res.ok) {
        throw new Error(`API error: ${res.statusText}`);
      }

      const result: ApiResponse = await res.json();
      setResponse(result);
    } catch (error) {
      console.error("Submission error:", error);
      toast({
        variant: "destructive",
        title: "An Error Occurred",
        description:
          error instanceof Error ? error.message : "Could not process your request.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="container mx-auto flex min-h-screen flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl">
        <header className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-primary p-3">
            <Bot className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-primary">
            API Processor
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            A solution for VIT's Full Stack Question Paper requirement.
          </p>
        </header>

        <Card className="w-full shadow-lg">
          <CardHeader>
            <CardTitle>Submit Your Data</CardTitle>
            <CardDescription>
              Enter a comma-separated list of strings. The application will send it to the `/bfhl` endpoint and display the result.
            </CardDescription>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent>
                <FormField
                  control={form.control}
                  name="data"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Input Array</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., a, 1, 334, 4, R, $"
                          className="min-h-[100px] resize-y"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Process Data"
                  )}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>

        {response && (
          <div className="mt-8 space-y-6">
            <h2 className="text-center text-3xl font-bold">Processed Response</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><User /> User Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between"><span><strong>Status:</strong></span> <Badge variant={response.is_success ? "default" : "destructive"}>{response.is_success ? "Success" : "Failed"}</Badge></div>
                  <p className="flex justify-between items-center"><strong className="mr-2">User ID:</strong> <span className="truncate text-right">{response.user_id}</span></p>
                  <p className="flex justify-between items-center"><Mail className="mr-2 h-4 w-4 shrink-0"/> <span className="truncate text-right">{response.email}</span></p>
                  <p className="flex justify-between items-center"><Contact className="mr-2 h-4 w-4 shrink-0"/> <span className="truncate text-right">{response.roll_number}</span></p>
                </CardContent>
              </Card>

              <Card>
                 <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Hash /> Numeric Data</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Even Numbers</h4>
                    <div className="flex flex-wrap gap-2">{response.even_numbers.length > 0 ? response.even_numbers.map(n => <Badge key={n} variant="secondary">{n}</Badge>) : <span className="text-muted-foreground text-xs">None</span>}</div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Odd Numbers</h4>
                    <div className="flex flex-wrap gap-2">{response.odd_numbers.length > 0 ? response.odd_numbers.map(n => <Badge key={n} variant="secondary">{n}</Badge>) : <span className="text-muted-foreground text-xs">None</span>}</div>
                  </div>
                   <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2"><Sigma />Sum of Numbers</h4>
                    <Badge variant="outline" className="text-lg">{response.sum}</Badge>
                  </div>
                </CardContent>
              </Card>
              
               <Card>
                 <CardHeader>
                  <CardTitle className="flex items-center gap-2"><ALargeSmall /> Alphabetic Data</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Uppercase Alphabets</h4>
                    <div className="flex flex-wrap gap-2">{response.alphabets.length > 0 ? response.alphabets.map(a => <Badge key={a} variant="secondary">{a}</Badge>) : <span className="text-muted-foreground text-xs">None</span>}</div>
                  </div>
                   <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2"><Wand2 />Concatenated String</h4>
                    <p className="font-mono text-primary bg-primary/10 p-2 rounded-md">{response.concat_string || "N/A"}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2 lg:col-span-3">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Binary /> Other Characters & Raw Response</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2"><Asterisk />Special Characters</h4>
                        <div className="flex flex-wrap gap-2">{response.special_characters.length > 0 ? response.special_characters.map((s, i) => <Badge key={`${s}-${i}`} variant="secondary">{s}</Badge>) : <span className="text-muted-foreground text-xs">None</span>}</div>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2">Raw JSON Response</h4>
                        <pre className="text-xs bg-muted/50 p-4 rounded-lg overflow-x-auto">
                            {JSON.stringify(response, null, 2)}
                        </pre>
                    </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
