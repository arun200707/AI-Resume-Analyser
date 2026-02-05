import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type AnalyzeRequest } from "@shared/routes"; // Use routes_manifest exports

// Since we only have a POST endpoint for analyzing, we primarily need a mutation hook.
// The GET functionality isn't explicitly requested in the prompt's derived endpoints, 
// but usually we might want to list past analyses. 
// However, adhering strictly to the provided routes_manifest in the prompt:
// api.analyze: POST /api/analyze

export function useAnalyzeResume() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: AnalyzeRequest) => {
      // Validate input before sending using the shared Zod schema
      // This throws if validation fails, preventing the fetch
      api.analyze.input.parse(data);

      const res = await fetch(api.analyze.path, {
        method: api.analyze.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        // Try to parse error using our error schemas
        try {
          const errorData = await res.json();
          if (res.status === 400) {
            const parsedError = api.analyze.responses[400].parse(errorData);
            throw new Error(parsedError.message);
          }
          if (res.status === 500) {
            const parsedError = api.analyze.responses[500].parse(errorData);
            throw new Error(parsedError.message);
          }
        } catch (e) {
          // Fallback if parsing fails or status is unexpected
          throw new Error("Failed to analyze resume. Please try again.");
        }
        throw new Error("An unexpected error occurred.");
      }

      // Parse success response
      const responseData = await res.json();
      return api.analyze.responses[200].parse(responseData);
    },
    // We don't have a list query to invalidate yet, but good practice to have this setup
    onSuccess: () => {
      // queryClient.invalidateQueries({ queryKey: ['/api/analyses'] });
    },
  });
}
